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
      <el-form-item label="供应商名称" prop="supplierCode" label-width="90px">
        <el-select
          v-model="queryParams.supplierCode"
          filterable
          placeholder="请选择供应商名称"
          clearable
        >
          <el-option
            v-for="item in supplierOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          icon="el-icon-search"
          size="mini"
          @click="handleQuery"
        >搜索</el-button>
        <el-button
          icon="el-icon-refresh"
          size="mini"
          @click="resetQuery"
        >重置</el-button>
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
      <!-- <right-toolbar :show-search.sync="showSearch" @queryTable="getList" /> -->
    </el-row>
    <!-- 表格区域 -->
    <el-table ref="mainTable" :data="payList" border show-summary :summary-method="getTableSummaries" style="width: 100%" max-height="600">
      <el-table-column prop="supplierName" align="center" label="供应商名称" />
      <el-table-column prop="paidAmount" align="center" label="已付金额" />
      <el-table-column prop="receivedAmount" align="center" label="入库金额" />
      <el-table-column
        prop="receivedInvoiceAmount"
        align="center"
        label="应付金额"
      />
      <el-table-column
        prop="unReceivedInvoiceAmount"
        align="center"
        label="已收票"
      />
      <el-table-column
        prop="accountBalance"
        align="center"
        label="未收票"
      />
    </el-table>
    <pagination
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      :page-sizes="[10, 20, 30, 50, 100]"
      @pagination="getList"
    />
  </div>
</template>

<script>
import { listSupperlier } from '@/api/statistics/supplier'
import { listSteelMill } from '@/api/bus/steelMill.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  // 供应商付款收票统计
  name: 'SupplierPaymentStats',
  mixins: [useColumnAutoWidth],
  data() {
    return {
      total: 0,
      // 遮罩层
      loading: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        supplierCode: ''
      },
      // 付款表格数据
      payList: [],
      // 供应商名称选项
      supplierOptions: []
    }
  },
  watch: {
    payList: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getList()
    this.getSupplierOptions()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    /** 查询列表 */
    getList() {
      this.loading = true
      listSupperlier(this.queryParams).then((response) => {
        this.payList = response.rows
        this.total = response.total
        this.loading = false
        this.autoFitColumns('mainTable')
      })
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm')
      this.queryParams = {
        pageNum: 1,
        pageSize: 100,
        supplierCode: ''
      }
      this.handleQuery()
    },
    /** 获取供应商名称选项 */
    getSupplierOptions() {
      listSteelMill({ pageNum: 1, pageSize: 1000 })
        .then((response) => {
          this.supplierOptions = response.rows.map((item) => ({
            label: item.supplierName,
            value: item.supplierCode
          }))
        })
        .catch((error) => {
          console.error('获取供应商列表失败:', error)
          // 备用模拟数据
        })
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        'statistics/supplierFinance/export',
        {
          ...this.queryParams
        },
        `供应商付款收票统计_${new Date().getTime()}.xlsx`
      )
    }
  }
}
</script>
<style scoped></style>
