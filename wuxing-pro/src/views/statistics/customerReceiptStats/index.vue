<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="68px">

      <el-form-item label="本方公司" prop="company">
        <el-input
          v-model="queryParams.company"
          placeholder="请输入本方公司"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="client">
        <el-input
          v-model="queryParams.client"
          placeholder="请输入客户名称"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="时间段">
        <el-date-picker
          v-model="dateRange"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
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
    <el-table

      :data="receiptList"
      border
      show-summary
      :span-method="objectSpanMethod"
      style="width: 100%"
    >
      <el-table-column align="center" prop="ourCompany" label="本方公司" width="180" />
      <el-table-column align="center" prop="customerName" label="客户名称" width="180" />
      <el-table-column align="center" prop="receivedAmount" label="已收金额" />
      <el-table-column align="center" prop="settlementAmount" label="结算金额" />
      <el-table-column align="center" prop="acceptanceDiscount" label="承兑贴息" />
      <el-table-column align="center" prop="rebate" label="返利" />
      <el-table-column align="center" prop="lateFee" label="滞纳金" />
      <el-table-column align="center" prop="receivableAmount" label="应收金额" />
      <el-table-column align="center" prop="invoiced" label="已开票" />
      <el-table-column align="center" prop="uninvoiced" label="未开票" />
      <el-table-column align="center" prop="externalAccountBalance" label="外账核对余额" fixed="right" width="180" />
    </el-table>

  </div>
</template>

<script>
// import { listReceipt } from '@/api/statistics/receipt'
export default {
  // 客户收款开票统计表
  name: 'CustomerReceiptStats',
  data() {
    return {
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        company: '',
        client: '',
        project: ''
      },
      // 日期范围
      dateRange: [],
      // 收款表格数据
      receiptList: [{
        ourCompany: '华东钢铁贸易有限公司',
        customerName: '鑫盛机械制造厂',
        receivedAmount: 500000.00,
        settlementAmount: 750000.00,
        acceptanceDiscount: 12500.00,
        rebate: 15000.00,
        lateFee: 0.00,
        receivableAmount: 250000.00,
        invoiced: 600000.00,
        uninvoiced: 150000.00,
        externalAccountBalance: 745000.00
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
    //   listReceipt(this.queryParams).then(response => {
    //     this.ledgerList = response.rows
    //     this.total = response.total
    //     this.loading = false
    //   })
    // },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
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
