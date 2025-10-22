<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="68px">
      <el-form-item label="产品名称" prop="productName">
        <el-input
          v-model="queryParams.productName"
          placeholder="请输入产品名称"
        />
      </el-form-item>
      <el-form-item label="品牌" prop="brand">
        <el-input
          v-model="queryParams.brand"
          placeholder="请输入品牌"
        />
      </el-form-item>
      <el-form-item label="产品型号" prop="productModel">
        <el-input
          v-model="queryParams.productModel"
          placeholder="请输入产品型号"
        />
      </el-form-item>
      <el-form-item label="日期搜索">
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
      <el-form-item label="业务员" prop="salesperson">
        <el-select v-model="queryParams.salesperson" placeholder="请选择业务员">
          <el-option label="1号" value="one" />
          <el-option label="2号" value="two" />
        </el-select>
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
      :data="tableData"
      border
      show-summary
      style="width: 100%"
    >
      <el-table-column
        prop="date"
        label="日期"
        width="180"
      />
      <el-table-column
        prop="ourCompany"
        label="本方公司"
        width="180"
      />
      <el-table-column
        prop="customerName"
        label="客户名称"
        width="180"
      />
      <el-table-column
        prop="project"
        label="项目"
        width="180"
      />
      <el-table-column
        prop="salesperson"
        label="业务员"
        width="180"
      />
      <el-table-column
        prop="deliveryDate"
        label="发货日期"
        sortable
        width="180"
      />
      <el-table-column
        prop="logisticsCompany"
        label="物流公司"
        width="180"
      />
      <el-table-column
        prop="orderDate"
        label="下单日期"
        sortable
        width="180"
      />
      <el-table-column
        prop="salesOrderNumber"
        label="销售订单编号"
        width="180"
      />
      <el-table-column
        prop="settlementStatement"
        label="结算单"
        width="180"
      />
      <el-table-column
        prop="variety"
        label="品种"
        width="180"
      />
      <el-table-column
        prop="inventoryMaterial"
        label="库存材质"
        width="180"
      />
      <el-table-column
        prop="contractMaterial"
        label="合同材质"
        width="180"
      />
      <el-table-column
        prop="specification"
        label="规格"
        width="180"
      />
      <el-table-column
        prop="meterCount"
        label="米数"
        width="180"
      />
      <el-table-column
        prop="settlementPieceCount"
        label="结算件数"
        width="180"
      />
      <el-table-column
        prop="settlementWeight"
        label="结算重量"
        width="180"
      />
      <el-table-column
        prop="totalSettlementAmount"
        sortable
        label="结算总金额"
      />
      <el-table-column
        prop="invoiceWeight"
        label="开票重量"
        width="180"
      />
      <el-table-column
        prop="invoiceUnitPrice"
        label="开票单价"
        width="180"
      />
      <el-table-column
        prop="totalInvoiceAmount"
        sortable
        label="开票总金额"
      />
      <el-table-column
        prop="salesFreightUnitPrice"
        label="销售运费单价"
        width="180"
      />
      <el-table-column
        prop="totalSalesFreight"
        sortable
        label="销售运费合计"
      />
      <el-table-column
        prop="receipt"
        sortable
        label="收款"
      />
      <el-table-column
        prop="lateFee"
        sortable
        label="滞纳金"
      />
      <el-table-column
        prop="rebate"
        sortable
        label="返利"
      />
      <el-table-column
        prop="acceptanceDiscount"
        sortable
        label="承兑贴息"
      />

    </el-table>

  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
export default {
  // 客户台账
  name: 'CustomerLedger',
  data() {
    return {
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        productName: '',
        brand: '',
        productModel: '',
        salesperson: '',
        dateSearch: '',
        timePeriod: ''
      },
      // 日期范围
      dateRange: [],
      // 台账表格数据
      ledgerList: []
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
