<template>
  <div>
    <div
      v-show="visible"
      class="notify-panel"
      :style="{ top: panelTop + 'px', left: panelLeft + 'px', width: panelWidth + 'px' }"
    >
      <!-- <div class="notify-header" @mousedown="onDragStart">
        <span>消息</span>
        <div class="notify-actions">
          <i class="el-icon-close" @click="onClose" />
        </div>
      </div> -->
      <div class="notify-body">
        <div v-if="!detailMessage">
          <div class="notify-tabs">
            <el-tabs v-model="activeTab" @tab-click="onTabChange">
              <el-tab-pane label="未读消息" name="unread" />
              <el-tab-pane label="全部消息" name="all" />
            </el-tabs>
          </div>
          <div class="message-list" style="overflow-y: auto;" @scroll="onListScroll">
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
        <div v-else class="message-detail">
          <div class="detail-title">{{ detailMessage.title || '消息详情' }}</div>
          <div class="detail-content">{{ detailMessage.content || '-' }}</div>
          <div class="detail-actions">
            <el-button type="primary" :disabled="!detailMessage.routeUrl" @click="handleJump">跳转</el-button>
            <el-button @click="handleBackList">返回</el-button>
          </div>
        </div>
      </div>
      <div class="notify-resize" @mousedown="onResizeStart" />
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
      dragOffsetX: 0,
      dragOffsetY: 0,
      startWidth: 0,
      startHeight: 0,
      startX: 0,
      startY: 0
    };
  },
  created() {
    setTimeout(() => {
      this.getList();
    }, 1000);
    this.$nextTick(() => {
      this.repositionRight()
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
  },
  methods: {
    onClick() {
      this.visible = !this.visible;
      if (this.visible) {
        this.repositionRight()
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
          console.log(res,'=======res消息已读')
          if(res.code == 200){
             this.$set(item, '_isRead', true)
             this.$set(item, 'status', 1)
          } 
          this.getList()
        })
      } 
      this.$router.push({
        path:item.routeUrl ? item.routeUrl : ''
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
        } else {
          try {
            extra = JSON.parse(String(msgParams))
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
        console.log(firstId,'=======this.visible',this.lastPolledFirstMessageId)
        if (firstId !== this.lastPolledFirstMessageId) {
          this.tableData = rows
          this.lastPolledFirstMessageId = firstId
          
          this.activeTab = 'unread'
          this.selectForm.pageNum = 1
          if (!this.visible) {  
            this.visible = true
          }
          console.log(this.visible,'=======this.visible')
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
      this.dragging = true
      this.dragOffsetX = e.clientX - this.panelLeft
      this.dragOffsetY = e.clientY - this.panelTop
      window.addEventListener('mousemove', this.onDragging)
      window.addEventListener('mouseup', this.onDragEnd)
    },
    onDragging(e) {
      if (!this.dragging) return
      this.panelLeft = Math.max(0, e.clientX - this.dragOffsetX)
      this.panelTop = Math.max(0, e.clientY - this.dragOffsetY)
    },
    onDragEnd() {
      this.dragging = false
      window.removeEventListener('mousemove', this.onDragging)
      window.removeEventListener('mouseup', this.onDragEnd)
    },
    onResizeStart(e) {
      this.resizing = true
      this.startWidth = this.panelWidth
      this.startHeight = this.panelHeight
      this.startX = e.clientX
      this.startY = e.clientY
      window.addEventListener('mousemove', this.onResizing)
      window.addEventListener('mouseup', this.onResizeEnd)
    },
    onResizing(e) {
      if (!this.resizing) return
      const dx = e.clientX - this.startX
      const dy = e.clientY - this.startY
      this.panelWidth = Math.max(240, this.startWidth + dx)
      this.panelHeight = Math.max(180, this.startHeight + dy)
    },
    onResizeEnd() {
      this.resizing = false
      window.removeEventListener('mousemove', this.onResizing)
      window.removeEventListener('mouseup', this.onResizeEnd)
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
}
.notify-header {
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  border-bottom: 1px solid #ebeef5;
  cursor: move;
}
.notify-actions i {
  cursor: pointer;
  font-size: 16px;
}
.notify-body {
  flex: 1;
  padding: 8px 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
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
  max-height: 60vh;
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
  height: auto;
  max-height: 60vh;
  overflow-y: auto;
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
}
.detail-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
.notify-resize {
  position: absolute;
  width: 12px;
  height: 12px;
  right: 2px;
  bottom: 2px;
  cursor: se-resize;
  border-right: 2px solid #ccc;
  border-bottom: 2px solid #ccc;
  border-top-left-radius: 2px;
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
