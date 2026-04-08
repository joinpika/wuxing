<template>
  <div class="upload-container">
    <!-- 多文件上传区域 -->
    <div class="upload-button-wrapper">
      <div style="text-align: left; margin-bottom: 10px;">
        <el-upload
          ref="uploadImage"
          action="#"
          :http-request="httpRequest"
          :before-upload="beforeAvatarUpload"
          :before-remove="confirmRemoveFile"
          :on-preview="handlePreview"
          :on-remove="onRemove"
          :auto-upload="false"
          multiple
          :file-list="fileList"
          :on-change="handleFileChange"
          :on-exceed="handleExceed"
          :disabled="disabled"
          :accept="accept"
          :limit="limit"
          drag
          @drop.native.prevent.stop="handleDropUpload"
          @dragover.native.prevent
          @dragenter.native.prevent
        >
          <i class="el-icon-upload"></i>
          <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
        </el-upload>
        <div class="el-upload__tip">
          单个文件大小不超过{{ maxSize }}M，最多可上传{{ limit }}个文件
          <template v-if="accept && accept !== '*'">，支持格式：{{ accept }}</template>
        </div>
      </div>
    </div>

    <!-- 预览弹窗：图片直接预览；非图片用 iframe（如 pdf） -->
    <el-dialog title="附件预览" :visible.sync="dialogVisible" width="80%" append-to-body>
      <div v-if="previewImageUrl" class="preview-wrapper">
        <div
          class="image-preview-panel"
          @wheel.prevent="onImageWheel"
          @mousedown.prevent="startDrag"
          @mousemove.prevent="onDrag"
          @mouseup="stopDrag"
          @mouseleave="stopDrag"
        >
          <img
            :src="previewImageUrl"
            alt="preview"
            :style="{ transform: `translate(${imageOffsetX}px, ${imageOffsetY}px) scale(${imageScale})` }"
            class="preview-image"
          />
        </div>
      </div>
      <div v-else-if="previewFileUrl" class="preview-wrapper">
        <iframe :src="previewFileUrl" frameborder="0" style="width: 100%; height: 70vh;"></iframe>
        <div style="margin-top: 12px; text-align: right;">
          <el-button size="small" @click="openInNewTab(previewFileUrl)">新窗口打开</el-button>
          <el-button size="small" type="primary" @click="downloadFile(previewFileUrl)">下载</el-button>
        </div>
      </div>
      <div v-else class="preview-wrapper">暂无可预览内容</div>
    </el-dialog>
  </div>
</template>
<script>
import { uploads } from '@/api/tool/upload'
export default {
  props: {
    value: {
      type: Array,
      default: () => []
    },
    limit: {
      type: Number,
      default: 10
    },
    accept: {
      type: String,
      default: '*'
    },
    maxSize: {
      type: Number,
      default: 20 // 单位 MB
    },
    disabled: { type: Boolean, default: false }
  },
  data() {
    return {
      fileList: [],
      dialogVisible: false,
      previewImageUrl: '',
      previewFileUrl: '',
      imageScale: 1,
      imageOffsetX: 0,
      imageOffsetY: 0,
      isDragging: false,
      dragStartX: 0,
      dragStartY: 0,
      uploading: false,
      // 标记是否正在上传过程中
      isUploading: false,
      // 存储待上传的文件队列
      pendingFiles: [],
      uploadTimer: null
    }
  },
  computed: {
    hasPendingFiles() {
      return this.fileList.some(file => file.status === 'ready' && file.raw)
    }
  },
  watch: {
    value: {
      handler(newVal) {
        if (newVal && Array.isArray(newVal)) {
          this.fileList = newVal.map(item => {
            const url = typeof item === 'string' ? item : (item?.name || '')
            return {
              name: this.getFileName(url),
              url
            }
          })
        }
      },
      immediate: true
    }
  },
  beforeDestroy() {
    if (this.uploadTimer) {
      clearTimeout(this.uploadTimer)
      this.uploadTimer = null
    }
  },
  methods: {
    getFileName(url) {
      if (!url) return ''
      const parts = url.split('/')
      return parts[parts.length - 1]
    },

    getFileType(url) {
      if (!url) return ''
      const parts = url.split('.')
      if (parts.length > 1) {
        return parts[parts.length - 1].toUpperCase()
      }
      return '未知类型'
    },

    isImageFile(fileName) {
      if (!fileName) return false
      const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp']
      const extension = fileName.split('.').pop().toLowerCase()
      return imageExtensions.includes(extension)
    },

    handleExceed(files, fileList) {
      this.$message.warning(`当前限制选择 ${this.limit} 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`)
    },

    handlePreview(file) {
      const fileUrl = file.url
      if (this.isImageFile(file.name)) {
        this.previewImageUrl = fileUrl
        this.previewFileUrl = ''
        this.imageScale = 1
        this.imageOffsetX = 0
        this.imageOffsetY = 0
      } else {
        this.previewImageUrl = ''
        this.previewFileUrl = fileUrl
      }
      this.dialogVisible = true
    },

    zoomIn() {
      this.imageScale = Math.min(5, Number((this.imageScale + 0.2).toFixed(2)))
    },

    zoomOut() {
      this.imageScale = Math.max(0.2, Number((this.imageScale - 0.2).toFixed(2)))
    },

    resetZoom() {
      this.imageScale = 1
      this.imageOffsetX = 0
      this.imageOffsetY = 0
    },

    onImageWheel(e) {
      if (e.deltaY < 0) {
        this.zoomIn()
      } else {
        this.zoomOut()
      }
    },

    startDrag(e) {
      if (!this.previewImageUrl) return
      this.isDragging = true
      this.dragStartX = e.clientX
      this.dragStartY = e.clientY
    },

    onDrag(e) {
      if (!this.isDragging) return
      const deltaX = e.clientX - this.dragStartX
      const deltaY = e.clientY - this.dragStartY
      this.imageOffsetX += deltaX
      this.imageOffsetY += deltaY
      this.dragStartX = e.clientX
      this.dragStartY = e.clientY
    },

    stopDrag() {
      this.isDragging = false
    },

    downloadFile(url) {
      const link = document.createElement('a')
      link.href = url
      link.download = this.getFileName(url)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    },

    // 处理文件选择，收集所有文件后自动批量上传
    handleFileChange(file, fileList) {
      if (file.status === 'ready' && file.name.length > 100) {
        this.$message.error(`文件名 "${file.name}" 长度超过 100 个字符，无法上传`)
        const index = fileList.findIndex(f => f.uid === file.uid)
        if (index !== -1) {
          fileList.splice(index, 1)
        }
        this.fileList = fileList
        return
      }

      this.fileList = fileList

      // 收集所有新选择的待上传文件
      if (file.status === 'ready' && file.raw) {
        // 检查是否有正在进行的上传，如果没有，则触发上传
        if (!this.isUploading) {
          // 收集所有状态为ready的文件
          const readyFiles = this.fileList.filter(f => f.status === 'ready' && f.raw)
          if (readyFiles.length > 0) {
            // 延迟一小段时间确保所有文件都被添加到列表中
            this.scheduleBatchUpload()
          }
        }
      }
    },

    // 延迟触发批量上传，等待多文件一次性加入列表
    scheduleBatchUpload() {
      if (this.uploadTimer) {
        clearTimeout(this.uploadTimer)
      }
      this.uploadTimer = setTimeout(() => {
        this.uploadTimer = null
        this.performBatchUpload()
      }, 100)
    },

    getFileSignature(file) {
      if (!file) return ''
      return [file.name, file.size, file.lastModified].join('_')
    },

    handleDropUpload(event) {
      if (this.disabled) return
      const droppedFiles = Array.from((event.dataTransfer && event.dataTransfer.files) || [])
      if (!droppedFiles.length) return

      const existingSignatures = new Set(
        this.fileList
          .filter(file => file.raw)
          .map(file => this.getFileSignature(file.raw))
      )
      const files = droppedFiles.filter(file => !existingSignatures.has(this.getFileSignature(file)))
      if (!files.length) {
        this.scheduleBatchUpload()
        return
      }

      const remaining = this.limit - this.fileList.length
      if (remaining <= 0 || files.length > remaining) {
        this.handleExceed(files, this.fileList)
      }

      const filesToAdd = files.slice(0, Math.max(remaining, 0)).filter(file => this.beforeAvatarUpload(file) !== false)
      if (!filesToAdd.length) return

      const now = Date.now()
      const uploadFiles = filesToAdd.map((file, index) => {
        const uid = file.uid || now + index
        file.uid = uid
        return {
          name: file.name,
          size: file.size,
          status: 'ready',
          uid,
          raw: file
        }
      })

      this.fileList = this.fileList.concat(uploadFiles)
      this.scheduleBatchUpload()
    },

    async performBatchUpload() {
      if (this.isUploading) return

      // 收集所有待上传的文件
      const filesToUpload = this.fileList.filter(file => file.status === 'ready' && file.raw)

      if (filesToUpload.length === 0) return

      this.isUploading = true
      this.uploading = true

      // 更新所有待上传文件的状态为上传中
      filesToUpload.forEach(file => {
        const index = this.fileList.findIndex(f => f.uid === file.uid)
        if (index !== -1) {
          this.$set(this.fileList, index, { ...this.fileList[index], status: 'uploading' })
        }
      })

      // 创建FormData并添加所有文件
      const formData = new FormData()
      filesToUpload.forEach(file => {
        formData.append('files', file.raw)
      })

      try {
        // 调用上传接口
        const result = await uploads(formData)

        if (result.code === 200 && Array.isArray(result.data)) {
          // 更新已上传文件的状态和URL
          filesToUpload.forEach((file, idx) => {
            if (result.data[idx]) {
              const index = this.fileList.findIndex(f => f.uid === file.uid)
              if (index !== -1) {
                this.$set(this.fileList, index, {
                  ...this.fileList[index],
                  url: result.data[idx],
                  status: 'success'
                })
              }
            }
          })

          this.updateParentValue()
          this.$message.success(`成功上传 ${result.data.length} 个文件！`)
        } else {
          // 重置上传失败的文件状态
          filesToUpload.forEach(file => {
            const index = this.fileList.findIndex(f => f.uid === file.uid)
            if (index !== -1) {
              this.$set(this.fileList, index, { ...this.fileList[index], status: 'ready' })
            }
          })
          this.$message.error('上传失败: ' + (result.msg || '未知错误'))
        }
      } catch (error) {
        // 重置上传失败的文件状态
        filesToUpload.forEach(file => {
          const index = this.fileList.findIndex(f => f.uid === file.uid)
          if (index !== -1) {
            this.$set(this.fileList, index, { ...this.fileList[index], status: 'ready' })
          }
        })
        this.$message.error('上传异常: ' + (error.message || '网络错误'))
      } finally {
        this.isUploading = false
        this.uploading = false

        // 检查是否还有其他待上传文件
        const remainingFiles = this.fileList.filter(f => f.status === 'ready' && f.raw)
        if (remainingFiles.length > 0) {
          // 如果还有待上传文件，继续上传
          this.performBatchUpload()
        }
      }
    },

    // 兼容原有的httpRequest
    httpRequest({ file }) {
      // 这个方法会在el-upload组件内部调用，但我们主要通过handleFileChange控制上传
      // 这里可以保留作为兼容，但不做实际处理
    },

    beforeAvatarUpload(file) {
      const maxBytes = this.maxSize * 1024 * 1024
      if (file.size >= maxBytes) {
        this.$message.warning(`文件大小不超过${this.maxSize}M`)
        return false
      }
      return true
    },

    confirmRemoveFile(file, fileList) {
      return new Promise((resolve, reject) => {
        this.$confirm('此操作将移除文件, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          resolve(true)
        }).catch(() => {
          reject(false)
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
      })
    },

    onRemove(file, fileList) {
      this.fileList = fileList
      this.updateParentValue()
    },

    updateParentValue() {
      const urls = this.fileList.filter(file => file.url).map(file => file.url)
      this.$emit('input', urls)
      this.$emit('change', urls)
    }
  }
}
</script>
<style scoped>
.upload-container {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.upload-button-wrapper {
  display: inline-block;
}

.files-display {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.file-item {
  padding: 10px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background-color: #f8f9fa;
}

.file-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.file-name {
  max-width: 400px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #606266;
}

.non-image-file {
  text-align: center;
  padding: 20px;
}

.non-image-file p {
  margin: 10px 0;
  color: #606266;
}

.mr-2 {
  margin-right: 8px;
}

.el-upload {
  display: inline-block;
}

.el-upload-list--text .el-upload-list__item {
  margin-top: 10px;
}

.image-preview-panel {
  width: 100%;
  height: 70vh;
  overflow: auto;
  background: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  user-select: none;
}

.preview-image {
  max-width: 100%;
  transform-origin: center center;
  transition: transform 0.1s ease;
}

.image-preview-panel:active {
  cursor: grabbing;
}

/* 调整拖拽上传区域大小 */
::v-deep .el-upload-dragger {
  width: 260px;
  height: 100px !important;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

::v-deep .el-upload-dragger .el-icon-upload {
  margin: 0;
  font-size: 40px;
  line-height: 50px;
}

::v-deep .el-upload-dragger .el-upload__text {
  margin-top: 5px;
  font-size: 13px;
  line-height: 20px;
}
</style>
