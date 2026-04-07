<template>
  <div class="upload-container">
    <div style="text-align: left;">
      <!-- 点击按钮上传样式 -->
      <div class="upload-button-wrapper">
        <el-upload
          ref="uploadImage"
          action="#"
          :http-request="httpRequest"
          :before-upload="beforeAvatarUpload"
          :show-file-list="false"
          :accept="formattedAccept"
        >
          <el-button size="small" icon="el-icon-upload" type="primary">点击上传</el-button>
        </el-upload>
      </div>

      <!-- 已上传文件的显示区域 -->
      <div v-if="getFileUrl(imageUrl)" class="file-display">
        <div class="file-info">
          <span class="file-name file-preview-link" @click="handlePreview">{{ fileName || (typeof imageUrl === 'object' && imageUrl.fileName ? imageUrl.fileName
            : getFileName(imageUrl)) }}</span>
          <el-button-group>
            <el-button size="mini" type="text" @click="beforeRemove">
              <i class="el-icon-delete" />
            </el-button>
          </el-button-group>
        </div>
      </div>
    </div>

    <!-- 预览对话框 -->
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
          <el-button size="small" @click="openInNewTab(previewRawUrl || previewFileUrl)">新窗口打开</el-button>
          <el-button size="small" type="primary" @click="downloadFile(previewRawUrl || previewFileUrl)">下载</el-button>
        </div>
      </div>
      <div v-else class="preview-wrapper">暂无可预览内容</div>
    </el-dialog>
  </div>
</template>
<script>
import { upload } from '@/api/tool/upload'
import { previewFileWithKKFileView } from '@/utils/filePreview.js'
export default {
  props: {
    value: {
      type: [String, Object]
    },
    accept: {
      type: [String, Array],
      // default: () => ['.jpg', '.jpeg', '.png', '.pdf', '.doc', '.docx', '.xls', '.xlsx']
      default: () => []
    }
  },
  data() {
    return {
      dialogVisible: false,
      disabled: false,
      fileName: '', // 保存原始文件名
      localImageUrl: null,
      previewImageUrl: '',
      previewFileUrl: '',
      previewRawUrl: '',
      imageScale: 1,
      imageOffsetX: 0,
      imageOffsetY: 0,
      isDragging: false,
      dragStartX: 0,
      dragStartY: 0
    }
  },
  computed: {
    imageUrl: {
      get() {
        return this.localImageUrl || this.value
      },
      set(val) {
        this.localImageUrl = val
        this.$emit('input', val)
      }
    },
    formattedAccept() {
      if (typeof this.accept === 'string') {
        return this.accept
      }
      if (Array.isArray(this.accept)) {
        return this.accept.join(',')
      }
      return ''
    }
  },
  // 添加监听器，当value变化时重置fileName
  watch: {
    value: {
      handler(newVal) {
        // 简化逻辑：只要value变化，就重置内部状态
        this.fileName = ''
        // 如果value为空，同时重置localImageUrl
        if (!newVal) {
          this.localImageUrl = null
        }
      },
      immediate: true
    }
  },
  created() {
    console.log(this.value, '==========va8888lue')
  },
  methods: {
    // 获取文件URL
    getFileUrl(data) {
      if (!data) return ''
      // 如果是对象，返回fileUrl属性；如果是字符串，直接返回
      return typeof data === 'object' && data.fileUrl ? data.fileUrl : data
    },

    // 获取文件名
    getFileName(url) {
      const fileUrl = this.getFileUrl(url)
      if (!fileUrl) return ''
      const parts = fileUrl.split('/')
      return parts[parts.length - 1]
    },

    // 获取文件类型
    getFileType(url) {
      const fileUrl = this.getFileUrl(url)
      if (!fileUrl) return ''
      const parts = fileUrl.split('.')
      if (parts.length > 1) {
        return parts[parts.length - 1].toUpperCase()
      }
      return '未知类型'
    },

    // 判断是否为图片文件
    isImageFile(url) {
      const fileUrl = this.getFileUrl(url)
      if (!fileUrl) return false
      const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp']
      const extension = fileUrl.split('.').pop().toLowerCase()
      return imageExtensions.includes(extension)
    },

    isOfficeFile(url) {
      const fileUrl = this.getFileUrl(url)
      if (!fileUrl) return false
      const officeExtensions = ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx']
      const extension = fileUrl.split('.').pop().toLowerCase()
      return officeExtensions.includes(extension)
    },

    getPreviewUrl(fileUrl) {
      if (!fileUrl) return ''
      if (this.isOfficeFile(fileUrl)) {
        return `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(fileUrl)}`
      }
      return fileUrl
    },

    handlePreview() {
      const fileUrl = this.getFileUrl(this.imageUrl)
      if (!fileUrl) return
      this.previewRawUrl = fileUrl
      if (this.isImageFile(fileUrl)) {
        this.previewImageUrl = fileUrl
        this.previewFileUrl = ''
        this.imageScale = 1
        this.imageOffsetX = 0
        this.imageOffsetY = 0
      } else if (this.isOfficeFile(fileUrl)) {
        previewFileWithKKFileView(fileUrl)
        return
      } else {
        this.previewImageUrl = ''
        this.previewFileUrl = this.getPreviewUrl(fileUrl)
      }
      this.dialogVisible = true
    },

    downloadFile(url) {
      const link = document.createElement('a')
      link.href = url
      link.download = this.getFileName(url)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    },

    openInNewTab(url) {
      if (!url) return
      window.open(url, '_blank')
    },

    onImageWheel(e) {
      if (e.deltaY < 0) {
        this.imageScale = Math.min(5, Number((this.imageScale + 0.2).toFixed(2)))
      } else {
        this.imageScale = Math.max(0.2, Number((this.imageScale - 0.2).toFixed(2)))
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
    async httpRequest({ file }) {
      try {
        const result = await upload(file)
        if (result.code === 200 && result.data) {
          console.log(result.data, '==========r9999', file)
          this.$message.success('上传成功！')
          // 保存原始文件名
          this.fileName = file.name
          // 将完整的result.data对象赋值给imageUrl
          this.imageUrl = result.data
          console.log(this.imageUrl, '==========lplplp', result.data)
          /* === 关键：通知父组件 === */
          this.$emit('success', result.data)
        } else {
          this.$message.error('上传失败: ' + (result.msg || '未知错误'))
          this.fileName = ''
        }
      } catch (error) {
        this.$message.error('上传失败: ' + error.message)
        this.fileName = ''
      }
    },
    beforeAvatarUpload(file) {
      if (file.size >= 21943040) {
        this.$message.warning('文件大小不超过20M')
        return false
      }
      // 文件类型验证
      const allowedExtensions = this.getAllowedExtensions()
      const fileExtension = file.name.split('.').pop().toLowerCase()

      // 检查文件扩展名是否在允许的列表中
      if (allowedExtensions.length > 0) {
        const isValid = allowedExtensions.some(ext =>
          ext.startsWith('.') ? ext.toLowerCase() === `.${fileExtension}` : ext.toLowerCase() === fileExtension
        )

        if (!isValid) {
          const allowedExtText = allowedExtensions.join('、')
          this.$message.warning(`只允许上传以下格式的文件：${allowedExtText}`)
          return false
        }
      }
      return true
    },
    // 获取允许的文件扩展名列表
    getAllowedExtensions() {
      if (typeof this.accept === 'string') {
        return this.accept.split(',').map(ext => ext.trim())
      }
      if (Array.isArray(this.accept)) {
        return this.accept
      }
      return []
    },
    onRemove() {
      this.imageUrl = undefined
    },
    beforeRemove() {
      this.$confirm('此操作将移除文件, 是否继续?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.imageUrl = undefined
        this.localImageUrl = null // 确保重置localImageUrl
        this.fileName = '' // 清除文件名
        this.$message({
          type: 'success',
          message: '删除成功!'
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    }
  }

}

</script>
<style scoped>
.upload-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.upload-button-wrapper {
  display: inline-block;
}

.file-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.file-name {
  max-width: 230px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #606266;
  margin-right: 10px;
}

.file-preview-link {
  cursor: pointer;
}

.file-preview-link:hover {
  color: #409eff;
  text-decoration: underline;
}

.non-image-file {
  text-align: center;
  padding: 20px;
}

.non-image-file p {
  margin: 10px 0;
  color: #606266;
}

/* 确保按钮样式一致 */
.el-upload {
  display: inline-block;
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
</style>
