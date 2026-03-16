<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form ref="queryParams" :inline="true" :model="queryParams" size="small" :label-width="labelWidth">
        <el-form-item label="时间段：">
          <el-date-picker
            v-model="dateRange"
            class="form-input"
            value-format="yyyy-MM-dd"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item label="项目名称：" prop="projectId">
          <el-select
            v-model="queryParams.projectId"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loadingPro"
          >
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="客户名称：" prop="customerId">
          <el-select v-model="queryParams.customerId" class="form-input" placeholder="请选择" clearable filterable>
            <el-option v-for="item in clientOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 导出区域 -->
    <div class="form-function btn-group">
      <el-button
        v-hasPermi="['system:post:export']"
        type="primary"
        class="form-btn"
        plain
        icon="el-icon-download"
        size="mini"
        @click="handleExport"
      >导出</el-button>
    </div>
    <!-- 表格区域 -->
    <div class="form-table">
      <el-table
        ref="mainTable"
        :data="grossList"
        border
        show-summary
        style="width: 100%"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        :summary-method="getTableSummaries"
        max-height="600"
      >
        <el-table-column align="center" prop="projectName" label="项目名称" />
        <el-table-column align="center" prop="customerName" label="客户名称" />
        <el-table-column align="center" prop="month" label="销售结算月份" />
        <el-table-column align="center" prop="settleQuantity" label="结算数量" />
        <el-table-column align="center" prop="settleUnitPrice" label="结算单价" />
        <el-table-column align="center" prop="settleAmount" label="结算总金额" />
        <el-table-column align="center" prop="outboundAmount" label="采购成本" />
        <el-table-column align="center" prop="logisticsFee" label="物流运费合计" />
        <el-table-column align="center" prop="commissionTotal" label="佣金费用" />
        <el-table-column align="center" prop="designFeeTotal" label="设计费" />
        <el-table-column align="center" prop="totalFeeAmount" label="业务提成费合计" />
        <el-table-column align="center" prop="otherFeeTotal" label="其他费用合计" />
        <el-table-column align="center" prop="purchaseGrossProfit" label="采购毛利" />
        <el-table-column align="center" prop="grossProfit" label="毛利润" />
      </el-table>
      <!-- <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryParams.pageNum"
        :limit.sync="queryParams.pageSize"
        @pagination="getList"
      /> -->
    </div>
  </div>
</template>

<script>
import { projectGrossProfit } from '@/api/bus/statistics'
import { listCustomer } from '@/api/bus/customer.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  mixins: [useColumnAutoWidth],
  data() {
    return {
      labelWidth: '120px',
      loadingPro: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        projectId: '',
        customerId: ''
      },
      // 项目选项
      projectOptions: [],
      // 客户选项
      clientOptions: [],
      // 日期范围
      dateRange: [],
      // 收发存统计表格数据
      grossList: [],
      total: 0
    }
  },
  watch: {
    grossList: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getClientOptions()
    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    getOwnSummaries(param) {
      const { columns, data } = param
      const sums = []

      columns.forEach((column, index) => {
        // 类型、品种、库存材质、规格不参与合计
        if (column.property === 'customerName' ||
            column.property === 'month' ||
            column.property === 'settleUnitPrice') {
          sums[index] = ''
          return
        }

        // 数值类型的列进行求和
        if (column.property === 'settleQuantity' ||
            column.property === 'settleAmount' ||
            column.property === 'logisticsFee' ||
            column.property === 'commissionTotal' ||
            column.property === 'designFeeTotal' ||
            column.property === 'totalFeeAmount' ||
            column.property === 'otherFeeTotal' ||
            column.property === 'purchaseCost' ||
            column.property === 'purchaseGrossProfit' ||
            column.property === 'grossProfit') {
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
      const params = {
        ...this.queryParams,
        startDate: this.dateRange?.[0] || '',
        endDate: this.dateRange?.[1] || ''
      }
      this.loading = true
      projectGrossProfit(params).then(res => {
        if (res.code === 200) {
          console.log(res, '========毛利润统计')
          this.grossList = res.data.rows
          // this.total = res.total
          this.loading = false
          this.autoFitColumns('mainTable')
        }
      })
    },
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loadingPro = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        pageNum: 1,
        pageSize: 100,
        projectName: query
      }).then(res => {
        console.log(res, '========查询项目结果')
        if (res.code == 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(error => {
        this.projectOptions = []
      }).finally(() => {
        this.loadingPro = false
      })
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryParams')
      this.dateRange = []
      this.handleQuery()
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        'statistics/inventory/project/profit/export',
        {
          ...this.queryParams
        },
        `项目毛利表_${new Date().getTime()}.xlsx`
      )
    },
    /** 获取客户选项 */
    getClientOptions() {
      listCustomer({ pageNum: 1, pageSize: 1000 })
        .then((res) => {
          if (res.code === 200) {
            console.log('客户数据 :>> ', res.rows)
            this.clientOptions = res.rows
          }
        })
    }
  }
}
</script>
<style scoped>
.form-input {
  width: 220px;
}
</style>
