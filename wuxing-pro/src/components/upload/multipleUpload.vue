<template>
  <div class="upload-container">
    <!-- 多文件上传区域 -->
    <div class="upload-button-wrapper">
      <div style="text-align: left; margin-bottom: 10px;">
        <el-upload ref="uploadImage" action="#" :http-request="httpRequest" :before-upload="beforeAvatarUpload"
          :before-remove="beforeRemove" :on-remove="onRemove" :auto-upload="false" multiple :on-change="onChange"
          :limit="limit" :file-list="fileList" accept="*">
          <div style="text-align: left;">
            <el-button size="small" icon="el-icon-upload" type="primary">选择文件</el-button>
          </div>
        </el-upload>
        <el-button size="small" type="success" @click="submitUpload" :disabled="!hasPendingFiles || uploading"
          :loading="uploading" style="margin-top:10px">
          <i class="el-icon-upload2"></i>
          {{ uploading ? '上传中...' : '开始上传' }}
        </el-button>
        <div class="el-upload__tip">
          单个文件大小不超过20M，最多可上传{{ limit }}个文件
        </div>
      </div>
    </div>

    <!-- 已上传文件的显示区域 -->
    <!-- <div v-if="fileList.length > 0" class="files-display">
      <div v-for="(file, index) in fileList" :key="index" class="file-item">
        <div class="file-info">

          <span class="file-name">{{ fileName || (typeof imageUrl === 'object' && imageUrl.fileName ? imageUrl.fileName : getFileName(imageUrl)) }}</span>
          <el-button-group>
            <el-button size="mini" type="text" @click="beforeRemove">
              <i class="el-icon-delete" />
            </el-button>
          </el-button-group>

          <i v-if="isImageFile(file.name)" class="el-icon-picture-outline mr-2" />
          <i v-else class="el-icon-document-outline mr-2" />
          <span class="file-name">{{ file.name || file }}</span>

          <el-button-group>
            <el-button size="mini" type="text" @click="handlePreview(file)">
              <i class="el-icon-view" />
            </el-button>
            <el-button size="mini" type="text" @click="confirmRemoveFile(index)">
              <i class="el-icon-delete" />
            </el-button>
          </el-button-group>
        </div>
      </div>
    </div> -->

    <!-- 预览对话框 -->
    <!-- <el-dialog :visible.sync="dialogVisible" title="文件预览">
      <img v-if="previewImageUrl" width="100%" :src="previewImageUrl" alt="">
      <div v-else-if="previewFileUrl" class="non-image-file">
        <p>文件名：{{ getFileName(previewFileUrl) }}</p>
        <p>类型：{{ getFileType(previewFileUrl) }}</p>
        <el-button type="primary" @click="downloadFile(previewFileUrl)">下载文件</el-button>
      </div>
    </el-dialog> -->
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
    }
  },
  data() {
    return {
      fileList: [],
      dialogVisible: false,
      previewImageUrl: '',
      previewFileUrl: '',
      uploading: false
    }
  },
  computed: {
    // 计算是否有待上传的文件
    hasPendingFiles() {
      return this.fileList.some(file => !file.url && file.status !== 'success' && file.raw)
    }
  },
  watch: {
    value: {
      handler(newVal) {
        if (newVal && Array.isArray(newVal)) {
          // this.fileList = newVal.map(file => ({
          //   name: this.getFileName(file.url || file),
          //   url: file.url || file
          // }))
          this.fileList = newVal.map(item => {
            // 如果本身就是对象且已有 url，直接用；否则把字符串当 url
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
  methods: {
    // 获取文件名
    getFileName(url) {
      if (!url) return ''
      const parts = url.split('/')
      return parts[parts.length - 1]
    },

    // 获取文件类型
    getFileType(url) {
      if (!url) return ''
      const parts = url.split('.')
      if (parts.length > 1) {
        return parts[parts.length - 1].toUpperCase()
      }
      return '未知类型'
    },

    // 判断是否为图片文件
    isImageFile(fileName) {
      if (!fileName) return false
      const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp']
      const extension = fileName.split('.').pop().toLowerCase()
      return imageExtensions.includes(extension)
    },

    // 预览文件
    handlePreview(file) {
      const fileUrl = file.url
      if (this.isImageFile(file.name)) {
        this.previewImageUrl = fileUrl
        this.previewFileUrl = ''
      } else {
        this.previewImageUrl = ''
        this.previewFileUrl = fileUrl
      }
      this.dialogVisible = true
    },

    // 下载文件
    downloadFile(url) {
      const link = document.createElement('a')
      link.href = url
      link.download = this.getFileName(url)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    },

    onChange(file, fileList) {
      this.fileList = fileList
      // 取消自动上传，改为手动点击上传按钮
    },

    // 批量上传入口
    submitUpload() {
      if (!this.$refs.uploadImage) return;
      const files = this.fileList.filter(f => !f.url && f.status !== 'success' && f.raw);
      if (!files.length) {
        this.$message.warning('请先选择未上传的文件');
        return;
      }
      this.batchUploadFiles(files);
    },

    // 批量上传实现
    async batchUploadFiles(fileObjects) {
      if (!fileObjects || !fileObjects.length) return;

      // 更新文件状态为上传中
      fileObjects.forEach(file => {
        file.status = 'uploading';
      });

      this.uploading = true;
      const formData = new FormData();
      const files = fileObjects.map(file => file.raw);

      // 批量添加所有文件到FormData
      files.forEach(file => {
        formData.append('files', file);
      });

      try {
        const result = await uploads(formData);
        if (result.code === 200 && Array.isArray(result.data)) {
          // result.data为后端返回的文件url数组
          // 更新已上传文件的状态
          fileObjects.forEach((file, idx) => {
            if (result.data[idx]) {
              file.url = result.data[idx];
              file.status = 'success';
            }
          });

          this.updateParentValue();
          this.$message.success(`成功上传 ${result.data.length} 个文件！`);
        } else {
          // 重置上传失败的文件状态
          fileObjects.forEach(file => {
            file.status = 'ready';
          });
          this.$message.error('上传失败: ' + (result.msg || '未知错误'));
        }
      } catch (error) {
        // 重置上传失败的文件状态
        fileObjects.forEach(file => {
          file.status = 'ready';
        });
        this.$message.error('上传异常: ' + (error.message || '网络错误'));
      } finally {
        this.uploading = false;
      }
    },

    // 自定义httpRequest实现
    httpRequest({ file }) {
      // 为保持兼容性，仍然允许单文件上传逻辑
      if (file && file.raw) {
        this.batchUploadFiles([{ raw: file.raw, name: file.name, status: 'ready' }]);
      }
    },

    // 上传前校验
    beforeAvatarUpload(file) {
      if (file.size >= 21943040) {
        this.$message.warning('文件大小不超过20M')
        return false
      }
      return true
    },

    // 文件移除前确认
    confirmRemoveFile(index) {
      this.$confirm('此操作将移除文件, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.fileList.splice(index, 1)
        this.updateParentValue()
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
    },

    // 文件移除时调用
    onRemove(file, fileList) {
      this.fileList = fileList
      this.updateParentValue()
    },

    // 用于el-upload组件的before-remove钩子
    beforeRemove(file, fileList) {
      // 这里返回true允许组件处理移除，具体的确认逻辑在confirmRemoveFile中
      return true
    },

    // 更新父组件的值
    updateParentValue() {
      const urls = this.fileList.map(file => file.url)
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

/* 确保按钮样式一致 */
.el-upload {
  display: inline-block;
}

/* 调整文件列表样式 */
.el-upload-list--text .el-upload-list__item {
  margin-top: 10px;
}
</style>
