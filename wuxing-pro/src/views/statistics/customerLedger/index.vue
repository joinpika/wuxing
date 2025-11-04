<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form
      ref="queryForm"
      :inline="true"
      :model="queryParams"
      size="small"
      label-width="68px"
    >
      <el-form-item label="产品名称" prop="productName">
        <el-input
          v-model="queryParams.productName"
          placeholder="请输入产品名称"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="品牌" prop="brand">
        <el-input
          v-model="queryParams.brand"
          placeholder="请输入品牌"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品型号" prop="productModel">
        <el-input
          v-model="queryParams.productModel"
          placeholder="请输入产品型号"
          @keyup.enter.native="handleQuery"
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
        <el-button
          type="primary"
          icon="el-icon-search"
          size="mini"
          @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
          >重置</el-button
        >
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
          >导出</el-button
        >
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>
    <!-- 表格区域 -->
    <el-table :data="ledgerList" border show-summary style="width: 100%">
      <el-table-column prop="date" align="center" label="日期" width="130" />
      <el-table-column
        prop="ourCompany"
        align="center"
        label="本方公司"
        width="180"
      />
      <el-table-column
        prop="customerName"
        align="center"
        label="客户名称"
        width="180"
      />
      <el-table-column prop="project" align="center" label="项目" width="160" />
      <el-table-column prop="salesperson" align="center" label="业务员" />
      <el-table-column
        prop="deliveryDate"
        align="center"
        label="发货日期"
        width="130"
      />
      <el-table-column
        prop="logisticsCompany"
        align="center"
        label="物流公司"
        width="160"
      />
      <el-table-column
        prop="orderDate"
        align="center"
        label="下单日期"
        width="130"
      />
      <el-table-column
        prop="salesOrderNumber"
        align="center"
        label="销售订单编号"
        width="160"
      />
      <el-table-column
        prop="settlementStatement"
        align="center"
        label="结算单"
        width="160"
      />
      <el-table-column prop="variety" align="center" label="品种" />
      <el-table-column
        prop="inventoryMaterial"
        align="center"
        label="库存材质"
        width="130"
      />
      <el-table-column
        prop="contractMaterial"
        align="center"
        label="合同材质"
        width="130"
      />
      <el-table-column
        prop="specification"
        align="center"
        label="规格"
        width="130"
      />
      <el-table-column prop="meterCount" align="center" label="米数" />
      <el-table-column
        prop="settlementPieceCount"
        align="center"
        label="结算件数"
        width="100"
      />
      <el-table-column
        prop="settlementWeight"
        align="center"
        label="结算重量"
        width="100"
      />
      <el-table-column
        prop="totalSettlementAmount"
        align="center"
        label="结算总金额"
        width="100"
      />
      <el-table-column prop="invoiceWeight" align="center" label="开票重量" />
      <el-table-column
        prop="invoiceUnitPrice"
        align="center"
        label="开票单价"
      />
      <el-table-column
        prop="totalInvoiceAmount"
        align="center"
        label="开票总金额"
        width="130"
      />
      <el-table-column
        prop="salesFreightUnitPrice"
        align="center"
        label="销售运费单价"
        width="100"
      />
      <el-table-column
        prop="totalSalesFreight"
        align="center"
        label="销售运费合计"
        width="100"
      />
      <el-table-column prop="receipt" align="center" label="收款" />
      <el-table-column prop="lateFee" align="center" label="滞纳金" />
      <el-table-column prop="rebate" align="center" label="返利" />
      <el-table-column
        prop="acceptanceDiscount"
        align="center"
        label="承兑贴息"
      />
      <el-table-column
        prop="amountReceivable"
        align="center"
        label="应收金额"
        fixed="right"
      />
    </el-table>
  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
export default {
  // 客户台账
  name: "CustomerLedger",
  data() {
    return {
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        productName: "",
        brand: "",
        productModel: "",
        salesperson: "",
        dateSearch: "",
        timePeriod: "",
      },
      // 日期范围
      dateRange: [],
      // 台账表格数据
      ledgerList: [
        {
          date: "2024-10-23",
          ourCompany: "华东钢铁贸易有限公司",
          customerName: "鑫盛机械制造厂",
          project: "XM-2024Q4-001",
          salesperson: "张明",
          deliveryDate: "2024-10-25",
          logisticsCompany: "德邦物流",
          orderDate: "2024-10-20",
          salesOrderNumber: "SO-20241020-085",
          settlementStatement: "JS-20241023-015",
          variety: "螺纹钢",
          inventoryMaterial: "HRB400E",
          contractMaterial: "HRB400E",
          specification: "Φ18-25mm",
          meterCount: 1250.5,
          settlementPieceCount: 150,
          settlementWeight: 36.275,
          totalSettlementAmount: 128560.0,
          invoiceWeight: 36.275,
          invoiceUnitPrice: 3540.0,
          totalInvoiceAmount: 128560.0,
          salesFreightUnitPrice: 120.0,
          totalSalesFreight: 4353.0,
          receipt: 120000.0,
          lateFee: 0.0,
          rebate: 2560.0,
          acceptanceDiscount: 850.0,
          amountReceivable: 4353.0,
        },
      ],
    };
  },
  created() {
    // this.getList()
  },
  mounted() {},
  methods: {
    /** 查询列表 */
    // getList() {
    //   this.loading = true
    //   console.log('this.queryParams :>> ', this.queryParams)
    //   listLedger(this.queryParams).then(response => {
    //     this.ledgerList = response.rows
    //     this.total = response.total
    //     this.loading = false
    //   })
    // },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        "system/post/export",
        {
          ...this.queryParams,
        },
        `post_${new Date().getTime()}.xlsx`
      );
    },
  },
};
</script>
<style scoped></style>
