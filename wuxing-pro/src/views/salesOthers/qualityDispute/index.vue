<template>
    <div class="container">
        <!-- 搜索区域 -->
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWith">
                <el-form-item label="客户名称：">
                    <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input" clearable>
                        <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：">
                    <el-select v-model="searchForm.projectName" placeholder="请输入查询" class="form-input" clearable
                        filterable :remote="true" :remote-method="remoteMethod" :loading="loading">
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            style="width:300px" :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="供应商：">
                    <el-select v-model="searchForm.supplierName" placeholder="请选择" class="form-input" clearable>
                        <el-option v-for="item in supplierOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary" @click="getList" icon="el-icon-search">搜索</el-button>
                    <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 操作按钮区域 -->
        <div class="form-function btn-group">
            <el-button type="primary" icon="el-icon-plus" class="form-btn-plus" plain
                @click="handleAdd">提交质量异议</el-button>
        </div>

        <!-- 产品信息表格 -->
        <div class="form-table">
            <el-table :data="productData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column prop="receiveRegion" label="项目名称" align="center" width="180"
                    :show-overflow-tooltip="true"></el-table-column>
                <el-table-column prop="specification" label="客户名称" width="150" align="center"></el-table-column>
                <el-table-column prop="dailyReferencePrice" label="供应商" align="center" width="150"
                    :show-overflow-tooltip="true"></el-table-column>
                <el-table-column prop="referenceRegionMill" label="状态" align="center" width="200"
                    :show-overflow-tooltip="true" />
                <el-table-column prop="" label="问题类型" align="center" width="200" :show-overflow-tooltip="true" />
                <el-table-column prop="referenceRegionMill" label="问题描述" align="center" width="200"
                    :show-overflow-tooltip="true" />
                <el-table-column prop="referenceRegionMill" label="工地联系方式" align="center" width="200"
                    :show-overflow-tooltip="true" />
                <el-table-column prop="updatedBy" label="附件查看" width="150" align="center"></el-table-column>
                <el-table-column prop="updatedTime" label="提交人" width="150" align="center"></el-table-column>
                <el-table-column prop="updatedTime" label="提交时间" fixed="right" width="180"
                    align="center"></el-table-column>
            </el-table>
            <div class="text-right mt-10">
                <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange" />
            </div>
        </div>


        <!-- 编辑/新增对话框 -->
        <el-drawer :title="dialogTitle" :visible.sync="drawer" :direction="direction" :before-close="handleClose"
            size="60%">
            <!-- <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="60%" :before-close="handleClose"> -->
            <el-form :inline="true" :model="qualityForm" :rules="rules" ref="qualityForm" label-width="120px">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="客户名称：" prop="customerId">
                            <el-select v-model="qualityForm.customerId" placeholder="请选择" class="form-input" clearable>
                                <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                                    :value="item.id" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="项目名称：" prop="projectName">
                            <el-select v-model="qualityForm.projectName" placeholder="请输入查询" class="form-input"
                                clearable filterable :remote="true" :remote-method="remoteMethod" :loading="loading">
                                <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                                    style="width:300px" :value="item.id" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="供应商：" prop="supplierName">
                            <el-select v-model="qualityForm.supplierName" placeholder="请选择" class="form-input"
                                clearable>
                                <el-option v-for="item in supplierOptions" :key="item.value" :label="item.label"
                                    :value="item.value" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="项目地址：" prop="projectAddress">
                            <el-input v-model="qualityForm.projectAddress" placeholder="请输入" class="form-input" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="问题类型：" prop="problemType">
                            <el-select v-model="qualityForm.problemType" placeholder="请选择" class="form-input" clearable>
                                <el-option v-for="item in problemTypeOptions" :key="item.value" :label="item.label"
                                    :value="item.value" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="问题描述：" prop="problemDescription">
                            <el-input v-model="qualityForm.problemDescription" type="textarea" placeholder="请输入"
                                class="form-input" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="联系人姓名：" prop="contactName"">
                            <el-input v-model="qualityForm.contactName" placeholder="请输入" class="form-input" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="联系方式：" prop="contactPhone">
                            <el-input v-model="qualityForm.contactPhone" placeholder="请输入" class="form-input" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="附件：" prop="fileContract">
                            <single-upload v-model="qualityForm.fileContract" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div style="text-align: center;margin-top:50%;">
                <el-button @click="handleClose" class="form-btn">返回</el-button>
                <el-button type="primary" @click="handleSubmit" class="form-btn">保存</el-button>
            </div>
        </el-drawer>
    </div>
</template>

<script>
import { listCustomerAll } from '@/api/bus/index.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import SingleUpload from '@/components/upload/index.vue'
export default {
    components: {
        SingleUpload
    },
    data() {
        return {
            labelWith: '120px',
            customerOptions: [],
            projectOptions: [],
            supplierOptions: [],
            loading: false,
            problemTypeOptions: [
                {
                    value: '1',
                    label: '质量问题'
                },
                {
                    value: '2',
                    label: '价格问题'
                },
                {
                    value: '3',
                    label: '其他问题'
                }
            ],
            labelWithDialog: '130px',
            searchForm: {
                material: null,
                receiveRegion: null,
                pageNum: 1,
                pageSize: 10, // 每页条数
            },
            qualityForm: {
                customerId: null,
                projectName: null,
                supplierName: null,
                projectAddress: null,
                problemType: null,
                problemDescription: null,
                contactName: null,
                contactPhone: null,
                file: null,
            },
            optionsSteelMill: [],
            productData: [],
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
            rules: {
                customerId: [
                    { required: true, message: '请选择客户', trigger: 'change' }
                ],
                projectName: [
                    { required: true, message: '请选择项目', trigger: 'change' }
                ],
                supplierName: [
                    { required: true, message: '请选择供应商', trigger: 'change' }
                ],
                projectAddress: [
                    { required: true, message: '请输入项目地址', trigger: 'blur' }
                ],
                problemType: [
                    { required: true, message: '请选择问题类型', trigger: 'change' }
                ],
                problemDescription: [
                    { required: true, message: '请输入问题描述', trigger: 'blur' }
                ],
                contactName: [
                    { required: true, message: '请输入联系人姓名', trigger: 'blur' }
                ],
                contactPhone: [
                    { required: true, message: '请输入联系方式', trigger: 'blur' }
                ],
            },
            optionsSupplier: [],
            dialogTitle: '',
            dialogVisible: false,
            currentProduct: null,
            total: 0,
            drawer: false,
            direction: 'rtl',
        }
    },
    created() {
        this.getCustomer()
        this.getSupplierOptions()
        // this.getList()
    },
    methods: {
        getCustomer() {
            listCustomerAll().then(res => {
                if (res.code === 200) {
                    this.customerOptions = res.rows
                }
            })
        },
        remoteMethod(query) {
            // 如果查询条件为空，清空选项
            if (!query) {
                this.projectOptions = []
                return
            }
            // 设置加载状态
            this.loading = true
            // 调用项目库接口查询数据
            listProjectLibrary({
                pageNum: 1,
                pageSize: 100,
                projectName: query
            }).then(res => {
                console.log(res, '========查询项目结果')
                if (res.code === 200) {
                    this.projectOptions = res.rows || []
                } else {
                    this.projectOptions = []
                }
            }).catch(error => {
                this.projectOptions = []
            }).finally(() => {
                this.loading = false
            })
        },
        getSupplierOptions() {
            listSteelMill({
                // pageNum: 1, pageSize: 1000
            })
                .then((res) => {
                    this.supplierOptions = res.rows.map((item) => ({
                        label: item.supplierName,
                        value: item.id
                    }))
                })
                .catch((error) => {
                    console.error('获取供应商列表失败:', error)
                })
        },
        // 搜索功能
        getList() {
            listDayPricing(this.searchForm).then(res => {
                // console.log(res, '=====777777')
                if (res.code === 200) {
                    this.productData = res.rows
                    this.total = res.total
                }
            })
        },
        // 重置搜索条件
        handleReset() {
            this.searchForm = {
                material: null,
                receiveRegion: null,
                pageNum: 1,
                pageSize: 10, // 每页条数
            }
            this.getList()
        },
        handleSubmit() {
            this.$refs.qualityForm.validate((valid) => {
                if (valid) {
                    let params = {

                    }
                    // updateDayPricing(params).then(res => {
                    //     if (res.code === 200) {
                    //         this.$message.success('更新成功')
                    //         this.getList()
                    //     }
                    // })
                }
            })
        },
        handleAdd() {
            this.drawer = true
            this.dialogTitle = '新增'
        },
        handleClose() {
            this.drawer = false
        },
        handleUpload() {
            this.$message.info('上传功能待实现')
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
.btn-group {
    display: flex;
}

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
    padding: 25px 15px 0 15px;
    margin-bottom: 20px;
    border-radius: 10px;
    background-color: #f8f8f9;
}

.el-button {
    margin-right: 10px;
}

.upload-button {
    width: 100px;
}
</style>