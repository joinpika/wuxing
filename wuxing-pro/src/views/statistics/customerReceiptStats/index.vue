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
      <el-form-item label="本方公司" prop="company">
        <el-select
          v-model="queryParams.company"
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
      <el-form-item label="客户名称" prop="client">
        <el-select
          v-model="queryParams.client"
          placeholder="请选择客户名称"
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
    <el-table
      ref="mainTable"
      :data="receiptList"
      border
      show-summary :summary-method="getTableSummaries"
      :span-method="objectSpanMethod"
      style="width: 100%"
      max-height="600"
    >
      <el-table-column
        align="center"
        prop="deptName"
        label="本方公司"
      />
      <el-table-column
        align="center"
        prop="customerName"
        label="客户名称"
      />
      <el-table-column align="center" prop="receiveAmount" label="已收金额" />
      <el-table-column align="center" prop="settleAmount" label="结算金额" />
      <el-table-column
        align="center"
        prop="acceptanceDiscountAmount"
        label="承兑贴息"
      />
      <el-table-column align="center" prop="rebateAmount" label="返利" />
      <el-table-column align="center" prop="lateFeeAmount" label="滞纳金" />
      <el-table-column align="center" prop="dueAmount" label="应收金额" />
      <el-table-column align="center" prop="invoiceAmount" label="已开票" />
      <el-table-column align="center" prop="unInvoiceAmount" label="未开票" />
      <el-table-column
        align="center"
        prop="externalBalance"
        label="外账核对余额"
      />
    </el-table>
  </div>
</template>

<script>
import { listCustomerReceiptStats } from '@/api/statistics/customerReceiptStats'
import { listOurCompanyAll } from '@/api/bus/index.js'
import { listCustomer } from '@/api/bus/customer.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  // 客户收款开票统计表
  name: 'CustomerReceiptStats',
  mixins: [useColumnAutoWidth],
  data() {
    return {
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        company: '',
        client: '',
        project: ''
      },
      // 日期范围
      dateRange: [],
      // 本方公司选项
      companyOptions: [],
      // 客户选项
      clientOptions: [],
      // 收款表格数据
      receiptList: [],
      // 合并单元格信息
      spanArr: []
    }
  },
  watch: {
    receiptList: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getList()
    this.getCompanyOptions()
    this.getClientOptions()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    /** 查询列表 */
    getList() {
      this.loading = true
      // 处理日期范围参数
      const params = {
        ...this.queryParams,
        beginTime: this.dateRange && this.dateRange[0] ? this.dateRange[0] : '',
        endTime: this.dateRange && this.dateRange[1] ? this.dateRange[1] : ''
      }
      listCustomerReceiptStats(params).then((response) => {
        if (response.code === 200) {
          // 处理分组数据，将groupByDept转换为扁平数组
          const flatData = []
          this.spanArr = [] // 存储合并信息

          // 遍历groupByDept对象
          Object.keys(response.data.groupByDept).forEach((deptId) => {
            const deptData = response.data.groupByDept[deptId]
            if (deptData && deptData.length > 0) {
              // 添加部门数据
              flatData.push(...deptData)
              // 记录每个部门的行数，用于合并单元格
              this.spanArr.push(deptData.length)
            }
          })

          // 添加总计行
          // if (response.data.total) {
          //   flatData.push(response.data.total);
          //   this.spanArr.push(1); // 总计行不合并
          // }

          this.receiptList = flatData
          this.total = response.data.total
          this.autoFitColumns('mainTable')
        }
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
        'statistics/customer/receiptInvoice/export',
        {
          ...this.queryParams
        },
        `客户收款开票统计_${new Date().getTime()}.xlsx`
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
              value: item.customerName
            }))
          }
        })
        .catch((error) => {
          console.error('获取客户列表失败:', error)
          // 备用模拟数据
          this.clientOptions = []
        })
    },
    /** 合并单元格方法 */
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      // 只对第一列（本方公司）进行合并
      if (columnIndex === 0) {
        // 查找当前行所属的部门组
        let currentSpan = 0
        let accumulatedRows = 0

        for (let i = 0; i < this.spanArr.length; i++) {
          accumulatedRows += this.spanArr[i]
          if (rowIndex < accumulatedRows) {
            currentSpan = this.spanArr[i]
            break
          }
        }

        // 如果是部门组的第一行，则合并该组的所有行
        const startRow = accumulatedRows - currentSpan
        if (rowIndex === startRow) {
          return {
            rowspan: currentSpan,
            colspan: 1
          }
        } else {
          return {
            rowspan: 0,
            colspan: 0
          }
        }
      }
    }
  }
}
</script>
<style scoped></style>
