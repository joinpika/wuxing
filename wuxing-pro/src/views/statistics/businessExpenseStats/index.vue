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
        <el-select
          v-model="queryParams.projectName"
          placeholder="请选择项目名称"
          clearable
          filterable
        >
          <el-option
            v-for="item in projectOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
            style="max-width: 250px"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="业务员" prop="salesperson">
        <el-select
          v-model="queryParams.salesperson"
          placeholder="请选择业务员"
          clearable
          style="width: 200px"
        >
          <el-option
            v-for="item in salespersonOptions"
            :key="item.userId"
            :label="item.nickName"
            :value="item.userId"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="公司" prop="company">
        <el-select
          v-model="queryParams.company"
          placeholder="请选择公司"
          clearable
          style="width: 200px"
        >
          <el-option
            v-for="item in companyOptions"
            :key="item.deptId"
            :label="item.deptName"
            :value="item.deptId"
          />
        </el-select>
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
import { listProjectAll, listOurCompanyAll } from "@/api/bus/index.js";
import { listUser } from "@/api/system/user.js";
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
      // 项目选项
      projectOptions: [],
      // 业务员选项
      salespersonOptions: [],
      // 公司选项
      companyOptions: [],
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
    this.getProjectOptions();
    this.getSalespersonOptions();
    this.getCompanyOptions();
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
    /** 获取项目选项 */
    getProjectOptions() {
      listProjectAll()
        .then((response) => {
          this.projectOptions = response.rows.map((item) => ({
            label: item.projectName,
            value: item.id,
          }));
        })
        .catch((error) => {
          console.error("获取项目列表失败:", error);
          // 备用模拟数据
          this.projectOptions = [];
        });
    },

    /** 获取业务员选项 */
    getSalespersonOptions() {
      this.loading = true;
      listUser({
        pageNum: 1,
        pageSize: 1000,
      })
        .then((response) => {
          if (response.code === 200) {
            this.salespersonOptions = response.rows.map((user) => ({
              userId: user.userId,
              nickName: user.nickName,
            }));
          }
          this.loading = false;
        })
        .catch((error) => {
          console.error("获取用户列表失败:", error);
          this.loading = false;
          // 模拟数据，用于测试
          this.salespersonOptions = [
            { userId: 1, nickName: "张三" },
            { userId: 2, nickName: "李四" },
            { userId: 3, nickName: "王五" },
            { userId: 4, nickName: "赵六" },
          ];
        });
    },

    /** 获取公司选项 */
    getCompanyOptions() {
      this.loading = true;
      listOurCompanyAll()
        .then((response) => {
          if (response.code === 200) {
            this.companyOptions = response.data;
          }
          this.loading = false;
        })
        .catch((error) => {
          console.error("获取公司列表失败:", error);
          this.loading = false;
          // 模拟数据，用于测试
          this.companyOptions = [];
        });
    },
  },
};
</script>
<style scoped></style>
