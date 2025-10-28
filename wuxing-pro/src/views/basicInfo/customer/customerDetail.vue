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
                                        <el-select v-model="formData.interestRuleType" clearable placeholder="请选择"
                                            class="form-input">
                                            <el-option v-for="item in optionsInterest" :key="item.value"
                                                :label="item.label" :value="item.value">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="6">
                                    <el-form-item label="利率：" prop="interestRule">
                                        <el-input placeholder="请输入" v-model="formData.interestRate" disabled
                                            class="form-input">
                                            <template slot="append">%</template>
                                        </el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <div class="font-bold mb-10">业务员计息</div>
                            <el-row>
                                <el-col :span="6">
                                    <el-form-item label="计息：" prop="empInterestRuleType">
                                        <el-select v-model="formData.empInterestRuleType" clearable placeholder="请选择"
                                            class="form-input">
                                            <el-option v-for="item in optionsSalesperson" :key="item.value"
                                                :label="item.label" :value="item.value">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="6">
                                    <el-form-item label="每日扣费：" prop="empInterestRate">
                                        <el-input placeholder="请输入" v-model="formData.empInterestRate" disabled
                                            class="form-input">
                                            <template slot="append">元</template>
                                        </el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form>
                        <div class="mt-10 mb-10">
                            <el-button type="primary" @click="onEdit">编辑</el-button>
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="订单信息" name="second">
                        <el-table :data="orderTableData" style="width: 100%">
                            <el-table-column prop="name" label="销售单号" align="center" width="150" />
                            <el-table-column prop="fzdy" label="本方单位" align="center" width="150" />
                            <el-table-column prop="xmmc" label="项目名称" align="center" width="150" />
                            <el-table-column prop="dztz" label="订单总重量/T" align="center" width="150" />
                            <el-table-column prop="je" label="销售订单总金额" align="center" width="150" />
                            <el-table-column prop="fzsl" label="发货重量/T" align="center" width="150" />
                            <el-table-column prop="ztsl" label="结算总重量/T" align="center" width="150" />
                            <el-table-column prop="je" label="结算总金额" align="center" width="150" />
                            <el-table-column prop="kje" label="已开票金额" align="center" width="150" />
                            <el-table-column prop="weikje" label="未开票金额" align="center" width="150" />
                            <el-table-column prop="ywbm" label="业务部门" align="center" width="150" />
                            <el-table-column prop="ywy" label="业务员" align="center" width="150" />
                            <el-table-column prop="kdrq" label="开单日期" align="center" width="150" />
                            <el-table-column prop="fzjh" label="是否关联框架合同" align="center" width="150" />
                            <el-table-column prop="zt" label="订单状态" align="center" width="150" fixed="right" />
                        </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="结算信息（按产品）" name="third">
                        <el-table :data="infoTableData" style="width: 100%">
                            <el-table-column type="selection" align="center" width="50" />
                            <el-table-column type="index" label="序号" align="center" width="50" />
                            <el-table-column prop="name" label="结算单编号" align="center" width="200" />
                            <el-table-column prop="fzdy" label="结算时间" align="center" width="170" />
                            <el-table-column prop="xmmc" label="项目名称" align="center" width="150" />
                            <el-table-column prop="dztz" label="订单编号" align="center" width="150" />
                            <el-table-column prop="pz" label="品种" align="center" width="150" />
                            <el-table-column prop="kccz" label="库存材质" align="center" width="150" />
                            <el-table-column prop="htcz" label="合同材质" align="center" width="150" />
                            <el-table-column prop="fgbh" label="钢厂" align="center" width="150" />
                            <el-table-column prop="ckbh" label="仓库" align="center" width="150" />
                            <el-table-column prop="gg" label="规格" align="center" width="150" />
                            <el-table-column prop="ms" label="米数" align="center" width="150" />
                            <el-table-column prop="jsl" label="结算件数" align="center" width="150" />
                            <el-table-column prop="ztsl" label="结算重量/T" align="center" width="150" />
                            <el-table-column prop="jsdj" label="结算单价" align="center" width="150" />
                            <el-table-column prop="jszje" label="结算总金额" align="center" width="150" fixed="right" />
                        </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="开票记录" name="fourth">
                        <el-table :data="invoiceTableData" style="width: 100%">
                            <el-table-column type="index" label="序号" align="center" width="50" />
                            <el-table-column prop="name" label="结算单编号" align="center" width="200" />
                            <el-table-column prop="fzdy" label="结算时间" align="center" width="170" />
                            <el-table-column prop="xmmc" label="项目名称" align="center" width="150" />
                            <el-table-column prop="dztz" label="订单编号" align="center" width="150" />
                            <el-table-column prop="pz" label="品种" align="center" width="150" />
                            <el-table-column prop="kccz" label="库存材质" align="center" width="150" />
                            <el-table-column prop="htcz" label="合同材质" align="center" width="150" />
                            <el-table-column prop="fgbh" label="钢厂" align="center" width="150" />
                            <el-table-column prop="ckbh" label="仓库" align="center" width="150" />
                            <el-table-column prop="gg" label="规格" align="center" width="150" />
                            <el-table-column prop="ms" label="米数" align="center" width="150" />
                            <el-table-column prop="jsl" label="结算件数" align="center" width="150" />
                            <el-table-column prop="ztsl" label="结算重量/T" align="center" width="150" />
                            <el-table-column prop="" label="开票数量" align="center" width="150" />
                            <el-table-column prop="jsdj" label="开票单价" align="center" width="150" />
                            <el-table-column prop="jszje" label="开票总金额" align="center" width="150" />
                            <el-table-column prop="jszje" label="开票时间" align="center" width="150" />
                            <el-table-column prop="jszje" label="本方公司" align="center" width="150" />
                        </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="收款记录" name="five">
                        <el-table :data="recordsableData" style="width: 100%">
                            <el-table-column prop="" label="本方公司" width="150" />
                            <el-table-column prop="" label="收款金额" width="150" />
                            <el-table-column prop="" label="收款时间" width="150" fixed="right" />
                        </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="退货信息" name="six">退货信息</el-tab-pane>
                    <el-tab-pane label="滞纳金记录" name="seven">滞纳金记录</el-tab-pane>
                    <el-tab-pane label="客户修改记录" name="eight">客户修改记录</el-tab-pane>
                </el-tabs>
            </div>
        </div>
    </div>
</template>

<script>
import { getCustomer, getCustomerFinance, getDeliveryRequirements } from '@/api/bus/customer.js'
import { listCustomerShippingRequirement } from '@/api/bus/customerShippingRequirement.js'
export default {
    name: '',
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
                { name: '本方公司', jine: 20493.03, yijine: 20493.03, kje: 20493.03, weikje: 20493.03, yijine: 20493.03, jine: 20493.03, yijine: 20493.03 },
                { name: '对方公司', jine: 20493.03, yijine: 20493.03, kje: 20493.03, weikje: 20493.03, yijine: 20493.03, jine: 20493.03, yijine: 20493.03 },
            ],
            yaoqiuTableData: [
                { adress: '地址1', xmmc: '项目名称1', fhrq: '2023-01-01' },
                { adress: '地址2', xmmc: '项目名称2', fhrq: '2023-02-01' },
            ],
            formData: {
                interestRuleType: 1,
                interestRule: null,
                empInterestRuleType: 1,
                empInterestRate: null,
            },
            invoiceTableData: [

            ],
            formRules: {
            },
            recordsableData: [],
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
            orderTableData: [
                { name: '销售单号1', khmc: '客户名称1', fzdy: '本方单位1', xmmc: '项目名称1', djsl: '10', dztz: '100', je: '1000', fzsl: '50', ztsl: '50', je: '500', kje: '500', weikje: '0', ywbm: '业务部门1', ywy: '业务员1', kdrq: '2023-01-01', fzjh: '是', zt: '已完成' },
                { name: '销售单号2', khmc: '客户名称2', fzdy: '本方单位2', xmmc: '项目名称2', djsl: '20', dztz: '200', je: '2000', fzsl: '100', ztsl: '100', je: '1000', kje: '1000', weikje: '0', ywbm: '业务部门2', ywy: '业务员2', kdrq: '2023-02-01', fzjh: '是', zt: '已完成' },
            ],
            activeName: 'first',
            infoTableData: [
                { name: '结算单编号1', fzdy: '2023-01-01', xmmc: '项目名称1', dztz: '订单编号1', pz: '品种1', kccz: '库存材质1', htcz: '合同材质1', fgbh: '钢厂1', ckbh: '仓库1', gg: '规格1', ms: '1000', jsl: '50', ztsl: '50', jsdj: '1000', jszje: '50000' },
            ],

            info: {},
            queryId: this.$route.query.id ? Number(this.$route.query.id) : null,
        }
    },
    created() {
        // this.getDetail()
        // this.getFinance()
        // this.getRequire()
    },
    methods: {
        getDetail() {
            getCustomer({ id: this.queryId }).then(res => {
                console.log(res, '=======resssss客户详情')
                if (res.code === 200) {
                    // this.info = res.data
                }
            })
        },
        getFinance() {
            getCustomerFinance({ id: this.queryId }).then(res => {
                console.log(res, '=======resssss客户财务详情')
                if (res.code === 200) {
                    // this.feeList = res.data.total
                    // this.feeTableData = res.data.list.ITEMS
                }
            })
        },
        getRequire() {
            listCustomerShippingRequirement({ id: this.queryId }).then(res => {
                console.log(res, '=======resssss客户发货要求')
                if (res.code === 200) {
                    // this.yaoqiuTableData = res.data.ITEMS
                }
            })
        },
        onEdit() {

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