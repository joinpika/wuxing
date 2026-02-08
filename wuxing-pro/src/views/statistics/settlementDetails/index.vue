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
      <el-form-item label="本方公司" prop="deptId">
        <el-select
          v-model="queryParams.deptId"
          placeholder="请选择本方公司"
          clearable
          filterable
        >
          <el-option
            v-for="item in companyOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="客户" prop="client">
        <el-select
          v-model="queryParams.customerId"
          placeholder="请选择客户"
          clearable
          filterable
        >
          <el-option
            v-for="item in clientOptions"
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
    <el-table :data="settlementList" border show-summary :summary-method="getTableSummaries" style="width: 100%" max-height="600">
      <el-table-column align="center" type="index" label="序号" width="50" />
      <el-table-column
        align="center"
        prop="deptName"
        label="本方公司"
        width="190"
      />
      <el-table-column
        align="center"
        prop="customerName"
        label="客户"
        width="190"
      />
      <el-table-column
        align="center"
        prop="settleNo"
        label="结算单编号"
        width="190"
      />
      <el-table-column
        align="center"
        prop="settleDate"
        label="结算时间"
        width="200"
      />
      <el-table-column
        align="center"
        prop="orderNo"
        label="订单编号"
        width="200"
      />
      <!-- <el-table-column align="center" prop="productType" label="品种" /> -->
      <el-table-column
        align="center"
        prop="inventoryMaterial"
        label="库存材质"
        width="100"
      />
      <el-table-column
        align="center"
        prop="specification"
        label="规格"
        width="100"
      />
      <el-table-column align="center" prop="length" label="米数" width="100" />
      <el-table-column
        align="center"
        prop="steelMill"
        label="钢厂"
        width="180"
      />
      <el-table-column
        align="center"
        prop="warehouseName"
        label="仓库"
        width="180"
      />
      <el-table-column
        align="center"
        prop="settleQuantity"
        label="结算件数"
        width="100"
      />
      <el-table-column
        align="center"
        prop="settleWeight"
        label="结算重量/T"
        width="100"
      />
      <el-table-column
        align="center"
        prop="settlementAmount"
        label="结算总金额"
        width="100"
      />
      <el-table-column
        align="center"
        prop="invoicedAmount"
        label="已开票金额"
        width="130"
      />
      <el-table-column
        align="center"
        prop="unInvoicedAmount"
        label="未开票金额"
        width="130"
      />
      <el-table-column
        width="200"
        align="center"
        prop="invoiceDate"
        label="开票时间"
        fixed="right"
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
import { listSettlementDetails } from '@/api/statistics/settlementDetails.js'
import { listOurCompanyAll, listProjectAll } from '@/api/bus/index.js'
import { listCustomer } from '@/api/bus/customer.js'
export default {
  // 客户结算开票明细表
  name: 'SettlementDetails',
  data() {
    return {
      // 分页总数
      total: 0,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        company: '',
        customerId: '',
        projectId: ''
      },
      // 日期范围
      dateRange: [],
      // 本方公司选项
      companyOptions: [],
      // 客户选项
      clientOptions: [],
      // 项目选项
      projectOptions: [],
      // 客户结算表格数据
      settlementList: []
    }
  },
  created() {
    this.getList()
    this.getCompanyOptions()
    this.getClientOptions()
    this.getProjectOptions()
  },
  mounted() {},
  methods: {
    getOwnSummaries(param) {
      const { columns, data } = param
      const sums = []

      columns.forEach((column, index) => {
        // 类型、品种、库存材质、规格不参与合计
        if (
          column.property === 'length' ||
            column.property === 'specification') {
          sums[index] = ''
          return
        }

        // 数值类型的列进行求和
        if (column.property === 'settleQuantity' ||
            column.property === 'settleWeight' ||
            column.property === 'settlementAmount' ||
            column.property === 'invoicedAmount' ||
            column.property === 'unInvoicedAmount') {
          const values = data.map(item => Number(item[column.property] || 0))
          if (!values.every(value => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr)
              if (!isNaN(value)) {
                return prev + curr
              } else {
                return prev
              }
            }, 0)
            // 保留两位小数
            sums[index] = sums[index].toFixed(2)
          } else {
            sums[index] = ''
          }
        } else {
          sums[index] = ''
        }
      })

      // 设置合计行的标题
      sums[0] = '合计'
      return sums
    },
    /** 查询列表 */
    getList() {
      this.loading = true
      // 处理日期范围参数
      const params = {
        ...this.queryParams,
        beginTime: this.dateRange && this.dateRange[0] ? this.dateRange[0] : '',
        endTime: this.dateRange && this.dateRange[1] ? this.dateRange[1] : ''
      }
      listSettlementDetails(params).then((response) => {
        this.settlementList = response.rows
        this.total = response.total
        this.loading = false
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
      this.dateRange = []
      this.handleQuery()
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        'statistics/settlementDetails/export',
        {
          ...this.queryParams
        },
        `客户结算开票明细_${new Date().getTime()}.xlsx`
      )
    },
    /** 获取本方公司选项 */
    getCompanyOptions() {
      listOurCompanyAll()
        .then((response) => {
          this.companyOptions = response.data.map((item) => ({
            label: item.deptName,
            value: item.deptId
          }))
        })
        .catch((error) => {
          console.error('获取本方公司列表失败:', error)
          // 备用模拟数据
          this.companyOptions = []
        })
    },
    /** 获取客户选项 */
    getClientOptions() {
      listCustomer({ pageNum: 1, pageSize: 1000 })
        .then((response) => {
          if (response.code === 200) {
            this.clientOptions = response.rows.map((item) => ({
              label: item.customerName,
              value: item.id
            }))
          }
        })
        .catch((error) => {
          console.error('获取客户列表失败:', error)
          // 备用模拟数据
          this.clientOptions = []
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
          this.projectOptions = []
        })
    }
  }
}
</script>
<style scoped></style>
