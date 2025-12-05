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
      <el-form-item label="项目名称" prop="productName">
        <el-select
          v-model="queryParams.productName"
          placeholder="请选择项目名称"
          clearable
          filterable
        >
          <el-option
            v-for="item in projectOptions"
            :key="item.value"
            style="width: 200px"
            :label="item.label"
            :value="item.label"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="客户名称" prop="waveName">
        <el-select
          v-model="queryParams.waveName"
          placeholder="请选择客户名称"
          clearable
          filterable
        >
          <el-option
            v-for="item in clientOptions"
            :key="item.value"
            :label="item.label"
            :value="item.label"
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
    <el-table :data="grossList" border show-summary style="width: 100%">
      <el-table-column
        align="center"
        prop="projectName"
        label="项目名称"
        width="180"
      />
      <el-table-column
        align="center"
        prop="customerName"
        label="客户名称"
        width="180"
      />
      <el-table-column
        align="center"
        prop="settlementMonth"
        label="销售结算月份"
        width="160"
      />
      <el-table-column
        align="center"
        prop="settlementQuantity"
        label="结算数量"
        width="130"
      />
      <el-table-column
        align="center"
        prop="settlementUnitPrice"
        label="结算单价"
      />
      <el-table-column
        align="center"
        prop="settlementTotalAmount"
        label="结算总金额"
        width="130"
      />
      <el-table-column align="center" prop="purchaseCost" label="采购成本" />
      <el-table-column
        align="center"
        prop="totalLogisticsFee"
        label="物流运费合计"
        width="130"
      />
      <el-table-column
        align="center"
        prop="commissionFee"
        label="佣金费用"
        width="130"
      />
      <el-table-column align="center" prop="designFee" label="设计费" />
      <el-table-column
        align="center"
        prop="totalCommission"
        label="业务提成费合计"
        width="180"
      />
      <el-table-column
        align="center"
        prop="totalOtherFees"
        label="其他费用合计"
        width="130"
      />
      <el-table-column
        align="center"
        prop="purchaseGrossProfit"
        label="采购毛利"
      />
      <el-table-column
        align="center"
        prop="grossProfit"
        label="毛利润"
        fixed="right"
      />
    </el-table>
  </div>
</template>

<script>
// import { listGross } from '@/api/statistics/gross'
import { listProjectAll } from "@/api/bus/index.js";
import { listCustomer } from "@/api/bus/customer.js";
export default {
  // 项目毛利表
  name: "ProjectGrossProfit",
  data() {
    return {
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        productName: "",
        waveName: "",
      },
      // 项目选项
      projectOptions: [],
      // 客户选项
      clientOptions: [],
      // 日期范围
      dateRange: [],
      // 收发存统计表格数据
      grossList: [
        {
          projectName: "合肥政务项目",
          customerName: "张三",
          settlementMonth: "2025-03",
          settlementQuantity: 150,
          settlementUnitPrice: 120.5,
          settlementTotalAmount: 18075.0,
          purchaseCost: 12500.0,
          totalLogisticsFee: 800.0,
          commissionFee: 300.0,
          designFee: 500.0,
          totalCommission: 900.0,
          totalOtherFees: 200.0,
          purchaseGrossProfit: 5575.0,
          grossProfit: 4075.0,
        },
      ],
    };
  },
  created() {
    this.getProjectOptions();
    this.getClientOptions();
    // this.getList()
  },
  mounted() {},
  methods: {
    /** 查询列表 */
    // getList() {
    //   this.loading = true
    //   listGross(this.queryParams).then(response => {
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
          this.projectOptions = [
            { label: "合肥政务项目", value: "1" },
            { label: "XXX工程项目", value: "2" },
            { label: "其他项目", value: "3" },
          ];
        });
    },

    /** 获取客户选项 */
    getClientOptions() {
      listCustomer({ pageNum: 1, pageSize: 1000 })
        .then((response) => {
          if (response.code === 200) {
            this.clientOptions = response.rows.map((item) => ({
              label: item.customerName,
              value: item.customerName,
            }));
          }
        })
        .catch((error) => {
          console.error("获取客户列表失败:", error);
          // 备用模拟数据
          this.clientOptions = [];
        });
    },
  },
};
</script>
<style scoped></style>
