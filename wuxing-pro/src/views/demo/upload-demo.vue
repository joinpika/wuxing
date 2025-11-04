<template>
  <div class="upload-demo">
    <h2>上传组件使用示例</h2>
    
    <el-card class="demo-card">
      <div slot="header">单文件上传</div>
      <custom-upload 
        v-model="singleFile" 
        :max-size="10"
        accept=".jpg,.jpeg,.png,.gif"
        @change="handleSingleChange"
        @success="handleSingleSuccess"
        @error="handleSingleError"
      />
      <div class="file-info" v-if="singleFile">
        <p>上传文件URL: {{ singleFile }}</p>
      </div>
    </el-card>
    
    <el-card class="demo-card">
      <div slot="header">多文件上传</div>
      <custom-upload 
        v-model="multipleFiles" 
        multiple
        :limit="5"
        :max-size="20"
        accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx"
        @change="handleMultipleChange"
        @success="handleMultipleSuccess"
        @error="handleMultipleError"
      />
      <div class="file-info" v-if="multipleFiles.length > 0">
        <p>上传文件列表:</p>
        <ul>
          <li v-for="(file, index) in multipleFiles" :key="index">
            {{ file }}
          </li>
        </ul>
      </div>
    </el-card>
    
    <el-card class="demo-card">
      <div slot="header">自定义上传</div>
      <custom-upload 
        v-model="customFile" 
        :custom-upload="customUploadFunction"
        :max-size="50"
        @change="handleCustomChange"
      />
    </el-card>
  </div>
</template>

<script>
import CustomUpload from '@/components/upload/upload.vue';

export default {
  name: 'UploadDemo',
  components: {
    CustomUpload
  },
  data() {
    return {
      singleFile: '',
      multipleFiles: [],
      customFile: ''
    };
  },
  methods: {
    handleSingleChange(value) {
      console.log('单文件变化:', value);
    },
    
    handleSingleSuccess(response, file) {
      console.log('单文件上传成功:', response, file);
    },
    
    handleSingleError(error, file) {
      console.log('单文件上传失败:', error, file);
    },
    
    handleMultipleChange(value) {
      console.log('多文件变化:', value);
    },
    
    handleMultipleSuccess(response, file) {
      console.log('多文件上传成功:', response, file);
    },
    
    handleMultipleError(error, file) {
      console.log('多文件上传失败:', error, file);
    },
    
    handleCustomChange(value) {
      console.log('自定义上传变化:', value);
    },
    
    // 自定义上传函数示例
    async customUploadFunction(file) {
      // 这里可以实现自定义的上传逻辑
      // 例如上传到不同的服务器或使用不同的API
      
      // 模拟异步上传
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            url: 'https://example.com/custom/' + file.name
          });
        }, 2000);
      });
    }
  }
};
</script>

<style scoped>
.upload-demo {
  padding: 20px;
}

.demo-card {
  margin-bottom: 20px;
}

.file-info {
  margin-top: 15px;
  padding: 10px;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.file-info ul {
  margin: 10px 0;
  padding-left: 20px;
}
</style>