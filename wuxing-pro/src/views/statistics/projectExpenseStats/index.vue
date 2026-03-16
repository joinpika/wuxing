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
      <el-form-item label="项目名称" prop="projectName">
        <el-select
          v-model="queryParams.projectId"
          placeholder="请选择项目名称"
          clearable
          filterable
          @keyup.enter.native="handleQuery"
        >
          <el-option
            v-for="item in projectOptions"
            :key="item.value"
            :label="item.label"
            :value="item.label"
            style="width: 200px"
          />
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="客户名称" prop="customerName">
        <el-select
          v-model="queryParams.customerName"
          placeholder="请选择客户名称"
          clearable
          filterable
          @keyup.enter.native="handleQuery"
        >
          <el-option
            v-for="item in clientOptions"
            :key="item.value"
            :label="item.label"
            :value="item.label"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="产品名称" prop="productName">
        <el-select
          v-model="queryParams.productName"
          placeholder="请选择产品名称"
          clearable
          filterable
          @keyup.enter.native="handleQuery"
        >
          <el-option
            v-for="item in productOptions"
            :key="item.id"
            :label="item.productType"
            :value="item.productType"
          />
        </el-select>
      </el-form-item> -->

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
    <el-table ref="mainTable" :data="expenseList" border show-summary :summary-method="getTableSummaries" :span-method="objectSpanMethod" style="width: 100%" max-height="600">
      <el-table-column
        align="center"
        prop="projectName"
        label="项目名称"
      />
      <el-table-column
        align="center"
        prop="feeDate"
        label="费用申请日期"
      />
      <el-table-column
        align="center"
        prop="prFee"
        label="公关费"
      />
      <el-table-column align="center" prop="expertFee" label="专家费" />
      <el-table-column
        align="center"
        prop="drawingModFee"
        label="改图费"
      />
      <el-table-column align="center" prop="meetingFee" label="会议费" />
      <el-table-column align="center" prop="testingFee" label="检测费" />
      <el-table-column align="center" prop="otherFeeTotal" label="付款-其他" />
      <el-table-column
        align="center"
        prop="businessFeePaid"
        label="已付业务费"
      />
      <el-table-column
        align="center"
        prop="designFeePaid"
        label="已付设计费"
      />
      <el-table-column
        align="center"
        prop="commissionPaid"
        label="已付佣金"
      />
      <el-table-column
        align="center"
        prop="otherFeePaid"
        label="已付其他费用"
      />
      <el-table-column
        align="center"
        prop="totalPayment"
        label="项目付款费用合计"
      />
    </el-table>
    <!-- <pagination
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    /> -->
  </div>
</template>

<script>
import { listExpense, listExpenseAll } from '@/api/statistics/expense'
import { listProjectAll } from '@/api/bus/index.js'
import { listCustomer } from '@/api/bus/customer.js'
import { listProduct } from '@/api/bus/product.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  // 项目费用统计
  name: 'ProjectExpenseStats',
  mixins: [useColumnAutoWidth],
  data() {
    return {
      total: 0,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        productName: '',
        projectId: '',
        customerName: ''
      },
      // 项目选项
      projectOptions: [],
      // 客户选项
      clientOptions: [],
      // 产品选项
      productOptions: [],
      // 日期范围
      dateRange: [],
      // 收发存统计表格数据
      expenseList: [
        {
          projectName: '市场推广项目',
          expenseApplyDate: '2025-10-23',
          publicRelationsFee: 8500.0,
          expertFee: 12000.0,
          drawingModificationFee: 3000.0,
          meetingFee: 6500.0,
          inspectionFee: 4500.0,
          otherPayment: 1200.0,
          paidBusinessFee: 8500.0,
          paidDesignFee: 3000.0,
          paidCommission: 6000.0,
          paidOtherFees: 1200.0,
          totalProjectPayment: 50400.0
        }
      ],
      // 合并单元格信息
      spanArr: [], // 每个项目占几行
      rowspanArr: [], // 每一行「占几行」
      showRowArr: [] // 每一行「是否显示」
    }
  },
  watch: {
    expenseList: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getProjectOptions()
    this.getClientOptions()
    this.getProductOptions()
    this.defaultDate()
    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    defaultDate() {
      const date = new Date()
      const year = date.getFullYear()
      const month = date.getMonth()
      const firstDay = new Date(year, month, 1)
      const lastDay = new Date(year, month + 1, 0)

      // 格式化日期为 'YYYY-MM-DD'
      const format = (dateObj) => {
        const y = dateObj.getFullYear()
        const m = (dateObj.getMonth() + 1).toString().padStart(2, '0')
        const d = dateObj.getDate().toString().padStart(2, '0')
        return `${y}-${m}-${d}`
      }

      this.dateRange = [format(firstDay), format(lastDay)]
      console.log('this.dateRange', this.dateRange)
    },

    /** 查询列表 */
    getList() {
      this.loading = true
      const params = {
        ...this.queryParams,
        beginTime: this.dateRange[0],
        endTime: this.dateRange[1]
      }
      console.log('params', params)
      listExpenseAll(params).then(response => {
        if (response.code === 200) {
          const flatList = [] // el-table 的数据
          const spanArr = [] // 每个项目占几行
          Object.keys(response.data).forEach(id => {
            const deptData = response.data[id]
            const rows = Array.isArray(deptData) ? deptData : [deptData] // 兼容单条
            if (!rows.length) return
            flatList.push(...rows)
            spanArr.push(rows.length) // 这个项目要合并多少行
          })
          const rowspanArr = [] // 第 i 行占几行
          const showRowArr = []
          let pos = 0
          spanArr.forEach(len => {
            rowspanArr[pos] = len // 组首行占 len 行
            showRowArr[pos] = true // 组首行显示
            for (let i = 1; i < len; i++) {
              rowspanArr[pos + i] = 0 // 其余行不占
              showRowArr[pos + i] = false
            }
            pos += len
          })
          /* 2. 一次性赋值 */
          this.expenseList = flatList // 给 table 用
          this.spanArr = spanArr
          this.rowspanArr = rowspanArr
          this.showRowArr = showRowArr
          this.loading = false
          this.autoFitColumns('mainTable')
        }
      })
    },

    objectSpanMethod({ rowIndex, columnIndex }) {
      if (columnIndex === 0) { // 只合并第一列（项目名）
        return {
          rowspan: this.rowspanArr[rowIndex],
          colspan: this.rowspanArr[rowIndex] > 0 ? 1 : 0
        }
      }
      return { rowspan: 1, colspan: 1 }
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
        'statistics/designFee/project/fee/statistics/export',
        {
          ...this.queryParams
        },
        `项目费用统计_${new Date().getTime()}.xlsx`
      )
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

    /** 获取产品选项 */
    getProductOptions() {
      listProduct({ pageNum: 1, pageSize: 1000 })
        .then((response) => {
          if (response.code === 200) {
            this.productOptions = response.rows
          }
        })
        .catch((error) => {
          console.error('获取产品列表失败:', error)
          // 备用模拟数据
          this.productOptions = []
        })
    }
  }
}
</script>
<style scoped></style>
