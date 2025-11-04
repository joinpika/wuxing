<template>
    <div class="upload-container">
        <!-- 点击按钮上传样式 -->
        <div v-if="!imageUrl" class="upload-button-wrapper">
            <el-upload
                ref="uploadImage"
                action="#"
                :http-request="httpRequest"
                :before-upload="beforeAvatarUpload"
                :show-file-list="false"
                accept="*"
            >
                <el-button size="small" icon="el-icon-upload" type="primary">点击上传</el-button>
            </el-upload>
        </div>
        
        <!-- 已上传文件的显示区域 -->
        <div v-else class="file-display">
            <div class="file-info">
                <span class="file-name">{{ getFileName(imageUrl) }}</span>
                <el-button-group>
                    <el-button size="mini" type="text" @click="handlePreview">
                        <i class="el-icon-view"></i>
                    </el-button>
                    <el-button size="mini" type="text" @click="beforeRemove">
                        <i class="el-icon-delete"></i>
                    </el-button>
                </el-button-group>
            </div>
        </div>
        
        <!-- 预览对话框 -->
        <el-dialog :visible.sync="dialogVisible" title="文件预览">
            <img v-if="isImageFile(imageUrl)" width="100%" :src="dialogImageUrl" alt="">
            <div v-else class="non-image-file">
                <p>文件名：{{ getFileName(imageUrl) }}</p>
                <p>类型：{{ getFileType(imageUrl) }}</p>
                <el-button type="primary" @click="downloadFile">下载文件</el-button>
            </div>
        </el-dialog>
    </div>
</template>
<script>
import { upload } from '@/api/tool/upload';
// import { uploadSingle } from '@/api/bus/index.js';
export default {
    props: {
        value: {
            type: String,
            default: ''
        }
    },
    data() {
        return {
            dialogImageUrl: '',
            dialogVisible: false,
            disabled: false
        };
    },
    computed: {
        imageUrl: {
            get() {
                return this.value;
            },
            set(val) {
                this.$emit('input', val);
            }
        }
    },
    methods: {
        // 获取文件名
        getFileName(url) {
            if (!url) return '';
            const parts = url.split('/');
            return parts[parts.length - 1];
        },
        
        // 获取文件类型
        getFileType(url) {
            if (!url) return '';
            const parts = url.split('.');
            if (parts.length > 1) {
                return parts[parts.length - 1].toUpperCase();
            }
            return '未知类型';
        },
        
        // 判断是否为图片文件
        isImageFile(url) {
            if (!url) return false;
            const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'];
            const extension = url.split('.').pop().toLowerCase();
            return imageExtensions.includes(extension);
        },
        
        // 预览文件
        handlePreview() {
            this.dialogImageUrl = this.imageUrl;
            this.dialogVisible = true;
        },
        
        // 下载文件
        downloadFile() {
            const link = document.createElement('a');
            link.href = this.imageUrl;
            link.download = this.getFileName(this.imageUrl);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        },
        
        // 处理文件上传
        async httpRequest({ file }) {
            try {
                const result = await upload(file);
                // const result = await uploadSingle(file);
                if (result.code === 200) {
                    this.$message.success('上传成功！');
                    this.imageUrl = result.fileUrl;
                } else {
                    this.$message.error('上传失败!');
                }
            } catch (error) {
                // this.$message.error('上传出错');
                // console.error('上传错误:', error);
            }
        },
        
        // 上传前检查
        beforeAvatarUpload(file) {
            if (file.size >= 21943040) {
                this.$message.warning('文件大小不超过20M');
                return false;
            }
            return true;
        },
        
        // 移除文件
        onRemove() {
            this.imageUrl = '';
        },
        
        // 移除前确认
        beforeRemove() {
            this.$confirm('此操作将移除文件, 是否继续?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                this.imageUrl = '';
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
};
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
    max-width: 300px;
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

.el-upload {
    display: inline-block;
}
</style>