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
      :data="paymentList"
      border
      show-summary
      style="width: 100%"
    >
      <el-table-column align="center" prop="salesman" label="业务员" />
      <el-table-column align="center" prop="company" label="公司" width="160" />
      <el-table-column align="center" prop="project" label="项目" />
      <el-table-column align="center" prop="expertFee" label="专家费" />
      <el-table-column align="center" prop="salesOrder" label="销售订单" />
      <el-table-column align="center" prop="totalOverdueAmount" label="滞纳总金额" />
      <el-table-column align="center" prop="settledLateFee" label="已结算滞纳金" fixed="right" />
    </el-table>

  </div>
</template>

<script>
// import { listPayment } from '@/api/statistics/payment'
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
      paymentList: [{
        salesman: '张三',
        company: '合肥贸易有限公司',
        project: '2025年度项目',
        expertFee: 5000.00,
        salesOrder: 'SO202410240001',
        totalOverdueAmount: 1250.50,
        settledLateFee: 800.00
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
    //   listPayment(this.queryParams).then(response => {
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
