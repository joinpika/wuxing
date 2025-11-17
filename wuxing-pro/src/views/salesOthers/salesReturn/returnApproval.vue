<template>
    <div class="container">
        <div class="form-function">
            <h4>基础信息</h4>
            <div class="ml-20">
                <el-row class="mb-10">
                    <el-col :span="6">
                        客户名称：***客户
                    </el-col>
                    <el-col :span="6">
                        项目名称：***项目
                    </el-col>
                    <el-col :span="6">
                        选择订单：2323432432
                    </el-col>
                    <el-col :span="6">
                        选择结算单：424234235245
                    </el-col>
                </el-row>
                <el-row class="mb-10">
                    <el-col :span="6">
                        退货总重量：200
                    </el-col>
                    <el-col :span="6">
                        退货总金额：200000
                    </el-col>
                    <el-col :span="6">
                        退货运费总金额：300000
                    </el-col>
                </el-row>
                <el-row class="mb-10">
                    <el-col :span="6">
                        结算金额：200000
                    </el-col>
                    <el-col :span="6">
                        收款金额：200000
                    </el-col>
                    <el-col :span="6">
                        应收款：200000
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
                <el-table-column label="库存材质" align="center" prop="inventoryMaterial" />
                <el-table-column label="合同材质" align="center" prop="contractMaterial" />
                <el-table-column label="规格" align="center" prop="specifications" />
                <el-table-column label="米数" align="center" prop="meterage" />
                <el-table-column label="钢厂" align="center" prop="steelMill" />
                <el-table-column label="仓库" align="center" prop="warehouse" />
                <el-table-column label="结算件数" align="center" prop="quantity" />
                <el-table-column label="结算重量/T" align="center" prop="weight" width="150" />
                <el-table-column label="退货件数" align="center" prop="availableWeight" width="150">

                </el-table-column>
                <el-table-column label="退货重量" align="center" prop="deliveryedWeight" width="150">

                </el-table-column>
                <el-table-column label="退货仓库" align="center" prop="returnWarehouse" width="150">

                </el-table-column>

                <el-table-column label="销售单价" align="center" prop="unDeliveredWeight" width="150" />
                <el-table-column label="结算总金额" align="center" prop="totalWeight" width="150" />
                <el-table-column label="退货运费单价" align="center" prop="freightUnitPrice" width="150">

                </el-table-column>
                <el-table-column label="运费结算单价" align="center" prop="freightTotal" width="150" />
                <el-table-column label="运费结算总价" align="center" prop="freightTotal" width="150" fixed="right" />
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
export default {
    data() {
        return {




        }
    },
    methods: {
        onReject() {

        },
        onPass() {

        },
        onBack() {

        },
    }
}
</script>
<style scoped></style>