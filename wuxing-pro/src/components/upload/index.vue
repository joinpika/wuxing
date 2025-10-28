<!-- <template>
  <div class="custom-upload">
    <el-upload
      class="upload-demo"
      :action="uploadUrl"
      :headers="uploadHeaders"
      :data="uploadData"
      :on-preview="handlePreview"
      :on-remove="handleRemove"
      :on-success="handleSuccess"
      :on-error="handleError"
      :on-progress="handleProgress"
      :before-upload="beforeUpload"
      :http-request="customUpload"
      :file-list="fileList"
      :auto-upload="autoUpload"
      :accept="accept"
      :multiple="multiple"
      :limit="limit"
      :on-exceed="handleExceed"
      :disabled="disabled"
      :show-file-list="showFileList"
    >
      <el-button 
        type="primary" 
        size="small" 
        :disabled="disabled"
        class="upload-button"
        :loading="uploading"
      >
        {{ uploading ? '上传中...' : '上传' }}
      </el-button>
      <div slot="tip" class="el-upload__tip">
        {{ tipText }}
      </div>
    </el-upload>
  </div>
</template>

<script>
import { uploadFile, deleteFile, batchUploadFiles, downloadFile } from '@/api/common'
import { getToken } from '@/utils/auth'

export default {
//   name: 'CustomUpload',
  props: {
    // 上传地址
    uploadUrl: {
      type: String,
      default: process.env.VUE_APP_BASE_API + '/common/upload'
    },
    // 文件列表
    value: {
      type: Array,
      default: () => []
    },
    // 是否自动上传
    autoUpload: {
      type: Boolean,
      default: true
    },
    // 接受的文件类型
    accept: {
      type: String,
      default: '.jpg,.jpeg,.png,.pdf'
    },
    // 是否支持多选
    multiple: {
      type: Boolean,
      default: true
    },
    // 最大上传数量
    limit: {
      type: Number,
      default: 10
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      default: false
    },
    // 提示文字
    tipText: {
      type: String,
      default: '支持上传jpg,jpeg,png,pdf'
    },
    // 文件大小限制（MB）
    maxSize: {
      type: Number,
      default: 10
    },
    // 是否显示文件列表
    showFileList: {
      type: Boolean,
      default: true
    },
    // 上传时附加的额外参数
    uploadData: {
      type: Object,
      default: () => ({})
    },
    // 业务类型（用于区分不同业务的文件上传）
    businessType: {
      type: String,
      default: 'common'
    }
  },
  data() {
    return {
      fileList: [],
      uploading: false
    }
  },
  computed: {
    // 上传请求头
    uploadHeaders() {
      return {
        'Authorization': 'Bearer ' + getToken(),
        'Content-Type': 'multipart/form-data'
      }
    }
  },
  watch: {
    value: {
      handler(val) {
        this.fileList = val || [];
      },
      immediate: true,
      deep: true
    },
    fileList: {
      handler(val) {
        this.$emit('input', val);
        this.$emit('change', val);
      },
      deep: true
    }
  },
  methods: {
    // 自定义上传方法
    async customUpload(options) {
      const { file, onProgress, onSuccess, onError } = options;
      
      try {
        this.uploading = true;
        
        // 创建FormData
        const formData = new FormData();
        formData.append('file', file);
        formData.append('businessType', this.businessType);
        
        // 添加额外参数
        Object.keys(this.uploadData).forEach(key => {
          formData.append(key, this.uploadData[key]);
        });
        
        // 调用上传接口
        const response = await uploadFile(formData, {
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            onProgress({ percent: percentCompleted });
          }
        });
        
        // 处理响应
        if (response.code === 200) {
          const fileInfo = {
            name: file.name,
            url: response.url,
            uid: file.uid,
            status: 'success',
            response: response
          };
          
          // 更新文件列表
          const newFileList = [...this.fileList, fileInfo];
          this.fileList = newFileList;
          
          onSuccess(response.data, file);
          this.$message.success('文件上传成功');
          this.$emit('success', response, file, newFileList);
        } else {
          throw new Error(response.msg || '上传失败');
        }
      } catch (error) {
        console.error('上传失败:', error);
        onError(error);
        this.$message.error(error.message || '文件上传失败');
        this.$emit('error', error, file);
      } finally {
        this.uploading = false;
      }
    },
    
    // 文件预览
    handlePreview(file) {
      console.log('预览文件:', file);
      this.$emit('preview', file);
      
      // 如果是图片，可以直接预览
      if (this.isImage(file)) {
        this.previewImage(file);
      } else {
        // 其他文件类型可以下载或打开
        this.downloadFile(file);
      }
    },
    
    // 文件删除
    handleRemove(file, fileList) {
      console.log('删除文件:', file);
      this.fileList = fileList;
      this.$emit('remove', file, fileList);
      
    //   // 如果需要调用删除接口
    //   if (file.response && file.response.fileId) {
    //     this.deleteFile(file.response.fileId);
    //   }
    },
    
    // 删除服务器文件
    async deleteFile(fileId) {
      try {
        const response = await deleteFile(fileId);
        if (response.code === 200) {
          console.log('删除服务器文件成功:', fileId);
        }
      } catch (error) {
        console.error('删除文件失败:', error);
        this.$message.error('删除文件失败');
      }
    },
    
    // 上传成功（兼容默认上传）
    handleSuccess(response, file, fileList) {
      console.log('上传成功:', response, file);
      this.fileList = fileList;
      this.$emit('success', response, file, fileList);
    //   if (!this.uploading) {
    //     this.$message.success('文件上传成功');
    //   }
    },
    
    // 上传失败（兼容默认上传）
    handleError(err, file, fileList) {
      console.error('上传失败:', err);
      this.$emit('error', err, file, fileList);
      if (!this.uploading) {
        this.$message.error('文件上传失败');
      }
    },
    
    // 上传进度
    handleProgress(event, file, fileList) {
      this.$emit('progress', event, file, fileList);
    },
    
    // 上传前校验
    beforeUpload(file) {
      console.log('上传前校验:', file);
      
      // 检查文件类型
      if (!this.checkFileType(file)) {
        this.$message.error(`不支持的文件类型，请上传 ${this.accept} 格式的文件`);
        return false;
      }
      
      // 检查文件大小
      if (!this.checkFileSize(file)) {
        this.$message.error(`文件大小不能超过 ${this.maxSize}MB`);
        return false;
      }
      
      this.$emit('before-upload', file);
      return true;
    },
    
    // 文件数量超出限制
    handleExceed(files, fileList) {
      this.$message.warning(`最多只能上传 ${this.limit} 个文件`);
      this.$emit('exceed', files, fileList);
    },
    
    // 检查文件类型
    checkFileType(file) {
      if (!this.accept) return true;
      
      const acceptTypes = this.accept.split(',').map(type => type.trim().toLowerCase());
      const fileName = file.name.toLowerCase();
      
      return acceptTypes.some(type => {
        if (type.startsWith('.')) {
          return fileName.endsWith(type);
        }
        return fileName.includes(type);
      });
    },
    
    // 检查文件大小
    checkFileSize(file) {
      const size = file.size / 1024 / 1024; // 转换为MB
      return size <= this.maxSize;
    },
    
    // 判断是否为图片
    isImage(file) {
      const imageTypes = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'];
      const fileName = file.name.toLowerCase();
      return imageTypes.some(type => fileName.endsWith(`.${type}`));
    },
    
    // 预览图片
    previewImage(file) {
      const url = file.url || file.response?.url || URL.createObjectURL(file.raw);
      
      // 创建图片预览对话框
      this.$alert(`<img src="${url}" style="width: 100%; max-width: 500px;">`, '图片预览', {
        dangerouslyUseHTMLString: true,
        showConfirmButton: false,
        showClose: true
      });
    },
    
    // 下载文件
    downloadFile(file) {
      const url = file.url || file.response?.url;
      if (url) {
        const link = document.createElement('a');
        link.href = url;
        link.download = file.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    },
    
    // 清空文件列表
    clearFiles() {
      this.fileList = [];
      this.$refs.upload && this.$refs.upload.clearFiles();
    },
    
    // 手动上传
    submit() {
      this.$refs.upload && this.$refs.upload.submit();
    },
    
    // 获取文件列表
    getFileList() {
      return this.fileList;
    },
    
    // 设置文件列表
    setFileList(fileList) {
      this.fileList = fileList;
    },
    
    // 批量上传
    async batchUpload(files) {
      try {
        this.uploading = true;
        const response = await batchUploadFiles(files, this.businessType);
        
        if (response.code === 200) {
          const newFileList = response.data.map(item => ({
            name: item.originalName,
            url: item.url,
            uid: Date.now() + Math.random(),
            status: 'success',
            response: item
          }));
          
          this.fileList = [...this.fileList, ...newFileList];
          this.$message.success('批量上传成功');
          this.$emit('batch-success', response.data, newFileList);
        }
      } catch (error) {
        console.error('批量上传失败:', error);
        this.$message.error('批量上传失败');
        this.$emit('batch-error', error);
      } finally {
        this.uploading = false;
      }
    },
    
    // 下载文件
    async downloadFileById(fileId, fileName) {
      try {
        const response = await downloadFile(fileId, fileName);
        const blob = new Blob([response]);
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error('下载文件失败:', error);
        this.$message.error('下载文件失败');
      }
    }
  }
}
</script>

<style scoped>
.custom-upload {
  display: inline-block;
}

.upload-demo {
  display: inline-block;
}

.upload-button {
  background-color: #409EFF;
  border-color: #409EFF;
  color: white;
  padding: 8px 16px;
  font-size: 14px;
  border-radius: 4px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.3s;
}

.upload-button:hover:not(:disabled) {
  background-color: #66b1ff;
  border-color: #66b1ff;
}

.upload-button:disabled {
  background-color: #c0c4cc;
  border-color: #c0c4cc;
  cursor: not-allowed;
}

.el-upload__tip {
  color: #999;
  font-size: 12px;
  margin-top: 5px;
  margin-left: 0;
  line-height: 1.4;
}

/* 隐藏默认的上传区域样式 */
.upload-demo .el-upload {
  display: inline-block;
}

.upload-demo .el-upload-dragger {
  display: none;
}

/* 文件列表样式 */
.upload-demo .el-upload-list {
  margin-top: 10px;
}

.upload-demo .el-upload-list__item {
  transition: all 0.5s cubic-bezier(0.55, 0, 0.1, 1);
  font-size: 14px;
  color: #606266;
  line-height: 1.8;
  margin-top: 5px;
  position: relative;
  box-sizing: border-box;
  border-radius: 4px;
  width: 100%;
}

.upload-demo .el-upload-list__item:hover {
  background-color: #f5f7fa;
}

.upload-demo .el-upload-list__item.is-success .el-upload-list__item-status-label {
  color: #67c23a;
}

.upload-demo .el-upload-list__item.is-success:focus:not(:hover) .el-icon-close-tip {
  opacity: 0;
}

.upload-demo .el-upload-list__item.is-success:not(.focusing):focus .el-icon-close-tip {
  opacity: 0;
}

.upload-demo .el-upload-list__item:hover .el-upload-list__item-delete {
  opacity: 1;
}
</style> -->
<template>
    <div class="freePic">
        <el-upload v-model="imageUrl" ref="uploadImage" action="#" list-type="picture-card" :file-list="fileList" :limit="1"
            :http-request="httpRequest" :on-remove="onRemove" :before-upload="beforeAvatarUpload"
            :before-remove="beforeRemove" :on-change="handleUpload" :class="{ hide: imageUrl&&imageUrl.length }">
            <i slot="default" class="el-icon-plus"></i>
            <div slot="file" slot-scope="{file}">
                <img class="el-upload-list__item-thumbnail" :src="imageUrl" alt="">
                <span class="el-upload-list__item-actions">
                    <span class="el-upload-list__item-preview" @click="handlePictureCardPreview(file)">
                        <i class="el-icon-zoom-in"></i>
                    </span>
                    <span class="el-upload-list__item-delete" @click="beforeRemove(file)">
                        <i class="el-icon-delete"></i>
                    </span>
                </span>
            </div>
        </el-upload>
        <el-dialog :visible.sync="dialogVisible">
            <img width="100%" :src="dialogImageUrl" alt="">
        </el-dialog>
    </div>
</template>
<script>
import { upload } from '@/api/tool/upload';
export default {
    props: {
        value: {
            type: String,
        }
    },
    data() {
        return {
            dialogImageUrl: '',
            dialogVisible: false,
            disabled: false,
        };
    },
    computed: {
        fileList() {
            if (!this.imageUrl) {
                return [];
            }
            return [{
                name: this.imageUrl.split('/').pop(),
                url: this.imageUrl
            }];
        },
        imageUrl: {
            get() {
                return this.value;
            },
            set(v) {
                this.$emit('input', v);
            }
        }
    },
    methods: {
        handleUpload(data) {
        },
        handlePictureCardPreview(file) {
            this.dialogImageUrl = file.url;
            this.dialogVisible = true;
        },
        async httpRequest({ file }) {
            const result = await upload(file);
            console.log('🚀565656 |', result);
            if (result.code == 200) {
                this.$message.success('上传成功！');
            } else {
                this.$message.error('上传失败!');
            }
            this.imageUrl = result.url;
        },
        beforeAvatarUpload(file) {
            if (file.size >= 21943040) {
                this.$message.warning('文件大小不超过20M');
                return false;
            }
        },
        onRemove() {
            this.imageUrl = undefined;
        },
        beforeRemove(file, fileList) {
            this.$confirm('此操作将移除图片, 是否继续?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                this.imageUrl = undefined;
                this.$message({
                    type: 'success',
                    message: '删除成功!'
                });
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消删除'
                });
            });
        }
    }

}

</script>
<style>
.hide .el-upload--picture-card {
    display: none !important;
}
</style>