<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="68px">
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
      <el-form-item label="项目名称" prop="productName">
        <el-input
          v-model="queryParams.productName"
          placeholder="请输入项目名称"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="waveName">
        <el-input
          v-model="queryParams.waveName"
          placeholder="请输入客户名称"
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
    <el-table

      :data="grossList"
      border
      show-summary
      style="width: 100%"
    >
      <el-table-column align="center" prop="projectName" label="项目名称" width="180" />
      <el-table-column align="center" prop="customerName" label="客户名称" width="180" />
      <el-table-column align="center" prop="settlementMonth" label="销售结算月份" width="160" />
      <el-table-column align="center" prop="settlementQuantity" label="结算数量" width="130" />
      <el-table-column align="center" prop="settlementUnitPrice" label="结算单价" />
      <el-table-column align="center" prop="settlementTotalAmount" label="结算总金额" width="130" />
      <el-table-column align="center" prop="purchaseCost" label="采购成本" />
      <el-table-column align="center" prop="totalLogisticsFee" label="物流运费合计" width="130" />
      <el-table-column align="center" prop="commissionFee" label="佣金费用" width="130" />
      <el-table-column align="center" prop="designFee" label="设计费" />
      <el-table-column align="center" prop="totalCommission" label="业务提成费合计" width="180" />
      <el-table-column align="center" prop="totalOtherFees" label="其他费用合计" width="130" />
      <el-table-column align="center" prop="purchaseGrossProfit" label="采购毛利" />
      <el-table-column align="center" prop="grossProfit" label="毛利润" fixed="right" />
    </el-table>

  </div>
</template>

<script>
// import { listGross } from '@/api/statistics/gross'
export default {
  // 项目毛利表
  name: 'ProjectGrossProfit',
  data() {
    return {
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        productName: '',
        waveName: ''
      },
      // 日期范围
      dateRange: [],
      // 收发存统计表格数据
      grossList: [{
        projectName: '合肥政务项目',
        customerName: '张三',
        settlementMonth: '2025-03',
        settlementQuantity: 150,
        settlementUnitPrice: 120.50,
        settlementTotalAmount: 18075.00,
        purchaseCost: 12500.00,
        totalLogisticsFee: 800.00,
        commissionFee: 300.00,
        designFee: 500.00,
        totalCommission: 900.00,
        totalOtherFees: 200.00,
        purchaseGrossProfit: 5575.00,
        grossProfit: 4075.00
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
    //   listGross(this.queryParams).then(response => {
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
