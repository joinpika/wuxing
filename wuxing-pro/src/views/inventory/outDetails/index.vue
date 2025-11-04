<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="68px">
      <el-form-item label="本方公司" prop="ownCompany">
        <el-input
          v-model="queryParams.ownCompany"
          placeholder="请输入本方公司"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="customer">
        <el-input
          v-model="queryParams.customer"
          placeholder="请输入客户名称"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目名称" prop="project">
        <el-input
          v-model="queryParams.project"
          placeholder="请输入项目名称"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="品种" prop="type">
        <el-input
          v-model="queryParams.type"
          placeholder="请输入品种"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="材质" prop="material">
        <el-input
          v-model="queryParams.material"
          placeholder="请输入材质"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>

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
      <el-form-item label="仓库" prop="warehouse">
        <el-input
          v-model="queryParams.warehouse"
          placeholder="请输入仓库"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="规格" prop="specifications">
        <el-input
          v-model="queryParams.specifications"
          placeholder="请输入规格"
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
    <el-table :data="outDetailsList" border style="width: 100%">
      <el-table-column prop="serialNumber" align="center" label="序号" width="50" />
      <el-table-column prop="ourCompany" align="center" label="本方公司" width="160" />
      <el-table-column prop="customerName" align="center" label="客户名称" width="160" />
      <el-table-column prop="projectName" align="center" label="项目名称" width="160" />
      <el-table-column prop="orderNumber" align="center" label="订单编号" width="130" />
      <el-table-column prop="settlementNumber" align="center" label="结算编号" width="130" />
      <el-table-column prop="settlementTime" align="center" label="结算时间" width="130" />
      <el-table-column prop="variety" align="center" label="品种" />
      <el-table-column prop="inventoryMaterial" align="center" label="库存材质" width="130" />
      <el-table-column prop="contractMaterial" align="center" label="合同材质" width="130" />
      <el-table-column prop="specification" align="center" label="规格" width="130" />
      <el-table-column prop="meterCount" align="center" label="米数" width="100" />
      <el-table-column prop="steelMill" align="center" label="钢厂" width="130" />
      <el-table-column prop="warehouse" align="center" label="仓库" width="130" />
      <el-table-column prop="settlementPieceCount" align="center" label="结算件数" />
      <el-table-column prop="settlementWeight" align="center" label="结算重量/T" width="130" />
      <el-table-column prop="settlementUnitPrice" align="center" label="结算单价" />
      <el-table-column prop="settlementTotalPrice" align="center" label="结算总价" fixed="right" />
    </el-table>
    <pagination
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
export default {
  // 出库明细
  name: 'OutDetails',
  data() {
    return {
      total: 0,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        ownCompany: '',
        customer: '',
        project: '',
        type: '',
        material: '',
        warehouse: '',
        specifications: ''
      },
      // 日期范围
      dateRange: [],
      // 出库表格数据
      outDetailsList: [{
        serialNumber: 1,
        ourCompany: '示例钢铁集团',
        customerName: '某某建设有限公司',
        projectName: '城市中心项目',
        orderNumber: 'PO20241027001',
        settlementNumber: 'ST20241027001',
        settlementTime: '2024-10-27',
        variety: '螺纹钢',
        inventoryMaterial: 'HRB400E',
        contractMaterial: 'HRB400E',
        specification: 'Φ25mm*12m',
        meterCount: 1200,
        steelMill: '华东钢铁厂',
        warehouse: '一号中心仓库',
        settlementPieceCount: 100,
        settlementWeight: 28.5,
        settlementUnitPrice: 3850.00,
        settlementTotalPrice: 109725.00
      }]
    }
  },
  created() {
    this.getList()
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
    getList() {
      console.log('this.queryParams :>> ', this.queryParams)
    },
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
