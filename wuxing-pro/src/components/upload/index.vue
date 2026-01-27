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
          <span class="file-name">{{ fileName || (typeof imageUrl === 'object' && imageUrl.fileName ? imageUrl.fileName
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
    <!-- <el-dialog :visible.sync="dialogVisible" title="文件预览" :modal="false" :close-on-click-modal="true"
            :close-on-press-escape="true" custom-class="preview-dialog">
            <img v-if="isImageFile(imageUrl)" width="100%" :src="getFileUrl(dialogImageUrl)" alt="">
            <div v-else class="non-image-file">
                <p>文件名：{{ fileName || getFileName(imageUrl) }}</p>
                <p>类型：{{ getFileType(imageUrl) }}</p>
                <el-button type="primary" @click="downloadFile">下载文件</el-button>
            </div>
        </el-dialog> -->
  </div>
</template>
<script>
import { upload } from '@/api/tool/upload'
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
      dialogImageUrl: '',
      dialogVisible: false,
      disabled: false,
      fileName: '', // 保存原始文件名
      localImageUrl: null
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

    // 预览文件
    // handlePreview() {
    //     this.dialogImageUrl = this.getFileUrl(this.imageUrl);
    //     this.dialogVisible = true;
    // },

    // 下载文件
    // downloadFile() {
    //     // 创建一个临时链接来下载文件
    //     const link = document.createElement('a');
    //     link.href = this.getFileUrl(this.imageUrl);
    //     link.download = this.getFileName(this.imageUrl);
    //     document.body.appendChild(link);
    //     link.click();
    //     document.body.removeChild(link);
    // },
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

.file-display {
  /* padding: 10px;
    border: 1px solid #ebeef5;
    border-radius: 4px;
    background-color: #f8f9fa;*/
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

/* 预览对话框样式优化 */
.preview-dialog .el-dialog__body {
  padding: 0;
  overflow: hidden;
}

/* 优化图片预览体验 */
.preview-dialog img {
  display: block;
  max-height: 80vh;
  margin: 0 auto;
  object-fit: contain;
}
</style>
