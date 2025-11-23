<template>
  <div class="image-uploader">
    <!-- 多图上传模式 -->
    <el-upload
      v-if="multiple"
      ref="uploadMultiple"
      action="#"
      :file-list="fileList"
      :limit="limit"
      :multiple="multiple"
      :http-request="httpRequest"
      :on-remove="handleRemove"
      :before-upload="beforeUpload"
      :on-change="handleChange"
      :class="{ 'hide-upload': shouldHideUpload }"
      :accept="accept"
      :disabled="disabled"
    >
      <!-- list-type="picture-card" -->

      <div slot="file" slot-scope="{ file }">
        <img class="el-upload-list__item-thumbnail" :src="file.url" alt="" />
        <span class="el-upload-list__item-actions">
          <span class="el-upload-list__item-preview" @click="handlePreview(file)">
            <i class="el-icon-zoom-in"></i>
          </span>
          <span class="el-upload-list__item-delete" @click="handleRemove(file)">
            <i class="el-icon-delete"></i>
          </span>
        </span>
      </div>
      <el-button slot="trigger" size="small" type="text" class="choose-font">
        选取文件
        <i class="el-icon-upload el-icon--right"></i>
      </el-button>
    </el-upload>

    <!-- 单图上传模式 -->
    <el-upload
      v-else
      ref="uploadSingle"
      action="#"
      list-type="picture-card"
      :file-list="fileList"
      :limit="1"
      :http-request="httpRequest"
      :on-remove="handleRemove"
      :before-upload="beforeUpload"
      :on-change="handleChange"
      :class="{ 'hide-upload': shouldHideUpload }"
      :accept="accept"
      :disabled="disabled"
    >
      <div slot="file" slot-scope="{ file }">
        <img class="el-upload-list__item-thumbnail" :src="file.url" alt="" />
        <span class="el-upload-list__item-actions">
          <span class="el-upload-list__item-preview" @click="handlePreview(file)">
            <i class="el-icon-zoom-in"></i>
          </span>
          <span class="el-upload-list__item-delete" @click="handleRemove(file)">
            <i class="el-icon-delete"></i>
          </span>
        </span>
      </div>
      <el-button slot="trigger" size="small" type="text" class="choose-font">
        选取文件
        <i class="el-icon-upload el-icon--right"></i>
      </el-button>
    </el-upload>

    <!-- 图片预览 -->
    <el-image v-show="false" style="width: 60%" :src="previewUrl" :preview-src-list="previewList" ref="preview"></el-image>
  </div>
</template>

<script>
import { uploads, uploadToXinYong } from '@/api/tool/upload';

export default {
  // name: 'ImageUploader',
  props: {
    // v-model 绑定的值
    value: {
      type: [String, Array],
      default: () => null,
    },
    // 是否多图上传
    multiple: {
      type: Boolean,
      default: false,
    },
    // 最大上传数量（多图时有效）
    limit: {
      type: Number,
      default: 9,
    },
    // 接受的文件类型
    accept: {
      type: String,
      default: 'image/jpg,image/jpeg,image/png',
    },
    // 最大文件大小（MB）
    maxSize: {
      type: Number,
      default: 10,
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      default: false,
    },
    // 上传接口标识，用于区分不同的上传接口
    uploadType: {
      type: String,
      default: 'default', // 'default' 表示使用默认上传接口，'xinyong' 表示使用 uploadToXinYong 接口
    },
  },
  data() {
    return {
      previewUrl: '',
      previewList: [],
    };
  },
  computed: {
    // 文件列表，用于el-upload组件
    fileList() {
      if (!this.value) return [];

      if (this.multiple) {
        // 多图模式 - value应该是数组
        return Array.isArray(this.value) ? this.value.map(url => ({ name: this.getFileName(url), url })) : [];
      } else {
        // 单图模式 - value应该是字符串
        return typeof this.value === 'string' && this.value ? [{ name: this.getFileName(this.value), url: this.value }] : [];
      }
    },
    // 是否隐藏上传按钮（达到上限时隐藏）
    shouldHideUpload() {
      if (this.multiple) {
        return this.fileList.length >= this.limit;
      } else {
        return this.fileList.length >= 1;
      }
    },
  },
  methods: {
    // 从URL中提取文件名
    getFileName(url) {
      return url ? url.split('/').pop() : 'image';
    },

    // 图片预览
    handlePreview(file) {
      this.previewUrl = file.url;
      this.previewList = [file.url];
      this.$nextTick(() => {
        this.$refs.preview.clickHandler();
      });
    },

    // 文件改变时的回调
    handleChange(file, fileList) {
      // 这里可以做一些处理，但实际的上传逻辑在httpRequest中
    },

    // 自定义上传方法
    async httpRequest({ file }) {
      try {
        // 根据uploadType参数决定调用哪个上传接口
        let result;
        if (this.uploadType === 'xinyong') {
          result = await uploadToXinYong(file);
        } else {
          result = await uploads(file);
        }

        if (result.code === 200) {
          this.$message.success('上传成功！');
          // 更新v-model的值
          if (this.multiple) {
            const newValue = Array.isArray(this.value) ? [...this.value] : [];
            if (this.uploadType === 'xinyong') {
              newValue.push(result.data);
            } else {
              newValue.push(result.data);
            }
            // newValue.push(result.url);
            this.$emit('input', newValue);
          } else {
            if (this.uploadType === 'xinyong') {
              // newValue.push(result.data);
              this.$emit('input', result.data);
            } else {
              // newValue.push(result.url);
              this.$emit('input', result.url);
            }
            // this.$emit('input', result.url);
          }
        } else {
          this.$message.error(result.message || '上传失败!');
        }
      } catch (error) {
        console.error('上传出错:', error);
        this.$message.error('上传出错，请重试!');
      }
    },

    // 上传前的校验
    beforeUpload(file) {
      const isAcceptType = this.accept.split(',').some(type => file.type === type.trim());
      const isLtMaxSize = file.size / 1024 / 1024 < this.maxSize;

      if (!isAcceptType) {
        this.$message.error(`只能上传 ${this.accept} 格式的图片!`);
        return false;
      }

      if (!isLtMaxSize) {
        this.$message.error(`图片大小不能超过 ${this.maxSize}MB!`);
        return false;
      }

      return true;
    },

    // 删除文件
    handleRemove(file) {
      this.$confirm('确定要删除这张图片吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          if (this.multiple) {
            // 多图模式 - 从数组中移除对应的URL
            const newValue = this.value.filter(url => url !== file.url);
            this.$emit('input', newValue);
          } else {
            // 单图模式 - 设置为null
            this.$emit('input', null);
          }

          this.$message.success('删除成功!');
        })
        .catch(() => {
          this.$message.info('已取消删除');
        });
    },

    // 清空所有已上传文件
    clearFiles() {
      if (this.multiple) {
        this.$refs.uploadMultiple && this.$refs.uploadMultiple.clearFiles();
      } else {
        this.$refs.uploadSingle && this.$refs.uploadSingle.clearFiles();
      }
      this.$emit('input', this.multiple ? [] : null);
    },

    // 手动触发上传（如果需要）
    submitUpload() {
      if (this.multiple) {
        this.$refs.uploadMultiple && this.$refs.uploadMultiple.submit();
      } else {
        this.$refs.uploadSingle && this.$refs.uploadSingle.submit();
      }
    },
  },
};
</script>

<style scoped>
.image-uploader {
  display: inline-block;
}

/* 隐藏上传按钮（当达到上限时） */
.hide-upload ::v-deep .el-upload--picture-card {
  display: none;
}

/* 图片卡片样式 */
/* ::v-deep .el-upload--picture-card {
    width: 100px !important;
    height: 100px !important;
    line-height: 100px !important;
  } */

/* 操作按钮样式 */

.choose-font {
  color: #409eff;
}
</style>
