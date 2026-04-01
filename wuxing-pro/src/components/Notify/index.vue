<template>
  <div>
    <div
      v-show="visible"
      class="notify-panel"
      :class="{ 'is-dragging': dragging, 'is-resizing': resizing }"
      :style="panelStyle"
    >
      <div class="notify-header" @mousedown="onDragStart">
        <span class="notify-header-title">消息</span>
        <div class="notify-actions" @mousedown.stop>
          <i class="el-icon-close" @click="onClose" />
        </div>
      </div>
      <div class="notify-body">
        <div v-if="!detailMessage" class="notify-body-inner">
          <div class="notify-tabs">
            <el-tabs v-model="activeTab" @tab-click="onTabChange">
              <el-tab-pane label="未读消息" name="unread" />
              <el-tab-pane label="全部消息" name="all" />
            </el-tabs>
          </div>
          <div class="message-list" @scroll="onListScroll">
            <div
              v-for="(item, index) in tableData"
              :key="index"
              class="message-item"
              @click="handleMessageClick(item)"
            >
              <!-- @click="handleJump(item)" -->
              <!-- @click="handleMessageClick(item)" -->
              <div class="message-dot" :style="{ visibility: Number(item.status) === 0 ? 'visible' : 'hidden' }"></div>
              <div class="message-content-wrapper">
                <div class="message-title">{{ item.title || '-' }}</div>
                <div class="message-desc">{{ item.notifyContent || item.content || item.senderName || '-' }}</div>
                <div class="message-time">{{ item.createTime || item.gmtTime ? (item.createTime || gmtTimeFormatter(item.gmtTime)) : '-' }}</div>
              </div>
            </div>
            <div v-if="tableData.length > 0" class="check"><span @click="onCheck">查看更多 > </span></div>
            <div v-else class="empty-text">暂无消息</div>
          </div>
        </div>
        <div v-else class="message-detail notify-body-inner">
          <div class="detail-title">{{ detailMessage.title || '消息详情' }}</div>
          <div class="detail-content">{{ detailMessage.content || '-' }}</div>
          <div class="detail-actions">
            <el-button type="primary" :disabled="!detailMessage.routeUrl" @click="handleJump">跳转</el-button>
            <el-button @click="handleBackList">返回</el-button>
          </div>
        </div>
      </div>
      <div class="notify-resize-handles" aria-hidden="true">
        <div class="notify-resize-handle notify-resize-n" title="上下拖动调整高度" @mousedown.stop="onResizeStart($event, 'n')" />
        <div class="notify-resize-handle notify-resize-s" title="上下拖动调整高度" @mousedown.stop="onResizeStart($event, 's')" />
        <div class="notify-resize-handle notify-resize-w" title="左右拖动调整宽度" @mousedown.stop="onResizeStart($event, 'w')" />
        <div class="notify-resize-handle notify-resize-e" title="左右拖动调整宽度" @mousedown.stop="onResizeStart($event, 'e')" />
        <div class="notify-resize-handle notify-resize-nw" title="拖动调整大小" @mousedown.stop="onResizeStart($event, 'nw')" />
        <div class="notify-resize-handle notify-resize-ne" title="拖动调整大小" @mousedown.stop="onResizeStart($event, 'ne')" />
        <div class="notify-resize-handle notify-resize-sw" title="拖动调整大小" @mousedown.stop="onResizeStart($event, 'sw')" />
        <div class="notify-resize-handle notify-resize-se" title="拖动调整大小" @mousedown.stop="onResizeStart($event, 'se')" />
      </div>
    </div>

    <div class="bell-con" @click="onClick">
      <i class="el-icon-bell cursor" />
      <span class="numFont" v-if="unreadCount > 0">
        {{ unreadCount > 99 ? 99 : unreadCount }}
        <span v-if="unreadCount > 99" class="plus-icon">+</span>
      </span>
    </div>
  </div>
</template>

<script>
import { listUnreadMessages, listMyMessages, readMessage, getUnreadCount } from '@/api/system/userMessage.js'

const NOTIFY_PANEL_LAYOUT_KEY = 'wuxing-pc-notify-panel-layout'
const PANEL_MIN_W = 240
const PANEL_MIN_H = 180

export default {
  data() {
    return {
      selectForm: {
        notifyType: null,
        orderCode: "",
        vin: "",
        status: 0,
        kdServiceName: "",
        companyName: "",
        pageNum: 1,
        pageSize: 5,
        appKdMessageId: "",
        cmsCode: "",
        notifyContent: "",
      },
      tableData: [],
      totalPage: null,
      total: null,
      visible: false,
      panelTop: 80,
      panelLeft: 20,
      panelWidth: 320,
      panelHeight: 600,
      activeTab: 'unread',
      detailMessage: null,
      unreadCount: 0,
      countTimer: null,
      isLoadingList: false,
      lastPolledFirstMessageId: null,
      dragging: false,
      resizing: false,
      resizeDir: null,
      resizeOriginLeft: 0,
      resizeOriginTop: 0,
      dragOffsetX: 0,
      dragOffsetY: 0,
      startWidth: 0,
      startHeight: 0,
      startX: 0,
      startY: 0
    };
  },
  computed: {
    panelStyle() {
      return {
        top: this.panelTop + 'px',
        left: this.panelLeft + 'px',
        width: this.panelWidth + 'px',
        height: this.panelHeight + 'px'
      }
    }
  },
  created() {
    const restored = this.loadPanelLayout()
    setTimeout(() => {
      this.getList();
    }, 1000);
    this.$nextTick(() => {
      if (!restored) {
        this.repositionRight()
      }
      this.activeTab = 'unread'
      this.getList()
      this.fetchUnreadCount()
      this.pollNewMessage()
      this.countTimer = setInterval(() => {
        this.fetchUnreadCount()
        this.pollNewMessage()
      }, 10000)
    })
  },
  beforeDestroy() {
    if (this.countTimer) {
      clearInterval(this.countTimer)
      this.countTimer = null
    }
    if (this.dragging) {
      window.removeEventListener('mousemove', this.onDragging)
      window.removeEventListener('mouseup', this.onDragEnd)
    }
    if (this.resizing) {
      window.removeEventListener('mousemove', this.onResizing)
      window.removeEventListener('mouseup', this.onResizeEnd)
    }
    this.savePanelLayout()
  },
  methods: {
    loadPanelLayout() {
      try {
        const raw = localStorage.getItem(NOTIFY_PANEL_LAYOUT_KEY)
        if (!raw) return false
        const o = JSON.parse(raw)
        const top = Number(o.top)
        const left = Number(o.left)
        const width = Number(o.width)
        const height = Number(o.height)
        if (![top, left, width, height].every(n => Number.isFinite(n))) return false
        const { w: vw, h: vh } = this.viewportSize()
        this.panelWidth = Math.min(Math.max(PANEL_MIN_W, width), Math.max(PANEL_MIN_W, vw))
        this.panelHeight = Math.min(Math.max(PANEL_MIN_H, height), Math.max(PANEL_MIN_H, vh))
        const peek = 80
        const minL = -Math.max(0, this.panelWidth - peek)
        const minT = -Math.max(0, this.panelHeight - peek)
        const maxL = vw - Math.min(peek, this.panelWidth)
        const maxT = vh - Math.min(peek, this.panelHeight)
        this.panelLeft = Math.min(Math.max(minL, left), maxL)
        this.panelTop = Math.min(Math.max(minT, top), maxT)
        return true
      } catch (e) {
        return false
      }
    },
    savePanelLayout() {
      try {
        localStorage.setItem(
          NOTIFY_PANEL_LAYOUT_KEY,
          JSON.stringify({
            top: this.panelTop,
            left: this.panelLeft,
            width: this.panelWidth,
            height: this.panelHeight
          })
        )
      } catch (e) {
        /* ignore quota / private mode */
      }
    },
    onClick() {
      this.visible = !this.visible;
      if (this.visible) {
        this.selectForm.pageNum = 1
        this.getList()
        this.fetchUnreadCount()
      }
    },
    onClose() {
      this.visible = false
    },
    getList(append = false) {
      if (this.activeTab === 'unread') {
        this.isLoadingList = true
        const params = { pageNum: this.selectForm.pageNum, pageSize: this.selectForm.pageSize }
        listUnreadMessages(params).then(res => {
          const rows = Array.isArray(res?.rows) ? res.rows : (Array.isArray(res?.data) ? res.data : [])
          const total = Number.isFinite(res?.total) ? res.total : rows.length
          this.tableData = append ? this.tableData.concat(rows) : rows
          this.totalPage = Math.ceil(total / (params.pageSize || 1))
          this.total = total
          this.isLoadingList = false
        }).catch(() => {
          this.isLoadingList = false
        })
      } else {
        this.isLoadingList = true
        const params = { pageNum: this.selectForm.pageNum, pageSize: this.selectForm.pageSize }
        listMyMessages(params).then(res => {
          const rows = Array.isArray(res?.rows) ? res.rows : (Array.isArray(res?.data) ? res.data : [])
          const total = Number.isFinite(res?.total) ? res.total : rows.length
          this.tableData = append ? this.tableData.concat(rows) : rows
          this.totalPage = Math.ceil(total / (params.pageSize || 1))
          this.total = total
          this.isLoadingList = false
        }).catch(() => {
          this.isLoadingList = false
        })
      }
    },
    gmtTimeFormatter(val) {
      const daterc = val;
      if (daterc) {
        const dateMat = new Date(daterc);
        const Y = dateMat.getFullYear() + "-";
        const M =
          dateMat.getMonth() + 1 < 10
            ? "0" + (dateMat.getMonth() + 1) + "-"
            : dateMat.getMonth() + 1 + "-";
        const D =
          dateMat.getDate() < 10
            ? "0" + dateMat.getDate() + " "
            : dateMat.getDate() + " ";

        const H =
          dateMat.getHours() < 10
            ? "0" + dateMat.getHours() + ":"
            : dateMat.getHours() + ":";

        const F =
          dateMat.getMinutes() < 10
            ? "0" + dateMat.getMinutes() + ":"
            : dateMat.getMinutes() + ":";

        const S =
          dateMat.getSeconds() < 10
            ? "0" + dateMat.getSeconds() + ""
            : dateMat.getSeconds() + "";
        return Y + M + D + H + F + S;
      }
    },
    onCheck() {
      this.visible = false
      this.detailMessage = null
      this.$router.push({
         path: '/basicInfo/messageCenter',
      })
    },
    onTabChange() {
      this.detailMessage = null
      this.selectForm.pageNum = 1
      this.tableData = []
      this.getList()
    },
    handleMessageClick(item) {
      console.log(item,'=======item')
      if (item && item.messageId && Number(item.status) === 0) {
        readMessage(item.messageId).then((res) => {
          if(res.code == 200){
             this.$set(item, '_isRead', true)
             this.$set(item, 'status', 1)
          }
          this.getList()
        })
      }
      var routeUrl=item.routeUrl
      //记录消息id 跳转页面查询参数
      if(item.msgParams){
        routeUrl=item.routeUrl+"&messageId="+item.messageId
      }
      this.$router.push({
        path:routeUrl ? routeUrl : ''
      })
      // else {
      //   this.detailMessage = item
      // }
    },
    handleBackList() {
      this.detailMessage = null
    },
    handleJump() {
      console.log(this.detailMessage,'=======77777')
      const msg = this.detailMessage || {}
      const routeUrl = msg && msg.routeUrl ? String(msg.routeUrl).trim() : ''
      if (!routeUrl) return
      if (/^https?:\/\//i.test(routeUrl)) {
        window.open(routeUrl)
        this.detailMessage = null
        this.visible = false
        return
      }
      let path = routeUrl
      const query = {}
      const queryIndex = routeUrl.indexOf('?')
      if (queryIndex > -1) {
        path = routeUrl.slice(0, queryIndex)
        const queryStr = routeUrl.slice(queryIndex + 1)
        try {
          const sp = new URLSearchParams(queryStr)
          sp.forEach((v, k) => { query[k] = v })
        } catch (e) {}
      }
      const msgParams = msg && msg.msgParams != null ? msg.msgParams : null
      if (msgParams) {
        let extra = null
        if (typeof msgParams === 'object') {
          extra = msgParams
          console.log('object')
        } else {
          try {
            extra = JSON.parse(String(msgParams))
             console.log('extra')
          } catch (e) {
            try {
              const sp = new URLSearchParams(String(msgParams))
              extra = {}
              sp.forEach((v, k) => { extra[k] = v })
            } catch (e2) {}
          }
        }
        if (extra && typeof extra === 'object') {
          Object.keys(extra).forEach(k => {
            if (extra[k] !== undefined) query[k] = extra[k]
          })
        }
      }

      this.detailMessage = null
      this.visible = false
      this.$router.push({ path, query }).catch(() => {})
    },
    fetchUnreadCount() {
      getUnreadCount().then(res => {
        const count = Number.isFinite(res?.data)
          ? res.data
          : (Number.isFinite(res?.total) ? res.total : (Array.isArray(res?.rows) ? res.rows.length : 0))
        this.unreadCount = Number.isFinite(count) ? count : 0
      }).catch(() => {})
    },
    pollNewMessage() {
      listUnreadMessages({ pageNum: 1, pageSize: 10 }).then(res => {
        const rows = Array.isArray(res?.rows) ? res.rows : (Array.isArray(res?.data) ? res.data : [])
        const first = rows && rows.length ? rows[0] : null
        const firstId = first.messageId
        if (!firstId) {
          this.lastPolledFirstMessageId = null
          return
        }
        if (this.lastPolledFirstMessageId == null) {
          this.lastPolledFirstMessageId = firstId
          return
        }
        if (firstId > this.lastPolledFirstMessageId) {
          this.tableData = rows
          this.lastPolledFirstMessageId = firstId

          this.activeTab = 'unread'
          this.selectForm.pageNum = 1
          if (!this.visible) {
            this.visible = true
          }
        }
      }).catch(() => {})
    },
    onListScroll(e) {
      if (this.isLoadingList) return
      const el = e.target
      const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 10
      if (nearBottom && this.selectForm.pageNum < this.totalPage) {
        this.selectForm.pageNum++
        this.getList(true)
      }
    },
    repositionRight() {
      const w = document.documentElement.clientWidth || window.innerWidth || 1200
      this.panelLeft = Math.max(0, w - this.panelWidth - 20)
    },
    onDragStart(e) {
      if (e.button !== 0) return
      this.dragging = true
      this.dragOffsetX = e.clientX - this.panelLeft
      this.dragOffsetY = e.clientY - this.panelTop
      window.addEventListener('mousemove', this.onDragging)
      window.addEventListener('mouseup', this.onDragEnd)
    },
    viewportSize() {
      return {
        w: document.documentElement.clientWidth || window.innerWidth || 1200,
        h: document.documentElement.clientHeight || window.innerHeight || 800
      }
    },
    onDragging(e) {
      if (!this.dragging) return
      const { w: vw, h: vh } = this.viewportSize()
      const peek = 80
      const nextLeft = e.clientX - this.dragOffsetX
      const nextTop = e.clientY - this.dragOffsetY
      const minL = -Math.max(0, this.panelWidth - peek)
      const minT = -Math.max(0, this.panelHeight - peek)
      const maxL = vw - Math.min(peek, this.panelWidth)
      const maxT = vh - Math.min(peek, this.panelHeight)
      this.panelLeft = Math.min(Math.max(minL, nextLeft), maxL)
      this.panelTop = Math.min(Math.max(minT, nextTop), maxT)
    },
    onDragEnd() {
      this.dragging = false
      window.removeEventListener('mousemove', this.onDragging)
      window.removeEventListener('mouseup', this.onDragEnd)
      this.savePanelLayout()
    },
    onResizeStart(e, dir) {
      if (e.button !== 0) return
      this.resizing = true
      this.resizeDir = dir
      this.resizeOriginLeft = this.panelLeft
      this.resizeOriginTop = this.panelTop
      this.startWidth = this.panelWidth
      this.startHeight = this.panelHeight
      this.startX = e.clientX
      this.startY = e.clientY
      window.addEventListener('mousemove', this.onResizing)
      window.addEventListener('mouseup', this.onResizeEnd)
    },
    onResizing(e) {
      if (!this.resizing || !this.resizeDir) return
      const dx = e.clientX - this.startX
      const dy = e.clientY - this.startY
      const L0 = this.resizeOriginLeft
      const T0 = this.resizeOriginTop
      const W0 = this.startWidth
      const H0 = this.startHeight
      const R0 = L0 + W0
      const B0 = T0 + H0
      const { w: vw, h: vh } = this.viewportSize()

      let L = L0
      let T = T0
      let W = W0
      let H = H0
      const d = this.resizeDir

      if (d === 'e') {
        L = L0
        T = T0
        H = H0
        W = W0 + dx
      } else if (d === 's') {
        L = L0
        T = T0
        W = W0
        H = H0 + dy
      } else if (d === 'w') {
        T = T0
        H = H0
        W = W0 - dx
        L = R0 - W
        if (W < PANEL_MIN_W) {
          W = PANEL_MIN_W
          L = R0 - W
        }
      } else if (d === 'n') {
        L = L0
        W = W0
        H = H0 - dy
        T = B0 - H
        if (H < PANEL_MIN_H) {
          H = PANEL_MIN_H
          T = B0 - H
        }
      } else if (d === 'se') {
        L = L0
        T = T0
        W = W0 + dx
        H = H0 + dy
      } else if (d === 'sw') {
        T = T0
        W = W0 - dx
        L = R0 - W
        H = H0 + dy
        if (W < PANEL_MIN_W) {
          W = PANEL_MIN_W
          L = R0 - W
        }
      } else if (d === 'ne') {
        L = L0
        W = W0 + dx
        H = H0 - dy
        T = B0 - H
        if (H < PANEL_MIN_H) {
          H = PANEL_MIN_H
          T = B0 - H
        }
      } else if (d === 'nw') {
        W = W0 - dx
        L = R0 - W
        H = H0 - dy
        T = B0 - H
        if (W < PANEL_MIN_W) {
          W = PANEL_MIN_W
          L = R0 - W
        }
        if (H < PANEL_MIN_H) {
          H = PANEL_MIN_H
          T = B0 - H
        }
      } else {
        return
      }

      W = Math.max(PANEL_MIN_W, W)
      H = Math.max(PANEL_MIN_H, H)
      if (d === 'w' || d === 'sw' || d === 'nw') {
        L = R0 - W
      }
      if (d === 'n' || d === 'ne' || d === 'nw') {
        T = B0 - H
      }

      W = Math.max(PANEL_MIN_W, Math.min(W, Math.max(PANEL_MIN_W, vw - L)))
      H = Math.max(PANEL_MIN_H, Math.min(H, Math.max(PANEL_MIN_H, vh - T)))

      if (d === 'w' || d === 'sw' || d === 'nw') {
        L = R0 - W
      }
      if (d === 'n' || d === 'ne' || d === 'nw') {
        T = B0 - H
      }

      this.panelLeft = L
      this.panelTop = T
      this.panelWidth = W
      this.panelHeight = H
    },
    onResizeEnd() {
      this.resizing = false
      this.resizeDir = null
      window.removeEventListener('mousemove', this.onResizing)
      window.removeEventListener('mouseup', this.onResizeEnd)
      this.savePanelLayout()
    },
  },
};
</script>


<style scoped>
.bell-con {
  position: relative;
  width: 35px;
}

.notify-panel {
  position: fixed;
  z-index: 9999;
  background: #fff;
  box-shadow: 0 2px 12px rgba(0,0,0,0.1);
  border: 1px solid #ebeef5;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  min-width: 240px;
  min-height: 180px;
  box-sizing: border-box;
  overflow: hidden;
}
.notify-panel.is-dragging,
.notify-panel.is-resizing {
  user-select: none;
}
.notify-header {
  flex-shrink: 0;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  border-bottom: 1px solid #ebeef5;
  cursor: move;
}
.notify-header-title {
  flex: 1;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}
.notify-actions {
  cursor: default;
}
.notify-actions i {
  cursor: pointer;
  font-size: 16px;
}
.notify-body {
  flex: 1;
  min-height: 0;
  padding: 8px 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.notify-body-inner {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.notify-tabs {
  padding: 8px 12px;
  border-bottom: 1px solid #ebeef5;
  flex: none;
}
.message-list {
  padding: 8px 12px;
  overflow-y: auto;
  flex: 1;
  min-height: 0;
}
.message-item {
  padding: 12px;
  border-radius: 6px;
  background-color: #f4f5f9;
  border: none;
  margin-bottom: 10px;
  cursor: pointer;
  display: flex;
  align-items: flex-start;
}
.message-item:hover {
  background-color: #eef0f5;
}
.message-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #e60000;
  flex-shrink: 0;
  margin-top: 6px;
  margin-right: 8px;
}
.message-content-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.message-title {
  color: #333;
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 0;
  line-height: 1.2;
}
.message-desc {
  color: #999;
  font-size: 13px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.2;
}
.message-time {
  color: #999;
  font-size: 13px;
  line-height: 1.2;
}
.message-detail {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
  overflow: hidden;
}
.detail-title {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}
.detail-content {
  color: #606266;
  font-size: 13px;
  white-space: pre-wrap;
  overflow-y: auto;
  flex: 1;
  min-height: 0;
}
.detail-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
.notify-resize-handles {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
}
.notify-resize-handle {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
}
/* 边：中间条避开四角，便于点后侧、角 */
.notify-resize-n {
  top: 0;
  left: 12px;
  right: 12px;
  height: 6px;
  cursor: n-resize;
}
.notify-resize-s {
  bottom: 0;
  left: 12px;
  right: 12px;
  height: 6px;
  cursor: s-resize;
}
.notify-resize-w {
  left: 0;
  top: 12px;
  bottom: 12px;
  width: 6px;
  cursor: w-resize;
}
.notify-resize-e {
  right: 0;
  top: 12px;
  bottom: 12px;
  width: 6px;
  cursor: e-resize;
}
.notify-resize-nw {
  top: 0;
  left: 0;
  width: 12px;
  height: 12px;
  cursor: nw-resize;
}
.notify-resize-ne {
  top: 0;
  right: 0;
  width: 12px;
  height: 12px;
  cursor: ne-resize;
}
.notify-resize-sw {
  bottom: 0;
  left: 0;
  width: 12px;
  height: 12px;
  cursor: sw-resize;
}
.notify-resize-se {
  bottom: 0;
  right: 0;
  width: 12px;
  height: 12px;
  cursor: se-resize;
}

.pover-notify {
  padding-right: 10px;
}

.numFont {
  background: #ff4949;
  border-radius: 10px;
  position: absolute;
  left: 15%;
  color: #fff;
  line-height: 14px;
  padding: 2px 6px;
  font-size: 12px;
  cursor: pointer;
  display: inline-flex;
  align-items: flex-start;
}

.plus-icon {
  font-size: 10px;
  line-height: 1;
  margin-top: -2px;
  margin-left: 1px;
}

.cursor {
  position: relative;
  cursor: pointer;
  font-size: 20px;
  font-weight: bold;
  display: inline-block;
}

.iconPosition {
  max-height: 300px;
  overflow: auto;
}

.pover-info {
  margin-bottom: 8px;
  font-size: 11px;
}

.pover-con {
  margin-top: 5px;
  padding-right: 10px;
}

.pover-time {
  color: gray;
  font-size: 10px;
}

::-webkit-scrollbar {
  width: 7px;
  height: 10px;
}

::-webkit-scrollbar-thumb {
  background-color: #f0f0f5;
  border-radius: 32px;
}

.check {
  text-align: center;
  background: #fff;
  color: #1890ff;
  cursor: pointer;
  font-size: 13px;
  position: sticky;
  bottom: -8px;
}

.isRead {
  color: gray;
}

.empty-text {
  text-align: center;
  padding: 30px 0;
  color: #909399;
  font-size: 13px;
}
</style>
