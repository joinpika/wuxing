<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="68px">
      <el-form-item label="结算时间">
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
      <el-form-item label="本方公司" prop="company">
        <el-input
          v-model="queryParams.company"
          placeholder="请输入本方公司"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户" prop="client">
        <el-input
          v-model="queryParams.client"
          placeholder="请输入客户"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目" prop="project">
        <el-input
          v-model="queryParams.project"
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
    <el-table :data="settlementList"border show-summary style="width: 100%">
      <el-table-column align="center" type="index" label="序号" width="50" />
      <el-table-column align="center" prop="ourCompany" label="本方公司" width="160" />
      <el-table-column align="center" prop="customerName" label="客户" width="160" />
      <el-table-column align="center" prop="project" label="结算单编号" width="160" />
      <el-table-column align="center" prop="salesperson" label="结算时间" width="130" />
      <el-table-column align="center" prop="deliveryDate" label="订单编号" width="160" />
      <el-table-column align="center" prop="logisticsCompany" label="品种" />
      <el-table-column align="center" prop="orderDate" label="库存材质" width="100" />
      <el-table-column align="center" prop="salesOrderNumber" label="规格" width="100" />
      <el-table-column align="center" prop="settlementStatement" label="米数" width="100" />
      <el-table-column align="center" prop="variety" label="钢厂" width="180" />
      <el-table-column align="center" prop="inventoryMaterial" label="仓库" width="130" />
      <el-table-column align="center" prop="contractMaterial" label="结算件数" width="100" />
      <el-table-column align="center" prop="specification" label="结算重量/T" width="100" />
      <el-table-column align="center" prop="meterCount" label="结算总金额" width="100" />
      <el-table-column align="center" prop="settlementPieceCount" label="已开票金额" width="130" />
      <el-table-column align="center" prop="settlementWeight" label="未开票金额" width="130" />
      <el-table-column align="center" prop="totalSettlementAmount" label="开票时间" fixed="right" width="130" />
    </el-table>

  </div>
</template>

<script>
// import { listSettlement } from '@/api/statistics/settlement'
export default {
  // 客户结算开票明细表
  name: 'SettlementDetails',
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
      // 客户结算表格数据
      settlementList: [{
        ourCompany: '武钢集团有限公司',
        customerName: '浙江鸿业建设集团',
        project: 'JS-20241023-001',
        salesperson: '2024-10-23',
        deliveryDate: 'DD-20241015-085',
        logisticsCompany: '螺纹钢',
        orderDate: 'HRB400E',
        salesOrderNumber: 'Φ18-25mm',
        settlementStatement: 1250.50,
        variety: '宝山钢铁股份有限公司',
        inventoryMaterial: '上海沪东仓库',
        contractMaterial: 150,
        specification: 36.275,
        meterCount: 128560.00,
        settlementPieceCount: 100000.00,
        settlementWeight: 28560.00,
        totalSettlementAmount: '2024-10-20'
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
    //   listSettlement(this.queryParams).then(response => {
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
