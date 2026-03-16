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
      <el-form-item label="项目名称" prop="projectId">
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
    </el-row>
    <!-- 表格区域 -->
    <el-table ref="mainTable" show-summary :summary-method="getTableSummaries" :data="designListDetail" border style="width: 100%" max-height="600">
      <el-table-column align="center" prop="projectName" label="项目名称" />
      <el-table-column
        align="center"
        prop="designFeeAmount"
        label="设计费付款金额"
      />
      <el-table-column align="center" prop="applyTime" label="申请时间" />
      <el-table-column
        align="center"
        prop="applicantName"
        label="申请人"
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
import { listDesignDown } from '@/api/statistics/designDown'
import { listProjectAll } from '@/api/bus/index.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  // 设计费统计下钻
  name: 'DesignFeeStatsDown',
  mixins: [useColumnAutoWidth],
  data() {
    return {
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
      designListDetail: [],
      // 项目名称选项
      projectOptions: [],
      // 总记录数
      total: 0
    }
  },
  watch: {
    designListDetail: {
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
    },
    /** 查询列表 */
    getList() {
      this.loading = true
      console.log(this.queryParams, 'this.queryParams')

      // 开始联调，调用真实API
      listDesignDown(this.queryParams)
        .then((response) => {
          this.designListDetail = response.rows.map(item => ({
            ...item,
            applicantName: item.applicantName.replace(/^\[|\]$/g, '') // 去掉首尾的 "[" 和 "]"
          }))
          console.log('this.designListDetail', this.designListDetail)
          this.total = response.total
          this.loading = false
          this.autoFitColumns('mainTable')
        })
        .catch((error) => {
          console.error('获取设计费统计下级数据失败:', error)
          this.loading = false
          // 联调期间使用模拟数据
          this.designListDetail = [
            {
              projectName: '合肥政务项目',
              designFee: 250000.0,
              subTime: '2024-10-25',
              subPerson: '张三'
            }
          ]
        })

      // 联调期间使用模拟数据
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        'statistics/designFee/project/details/export',
        {
          ...this.queryParams
        },
        `设计费统计下钻_${new Date().getTime()}.xlsx`
      )
    }
  }
}
</script>
<style scoped></style>
