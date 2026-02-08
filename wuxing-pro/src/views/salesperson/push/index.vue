<template>
  <div class="container">
    <div class="form-head mb-10">
      <el-form v-show="showSearch" ref="queryForm" :model="queryParams" :inline="true" :label-width="labelWidth">
        <el-form-item label="业务员" prop="salesmanId">
          <el-select
            v-model="queryParams.salesmanId"
            placeholder="请输入查询"
            clearable
            class="form-input"
            filterable
            :remote="true"
            :remote-method="remoteUser"
            :loading="loadingUser"
          >
            <el-option v-for="item in salesmanOptions" :key="item.userId" :label="item.nickName" :value="item.userId" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目" prop="projectId">
          <el-select
            v-model="queryParams.projectId"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loadingSearch"
          >
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="月份" prop="registrationMonth">
          <el-date-picker
            v-model="queryParams.registrationMonth"
            type="month"
            placeholder="请选择"
            value-format="yyyy-MM"
            class="form-input"
            clearable
          />
        </el-form-item>
        <el-form-item label="前期提成是否推送" prop="earlyPush">
          <el-select v-model="queryParams.earlyPush" placeholder="请选择状态" clearable filterable class="form-input">
            <el-option label="已推送" value="1" />
            <el-option label="未推送" value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label="后期提成是否推送" prop="latePush">
          <el-select v-model="queryParams.latePush" placeholder="请选择状态" clearable filterable class="form-input">
            <el-option label="已推送" value="1" />
            <el-option label="未推送" value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="form-function btn-group">
      <el-button
        v-hasPermi="['salesperson:push:prePush']"
        type="primary"
        plain
        icon="el-icon-s-promotion"
        size="mini"
        @click="handlePrePush"
      >前期提成推送</el-button>
      <el-button
        v-hasPermi="['salesperson:push:postPush']"
        type="primary"
        plain
        icon="el-icon-s-promotion"
        size="mini"
        @click="handlePostPush"
      >后期提成推送</el-button>
      <el-button
        v-hasPermi="['salesperson:push:export']"
        type="primary"
        plain
        icon="el-icon-download"
        size="mini"
        class="form-btn"
        @click="handleExport"
      >导出</el-button>
      <el-button
        v-hasPermi="['salesperson:push:import']"
        type="primary"
        plain
        icon="el-icon-upload2"
        size="mini"
        class="form-btn"
        @click="handleImport"
      >导入</el-button>
    </div>

    <div class="form-table">
      <el-table
        ref="ownTable"
        v-loading="loading"
        :data="tableData"
        style="width: 100%"
        :scroll="{ x: 2000 }"
        :span-method="arraySpanMethod"
        show-summary
        :summary-method="getTableSummaries"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
      >
        <el-table-column type="selection" width="100" align="center" />
        <el-table-column label="月份" align="center" pro. p="" width="100" />
        <el-table-column label="业务员姓名" align="center" prop="salesmanName" width="120" />
        <el-table-column label="滞纳金和其他扣款" align="center" prop="deductionAmount" width="150">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.deductionAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="公司" align="center" prop="deptName" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="项目" align="center" prop="projectName" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="材质" align="center" prop="materialCategory" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="发货量" align="center" prop="" width="100">
          <template slot-scope="scope">
            <!-- <span>{{ formatQuantity(scope.row.deliveryQuantity) }}</span> -->
          </template>
        </el-table-column>
        <el-table-column label="提成前期单价" align="center" prop="earlyStagePrice" width="120">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.earlyStagePrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="前期金额" align="center" prop="earlyCommissionAmount" width="120">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.earlyCommissionAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="总金额" align="center" prop="commissionAmount" width="120">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.commissionAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="前期提成是否推送" align="center" prop="earlyPush" width="140">
          <template slot-scope="scope">
            <!-- 0 未推送，1 已推送 -->
            <span>{{ scope.row.earlyPush === 0 ? '未推送' : '已推送' }}</span>
          </template>
        </el-table-column>
        <el-table-column label="提成后期单价" align="center" prop="lateStagePrice" width="120">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.lateStagePrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="后期金额" align="center" prop="lateCommissionAmount" width="120">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.lateCommissionAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="后期提成是否推送" align="center" prop="latePush" width="140">
          <template slot-scope="scope">
            <!-- 0 未推送，1 已推送 -->
            <span>{{ scope.row.latePush === 0 ? '未推送' : '已推送' }}</span>
          </template>
        </el-table-column>
        <el-table-column label="业务员是否确认（前期）" align="center" prop="earlyComfirm" width="220">
          <template slot-scope="scope">
            <!-- ：0 否，1 是 -->
            <span>{{ scope.row.earlyComfirm === 0 ? '否' : '是' }}</span>
          </template>
        </el-table-column>
        <el-table-column label="业务员是否确认（后期）" align="center" prop="lateComfirm" width="220">
          <template slot-scope="scope">
            <!-- ：0 否，1 是 -->
            <span>{{ scope.row.lateComfirm === 0 ? '否' : '是' }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="备注"
          align="center"
          prop="remark"
          width="220"
          fixed="right"
          :show-overflow-tooltip="true"
        />
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryParams.pageNum"
        :limit.sync="queryParams.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList"
      />
    </div>

  </div>
</template>

<script>
import { listSalesmanByName } from '@/api/bus/index.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { salesmanRegistDetail, salesmanRegistDetailPush, salesmanRegistDetailPushLate } from '@/api/bus/salesmanCommissionRegistDetail.js'

export default {
  name: 'Push',
  data() {
    return {
      labelWidth: '150px',
      // 遮罩层
      loading: false,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 推送表格数据
      tableData: [],
      // 业务员选项
      salespersonOptions: [],
      loadingUser: false,
      loadingSearch: false,
      // 项目选项
      projectOptions: [],
      salesmanOptions: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        salesmanId: null,
        projectId: null,
        registrationMonth: this.$moment().format('YYYY-MM'), // 当前月
        earlyPush: null,
        latePush: null
      },
      selectList: [],
      queryId: this.$route.query.id //
    }
  },
  created() {
    this.getList()
    this.getSalespersonOptions()
  },
  methods: {
    handleRowClick(row, column, event) {
      this.$refs.ownTable.toggleRowSelection(row)
    },
    /** 查询推送列表 */
    getList() {
      // this.loading = true;
      salesmanRegistDetail(this.queryParams).then(res => {
        console.log(res, '========查询推送结果')
        if (res.code == 200) {
          if (res.data.length > 0) {
            this.tableData = res.data[0]?.registDetailList || []
            this.total = this.tableData.length
            this.loading = false
          }
        }
      })
    },
    // 前期提成推送
    handlePrePush() {
      if (!this.selectList.length) {
        this.$message({
          message: '请选择前期要推送的记录',
          type: 'warning'
        })
        return
      }
      const params = {
        registrationMonth: this.queryParams.registrationMonth,
        salesmanId: this.selectList[0].salesmanId
      }
      salesmanRegistDetailPush(params).then(res => {
        console.log(res, '========前期提成推送结果')
        if (res.code == 200) {
          this.$message({
            message: '前期提成推送成功',
            type: 'success'
          })
          this.getList()
        }
      })
    },
    // 后期提成推送
    handlePostPush() {
      if (!this.selectList.length) {
        this.$message({
          message: '请选择后期要推送的记录',
          type: 'warning'
        })
        return
      }
      const params = {
        registrationMonth: this.queryParams.registrationMonth,
        salesmanId: this.selectList[0].salesmanId
      }
      salesmanRegistDetailPushLate(params).then(res => {
        console.log(res, '========后期提成推送结果')
        if (res.code == 200) {
          this.$message({
            message: '后期提成推送成功',
            type: 'success'
          })
          this.getList()
        }
      })
    },
    /** 合并单元格方法 */
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      // 确保 spanArr[rowIndex] 存在
      if (!this.spanArr || !this.spanArr[rowIndex]) {
        return {
          rowspan: 1,
          colspan: 1
        }
      }
      if (columnIndex === 0) {
        // 业务员姓名列
        const _row = this.spanArr[rowIndex][0]
        const _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col
        }
      } else if (columnIndex === 1) {
        // 扣款（滞纳金）列
        const _row = this.spanArr[rowIndex][1]
        const _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col
        }
      }
    },
    /** 自定义合计行 */
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        if (index === 4) {
          // 结算重量列
          const values = data.map((item) => Number(item.settleWeight) || 0)
          sums[index] = values.reduce((prev, curr) => prev + curr, 0)
          return
        }
        if (index === 7) {
          // 提成总金额列
          const values = data.map((item) => Number(item.commissionAmount) || 0)
          sums[index] = values
            .reduce((prev, curr) => prev + curr, 0)
            .toFixed(2)
          return
        }
        sums[index] = ''
      })
      return sums
    },
    handleSelectionChange(selection) {
      this.selectList = selection
    },
    /** 获取业务员选项 */
    getSalespersonOptions() {
      // 模拟获取业务员列表，实际项目中需要调用API
      this.salespersonOptions = [
        { value: '张三', label: '张三' },
        { value: '李四', label: '李四' },
        { value: '王五', label: '王五' },
        { value: '赵六', label: '赵六' }
      ]
    },
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loadingSearch = true
      // 调用项目库接口查询数据
      listProjectLibrary({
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
        this.loadingSearch = false
      })
    },
    remoteUser(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.salesmanOptions = []
        return
      }
      // 设置加载状态
      this.loadingUser = true
      // 调用项目库接口查询数据
      listSalesmanByName({
        userName: query
      }).then(res => {
        console.log(res, '========查询业务员结果')
        if (res.code == 200) {
          this.salesmanOptions = res.rows || []
        } else {
          this.salesmanOptions = []
        }
      }).catch(error => {
        this.salesmanOptions = []
      }).finally(() => {
        this.loadingUser = false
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
    /** 新增按钮操作 */
    handleAdd() {
      // 新增推送记录逻辑
      this.$message.info('新增推送记录功能待实现')
    },
    /** 导出按钮操作 */
    handleExport() {
      // 导出推送记录逻辑
      this.$message.info('导出推送记录功能待实现')
    },
    /** 导入按钮操作 */
    handleImport() {
      // 导入推送记录逻辑
      this.$message.info('导入推送记录功能待实现')
    },
    /** 格式化金额 */
    formatAmount(amount) {
      if (!amount) return '0.00'
      return new Intl.NumberFormat('zh-CN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(amount)
    },
    /** 格式化数量 */
    formatQuantity(quantity) {
      if (!quantity) return '0'
      return new Intl.NumberFormat('zh-CN').format(quantity)
    },
    /** 获取推送状态类型 */
    getPushStatusType(status) {
      const statusMap = {
        pushed: 'success',
        not_pushed: 'warning'
      }
      return statusMap[status] || 'info'
    },
    /** 获取推送状态文本 */
    getPushStatusText(status) {
      const statusMap = {
        pushed: '已推送',
        not_pushed: '未推送'
      }
      return statusMap[status] || '未知'
    },
    /** 获取确认状态类型 */
    getConfirmStatusType(status) {
      const statusMap = {
        confirmed: 'success',
        not_confirmed: 'warning'
      }
      return statusMap[status] || 'info'
    },
    /** 获取确认状态文本 */
    getConfirmStatusText(status) {
      const statusMap = {
        confirmed: '已确认',
        not_confirmed: '未确认'
      }
      return statusMap[status] || '未知'
    }
  }
}
</script>

<style lang="scss" scoped></style>
