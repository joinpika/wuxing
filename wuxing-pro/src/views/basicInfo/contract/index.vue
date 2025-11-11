<template>
    <div class="container">
        <!-- 搜索区域 -->
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWith">
                <el-form-item label="模板名称：">
                    <el-input v-model="searchForm.templateName" placeholder="请输入" class="form-input" />
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary" @click="getList" v-preventReClick>搜索</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 操作按钮区域 -->
        <div class="form-function">
            <el-button type="primary" @click="handleAdd" class="form-btn">新增</el-button>
        </div>

        <!-- 产品信息表格 -->
        <div class="form-table">
            <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column prop="templateName" label="模板名称" align="center"></el-table-column>
                <el-table-column prop="category" label="分类" align="center">
                    <template slot-scope="scope">
                        <span v-if="scope.row.category === 1">合同模板</span>
                        <span v-else-if="scope.row.category === 2">报价单模板</span>
                    </template>
                </el-table-column>
                <el-table-column prop="templateType" label="模板类型" align="center">
                    <template slot-scope="scope">
                        <span v-if="scope.row.templateType === 1">通用</span>
                        <span v-else-if="scope.row.templateType === 2">专属</span>
                    </template>
                </el-table-column>
                <el-table-column prop="exclusiveClientName" label="专属客户" align="center"></el-table-column>
                <el-table-column prop="createByName" label="创建人" align="center"></el-table-column>
                <el-table-column prop="createTime" label="创建时间" align="center"></el-table-column>
                <el-table-column label="操作" width="350" fixed="right" align="center">
                    <template slot-scope="scope">
                        <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
                        <el-button size="small" type="text" @click="handlePreview(scope.row)">预览</el-button>
                        <el-button size="small" type="text" @click="handleDownload(scope.row)">下载模板</el-button>
                        <el-button size="small" type="text" @click="handleDelete(scope.row)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="text-right mt-10">
                <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange" />
            </div>
        </div>

        <!-- 编辑/新增对话框 -->
        <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="35%" :before-close="handleClose">
            <el-form :inline="true" :model="formData" label-width="140px" :rules="formRules" ref="formRef">
                <el-form-item label="模板名称：" prop="templateName">
                    <el-input v-model="formData.templateName" placeholder="请输入" class="form-input"></el-input>
                </el-form-item>
                <el-form-item label="客户：" prop="exclusiveClientId">
                    <el-select v-model="formData.exclusiveClientId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                            :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="分类：" prop="category">
                    <el-radio-group v-model="formData.category">
                        <el-radio :label="1">合同模板</el-radio>
                        <el-radio :label="2">报价单模板</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="模板类型：" prop="templateType">
                    <el-radio-group v-model="formData.templateType">
                        <el-radio :label="1">通用</el-radio>
                        <el-radio :label="2">专属</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="上传模板：" prop="filePath">
                    <single-upload v-model="formData.filePath" accept=".jpg,.jpeg,.png,.pdf" />
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="handleClose">取消</el-button>
                <el-button type="primary" @click="submitForm" v-preventReClick>确定</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
// import upLoad from '@/components/upload/index.vue';
import SingleUpload from '@/components/upload/index.vue';
import { listCustomerAll } from '@/api/bus/index.js'
import { listContractTemplate, addContractTemplate, updateContractTemplate, delContractTemplate } from '@/api/bus/contractTemplate.js'
export default {
    components: {
        SingleUpload,
    },
    data() {
        return {
            labelWith: '120px',
            searchForm: {
                templateName: '',
                pageSize: 10, // 每页条数
                pageNum: 1, // 当前页码
            },
            total: 0, // 总条数
            customerOptions: [],
            tableData: [],
            dialogVisible: false,
            dialogTitle: '新增模板',
            formData: {
                templateName: '',
                exclusiveClientId: null,
                templateType: 1,
                filePath: '',
                category: 1,
            },
            formRules: {
            },
            currentProduct: null
        }
    },
    created() {
        this.getCustomerList()
        this.getList()
    },
    methods: {
        getCustomerList() {
            listCustomerAll().then(res => {
                console.log(res, '========所有客户')
                if (res.code == 200) {
                    this.customerOptions = res.rows
                }
            })
        },
        getList() {
            listContractTemplate(this.searchForm).then(res => {
                console.log(res, '======res')
                if (res.code == 200) {
                    // this.tableData = res.rows
                    this.total = res.total
                }
            })
        },
        // 重置搜索条件
        handleReset() {
            this.searchForm = {
                templateName: '',
                pageSize: 10, // 每页条数
                pageNum: 1, // 当前页码
            }
            this.getList()
        },
        // 新增模板
        handleAdd() {
            this.dialogTitle = '新增模板'
            this.formData = {
                templateName: '',
                exclusiveClientId: null,
                templateType: 1,
                filePath: '',
                category: 1,
            }
            this.currentProduct = null
            this.dialogVisible = true
        },
        handleSizeChange(val) {
            this.searchForm.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.searchForm.pageNum = val
            this.getList()
        },
        // 编辑模板
        handleEdit(row) {
            this.dialogTitle = '编辑模板'
            this.formData = { ...row }
            this.currentProduct = row
            this.dialogVisible = true
        },
        // 预览模板
        handlePreview(row) {
            const filePath = row.filePath;
            if (!filePath) {
                this.$message.warning('该模板没有文件路径');
                return;
            }
            // 判断文件类型并选择不同的预览方式
            const fileExtension = filePath.split('.').pop().toLowerCase();
            if (['jpg', 'jpeg', 'png'].includes(fileExtension)) {
                // 图片预览
                const imageUrl = filePath.startsWith('http') ? filePath : window.location.origin + filePath;
                // 创建预览窗口
                const previewWindow = window.open('', '_blank');
                previewWindow.document.write(`
                    <html>
                        <head>
                            <title>图片预览</title>
                            <style>
                                body { margin: 0; padding: 20px; text-align: center; }
                                img { max-width: 100%; max-height: 90vh; }
                            </style>
                        </head>
                        <body>
                            <img src="${imageUrl}" alt="预览图片" />
                        </body>
                    </html>
                `);
                previewWindow.document.close();
            } else if (fileExtension === 'pdf') {
                // PDF预览
                const pdfUrl = filePath.startsWith('http') ? filePath : window.location.origin + filePath;
                window.open(pdfUrl, '_blank');
            } else {
                this.$message.warning('不支持的文件格式预览');
            }
        },

        // 下载模板
        handleDownload(row) {
            const a = document.createElement('a');
            a.href = row.filePath;
            a.download = row.templateName;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        },
        // 删除产品
        handleDelete(row) {
            this.$confirm('确定要删除该产品吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                delContractTemplate(row.id).then(res => {
                    if (res.code == 200) {
                        this.$message.success('删除成功')
                        this.getList()
                    }
                })
            }).catch(() => {
                this.$message.info('已取消删除')
            })
        },
        // 标记功能
        handleMark() {
            this.$message.info('标记功能待实现')
        },
        // 导入功能
        handleImport() {
            this.$message.info('导入功能待实现')
        },
        // 关闭对话框
        handleClose() {
            this.dialogVisible = false
            this.$refs.formRef && this.$refs.formRef.resetFields()
        },
        handleUpload() {
            this.$message.info('上传功能待实现')
        },
        // 提交表单
        submitForm() {
            this.$refs.formRef.validate((valid) => {
                let params = {
                    templateName: this.formData.templateName,
                    exclusiveClientId: this.formData.exclusiveClientId ? Number(this.formData.exclusiveClientId) : null,
                    templateType: this.formData.templateType,
                    filePath: this.formData.filePath,
                    category: this.formData.category,
                }
                if (valid) {
                    if (this.currentProduct) {
                        params.id = this.currentProduct.id;
                        // 编辑模式
                        updateContractTemplate(params).then(res => {
                            if (res.code == 200) {
                                this.$message.success('编辑成功')
                                this.getList()
                            }
                        })
                    } else {
                        addContractTemplate(params).then(res => {
                            if (res.code == 200) {
                                this.$message.success('新增成功')
                                this.getList()
                            }
                        })
                    }
                    this.dialogVisible = false
                } else {
                    console.log('表单验证失败')
                    return false
                }
            })
        }
    }
}
</script>

<style scoped>
.form-input {
    width: 220px;
}

.form-input-all {
    width: 565px;
}

.product-info-container {
    padding: 20px;
    background-color: #fff;
}


.action-section {
    margin-bottom: 20px;
}

.el-button {
    margin-right: 10px;
}

.upload-button {
    width: 100px;
}
</style>