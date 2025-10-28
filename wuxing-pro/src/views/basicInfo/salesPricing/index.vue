<template>
    <div class="container">
        <!-- 搜索区域 -->
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWith">
                <el-form-item label="材质：">
                    <el-select v-model="searchForm.material" placeholder="请选择">
                        <el-option v-for="item in optionsMaterial" :key="item.value" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="收货区域：">
                    <el-select v-model="searchForm.steelMill" placeholder="请选择">
                        <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="getList">搜索</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 操作按钮区域 -->
        <div class="action-section">
            <el-button type="primary" @click="handleImport">导入</el-button>
            <el-button type="primary" @click="handleExport">导出</el-button>
        </div>

        <!-- 产品信息表格 -->
        <el-table :data="productData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
            <el-table-column prop="productCode" label="材质" align="center"></el-table-column>
            <el-table-column prop="brand" label="收货区域" align="center"></el-table-column>
            <el-table-column prop="material" label="规格" width="150" align="center"></el-table-column>
            <el-table-column prop="spec" label="当日参考价" align="center" width="200"></el-table-column>
            <el-table-column prop="meters" label="参考区域+钢厂" align="center" width="200">
                <template slot-scope="scope">
                    <!-- {{ scope.row.meters }} -->
                    <el-input v-model="scope.row.meters" placeholder="请输入"></el-input>
                </template>
            </el-table-column>
            <el-table-column prop="steelMill" label="每日400E网价" width="200" align="center">
                <template slot-scope="scope">
                    <el-input v-model="scope.row.steelMill" placeholder="请输入"></el-input>
                </template>
            </el-table-column>
            <el-table-column prop="" label="基础加价" width="200" align="center">
                <template slot-scope="scope">
                    <el-input v-model="scope.row.basePrice" placeholder="请输入"></el-input>
                </template>
            </el-table-column>
            <el-table-column prop="" label="运费" width="200" align="center">
                <template slot-scope="scope">
                    <el-input v-model="scope.row.freight" placeholder="请输入"></el-input>
                </template>
            </el-table-column>
            <el-table-column prop="" label="极差" width="200" align="center">
                <template slot-scope="scope">
                    <el-input v-model="scope.row.range" placeholder="请输入"></el-input>
                </template>
            </el-table-column>
            <el-table-column prop="" label="更新人" width="150" align="center"></el-table-column>
            <el-table-column prop="" label="更新时间" width="150" align="center"></el-table-column>
            <el-table-column label="操作" width="350" fixed="right" align="center">
                <template slot-scope="scope">
                    <el-button size="small" type="text" @click="handleSubmit(scope.row)">保存</el-button>
                    <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
                    <el-button size="small" type="text" @click="handleDelete(scope.row)">删除</el-button>
                    <el-button size="small" type="text" @click="handleHistoryPrice(scope.row)">历史价格</el-button>
                </template>
            </el-table-column>
        </el-table>
        <div class="pagination-wrapper">
            <div class="text-right mt-10">
                <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange" />
            </div>
        </div>

        <!-- 编辑/新增对话框 -->
        <el-dialog :title="dialogTitle" :visible.sync="dialogHistoryVisible" width="70%" border
            :before-close="handleCloseHis">
            <el-table :data="historyData" style="width: 100%">
                <el-table-column prop="productCode" label="材质" align="center"></el-table-column>
                <el-table-column prop="aera" label="收货区域" align="center"></el-table-column>
                <el-table-column prop="spec" label="规格" align="center"></el-table-column>
                <el-table-column prop="price" label="当日参考价" width="170" align="center"></el-table-column>
                <el-table-column prop="meters" label="参考区域+钢厂" width="170" align="center"></el-table-column>
                <el-table-column prop="steelMill" label="每日400E网价" width="170" align="center"></el-table-column>
                <el-table-column prop="basePrice" label="基础加价" align="center"></el-table-column>
                <el-table-column prop="freight" label="运费" align="center"></el-table-column>
                <el-table-column prop="range" label="极差" align="center"></el-table-column>
                <el-table-column prop="updateUser" label="更新人" align="center"></el-table-column>
                <el-table-column prop="updateTime" label="更新时间" width="170" align="center"
                    fixed="right"></el-table-column>
            </el-table>
            <div slot="footer" style="text-align: center;">
                <el-button @click="dialogHistoryVisible = false" style="width:110px">返回</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
export default {
    data() {
        return {
            labelWith: '120px',
            searchForm: {
                material: null,
                steelMill: null,
                pageNum: 1,
                pageSize: 10, // 每页条数
            },
            optionsMaterial: [
                { value: 'HUB/C', label: 'HUB/C' },
                { value: 'H64E/215', label: 'H64E/215' },
            ],
            optionsSteelMill: [
                { value: '1', label: '无锡' },
                { value: '2', label: '江阴' },
            ],
            productData: [
                {
                    productCode: '01',
                    brand: '江苏',
                    material: 'HUB/C',
                    spec: 'φ9',
                    meters: 9,
                    steelMill: '无锡',
                    unitWeight: 2.662
                },
                {
                    productCode: '02',
                    brand: '江苏',
                    material: 'H64E/215',
                    spec: 'φ12',
                    meters: 12,
                    steelMill: '无锡',
                    unitWeight: 1.742
                }
            ],
            dialogVisible: false,
            dialogTitle: '历史记录',
            formData: {
                productCode: '',
                brand: '',
                material: '',
                spec: '',
                meters: '',
                steelMill: '',
                unitWeight: ''
            },
            formRules: {
                productCode: [
                    { required: true, message: '请输入仓库名称', trigger: 'blur' }
                ],
                brand: [
                    { required: true, message: '请输入仓库地址', trigger: 'blur' }
                ],
                material: [
                    { required: true, message: '请输入仓库类型', trigger: 'blur' }
                ],
                spec: [
                    { required: true, message: '请输入种类', trigger: 'blur' }
                ],
                meters: [
                    { required: true, message: '请输入仓库编码', trigger: 'blur' },
                ],
                steelMill: [
                    { required: true, message: '请选择联系人', trigger: 'change' }
                ],
                unitWeight: [
                    { required: true, message: '请输入电话', trigger: 'blur' },
                ]
            },
            currentProduct: null,

            total: 0,
            historyData: [

            ],
            dialogHistoryVisible: false,
        }
    },
    methods: {
        // 搜索功能
        getList() {
            // 这里可以添加搜索逻辑
            console.log('搜索条件:', this.searchForm)
            // 实际应用中，这里应该调用API获取数据
        },
        // 重置搜索条件
        handleReset() {
            this.searchForm = {
                productName: '',
                mubanType: '',
                brand: '',
                spec: '',
                steelMill: ''
            }
        },
        // 新增模板
        handleAdd() {
            this.formData = {
                productCode: '',
                brand: '',
                material: '',
                spec: '',
                meters: '',
                steelMill: '',
                unitWeight: ''
            }
            this.currentProduct = null
            this.dialogVisible = true
        },
        // 编辑模板
        handleEdit(row) {
            this.formData = { ...row }
            this.currentProduct = row
            this.dialogVisible = true
        },
        handlePreview(row) {
            this.$message.info('预览功能待实现')
        },
        handleDownload(row) {
            this.$message.info('下载模板功能待实现')
        },
        handleHistoryPrice(row) {
            this.dialogHistoryVisible = true
        },
        // 删除产品
        handleDelete(row) {
            this.$confirm('确定要删除该产品吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                // 在实际应用中，这里应该调用API删除数据
                const index = this.productData.findIndex(item => item.productCode === row.productCode)
                if (index > -1) {
                    this.productData.splice(index, 1)
                }
                this.$message.success('删除成功')
            }).catch(() => {
                this.$message.info('已取消删除')
            })
        },
        // 标记功能
        handleExport() {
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
        handleCloseHis() {
            this.dialogHistoryVisible = false
        },
        handleUpload() {
            this.$message.info('上传功能待实现')
        },
        // 提交表单
        submitForm() {
            this.$refs.formRef.validate((valid) => {
                if (valid) {
                    if (this.currentProduct) {
                        // 编辑模式
                        const index = this.productData.findIndex(item => item.productCode === this.currentProduct.productCode)
                        if (index > -1) {
                            this.productData[index] = { ...this.formData }
                        }
                        this.$message.success('编辑成功')
                    } else {
                        // 新增模式
                        this.productData.push({ ...this.formData })
                        this.$message.success('新增成功')
                    }
                    this.dialogVisible = false
                } else {
                    console.log('表单验证失败')
                    return false
                }
            })
        },
        handleCurrentChange(page) {
            this.currentPage = page;
        },
        handleSizeChange(size) {
            this.pageSize = size;
            this.currentPage = 1;
        }
    }
}
</script>

<style scoped>
.form-input {
    width: 300px;
}

.form-input-all {
    width: 565px;
}

.product-info-container {
    padding: 20px;
    background-color: #fff;
}

.search-section {
    padding: 25px 15px 0 15px;
    margin-bottom: 20px;
    border-radius: 10px;
    background-color: #f8f8f9;
}

.action-section {
    margin-bottom: 20px;
    padding: 20px;
    background-color: #f8f8f9;
    border-radius: 10px;
}

.el-button {
    margin-right: 10px;
}

.upload-button {
    width: 100px;
}
</style>