<!-- api 销售订单 -->
<template>
  <div>
    <div class="first-text">
      <el-button
        type="primary"
        class="form-btn"
        icon="el-icon-download"
        mini
        plain
        @click="handleExport"
      >导出</el-button>
    </div>
    <el-table show-summary border :summary-method="getTableSummaries" :data="orderTableData" style="width: 100%">
      <el-table-column prop="orderSerialNo" label="销售单号" align="center" width="200" :show-overflow-tooltip="true" />
      <el-table-column prop="deptName" label="本方单位" align="center" width="180" />
      <el-table-column prop="projectName" label="项目名称" align="center" width="200" :show-overflow-tooltip="true" />
      <el-table-column prop="totalOrderWeight" label="订单总重量/T" align="center" width="150" />
      <el-table-column prop="totalOrderAmount" label="销售订单总金额" align="center" width="150" />
      <el-table-column prop="deliveryWeight" label="发货重量/T" align="center" width="150" />
      <el-table-column prop="totalSettledWeight" label="结算总重量/T" align="center" width="150" />
      <el-table-column prop="totalSettledAmount" label="结算总金额" align="center" width="150" />
      <el-table-column prop="totalInvoicedAmount" label="已开票金额" align="center" width="150" />
      <el-table-column prop="unInvoiceAmount" label="未开票金额" align="center" width="150" />
      <el-table-column prop="departmentName" label="业务部门" align="center" width="150" />
      <el-table-column prop="empName" label="业务员" align="center" width="150" />
      <el-table-column prop="orderDate" label="开单日期" align="center" width="150" />
      <el-table-column prop="isFrameworkContract" label="是否关联框架合同" align="center" width="160">
        <template slot-scope="scope">
          {{ scope.row.isFrameworkContract === 1 ? '是' : '否' }}
        </template>
      </el-table-column>
      <el-table-column prop="orderCreatorName" label="创建人" align="center" />
      <el-table-column prop="createTime" label="创建时间" align="center" width="170" />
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
    <div class="text-right mt-10">
      <el-pagination
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        :page-size.sync="searchForm.pageSize"
        :current-page.sync="searchForm.pageNum"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>
<script>
import { getCustomer, getCustomerFinance, getDeliveryRequirements, listCustomer } from '@/api/bus/customer.js'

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
      total: 0,
      orderTableData: [],
      searchForm: {
        customerId: this.id,
        pageNum: 1,
        pageSize: 100
      }
    }
  },
  created() {
    this.getOrderTableData()
  },
  methods: {
    // 标记功能
    handleExport() {
      this.download('bus/salesOrder/export', {
        ...this.searchForm
      }, `订单信息_${new Date().getTime()}.xlsx`)
    },
    getOrderTableData() {
      // listSalesOrder({ customerId: this.id }).then(res => {
      listSalesOrder(this.searchForm).then(res => {
        if (res.code === 200) {
          this.orderTableData = res.rows || []
          this.total = res.total
        }
      })
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getOrderTableData()
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = val
      this.getOrderTableData()
    }
  }
}
</script>
<style scoped>
.first-text{
  margin: 5px 0;
}
</style>
