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
      <el-form-item label="产品名称" prop="productName">
        <el-input
          v-model="queryParams.productName"
          placeholder="请输入产品名称"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="仓库名称" prop="waveName">
        <el-input
          v-model="queryParams.waveName"
          placeholder="请输入仓库名称"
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
      :data="inventoryList"
      border
      show-summary
      :header-cell-style="{'text-align': 'center'}"
      style="width: 100%"
    >
      <el-table-column label="产品信息">
        <el-table-column align="center" type="index" label="品种" width="100" />
        <el-table-column align="center" prop="material" label="材质" width="160" />
        <el-table-column align="center" prop="specification" label="规格" width="160" />
        <el-table-column align="center" prop="meterCount" label="米数" width="160" />
        <el-table-column align="center" prop="steelMill" label="钢厂" width="180" />
        <el-table-column align="center" prop="warehouse" label="仓库" width="160" />
      </el-table-column>
      <el-table-column label="期初">
        <el-table-column align="center" prop="openingQuantity" label="数量" />
        <el-table-column align="center" prop="openingUnitPrice" label="单价" />
        <el-table-column align="center" prop="openingAmount" label="金额" />
      </el-table-column>
      <el-table-column label="入库">
        <el-table-column align="center" prop="inboundQuantity" label="数量" />
        <el-table-column align="center" prop="inboundUnitPrice" label="单价" />
        <el-table-column align="center" prop="inboundAmount" label="金额" />
      </el-table-column>
      <el-table-column label="出库">
        <el-table-column align="center" prop="outboundQuantity" label="数量" />
        <el-table-column align="center" prop="outboundUnitPrice" label="单价" />
        <el-table-column align="center" prop="outboundAmount" label="金额" />
      </el-table-column>
      <el-table-column label="期末">
        <el-table-column align="center" prop="closingQuantity" label="数量" />
        <el-table-column align="center" prop="closingUnitPrice" label="单价" />
        <el-table-column align="center" prop="closingAmount" label="金额" fixed="right" />
      </el-table-column>
    </el-table>

  </div>
</template>

<script>
// import { listInventory } from '@/api/statistics/inventory'
export default {
  // 收发存统计
  name: 'InventoryStats',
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
      inventoryList: [{
        material: 'HRB400E螺纹钢',
        specification: 'Φ18-25mm',
        meterCount: 1250.50,
        steelMill: '宝山钢铁股份有限公司',
        warehouse: '上海沪东仓库',
        openingQuantity: 100.00,
        openingUnitPrice: 3850.00,
        openingAmount: 385000.00,
        inboundQuantity: 50.00,
        inboundUnitPrice: 3900.00,
        inboundAmount: 195000.00,
        outboundQuantity: 30.00,
        outboundUnitPrice: 4200.00,
        outboundAmount: 126000.00,
        closingQuantity: 120.00,
        closingUnitPrice: 3883.33,
        closingAmount: 466000.00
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
    //   listInventory(this.queryParams).then(response => {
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
