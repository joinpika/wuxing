<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="68px">
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="queryParams.projectName"
          placeholder="请输入产品名称"
          @keyup.enter.native="handleQuery"
        />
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
    <el-table :data="designListDetail"border style="width: 100%">
      <el-table-column align="center" prop="projectName" label="项目名称" />
      <el-table-column align="center" prop="designFee" label="其他费用付款金额" />
      <el-table-column align="center" prop="subTime" label="申请时间" />
      <el-table-column align="center" prop="subPerson" label="申请人" fixed="right" />
    </el-table>

  </div>
</template>

<script>
// import { listOtherDetailsDown } from '@/api/statistics/otherDetailsDown'
export default {
  // 其他费用下钻
  name: 'OtherExpenseDetails',
  data() {
    return {
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        projectName: ''
      },
      // 日期范围
      dateRange: [],
      // 设计表格数据
      designListDetail: [{
        projectName: '合肥政务项目',
        designFee: 250000.00,
        subTime: '2024-10-25',
        subPerson: '张三'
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
    //   listOtherDetailsDown(this.queryParams).then(response => {
    //     this.ledgerList = response.rows
    //     this.total = response.total
    //     this.loading = false
    //   })
    // },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      // this.getList()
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
