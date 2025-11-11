<template>
    <div class="container">
        <div class="padding-form">
            <el-row class="mb-10">
                <el-col :span="6">
                    <span class="font-gray">客户名称：</span><span>{{ info.customerName }}</span>
                </el-col>
                <el-col :span="18">
                    <span class="font-gray">地址：</span><span>{{ info.detailedAddress }}</span>
                </el-col>
            </el-row>
            <el-row class="mb-10">
                <el-col :span="6">
                    <span class="font-gray">发票抬头：</span><span>{{ info.invoiceTitle }}</span>
                </el-col>
                <el-col :span="6">
                    <span class="font-gray">税号：</span><span>{{ info.taxNumber }}</span>
                </el-col>
                <el-col :span="6">
                    <span class="font-gray">开户行：</span><span>{{ info.openingBank }}</span>
                </el-col>
                <el-col :span="6">
                    <span class="font-gray">开户地址：</span><span>{{ info.bankAddress }}</span>
                </el-col>
            </el-row>
            <el-row class="mb-10">
                <el-col :span="6">
                    <span class="font-gray">开户账号：</span><span>{{ info.bankAccount }}</span>
                </el-col>
                <el-col :span="6">
                    <span class="font-gray">账期：</span><span>{{ info.accountPeriod }}</span>
                </el-col>
                <el-col :span="6">
                    <span class="font-gray">垫资额度：</span><span>{{ info.financingLimit }}</span>
                </el-col>
                <el-col :span="6">
                    <span class="font-gray">开票备注：</span><span>{{ info.invoiceNotes }}</span>
                </el-col>
            </el-row>
            <div class="mt-20 card-list">
                <!-- <div v-for="item in feeGroup">
                <el-card shadow="hover" class="card-font">
                    <div class="font-gray mb-10">{{ item.name }}</div>
                    <div class="font-blue">{{ item.num }}</div>
                </el-card>
            </div> -->
                <el-card shadow="hover" class="card-font">
                    <div class="font-gray mb-10">已收金额合计（元）</div>
                    <div class="font-blue">{{ feeList.receiveAmount }}</div>
                </el-card>
                <el-card shadow="hover" class="card-font">
                    <div class="font-gray mb-10">应收金额合计（元）</div>
                    <div class="font-blue">{{ feeList.dueAmount }}</div>
                </el-card>
                <el-card shadow="hover" class="card-font">
                    <div class="font-gray mb-10">已开票金额合计（元）</div>
                    <div class="font-blue">{{ feeList.invoiceAmount }}</div>
                </el-card>
                <el-card shadow="hover" class="card-font">
                    <div class="font-gray mb-10">未开票金额合计（元）</div>
                    <div class="font-blue">{{ feeList.unInvoiceAmount }}</div>
                </el-card>
                <el-card shadow="hover" class="card-font">
                    <div class="font-gray mb-10">逾期未收违约金合计（元）</div>
                    <div class="font-blue">{{ feeList.unSettledLatFee }}</div>
                </el-card>
                <el-card shadow="hover" class="card-font">
                    <div class="font-gray mb-10">已结算返利（元）</div>
                    <div class="font-blue">{{ feeList.settledRebateAmount }}</div>
                </el-card>
                <el-card shadow="hover" class="card-font">
                    <div class="font-gray mb-10">已结算承兑贴息（元）</div>
                    <div class="font-blue">{{ feeList.settledAcceptanceDiscountAmount }}</div>
                </el-card>
            </div>
            <div class="font-bold mb-10">财务信息</div>
            <el-table :data="feeTableData" style="width: 100%">
                <el-table-column prop="ourCompany" label="本方公司" align="center" />
                <el-table-column prop="receiveAmount" label="已收金额" align="center" width="200" />
                <el-table-column prop="dueAmount" label="应收金额" align="center" width="200" />
                <el-table-column prop="invoiceAmount" label="已开票金额" align="center" width="200" />
                <el-table-column prop="unInvoiceAmount" label="未开票金额" align="center" width="200" />
                <el-table-column prop="unSettledLatFee" label="逾期未收违约金金额" align="center" width="170" />
                <el-table-column prop="settledRebateAmount" label="已结算返利" align="center" width="200" />
                <el-table-column prop="settledAcceptanceDiscountAmount" label="已结算承兑贴息" align="center" width="150"
                    fixed="right" />
            </el-table>
            <div class="font-bold mb-10 mt-20">发货要求</div>
            <el-table :data="yaoqiuTableData" style="width: 100%">
                <el-table-column prop="shippingAddress" label="地址" align="center" />
                <el-table-column prop="projectName" label="项目名称" align="center" />
                <el-table-column prop="shippingRequirements" label="发货要求" align="center" />
            </el-table>
            <div class="mt-20">
                <el-tabs v-model="activeName" @tab-click="handleClick">
                    <el-tab-pane label="计息规则" name="first">
                        <div class="font-bold mb-10">客户计息</div>
                        <el-form :model="formData" label-width="100px" :rules="formRules" ref="formRef">
                            <el-row>
                                <el-col :span="6">
                                    <el-form-item label="利率规则：" prop="interestRuleType">
                                        <el-select v-model="formData.interestRuleType" :disabled="isCalculation"
                                            clearable placeholder="请选择" class="form-input">
                                            <el-option v-for="item in optionsInterest" :key="item.value"
                                                :label="item.label" :value="item.value">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="6">
                                    <el-form-item label="利率：" prop="interestRate">
                                        <el-input placeholder="请输入" v-model="formData.interestRate"
                                            :disabled="isCalculation" class="form-input">
                                            <template slot="append">%</template>
                                        </el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <div class="font-bold mb-10">业务员计息</div>
                            <el-row>
                                <el-col :span="6">
                                    <el-form-item label="计息：" prop="empInterestRuleType">
                                        <el-select v-model="formData.empInterestRuleType" clearable
                                            :disabled="isCalculation" placeholder="请选择" class="form-input">
                                            <el-option v-for="item in optionsSalesperson" :key="item.value"
                                                :label="item.label" :value="item.value">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="6">
                                    <el-form-item label="每日扣费：" prop="empInterestRate">
                                        <el-input placeholder="请输入" v-model="formData.empInterestRate"
                                            :disabled="isCalculation" class="form-input">
                                            <template slot="append">元</template>
                                        </el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form>
                        <div class="mt-10 mb-10">
                            <el-button type="primary" @click="onEdit">编辑</el-button>
                            <el-button type="primary" v-if="!isCalculation" @click="onSave">保存</el-button>
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="订单信息" name="second">
                        <order-table :queryId="queryId" />
                    </el-tab-pane>
                    <el-tab-pane label="结算信息（按产品）" name="third">
                        <settle-table :queryId="queryId" />
                    </el-tab-pane>
                    <el-tab-pane label="开票记录" name="fourth">
                        <invoice-table :queryId="queryId" />
                    </el-tab-pane>
                    <el-tab-pane label="收款记录" name="five">
                        <pay-table :queryId="queryId" />
                    </el-tab-pane>
                    <el-tab-pane label="退货信息" name="six">
                        <back-table :queryId="queryId" />
                    </el-tab-pane>
                    <el-tab-pane label="滞纳金记录" name="seven">
                        <late-table :queryId="queryId" />
                    </el-tab-pane>
                    <el-tab-pane label="客户修改记录" name="eight">
                        <edit-table :queryId="queryId" />
                    </el-tab-pane>
                </el-tabs>
            </div>
        </div>
    </div>
</template>

<script>
import { getCustomer, getCustomerFinance, getDeliveryRequirements } from '@/api/bus/customer.js'
import { listCustomerShippingRequirement } from '@/api/bus/customerShippingRequirement.js'
import orderTable from '@/views/basicInfo/customer/components/orderTable.vue'
import settleTable from '@/views/basicInfo/customer/components/settleTable.vue'
import invoiceTable from '@/views/basicInfo/customer/components/invoiceTable.vue'
import payTable from '@/views/basicInfo/customer/components/payTable.vue'
import backTable from '@/views/basicInfo/customer/components/backTable.vue'
import lateTable from '@/views/basicInfo/customer/components/lateTable.vue'
import editTable from '@/views/basicInfo/customer/components/editTable.vue'
import { updateCustomer } from '@/api/bus/customer.js'
export default {
    components: {
        orderTable,
        settleTable,
        invoiceTable,
        payTable,
        backTable,
        lateTable,
        editTable
    },
    data() {
        return {
            // feeGroup: [
            //     { name: '已收金额合计（元）', num: 20493.03 },
            //     { name: '应收金额合计（元）', num: 20493.03 },
            //     { name: '已开票金额合计（元）', num: 20493.03 },
            //     { name: '未开票金额合计（元）', num: 20493.03 },
            //     { name: '逾期未收违约金合计（元）', num: 20493.03 },
            //     { name: '已结算返利（元）', num: 20493.03 },
            //     { name: '已结算承兑贴息（元）', num: 20493.03 },
            // ],
            feeList: {},
            feeTableData: [
                // { name: '本方公司', jine: 20493.03, yijine: 20493.03, kje: 20493.03, weikje: 20493.03, yijine: 20493.03, jine: 20493.03, yijine: 20493.03 },
                // { name: '对方公司', jine: 20493.03, yijine: 20493.03, kje: 20493.03, weikje: 20493.03, yijine: 20493.03, jine: 20493.03, yijine: 20493.03 },
            ],
            yaoqiuTableData: [
                // { adress: '地址1', xmmc: '项目名称1', fhrq: '2023-01-01' },
                // { adress: '地址2', xmmc: '项目名称2', fhrq: '2023-02-01' },
            ],
            formData: {
                interestRuleType: 1,
                interestRate: null,
                empInterestRuleType: 1,
                empInterestRate: null,
            },
            formRules: {},
            optionsInterest: [
                { value: 1, label: '按年' },
                { value: 2, label: '按月' },
                { value: 3, label: '按日（利率）' },
                { value: 4, label: '按日（单价）' }
            ],
            optionsSalesperson: [
                { value: 1, label: '按利率' },
                { value: 2, label: '按日（单价）' },
            ],
            activeName: 'first',
            isCalculation: true,
            info: {},
            queryId: this.$route.query.id ? Number(this.$route.query.id) : 1,
        }
    },
    created() {
        this.getDetail()
        this.getFinance()
        this.getRequire()
    },
    methods: {
        getDetail() {
            getCustomer(this.queryId).then(res => {
                console.log(res, '=======resssss客户详情')
                if (res.code === 200) {
                    this.info = res.data
                    this.formData = {
                        interestRuleType: res.data.interestRuleType,
                        interestRate: res.data.interestRate,
                        empInterestRuleType: res.data.empInterestRuleType,
                        empInterestRate: res.data.empInterestRate,
                    }
                }
            })
        },
        getFinance() {
            getCustomerFinance(this.queryId).then(res => {
                console.log(res, '=======resssss客户财务详情')
                if (res.code === 200) {
                    this.feeList = res.data.total
                    this.feeTableData = res.data.list
                }
            })
        },
        getRequire() {
            let params = {
                customerId: this.queryId
            }
            listCustomerShippingRequirement(params).then(res => {
                console.log(res, '=======resssss客户发货要求')
                if (res.code === 200) {
                    this.yaoqiuTableData = res.rows
                }
            })
        },
        onEdit() {
            this.isCalculation = false
        },
        onSave() {
            let params = {
                id: this.queryId,
                interestRuleType: this.formData.interestRuleType,
                interestRate: Number(this.formData.interestRate),
                empInterestRuleType: this.formData.empInterestRuleType,
                empInterestRate: Number(this.formData.empInterestRate),
            }
            updateCustomer(params).then(res => {
                console.log(res, '=======resssss客户详情')
                if (res.code === 200) {
                    this.$message({
                        message: '编辑成功',
                        type: 'success'
                    })
                }
            })
            this.isCalculation = true
        },
        handleClick(tab, event) {
            console.log(tab, event);
        }
    }
}
</script>

<style scoped>
.font-gray {
    color: #909399;
}

.font-blue {
    color: #409eff;
}

.card-font {
    text-align: center;
    margin: 0 15px 15px 0;
    width: 250px;
}

.card-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
}

.font-bold {
    font-weight: bold;
    font-size: 16px;
}

.mt-20 {
    margin-top: 20px;
}




.mb-20 {
    margin-bottom: 20px;
}
</style>