<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="68px">
      <el-form-item label="供应商名称" prop="productName" label-width="90px">
        <el-input
          v-model="queryParams.productName"
          placeholder="请输入产品名称"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>

    </el-form>
    <!-- 导出区域 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['system:post:export']"
          type="primary"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
        >导出</el-button>
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>
    <!-- 表格区域 -->
    <el-table :data="payList"border show-summary style="width: 100%">
      <el-table-column prop="supplierName" align="center" label="供应商名称" />
      <el-table-column prop="paidAmount" align="center" label="已付金额" />
      <el-table-column prop="inboundAmount" align="center" label="入库金额" />
      <el-table-column prop="payableAmount" align="center" label="应付金额" />
      <el-table-column prop="receivedInvoice" align="center" label="已收票" />
      <el-table-column prop="unreceivedInvoice" align="center" label="未收票" fixed="right" />
    </el-table>

  </div>
</template>

<script>
// import { listSupperlier } from '@/api/statistics/supplier'
export default {
  // 供应商付款收票统计
  name: 'SupplierPaymentStats',
  data() {
    return {
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        productName: ''
      },
      // 日期范围
      dateRange: [],
      // 付款表格数据
      payList: [{
        supplierName: '合肥贸易有限公司',
        paidAmount: 185000.00,
        inboundAmount: 250000.00,
        payableAmount: 65000.00,
        receivedInvoice: 120000.00,
        unreceivedInvoice: 130000.00
      }]
    }
  },
  created() {
    // this.getList()
  },
  mounted() {

  },
  methods: {
    /** 查询列表 */
    // getList() {
    //   this.loading = true
    //   listSupperlier(this.queryParams).then(response => {
    //     this.ledgerList = response.rows
    //     this.total = response.total
    //     this.loading = false
    //   })
    // },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      // this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm')
      this.handleQuery()
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('system/post/export', {
        ...this.queryParams
      }, `post_${new Date().getTime()}.xlsx`)
    }
  }
}
</script>
<style scoped>

</style>
