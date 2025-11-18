<template>
    <div class="container">
        <!-- 搜索区域 -->
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWith">
                <el-form-item label="本方公司：">
                    <el-select v-model="searchForm.deptId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId" />
                    </el-select>
                </el-form-item>
                <el-form-item label="客户名称：">
                    <el-select v-model="searchForm.companyId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                            :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="时间段：">
                    <el-date-picker v-model="timePeriod" type="daterange" value-format="yyyy-MM-dd" range-separator="至"
                        start-placeholder="开始日期" end-placeholder="结束日期" class="form-input" />
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary" @click="getList">搜索</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <div class="mt-10 mb-10">
            <el-card shadow="hover" class="text-center" style="width: 300px;">
                {{ allAmount }}
                <p>收款总金额</p>
            </el-card>
        </div>

        <!-- 操作按钮区域 -->
        <div class="form-function btn-group">
            <el-button type="primary" icon="el-icon-plus" class="form-btn" plain @click="handleAdd">新增</el-button>
        </div>

        <!-- 产品信息表格 -->
        <div class="form-table">
            <el-table :data="productData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column prop="deptName" label="本方公司" align="center" />
                <el-table-column prop="companyName" label="客户名称" width="150" align="center" />
                <el-table-column prop="collectionAmount" label="收款金额" align="center" width="120" />
                <el-table-column prop="referenceRegionMill" label="是否承兑" align="center" width="120">
                    <template slot-scope="scope">
                        {{ scope.row.isAcceptance === 1 ? '是' : '否' }}
                    </template>
                </el-table-column>
                <el-table-column prop="acceptanceType" label="承兑类型" align="center" width="120">
                    <template slot-scope="scope">
                        {{ scope.row.acceptanceType == 'bank' ? '银行承兑' : '商业承兑' }}
                    </template>
                </el-table-column>
                <el-table-column prop="acceptanceSubject" label="承兑主体" align="center" width="100" />
                <el-table-column prop="maturityDate" label="到期日" width="170" align="center" />
                <el-table-column prop="remarks" label="备注" width="180" align="center" :overflow-tooltip="true" />
                <el-table-column prop="collectionDate" label="收款时间" width="170" align="center" fixed="right" />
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
                    <el-col :span="12">
                        <el-form-item label="收款时间：" prop="collectionDate">
                            <el-date-picker v-model="dialogForm.collectionDate" value-format="yyyy-MM-dd" type="date"
                                placeholder="请选择" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="本方公司：" prop="deptId">
                            <el-select v-model="dialogForm.deptId" placeholder="请选择" class="form-input">
                                <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="客户名称：" prop="companyId">
                            <el-select v-model="dialogForm.companyId" placeholder="请选择" class="form-input">
                                <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                                    :value="item.id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="收款金额：" prop="collectionAmount">
                            <el-input v-model="dialogForm.collectionAmount" placeholder="请输入" class="form-input" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="是否承兑：" prop="isAcceptance">
                            <el-radio-group v-model="dialogForm.isAcceptance">
                                <el-radio :label="1">是</el-radio>
                                <el-radio :label="0">否</el-radio>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="承兑类型：" prop="acceptanceType">
                            <el-select v-model="dialogForm.acceptanceType" placeholder="请选择" class="form-input">
                                <el-option label="银行承兑" value="bank"></el-option>
                                <el-option label="商业承兑" value="commercial"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="承兑主体：" prop="acceptanceSubject">
                            <el-input v-model="dialogForm.acceptanceSubject" placeholder="请输入" class="form-input" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="到期日：" prop="maturityDate">
                            <el-date-picker v-model="dialogForm.maturityDate" value-format="yyyy-MM-dd" type="date"
                                placeholder="请选择" />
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
// import { getToken } from '@/utils/auth'
// import { listSalesPricing, listSalesPricingArea, listBusDayPricingHistory, importBusDayPricing } from '@/api/bus/salesPricing'
// import { listDayPricing, updateDayPricing, delDayPricing, } from '@/api/bus/dayPricing.js'
import { getSalesCollectionAmount, addSalesCollection, listSalesCollection } from '@/api/bus/salesCollection.js'
import { listOurCompanyAll, listCustomerAll, listOrderNoAll } from '@/api/bus/index.js'
export default {
    data() {
        return {
            labelWith: '110px',
            labelWithDialog: '130px',
            searchForm: {
                deptId: null,
                companyId: null,
                startTime: '',
                endTime: '',
                pageNum: 1,
                pageSize: 10, // 每页条数
            },

            timePeriod: [],
            allAmount: 0,
            companyOptions: [],
            customerOptions: [],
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
            dialogForm: {
                collectionDate: '',
                deptId: null,
                companyId: null,
                collectionAmount: '',
                isAcceptance: 1,
                acceptanceType: 'bank',
                acceptanceSubject: '',
                maturityDate: '',
            },
            dialogTitle: '',
            dialogVisible: false,
            currentProduct: null,
            total: 0,
            drawer: false,
            direction: 'rtl',
        }
    },
    created() {
        this.getCompanyList()
        this.getCustomerList()
        this.getList()
        this.getTotal()
    },
    methods: {
        getTotal() {
            getSalesCollectionAmount(this.searchForm).then(res => {
                console.log(res, '=====统计')
                if (res.code === 200) {
                    this.allAmount = res.data || 0
                }
            })
        },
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
            let params = {
                deptId: this.searchForm.deptId,
                companyId: this.searchForm.companyId,
                startTime: this.timePeriod ? this.timePeriod[0] : '',
                endTime: this.timePeriod ? this.timePeriod[1] : '',
                pageNum: this.searchForm.pageNum,
                pageSize: this.searchForm.pageSize,
            }
            listSalesCollection(params).then(res => {
                console.log(res, '=====销售收款主表')
                if (res.code === 200) {
                    this.productData = res.rows
                    this.total = res.total
                }
            })
        },
        // 重置搜索条件
        handleReset() {
            this.searchForm = {
                deptId: null,
                companyId: null,
                startTime: '',
                endTime: '',
                pageNum: 1,
                pageSize: 10, // 每页条数
            }
            this.timePeriod = []
            this.getList()
        },
        handleSubmit() {
            let params = {
                collectionDate: this.dialogForm.collectionDate,
                deptId: this.dialogForm.deptId,
                companyId: this.dialogForm.companyId,
                collectionAmount: Number(this.dialogForm.collectionAmount),
                isAcceptance: this.dialogForm.isAcceptance,
                acceptanceType: this.dialogForm.acceptanceType,
                acceptanceSubject: this.dialogForm.acceptanceSubject,
                maturityDate: this.dialogForm.maturityDate,
            }
            console.log(params, '=====新增销售收款')
            addSalesCollection(params).then(res => {
                if (res.code === 200) {
                    this.$message.success('更新成功')
                    this.getList()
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
        handleCurrentChange(val) {
            this.searchForm.pageNum = val
            this.getList()
        },
        handleSizeChange(val) {
            this.searchForm.pageSize = val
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