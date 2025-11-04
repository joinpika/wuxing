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
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="queryParams.productName"
          placeholder="请输入项目名称"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="业务员" prop="salesperson">
        <el-select v-model="queryParams.salesperson" placeholder="请选择业务员">
          <el-option label="1号" value="one" />
          <el-option label="2号" value="two" />
        </el-select>
      </el-form-item>
      <el-form-item label="公司" prop="company">
        <el-input
          v-model="queryParams.brand"
          placeholder="请输入公司"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>

      <el-form-item>
        <el-button
          type="primary"
          icon="el-icon-search"
          size="mini"
          @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
          >重置</el-button
        >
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
          >导出</el-button
        >
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>
    <!-- 表格区域 -->
    <el-table :data="businessList" border show-summary style="width: 100%">
      <el-table-column
        align="center"
        prop="projectName"
        label="项目名称"
        width="180"
      />
      <el-table-column align="center" prop="salesperson" label="业务员" />
      <el-table-column
        align="center"
        prop="ourCompany"
        label="公司"
        width="160"
      />
      <el-table-column
        align="center"
        prop="settlementWeight"
        label="结算重量"
      />
      <el-table-column
        align="center"
        prop="preServiceFee"
        label="前期业务费"
        width="130"
      />
      <el-table-column
        align="center"
        prop="preServiceFeePaid"
        label="前期业务费已付"
        width="160"
      />
      <el-table-column
        align="center"
        prop="postServiceFee"
        label="后期业务费"
        width="130"
      />
      <el-table-column
        align="center"
        prop="postServiceFeePaid"
        label="后期业务费已付"
        width="160"
      />
      <el-table-column
        align="center"
        prop="postServiceFeeUnpaid"
        label="后期业务费未付"
        width="180"
        fixed="right"
      />
    </el-table>
  </div>
</template>

<script>
// import { listBusinessExpen } from '@/api/statistics/businessExpen'
export default {
  // 业务费统计
  name: "BusinessExpenseStats",
  data() {
    return {
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        businessList: "",
        projectName: "",
        company: "",
      },
      // 日期范围
      dateRange: [],
      // 客户结算开票表格数据
      businessList: [
        {
          projectName: "杭州湾跨海大桥项目",
          salesperson: "张明",
          ourCompany: "华东贸易有限公司",
          settlementWeight: 1250.5,
          preServiceFee: 50000.0,
          preServiceFeePaid: 50000.0,
          postServiceFee: 30000.0,
          postServiceFeePaid: 20000.0,
          postServiceFeeUnpaid: 10000.0,
        },
      ],
    };
  },
  created() {
    // this.getList()
  },
  mounted() {},
  methods: {
    /** 查询列表 */
    // getList() {
    //   this.loading = true
    //   listBusinessExpen(this.queryParams).then(response => {
    //     this.ledgerList = response.rows
    //     this.total = response.total
    //     this.loading = false
    //   })
    // },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        "system/post/export",
        {
          ...this.queryParams,
        },
        `post_${new Date().getTime()}.xlsx`
      );
    },
  },
};
</script>
<style scoped></style>
