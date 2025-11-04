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