<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form
      ref="queryForm"
      :inline="true"
      :model="queryParams"
      size="small"
      label-width="70px"
    >
      <el-form-item label="项目名称" prop="projectName" label-width="100px">
        <el-select
          v-model="queryParams.projectId"
          placeholder="请选择项目名称"
          clearable
          filterable
        >
          <el-option
            v-for="item in projectOptions"
            :key="item.value"
            style="max-width: 250px"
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
    <el-table ref="mainTable" :data="ledgerList" border show-summary :summary-method="getTableSummaries" style="width: 100%" max-height="600">
      <el-table-column align="center" prop="projectName" label="项目名称" />
      <el-table-column align="center" prop="settleWeight" label="结算重量" />
      <el-table-column
        align="center"
        prop="settleTotalAmount"
        label="结算总金额"
      />
      <el-table-column
        align="center"
        prop="designFeeTotalAmount"
        label="设计费总金额"
      />
      <el-table-column
        align="center"
        prop="accountedDesignFeeAmount"
        label="已付设计费金额"
      />
      <el-table-column
        align="center"
        prop="unaccountedDesignFeeAmount"
        label="未付设计费"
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
import { listDesign } from '@/api/statistics/design'
import { listProjectAll } from '@/api/bus/index.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  // 设计费统计
  name: 'DesignFeeStats',
  mixins: [useColumnAutoWidth],
  data() {
    return {
      // 分页总数
      total: 0,
      // 遮罩层
      loading: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        projectId: ''
      },
      // 日期范围
      dateRange: [],
      // 设计表格数据
      ledgerList: [],
      // 项目名称选项
      projectOptions: []
    }
  },
  watch: {
    ledgerList: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getList()
    this.getProjectOptions()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    /** 查询列表 */
    getList() {
      this.loading = true
      console.log(this.queryParams, 'this.queryParams')

      listDesign(this.queryParams).then((response) => {
        this.ledgerList = response.rows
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
        projectId: ''
      }
      this.handleQuery()
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        'statistics/designFee/export',
        {
          ...this.queryParams
        },
        `设计费统计·_${new Date().getTime()}.xlsx`
      )
    },
    /** 获取项目名称选项 */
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
