<!-- 订单结算-结算明细查看 -->
<template>
    <div class="container">
        <!-- <h4>结算明细</h4> -->
        <div class="form-head">
            <el-form :model="settleForm" :inline="true" ref="searchFormRef" :label-width="labelWidth">
                <el-form-item label="本方公司：" prop="deptId">
                    <el-select v-model="settleForm.deptId" disabled placeholder="请选择" class="form-input" clearable>
                        <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId" />
                    </el-select>
                </el-form-item>
                <el-form-item label="客户名称：" prop="customerId">
                    <el-select v-model="settleForm.customerId" disabled placeholder="请选择" class="form-input">
                        <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                            :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：" prop="projectName">
                    <!-- <el-select v-model="settleForm.projectId" :disabled="isDisabled" placeholder="请输入查询"
                        class="form-input" clearable filterable :remote="true" :remote-method="remoteMethod"
                        :loading="loading">
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            :value="item.id" />
                    </el-select> -->
                    <!-- <el-select v-model="settleForm.projectId" disabled placeholder="请输入查询"
                        class="form-input" clearable filterable>
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            :value="item.id" />
                    </el-select> -->
                    <el-input v-model="settleForm.projectName" disabled placeholder="请输入" class="form-input" />
                </el-form-item>
                <el-form-item label="销售单号：" prop="salesOrderNo">
                    <el-input v-model="settleForm.salesOrderNo" disabled placeholder="请输入" class="form-input" />
                </el-form-item>
                <el-form-item label="回单信息：">
                    <div class="text-line mainColor pointer">
                        {{ settleForm.deliveryReceipt || '暂无回单' }}
                        <!-- <single-upload disabled v-model="settleForm.deliveryReceipt" accept=".jpg,.jpeg,.png,.pdf" /> -->
                    </div>
                </el-form-item>
            </el-form>
        </div>
        <div class="form-function">
            <el-button type="primary" icon="el-icon-download" @click="handleExport" class="form-btn">导出</el-button>
        </div>
        <div class="form-table">
            <el-table :data="tableData" show-summary style="width: 100%"
                :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column type="index" label="序号" width="55" align="center" />
                <el-table-column prop="deliveryNo" align="center" label="发货编号" width="170" />
                <el-table-column prop="deliveryDate" align="center" label="发货时间" width="170" />
                <el-table-column prop="productType" align="center" label="品种" width="120" />
                <el-table-column prop="contractMaterial" align="center" label="库存材质" width="120" />
                <el-table-column prop="contractMaterial" align="center" label="合同材质" width="120" />
                <el-table-column prop="specification" align="center" label="规格" width="100" />
                <el-table-column prop="length" align="center" label="米数" width="100" />
                <el-table-column prop="steelMillName" align="center" label="钢厂" width="120" />
                <el-table-column prop="warehouseName" align="center" label="仓库" width="120" />
                <el-table-column prop="deliveryQuantity" align="center" label="发货件数" width="100" />
                <el-table-column prop="deliveryWeight" align="center" label="发货重量/T" width="100" />
                <el-table-column prop="settledQuantity" align="center" label="本次结算件数" width="140" />
                <el-table-column prop="settledWeight" align="center" label="本次结算重量/T" width="140" />
                <el-table-column prop="settleUnitPrice" align="center" label="结算单价" width="100" />
                <el-table-column prop="" align="center" label="结算总价" width="120" />
                <el-table-column prop="salesUnitPrice" align="center" label="销售单价" width="120" />
                <el-table-column prop="salesAmount" align="center" label="销售总价" fixed="right" width="120" />
            </el-table>
        </div>
    </div>
</template>
<script>
import { listSalesSettleDetail } from '@/api/bus/salesSettleDetail.js'
import { getSalesSettle } from '@/api/bus/salesSettle.js'
import { listOurCompanyAll, listCustomerAll, listProjectAll } from '@/api/bus/index.js'
import SingleUpload from '@/components/upload/index.vue';
export default {
    props: {
        id: {
            type: Number,
            default: null
        }
    },
    components: {
        SingleUpload,
    },
    data() {
        return {
            labelWidth: '120px',
            settleForm: {
                deptId: null,
                customerId: null,
                projectId: null,
                salesOrderNo: '',
                deliveryReceipt: '',
            },
            companyOptions: [],
            customerOptions: [],
            projectOptions: [],
            tableData: [],
            total: 0,
        };
    },
    created() {
        this.getMainJs();
        this.getSubJs()
        this.getCompanyList()
        this.getCustomerList()
        // this.getProjectList()
    },
    methods: {
        getCompanyList() {
            listOurCompanyAll().then(res => {
                // console.log(res, '========所有本方公司')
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
        // getProjectList() {
        //     listProjectAll().then(res => {
        //         console.log(res, '========所有项目')
        //         if (res.code == 200) {
        //             this.projectOptions = res.rows
        //         }
        //     })
        // },
        getMainJs() {
            getSalesSettle(this.id).then(res => {
                console.log(res, '========结算明细主详情')
                if (res.code == 200) {
                    this.settleForm = res.data
                }
            })
        },
        getSubJs() {
            let params = {
                settleId: this.id
            }
            listSalesSettleDetail(params).then(res => {
                console.log(res, '========结算明细副详情')
                if (res.code == 200) {
                    this.tableData = res.rows
                }
            })
        },
        handleReset() {
            this.settleForm = {
                deptId: null,
                customerId: null,
                projectName: null,
                salesOrderNo: '',
                deliveryReceipt: '',
            };
        },
        handleExport() {
            this.$message.success('导出成功！');
        },
    },
};
</script>
<style scoped>
.form-input {
    width: 220px;
}
</style>