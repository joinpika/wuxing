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
    <el-table border show-summary :summary-method="getTableSummaries" :data="invoiceTableData" style="width: 100%">
      <el-table-column type="index" label="序号" align="center" width="50" />
      <el-table-column prop="settleNo" label="结算单编号" align="center" width="200" />
      <el-table-column prop="settleDate" label="结算时间" align="center" width="170" />
      <el-table-column prop="projectName" label="项目名称" align="center" width="200" :show-overflow-tooltip="true" />
      <el-table-column prop="orderNo" label="订单编号" align="center" width="200" :show-overflow-tooltip="true" />
      <!-- <el-table-column prop="productCategory" label="品种" align="center" width="150" /> -->
      <el-table-column prop="inventoryMaterial" label="库存材质" align="center" width="150" />
      <el-table-column prop="contractMaterial" label="合同材质" align="center" width="150" />
      <el-table-column prop="steelMill" label="钢厂" align="center" width="150" />
      <el-table-column prop="warehouseName" label="仓库" align="center" width="150" />
      <el-table-column prop="specification" label="规格" align="center" width="150" />
      <el-table-column prop="length" label="米数" align="center" width="150" />
      <el-table-column prop="settleQuantity" label="结算件数" align="center" width="150" />
      <el-table-column prop="settleWeight" label="结算重量/T" align="center" width="150" />
      <el-table-column prop="invoiceWeight" label="开票数量" align="center" width="150" />
      <el-table-column prop="invoiceUnitPrice" label="开票单价" align="center" width="150" />
      <el-table-column prop="invoiceTotalAmount" label="开票总金额" align="center" width="150" />
      <el-table-column prop="invoiceDate" label="开票时间" align="center" width="150" />
      <!-- <el-table-column prop="createByName" label="创建人" align="center" />
    <el-table-column prop="createTime" label="创建时间" align="center" width="170" /> -->
      <el-table-column prop="deptName" label="本方公司" align="center" width="190" fixed="right" />
    </el-table>
  </div>
</template>
<script>
import { listSalesInvoiceDetail } from '@/api/bus/salesInvoice.js'
import { getInvoiceProduct } from '@/api/bus/salesInvoiceProduct.js'
export default {
  props: {
    id: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      invoiceTableData: [],
      searchForm: {
        customerId: this.id,
        pageNum: 1,
        pageSize: 100
      }
    }
  },
  created() {
    this.getInvoiceTableData()
  },
  methods: {
    handleExport() {
      this.download('bus/salesInvoice/export', {
        ...this.searchForm
      }, `开票记录_${new Date().getTime()}.xlsx`)
    },
    getInvoiceTableData() {
      // getInvoiceProduct(this.searchForm).then(res => {
      listSalesInvoiceDetail(this.searchForm).then(res => {
        this.invoiceTableData = res.rows
      })
    }
  }
}
</script>
<style scoped>
.first-text{
  margin: 5px 0;
}
</style>
