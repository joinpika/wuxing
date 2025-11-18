<template>
    <div class="container">
        <div class="form-function">
            <h4>基础信息</h4>
            <div class="ml-20">
                <el-row class="mb-10">
                    <el-col :span="6">
                        客户名称：{{ basicInfo.customerName || '--' }}
                    </el-col>
                    <el-col :span="6">
                        项目名称：{{ basicInfo.projectName || '--' }}
                    </el-col>
                    <el-col :span="6">
                        选择订单：{{ basicInfo.returnNo || '--' }}
                    </el-col>
                    <el-col :span="6">
                        选择结算单：{{ basicInfo.settleNo || '--' }}
                    </el-col>
                </el-row>
                <el-row class="mb-10">
                    <el-col :span="6">
                        退货总重量：{{ basicInfo.totalWeight || '--' }}
                    </el-col>
                    <el-col :span="6">
                        退货总金额：{{ basicInfo.totalReturnAmount || '--' }}
                    </el-col>
                    <el-col :span="6">
                        退货运费总金额：{{ basicInfo.totalFreightAmount || '--' }}
                    </el-col>
                </el-row>
                <el-row class="mb-10">
                    <el-col :span="6">
                        结算金额：{{ basicInfo.settleAmount || '--' }}
                    </el-col>
                    <el-col :span="6">
                        收款金额：{{ basicInfo.receiveAmount || '--' }}
                    </el-col>
                    <el-col :span="6">
                        应收款：{{ basicInfo.receivableAmount || '--' }}
                    </el-col>
                    <el-col :span="6">
                        未开票：200000
                    </el-col>
                </el-row>
                <el-row class="mb-10">
                    <el-col :span="6">
                        账期：30天
                    </el-col>
                </el-row>
            </div>

        </div>
        <div class="form-function">
            <h4>退货明细</h4>
            <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column label="序号" width="60" align="center" type="index" />
                <el-table-column label="品种" align="center" prop="productType" />
                <el-table-column label="库存材质" align="center" prop="material" />
                <el-table-column label="合同材质" align="center" prop="contractMaterial" />
                <el-table-column label="规格" align="center" prop="specification" />
                <el-table-column label="米数" align="center" prop="length" />
                <el-table-column label="钢厂" align="center" prop="steelMill" />
                <el-table-column label="仓库" align="center" prop="warehouse" />
                <el-table-column label="结算件数" align="center" prop="settleQuantity" />
                <el-table-column label="结算重量/T" align="center" prop="settleWeight" width="150" />
                <el-table-column label="退货件数" align="center" prop="returnQuantity" width="150" />
                <el-table-column label="退货重量" align="center" prop="returnWeight" width="150" />
                <el-table-column label="退货仓库" align="center" prop="returnWarehouseName" width="150" />
                <el-table-column label="销售单价" align="center" prop="saleUnitPrice" width="150" />
                <el-table-column label="结算总金额" align="center" prop="settlementAmount" width="150" />
                <el-table-column label="退货运费单价" align="center" prop="freightUnitPrice" width="150" />
                <el-table-column label="运费结算单价" align="center" prop="deliveryFreightUnitPrice" width="150" />
                <el-table-column label="运费结算总价" align="center" prop="deliveryFreightTotal" width="150" fixed="right" />
            </el-table>
        </div>
        <div class="form-submit">
            <el-button class="mb-10 mr-10 form-btn" type="danger" @click="onReject">拒绝</el-button>
            <el-button class="mb-10 mr-10 form-btn" type="primary" @click="onPass">通过</el-button>
            <el-button class="mb-10" @click="onBack">返回</el-button>
        </div>
    </div>
</template>
<script>
import { listSalesReturnDetail } from '@/api/bus/salesReturnDetail.js'
import { getSalesReturn } from '@/api/bus/salesReturn.js'
export default {
    data() {
        return {
            queryId: Number(this.$route.query.id) || null,
            tableData: [],
            basicInfo: {}
        }
    },
    created() {
        this.getBasic()
        this.getDetailTable()
    },
    methods: {
        onReject() {

        },
        onPass() {

        },
        onBack() {

        },
        getBasic() {
            getSalesReturn(this.queryId).then(res => {
                console.log(res, '========退货基本信息')
                if (res.code === 200) {
                    this.basicInfo = res.data || {}
                }
            })
        },
        getDetailTable() {
            listSalesReturnDetail({ salesReturnId: this.queryId }).then(res => {
                console.log(res, '========退货明细')
                if (res.code === 200) {
                    this.tableData = res.rows || []
                }
            })
        }
    }
}
</script>
<style scoped></style>