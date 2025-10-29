<!-- 物流运费规则 -->
<template>
    <div class="container">
        <!-- 搜索区域 -->
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWidth">
                <el-form-item label="物流公司：">
                    <el-select v-model="searchForm.productName" placeholder="请选择">
                        <el-option v-for="item in optionsCompany" :key="item.value" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="钢厂：">
                    <el-select v-model="searchForm.steelMill" placeholder="请选择">
                        <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="仓库：">
                    <el-select v-model="searchForm.warehouse" placeholder="请选择">
                        <el-option v-for="item in optionsWarehouse" :key="item.value" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="目的地：">
                    <el-select v-model="searchForm.destination" placeholder="请选择">
                        <el-option v-for="item in optionsDestination" :key="item.value" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary" @click="getList">搜索</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 操作按钮区域 -->
        <div class="form-function">
            <el-button type="primary" @click="handleAdd">新增</el-button>
            <el-button type="primary" @click="handleImport">导入</el-button>
            <el-button type="primary" @click="handleExport">导出</el-button>
        </div>

        <!-- 产品信息表格 -->
        <div class="form-table">
            <el-table :data="tableData" style="width: 100%">
                <el-table-column prop="productCode" label="物流公司" align="center"></el-table-column>
                <el-table-column prop="brand" label="钢厂" align="center"></el-table-column>
                <el-table-column prop="material" label="仓库" align="center"></el-table-column>
                <el-table-column prop="spec" label="结算运费地址（目的地）" align="center" width="200"></el-table-column>
                <el-table-column prop="meters" label="结算运费单价（元/吨）" align="center" width="200"></el-table-column>
                <el-table-column prop="steelMill" label="备注" align="center"></el-table-column>
                <el-table-column label="操作" width="350" fixed="right" align="center">
                    <template slot-scope="scope">
                        <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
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
            <el-form :model="formData" label-width="100px" :rules="formRules" ref="formRef">
                <el-form-item label="模板名称：" prop="productCode">
                    <el-input v-model="formData.productCode" placeholder="请输入" class="form-input"></el-input>
                </el-form-item>
                <el-form-item label="客户：" prop="brand">
                    <el-input v-model="formData.brand" placeholder="请输入" class="form-input"></el-input>
                </el-form-item>
                <el-form-item label="模板类型：" prop="material">
                    <el-radio-group v-model="formData.material">
                        <el-radio :label="3">通用</el-radio>
                        <el-radio :label="6">专属</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="上传模板：" prop="spec">
                    <el-button type="primary" @click="handleUpload" class="upload-button">上 传</el-button>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" @click="submitForm">确定</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
export default {
    data() {
        return {
            labelWidth: '120px',
            searchForm: {
                productName: '',
                mubanType: '',
                brand: '',
                spec: '',
                steelMill: '',
                pageNum: 1,
                pageSize: 10
            },
            optionsCompany: [
                { value: '1', label: '中铁快运' },
                { value: '2', label: '中铁物流' },
                { value: '3', label: '中铁货运' }
            ],
            optionsSteelMill: [
                { value: '1', label: '无锡' },
                { value: '2', label: '江阴' },
            ],
            optionsWarehouse: [
                { value: '1', label: '无锡' },
                { value: '2', label: '江阴' },
            ],
            optionsDestination: [
                { value: '1', label: '无锡' },
                { value: '2', label: '江阴' },
            ],
            optionsType: [
                { value: 1, label: '通用' },
                { value: 2, label: '专属' }
            ],
            tableData: [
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
            dialogTitle: '新增模板',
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
            currentPage: 1,
            pageSize: 10,
            total: 0,
        }
    },
    created() {
        // this.getList()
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
        handleSizeChange(val) {
            this.searchForm.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.searchForm.pageNum = val
            this.getList()
        },
        // 新增模板
        handleAdd() {
            this.dialogTitle = '新增模板'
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
            this.dialogTitle = '编辑模板'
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
        // 删除产品
        handleDelete(row) {
            this.$confirm('确定要删除该产品吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                // 在实际应用中，这里应该调用API删除数据
                const index = this.tableData.findIndex(item => item.productCode === row.productCode)
                if (index > -1) {
                    this.tableData.splice(index, 1)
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
        handleUpload() {
            this.$message.info('上传功能待实现')
        },
        // 提交表单
        submitForm() {
            this.$refs.formRef.validate((valid) => {
                if (valid) {
                    if (this.currentProduct) {
                        // 编辑模式
                        const index = this.tableData.findIndex(item => item.productCode === this.currentProduct.productCode)
                        if (index > -1) {
                            this.tableData[index] = { ...this.formData }
                        }
                        this.$message.success('编辑成功')
                    } else {
                        // 新增模式
                        this.tableData.push({ ...this.formData })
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
    padding: 15px;
    border-radius: 4px;
}


.el-button {
    margin-right: 10px;
}

.upload-button {
    width: 100px;
}
</style>