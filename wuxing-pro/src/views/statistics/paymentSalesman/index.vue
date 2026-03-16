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
      <el-form-item label="业务员" prop="salesmanId">
        <el-select
          v-model="queryParams.salesmanId"
          placeholder="请选择业务员"
          clearable
          filterable
          @keyup.enter.native="handleQuery"
        >
          <el-option
            v-for="item in salesmanOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="项目" prop="projectId">
        <el-select
          v-model="queryParams.projectId"
          placeholder="请选择项目"
          clearable
          filterable
          @keyup.enter.native="handleQuery"
        >
          <el-option
            v-for="item in projectOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
            style="width: 200px"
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
    <el-table ref="mainTable" :data="paymentList" border show-summary :summary-method="getTableSummaries" style="width: 100%" max-height="600">
      <el-table-column align="center" prop="salesmanName" label="业务员" />
      <el-table-column align="center" prop="deptName" label="公司" />
      <el-table-column align="center" prop="projectName" label="项目" />
      <el-table-column align="center" prop="salesOrderNo" label="销售订单" />
      <el-table-column align="center" prop="totalLateFeeAmount" label="滞纳总金额" />
      <el-table-column align="center" prop="settledLateFeeAmount" label="已结算滞纳金" />
      <el-table-column align="center" prop="unsettledLateFeeAmount" label="未结算滞纳金" />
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
import { listPayment, listPaymentAll } from '@/api/statistics/payment'
import { listUser } from '@/api/system/user.js'
import { listProjectAll } from '@/api/bus/index.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  // 业务员缴纳金
  name: 'PaymentSalesman',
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
        projectId: '',
        salesmanId: ''
      },
      // 业务员选项
      salesmanOptions: [],
      // 项目选项
      projectOptions: [],
      // 日期范围
      dateRange: [],
      // 收发存统计表格数据
      paymentList: [
        {
          salesman: '张三',
          company: '合肥贸易有限公司',
          project: '2025年度项目',
          expertFee: 5000.0,
          salesOrder: 'SO202410240001',
          totalOverdueAmount: 1250.5,
          settledLateFee: 800.0
        }
      ]
    }
  },
  watch: {
    paymentList: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getSalesmanOptions()
    this.getProjectOptions()
    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    /** 查询列表 */
    getList() {
      this.loading = true
      listPaymentAll(this.queryParams).then(response => {
        console.log('response', response)
        this.paymentList = response.data.list.rows
        this.total = response.data.list.total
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
      this.handleQuery()
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        'statistics/paymentSalesman/export',
        {
          ...this.queryParams
        },
        `业务员滞纳金_${new Date().getTime()}.xlsx`
      )
    },

    /** 获取业务员选项 */
    getSalesmanOptions() {
      listUser({ pageNum: 1, pageSize: 1000 })
        .then((response) => {
          if (response.code === 200) {
            this.salesmanOptions = response.rows.map((item) => ({
              label: item.nickName || item.userName,
              value: item.userId
            }))
          }
        })
        .catch((error) => {
          console.error('获取业务员列表失败:', error)
          // 备用模拟数据
          this.salesmanOptions = [
            { label: '张三', value: '1' },
            { label: '李四', value: '2' },
            { label: '王五', value: '3' }
          ]
        })
    },

    /** 获取项目选项 */
    getProjectOptions() {
      listProjectAll()
        .then((response) => {
          this.projectOptions = response.rows.map((item) => ({
            label: item.projectName,
            value: item.id
          }))
        })
        .catch((error) => {
          console.error('获取项目列表失败:', error)
          // 备用模拟数据
          this.projectOptions = [
            { label: '合肥政务项目', value: '1' },
            { label: 'XXX工程项目', value: '2' },
            { label: '其他项目', value: '3' }
          ]
        })
    }
  }
}
</script>
<style scoped></style>
