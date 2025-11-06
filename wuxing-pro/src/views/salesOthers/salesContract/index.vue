<!-- 销售合同 -->
<template>
    <div class="container">
        <!-- 搜索区域 -->
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWith">
                <el-form-item label="合同编号：">
                    <el-input v-model="searchForm.contractNo" placeholder="请输入" class="form-input" />
                </el-form-item>
                <el-form-item label="本方公司：">
                    <el-select v-model="searchForm.deptId" placeholder="请选择" class="form-input" clearable>
                        <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId" />
                    </el-select>
                </el-form-item>
                <el-form-item label="客户名称：">
                    <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                            :value="item.id">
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
        <div class="form-function btn-group">
            <el-button type="primary" icon="el-icon-plus" class="form-btn" plain
                @click="handleEdit('add', '')">新增</el-button>
        </div>

        <!-- 产品信息表格 -->
        <div class="form-table">
            <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column prop="contractNo" label="合同编号" align="center" width="180" />
                <el-table-column prop="deptName" label="本方公司" align="center" />
                <el-table-column prop="customerName" label="客户名称" width="150" align="center" />
                <el-table-column prop="frameContract" label="是否框架合同" align="center" width="150">
                    <template slot-scope="scope">
                        {{ scope.row.frameContract === 1 ? '是' : '否' }}
                    </template>
                </el-table-column>
                <el-table-column prop="effectiveStatus" label="是否在有效期内" align="center" width="150">
                    <template slot-scope="scope">
                        {{ scope.row.effectiveStatus === 1 ? '是' : '否' }}
                    </template>
                </el-table-column>
                <el-table-column prop="createTime" label="创建日期" lign="center" width="180" />
                <el-table-column prop="createByName" label="创建人" align="center" />
                <el-table-column label="操作" width="350" fixed="right" align="center">
                    <template slot-scope="scope">
                        <el-button size="small" type="text" @click="handleView(scope.row)">查看</el-button>
                        <el-button size="small" type="text" @click="handleEdit('edit', scope.row)">编辑</el-button>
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
        <el-drawer :title="dialogTitle" :visible.sync="drawer" :direction="direction" :before-close="handleClose"
            size="60%">
            <el-form :inline="true" :model="dialogForm" :label-width="labelWithDialog">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="合同编号：" prop="contractNo">
                            <el-input v-model="dialogForm.contractNo" placeholder="请输入" class="form-input-plus" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="本方公司：" prop="deptId">
                            <el-select v-model="dialogForm.deptId" placeholder="请选择" class="form-input" clearable>
                                <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="客户名称：" prop="customerId">
                            <el-select v-model="dialogForm.customerId" placeholder="请选择" class="form-input">
                                <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                                    :value="item.id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="合同开始日期：" prop="effectiveDate">
                            <el-date-picker v-model="dialogForm.effectiveDate" type="date" value-format="yyyy-MM-dd"
                                placeholder="请选择" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="合同结束日期：" prop="expirationDate">
                            <el-date-picker v-model="dialogForm.expirationDate" type="date" value-format="yyyy-MM-dd"
                                placeholder="请选择" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="合同附件：" prop="fileContract">
                            <single-upload v-model="dialogForm.fileContract" accept=".jpg,.jpeg,.png,.pdf" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="是否是框架合同：" prop="frameContract">
                            <el-radio-group v-model="dialogForm.frameContract">
                                <el-radio label="1">是</el-radio>
                                <el-radio label="0">否</el-radio>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="合同简介：" prop="introduction">
                            <el-input type="textarea" :rows="4" style="width: 600px;" v-model="dialogForm.introduction"
                                placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div style="text-align: center;margin-top:30%;">
                <el-button @click="handleClose" class="form-btn">返回</el-button>
                <el-button type="primary" @click="handleSubmit" class="form-btn">保存</el-button>
            </div>
        </el-drawer>

    </div>
</template>

<script>
// import { getToken } from '@/utils/auth'
// import { listSalesPricing, listSalesPricingArea, listBusDayPricingHistory, importBusDayPricing } from '@/api/bus/salesPricing'
// import { listDayPricing, updateDayPricing, delDayPricing, } from '@/api/bus/dayPricing.js'

import { listBusSalesOrderContract, addBusSalesOrderContract, updateBusSalesOrderContract } from '@/api/bus/busSalesOrderContract.js'
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index.js'
import SingleUpload from '@/components/upload/index.vue';
// import SingleUpload from '@/components/upload/multipleUpload.vue';

export default {
    components: {
        SingleUpload,
    },
    data() {
        return {
            labelWith: '110px',
            labelWithDialog: '130px',
            searchForm: {
                contractNo: '',
                deptId: null,
                customerId: null,
                pageNum: 1,
                pageSize: 10,
            },
            total: 0,
            companyOptions: [],
            customerOptions: [],
            tableData: [],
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
            dialogForm: {
                contractNo: '',
                fileContract: '',
                deptId: null,
                customerId: null,
                effectiveDate: '',
                expirationDate: '',
                introduction: '',
                frameContract: '1',
            },
            dialogTitle: '',
            dialogVisible: false,
            currentProduct: null,
            drawer: false,
            direction: 'rtl',
        }
    },
    created() {
        this.getCompanyList()   // 本方单位
        this.getCustomerList()   // 客户名称

        this.getList()
    },
    methods: {
        getCompanyList() {
            listOurCompanyAll().then(res => {
                console.log(res, '========所有本方公司')
                if (res.code == 200) {
                    this.companyOptions = res.data
                }
            })
        },
        getCustomerList() {
            listCustomerAll().then(res => {
                console.log(res, '========所有客户')
                if (res.code == 200) {
                    this.customerOptions = res.rows
                }
            })
        },

        // 搜索功能
        getList() {
            listBusSalesOrderContract(this.searchForm).then(res => {
                console.log(res, '====主表')
                if (res.code === 200) {
                    this.tableData = res.rows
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
            console.log(this.dialogForm.fileContract, '===2222=')
            let params = {
                contractNo: this.dialogForm.contractNo,
                deptId: this.dialogForm.deptId,
                customerId: this.dialogForm.customerId,
                effectiveDate: this.dialogForm.effectiveDate,
                expirationDate: this.dialogForm.expirationDate,
                introduction: this.dialogForm.introduction,
                frameContract: Number(this.dialogForm.frameContract),
                fileName: this.dialogForm.fileContract,
            }
            if (this.dialogTitle === '新增') {
                addBusSalesOrderContract(params).then(res => {
                    if (res.code === 200) {
                        this.$message.success('新增成功')
                        this.handleClose()
                        this.getList()
                    }
                })
            } else {
                params.id = this.dialogForm.id
                updateBusSalesOrderContract(params).then(res => {
                    if (res.code === 200) {
                        this.$message.success('更新成功')
                        this.handleClose()
                        this.getList()
                    }
                })
            }
        },
        handleView(){

        },
        handleEdit(type, row) {
            this.drawer = true
            this.dialogTitle = type === 'add' ? '新增' : '编辑'
            // 新增时重置为默认表单，但保留默认值
            if (type === 'add') {
                this.dialogForm = {
                    contractNo: '',
                    fileContract: '',
                    deptId: null,
                    customerId: null,
                    effectiveDate: '',
                    expirationDate: '',
                    introduction: '',
                    frameContract: '1', // 默认选中"是"
                }
            } else {
                this.dialogForm = { ...row }
                this.dialogForm.frameContract = String(row.frameContract)
                this.dialogForm.fileContract = row.fileUrl
            }
        },
        handleClose() {
            this.drawer = false
            this.dialogForm = {
                contractNo: '',
                fileContract: '',
                deptId: null,
                customerId: null,
                effectiveDate: '',
                expirationDate: '',
                introduction: '',
                frameContract: '1',
            }
        },
        handleUpload() {
            this.$message.info('上传功能待实现')
        },
        handleSizeChange(val) {
            this.searchForm.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.searchForm.pageNum = Number(val);
            this.getList()
        },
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

.form-input-plus {
    width: 600px;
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