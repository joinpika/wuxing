<template>
    <div class="container">
        <!-- 搜索区域 -->
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWith">
                <el-form-item label="钢厂：">
                    <el-select v-model="searchForm.steelMillId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName"
                            :value="item.id"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="仓库地址：">
                    <el-input v-model="searchForm.warehouseAddress" placeholder="请输入" class="form-input"></el-input>
                </el-form-item>
                <el-form-item label="仓库类型：">
                    <el-select v-model="searchForm.warehouseType" placeholder="请选择" class="form-input">
                        <el-option label="自有库" value="1"></el-option>
                        <el-option label="钢厂库" value="2"></el-option>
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
            <el-button type="primary" class="form-btn" @click="handleAdd">新增</el-button>
            <el-button type="primary" class="form-btn" @click="handleExport">导出</el-button>
            <el-button type="primary" class="form-btn" @click="handleImport">导入</el-button>
        </div>

        <!-- 产品信息表格 -->
        <div class="form-table">
            <el-table :data="productData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column prop="warehouseCode" label="仓库编码" align="center" width="200"/>
                <el-table-column prop="warehouseName" label="仓库" align="center"></el-table-column>
                <el-table-column prop="warehouseAddress" label="仓库地址" align="center"></el-table-column>
                <el-table-column prop="warehouseType" label="仓库类型" align="center">
                    <template slot-scope="scope">
                        {{ scope.row.warehouseType === 1 ? '自有库' : '钢厂库' }}
                    </template>
                </el-table-column>
                <el-table-column prop="categoryType" label="仓库种类" align="center">
                    <template slot-scope="scope">
                        {{ scope.row.categoryType === 1 ? '良品库' : '不良品库' }}
                    </template>
                </el-table-column>
                <el-table-column prop="contactPerson" label="仓库联系人" align="center" width="120"/>
                <el-table-column prop="contactPhone" label="电话" align="center" width="160"></el-table-column>
                <el-table-column prop="remark" label="备注" align="center"></el-table-column>
                <el-table-column prop="updatedBy" label="更新人" align="center" width="120"></el-table-column>
                <el-table-column prop="updatedTime" label="更新时间" align="center" width="150"></el-table-column>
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
            <el-form :model="formData" :inline="true" label-width="100px" :rules="formRules" ref="formRef">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="仓库名称：" prop="warehouseName">
                            <el-input v-model="formData.warehouseName" placeholder="请输入"
                                class="form-input-all"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="仓库地址：" prop="warehouseAddress">
                            <el-input v-model="formData.warehouseAddress" placeholder="请输入"
                                class="form-input-all"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="仓库类型：" prop="warehouseType">
                            <el-radio-group v-model="formData.warehouseType">
                                <el-radio :label="1">自有库</el-radio>
                                <el-radio :label="2">钢厂库</el-radio>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="种类：" prop="categoryType">
                            <el-radio-group v-model="formData.categoryType">
                                <el-radio :label="1">良品库</el-radio>
                                <el-radio :label="2">不良品库</el-radio>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="仓库编码：" prop="warehouseCode">
                            <el-input v-model="formData.warehouseCode" placeholder="请输入" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="联系人：" prop="contactPerson">
                            <el-input v-model="formData.contactPerson" placeholder="请输入" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="电话" prop="contactPhone">
                            <el-input v-model="formData.contactPhone" placeholder="请输入" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="handClose">取消</el-button>
                <el-button type="primary" @click="submitForm">确定</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { listWarehouse, addWarehouse, updateWarehouse, delWarehouse } from '@/api/bus/warehouse.js'
import { listSteelMillAll } from '@/api/bus/index.js'
export default {
    data() {
        return {
            labelWith: '120px',
            searchForm: {
                steelMill: '',
                warehouseAddress: '',
                warehouseType: null,
                pageNum: 1,
                pageSize: 10,
            },
            steelMillOptions: [], // 钢厂
            productData: [],
            dialogVisible: false,
            dialogTitle: '',
            formData: {
                warehouseName: '',
                warehouseAddress: '',
                warehouseType: 1,
                categoryType: 1,
                warehouseCode: '',
                contactPerson: '',
                contactPhone: '',
            },
            formRules: {
                // warehouseCode: [
                //     { required: true, message: '请输入仓库名称', trigger: 'blur' }
                // ],
                // warehouseAddress: [
                //     { required: true, message: '请输入仓库地址', trigger: 'blur' }
                // ],
                // warehouseType: [
                //     { required: true, message: '请输入仓库类型', trigger: 'blur' }
                // ],
                // categoryType: [
                //     { required: true, message: '请输入种类', trigger: 'blur' }
                // ],
                // warehouseCode: [
                //     { required: true, message: '请输入仓库编码', trigger: 'blur' },
                // ],
                // contactPerson: [
                //     { required: true, message: '请选择联系人', trigger: 'change' }
                // ],
                // contactPhone: [
                //     { required: true, message: '请输入电话', trigger: 'blur' },
                // ]
            },
            currentProduct: null,
            total: 0,
        }
    },
    created() {
        this.getMill()
        this.getList()
    },
    methods: {
        getMill() {
            listSteelMillAll().then(res => {
                console.log(res, '======res钢厂')
                if (res.code == 200) {
                    this.steelMillOptions = res.rows
                }
            })
        },
        getList() {
            listWarehouse(this.searchForm).then(res => {
                console.log(res, '======res主表')
                if (res.code == 200) {
                    this.productData = res.rows
                    this.total = res.total
                }
            })
        },
        // 重置搜索条件
        handleReset() {
            this.searchForm = {
                steelMill: '',
                warehouseAddress: '',
                warehouseType: null,
                pageNum: 1,
                pageSize: 10,
            }
            this.getList()
        },
        // 新增仓库
        handleAdd() {
            this.dialogTitle = '新增仓库'
            this.formData = {
                warehouseName: '',
                warehouseAddress: '',
                warehouseType: 1,
                categoryType: 1,
                warehouseCode: '',
                contactPerson: '',
                contactPhone: '',
            }
            this.currentProduct = null
            this.dialogVisible = true
        },
        handleExport() {
            this.download('bus/warehouse/export', {
                ...this.queryParams
            }, `warehouse_${new Date().getTime()}.xlsx`)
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
        handleSizeChange(val) {
            this.searchForm.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.searchForm.pageNum = val
            this.getList()
        },
        // 编辑仓库
        handleEdit(row) {
            this.dialogTitle = '编辑仓库'
            this.formData = { ...row }
            this.currentProduct = row
            this.dialogVisible = true
        },
        // 删除产品
        handleDelete(row) {
            this.$confirm('确定要删除该数据吗？', '删除', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                // 在实际应用中，这里应该调用API删除数据
                delWarehouse(row.id).then(res => {
                    if (res.code == 200) {
                        this.$message.success('删除成功')
                        this.getList()
                    }
                })
            }).catch(() => {
                this.$message.info('已取消删除')
            })
        },
        handClose() {
            this.dialogVisible = false
            this.formData = {
                warehouseName: '',
                warehouseAddress: '',
                warehouseType: 1,
                categoryType: 1,
                warehouseCode: '',
                contactPerson: '',
                contactPhone: '',
            }
        },
        // 提交表单
        submitForm() {
            this.$refs.formRef.validate((valid) => {
                if (valid) {
                    let params = {
                        warehouseName: this.formData.warehouseName,
                        warehouseAddress: this.formData.warehouseAddress,
                        warehouseType: this.formData.warehouseType,
                        categoryType: this.formData.categoryType,
                        warehouseCode: this.formData.warehouseCode,
                        contactPerson: this.formData.contactPerson,
                        contactPhone: this.formData.contactPhone,
                    }
                    if (this.currentProduct) {
                        params.id = this.currentProduct.id;
                        updateWarehouse(params).then(res => {
                            if (res.code == 200) {
                                this.$message.success('编辑成功')
                                this.getList()
                            }
                        })
                    } else {
                        addWarehouse(params).then(res => {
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

.search-section {
    padding: 15px;
    border-radius: 4px;
}

.action-section {
    margin-bottom: 20px;
}

.el-button {
    margin-right: 10px;
}
</style>