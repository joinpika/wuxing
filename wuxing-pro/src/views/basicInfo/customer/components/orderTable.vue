<!-- api 销售订单 -->
<template>
    <el-table :data="orderTableData" style="width: 100%">
        <el-table-column prop="orderSerialNo" label="销售单号" align="center" width="150" />
        <el-table-column prop="deptName" label="本方单位" align="center" width="150" />
        <el-table-column prop="projectName" label="项目名称" align="center" width="150" />
        <el-table-column prop="totalOrderWeight" label="订单总重量/T" align="center" width="150" />
        <el-table-column prop="totalOrderAmount" label="销售订单总金额" align="center" width="150" />
        <el-table-column prop="deliveryWeight" label="发货重量/T" align="center" width="150" />
        <el-table-column prop="totalSettledWeight" label="结算总重量/T" align="center" width="150" />
        <el-table-column prop="totalSettledAmount" label="结算总金额" align="center" width="150" />
        <el-table-column prop="totalInvoicedAmount" label="已开票金额" align="center" width="150" />
        <el-table-column prop="unInvoiceAmount" label="未开票金额" align="center" width="150" />
        <el-table-column prop="departmentName" label="业务部门" align="center" width="150" />
        <el-table-column prop="" label="业务员" align="center" width="150" />
        <el-table-column prop="orderDate" label="开单日期" align="center" width="150" />
        <el-table-column prop="isFrameworkContract" label="是否关联框架合同" align="center" width="150">
            <template slot-scope="scope">
                {{ scope.row.isFrameworkContract === 1 ? '是' : '否' }}
            </template>
        </el-table-column>
        <el-table-column prop="orderStatus" label="订单状态" align="center" width="150" fixed="right">
            <template slot-scope="scope">
                <span v-if="scope.row.orderStatus === 0">草稿</span>
                <span v-if="scope.row.orderStatus === 1">已下单</span>
                <span v-if="scope.row.orderStatus === 2">发货中</span>
                <span v-if="scope.row.orderStatus === 3">已完成</span>
                <span v-if="scope.row.orderStatus === 4">作废</span>
            </template>
        </el-table-column>
    </el-table>
</template>
<script>
import { listSalesOrder } from '@/api/bus/salesOrder.js'
export default {
    props: {
        id: {
            type: Number,
            default: null
        }
    },
    data() {
        return {
            orderTableData: [],
        }
    },
    created() {
        this.getOrderTableData()
    },
    methods: {
        getOrderTableData() {
            listSalesOrder({ customerId: this.id }).then(res => {
                console.log(res, '========销售订单列表')
                if (res.code == 200) {
                    this.orderTableData = res.rows || []
                }
            })
        }
    },
}
</script>
<style scoped></style>