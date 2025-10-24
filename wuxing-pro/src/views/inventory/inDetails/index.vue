<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="68px">
      <el-form-item label="供应商" prop="suppliers">
        <el-input
          v-model="queryParams.suppliers"
          placeholder="请输入供应商"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="入库单号" prop="receiptDoc">
        <el-input
          v-model="queryParams.receiptDoc"
          placeholder="请输入入库单号"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品名称" prop="productName">
        <el-input
          v-model="queryParams.productName"
          placeholder="请输入产品名称"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>

      <el-form-item label="入库日期">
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
      <el-form-item label="品牌" prop="brand">
        <el-input
          v-model="queryParams.brand"
          placeholder="请输入品牌"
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
    <el-table :data="inDetailsList" border style="width: 100%">
      <el-table-column prop="serialNumber" align="center" label="序号" width="50" />
      <el-table-column prop="supplier" align="center" label="供应商" width="160" />
      <el-table-column prop="ourCompany" align="center" label="本方公司" width="160" />
      <el-table-column prop="warehouseEntryNumber" align="center" label="入库单号" width="160" />
      <el-table-column prop="warehouseEntryTime" align="center" label="入库时间" width="130" />
      <el-table-column prop="variety" align="center" label="品种" />
      <el-table-column prop="material" align="center" label="材质" width="100" />
      <el-table-column prop="specification" align="center" label="规格" width="130" />
      <el-table-column prop="meterCount" align="center" label="米数" width="100" />
      <el-table-column prop="steelMill" align="center" label="钢厂" width="130" />
      <el-table-column prop="warehouse" align="center" label="仓库" />
      <el-table-column prop="pieceWeight" align="center" label="件重" />
      <el-table-column prop="inboundPieceCount" align="center" label="入库件数" />
      <el-table-column prop="inboundWeight" align="center" label="入库重量" />
      <el-table-column prop="inboundUnitPrice" align="center" label="入库单价" />
      <el-table-column prop="totalAmount" align="center" label="总金额" width="100" fixed="right" />
    </el-table>

  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
export default {
  // 入库明细
  name: 'InDetails',
  data() {
    return {
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        suppliers: '',
        receiptDoc: '',
        productName: '',
        brand: ''
      },
      // 日期范围
      dateRange: [],
      // 台账表格数据
      inDetailsList: [{
        serialNumber: '1',
        supplier: '钢材有限公司',
        ourCompany: '鑫旺制造集团',
        warehouseEntryNumber: 'RK202410240001',
        warehouseEntryTime: '2024-10-24',
        variety: '不锈钢卷',
        material: '304不锈钢',
        specification: '1.0mm×1250mm',
        meterCount: 350.5,
        steelMill: '马钢',
        warehouse: '总仓',
        pieceWeight: 25.8,
        inboundPieceCount: 50,
        inboundWeight: 1290.0,
        inboundUnitPrice: 15.8,
        totalAmount: 20382.00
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
    //   console.log('this.queryParams :>> ', this.queryParams)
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
      this.resetForm('queryParams')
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
