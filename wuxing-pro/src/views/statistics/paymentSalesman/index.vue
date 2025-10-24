<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="68px">
      <el-form-item label="业务员" prop="salesperson">
        <el-select v-model="queryParams.salesperson" placeholder="请选择业务员">
          <el-option label="1号" value="one" />
          <el-option label="2号" value="two" />
        </el-select>
      </el-form-item>
      <el-form-item label="项目" prop="projectName">
        <el-input
          v-model="queryParams.productName"
          placeholder="请输入项目"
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
      :data="expenseList"
      border
      show-summary
      style="width: 100%"
    >
      <el-table-column align="center" prop="projectName" label="业务员" width="180" />
      <el-table-column align="center" prop="expenseApplyDate" label="公司" width="120" />
      <el-table-column align="center" prop="publicRelationsFee" label="项目" />
      <el-table-column align="center" prop="expertFee" label="专家费" />
      <el-table-column align="center" prop="drawingModificationFee" label="销售订单" />
      <el-table-column align="center" prop="meetingFee" label="滞纳总金额" />
      <el-table-column align="center" prop="inspectionFee" label="已结算滞纳金" fixed="right" />
    </el-table>

  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
export default {
  // 业务员缴纳金
  name: 'PaymentSalesman',
  data() {
    return {
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        productName: '',
        salesperson: ''
      },
      // 日期范围
      dateRange: [],
      // 收发存统计表格数据
      expenseList: [{
        projectName: '市场推广项目',
        expenseApplyDate: '2025-10-23',
        publicRelationsFee: 8500.00,
        expertFee: 12000.00,
        drawingModificationFee: 3000.00,
        meetingFee: 6500.00,
        inspectionFee: 4500.00,
        otherPayment: 1200.00,
        paidBusinessFee: 8500.00,
        paidDesignFee: 3000.00,
        paidCommission: 6000.00,
        paidOtherFees: 1200.00,
        totalProjectPayment: 50400.00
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
    //   listLedger(this.queryParams).then(response => {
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
