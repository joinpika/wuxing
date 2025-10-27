<template>
    <div class="container">
        <!-- 搜索区域 -->
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWith">
                <el-form-item label="产品名称：">
                    <el-input v-model="searchForm.productName" placeholder="请输入" style="width: 150px;"></el-input>
                </el-form-item>
                <el-form-item label="品牌：">
                    <el-input v-model="searchForm.brand" placeholder="请输入" style="width: 150px;"></el-input>
                </el-form-item>
                <el-form-item label="规格：">
                    <el-input v-model="searchForm.spec" placeholder="请输入" style="width: 150px;"></el-input>
                </el-form-item>
                <el-form-item label="钢厂：">
                    <el-select v-model="searchForm.steelMill" placeholder="请选择" style="width: 150px;">
                        <el-option label="全部" value=""></el-option>
                        <el-option label="无锡" value="无锡"></el-option>
                        <el-option label="其他钢厂" value="other"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="getList">搜索</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 操作按钮区域 -->
        <div class="form-function">
            <el-button type="primary" @click="handleAdd">新增</el-button>
            <el-button type="primary" @click="handleMark">导出</el-button>
            <el-button type="primary" @click="handleImport">导入</el-button>
        </div>

        <!-- 产品信息表格 -->
        <div class="form-table">
            <el-table :data="productData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column prop="productCode" label="产品编码" align="center"></el-table-column>
                <el-table-column prop="brand" label="品种" align="center"></el-table-column>
                <el-table-column prop="material" label="材质" align="center"></el-table-column>
                <el-table-column prop="spec" label="规格" align="center"></el-table-column>
                <el-table-column prop="meters" label="米数" align="center"></el-table-column>
                <el-table-column prop="steelMill" label="钢厂" align="center"></el-table-column>
                <el-table-column prop="unitWeight" label="件重(吨/件)" align="center"></el-table-column>
                <el-table-column label="操作" width="200" fixed="right" align="center">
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
        <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="50%" :before-close="handleClose">
            <el-form :model="formData" inline="true" label-width="100px" :rules="formRules" ref="formRef">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="产品编码：" prop="productCode">
                            <el-input v-model="formData.productCode" placeholder="请输入产品编码"
                                class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="品种：" prop="brand">
                            <el-input v-model="formData.brand" placeholder="请输入品种" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="材质：" prop="material">
                            <el-input v-model="formData.material" placeholder="请输入材质" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="规格：" prop="spec">
                            <el-input v-model="formData.spec" placeholder="请输入规格" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="米数：" prop="meters">
                            <el-input v-model="formData.meters" placeholder="请输入米数" type="number"
                                class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="钢厂：" prop="steelMill">
                            <el-select v-model="formData.steelMill" placeholder="请选择钢厂" class="form-input">
                                <el-option label="无锡" value="无锡"></el-option>
                                <el-option label="其他钢厂" value="其他钢厂"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="件重(吨/件)" prop="unitWeight">
                            <el-input v-model="formData.unitWeight" placeholder="请输入单重" type="number" step="0.001"
                                class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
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
            labelWith: '100px',
            searchForm: {
                productName: '',
                brand: '',
                spec: '',
                steelMill: '',
                pageSize: 10,
                pageNum: 1,
            },
            total: 0,
            productData: [
                {
                    productCode: '01',
                    brand: '梅奴',
                    material: 'HUB/C',
                    spec: 'φ9',
                    meters: 9,
                    steelMill: '无锡',
                    unitWeight: 2.662
                },
                {
                    productCode: '02',
                    brand: '梅奴',
                    material: 'H64E/215',
                    spec: 'φ12',
                    meters: 12,
                    steelMill: '无锡',
                    unitWeight: 1.742
                }
            ],
            dialogVisible: false,
            dialogTitle: '新增产品',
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
                    { required: true, message: '请输入产品编码', trigger: 'blur' }
                ],
                brand: [
                    { required: true, message: '请输入品牌', trigger: 'blur' }
                ],
                material: [
                    { required: true, message: '请输入材质', trigger: 'blur' }
                ],
                spec: [
                    { required: true, message: '请输入规格', trigger: 'blur' }
                ],
                meters: [
                    { required: true, message: '请输入米数', trigger: 'blur' },
                    { type: 'number', message: '米数必须为数字', trigger: 'blur' }
                ],
                steelMill: [
                    { required: true, message: '请选择钢厂', trigger: 'change' }
                ],
                unitWeight: [
                    { required: true, message: '请输入单重', trigger: 'blur' },
                    { type: 'number', message: '单重必须为数字', trigger: 'blur' }
                ]
            },
            currentProduct: null
        }
    },
    methods: {
        // 搜索功能
        getList() {

        },
        // 重置搜索条件
        handleReset() {
            this.searchForm = {
                productName: '',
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
        // 新增产品
        handleAdd() {
            this.dialogTitle = '新增产品'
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
        // 编辑产品
        handleEdit(row) {
            this.dialogTitle = '编辑产品'
            this.formData = { ...row }
            this.currentProduct = row
            this.dialogVisible = true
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
        }
    }
}
</script>

<style scoped>
.form-input {
    width: 220px;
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
</style>