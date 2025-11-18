<template>
  <div class="app-container">
    <!-- 搜索表单 -->
    <el-form
      v-show="showSearch"
      ref="queryForm"
      :model="queryParams"
      size="small"
      :inline="true"
      label-width="90px"
    >
      <el-form-item label="业务员姓名:" prop="salesmanName">
        <el-input
          v-model="queryParams.salesmanName"
          placeholder="请输入业务员姓名"
          clearable
          style="width: 150px"
        />
      </el-form-item>
      <el-form-item label="客户名称:" prop="customerName">
        <el-select
          v-model="queryParams.customerName"
          placeholder="请选择客户"
          clearable
          style="width: 150px"
        >
          <el-option
            v-for="item in customerOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="项目名称:" prop="projectName">
        <el-select
          v-model="queryParams.projectName"
          placeholder="请选择项目"
          clearable
          style="width: 150px"
        >
          <el-option
            v-for="item in projectOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="品种:" prop="productId">
        <el-select
          v-model="queryParams.productId"
          placeholder="请选择品种"
          clearable
          style="width: 150px"
        >
          <el-option
            v-for="item in productOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="结算日期:" prop="settleDate">
        <el-date-picker
          v-model="settleDateRange"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        />
      </el-form-item>
      <el-form-item label="提成登记:" prop="commissionStatus">
        <el-select
          v-model="queryParams.commissionStatus"
          placeholder="请选择状态"
          clearable
          style="width: 150px"
        >
          <el-option label="未登记" :value="0" />
          <el-option label="已登记" :value="1" />
        </el-select>
      </el-form-item>
      <el-form-item label="设计费登记:" prop="designFeeStatus">
        <el-select
          v-model="queryParams.designFeeStatus"
          placeholder="请选择状态"
          clearable
          style="width: 150px"
        >
          <el-option label="未登记" :value="0" />
          <el-option label="已登记" :value="1" />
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

    <!-- 操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          >导出</el-button
        >
      </el-col>
      <!-- <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar> -->
    </el-row>

    <!-- 数据表格 -->
    <el-table
      v-loading="loading"
      :data="shippingList"
      border
      style="width: 100%"
    >
      <el-table-column label="业务员姓名" align="center" prop="salesmanName" />
      <el-table-column label="部门" align="center" prop="departmentName" />
      <el-table-column label="公司" align="center" prop="companyName" />
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="品种" align="center" prop="productId" />
      <el-table-column label="结算重量" align="center" prop="settleWeight" />
      <el-table-column label="类型" align="center" prop="settleType">
        <template slot-scope="scope">
          <span v-if="scope.row.settleType === 1" class="success">蓝字</span>
          <span v-else-if="scope.row.settleType === 2" class="danger"
            >红字</span
          >
          <span v-else>{{ scope.row.settleType }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="结算单号"
        align="center"
        prop="settleNo"
        width="100"
      />
      <el-table-column
        label="结算日期"
        align="center"
        prop="settleDate"
        width="100"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.settleDate, "{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="提成登记状态"
        align="center"
        prop="commissionStatus"
        width="100"
      >
        <template slot-scope="scope">
          <span v-if="scope.row.commissionStatus === 1" class="success"
            >已登记</span
          >
          <span v-else-if="scope.row.commissionStatus === 0" class="warning"
            >未登记</span
          >
          <el-tag v-else>{{ scope.row.commissionStatus }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="设计费登记状态"
        align="center"
        prop="designFeeStatus"
        width="120"
      >
        <template slot-scope="scope">
          <span v-if="scope.row.designFeeStatus === 1" class="success"
            >已登记</span
          >
          <span v-else-if="scope.row.designFeeStatus === 0" class="warning"
            >未登记</span
          >
          <span v-else>{{ scope.row.designFeeStatus }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="佣金登记状态"
        align="center"
        prop="bonusStatus"
        width="120"
      >
        <template slot-scope="scope">
          <span v-if="scope.row.bonusStatus === 1" class="success">已登记</span>
          <span v-else-if="scope.row.bonusStatus === 0" class="warning"
            >未登记</span
          >
          <span v-else class="warning">{{ scope.row.bonusStatus }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="其他费用登记状态"
        align="center"
        prop="otherFeeStatus"
        width="120"
      >
        <template slot-scope="scope">
          <span v-if="scope.row.otherFeeStatus === 1" class="success"
            >已登记</span
          >
          <span v-else-if="scope.row.otherFeeStatus === 0" class="warning"
            >未登记</span
          >
          <span v-else class="warning">{{ scope.row.otherFeeStatus }}</span>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script>
import { listSalesmanDelivery } from "@/api/bus/salesmanDelivery.js";
import { listCustomer } from "@/api/bus/customer.js";
import { listProjectAll } from "@/api/bus/index.js";
import { listProduct } from "@/api/bus/product.js";

export default {
  name: "ShippingDetails",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 发货明细表格数据
      shippingList: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        salesmanName: null,
        customerName: null,
        projectName: null,
        productId: null,
        settleDateStart: null,
        settleDateEnd: null,
        bonusStatus: null,
        commissionStatus: null,
        designFeeStatus: null,
        otherFeeStatus: null,
      },
      dispatchTimeDown: [],
      statusOption: [
        { value: "已结算", label: "已结算" },
        { value: "未结算", label: "未结算" },
        { value: "未确定", label: "未确定" },
      ],
      // 动态选项数据
      customerOptions: [],
      projectOptions: [],
      productOptions: [],
    };
  },
  created() {
    this.getList();
    this.getCustomerOptions();
    this.getProjectOptions();
    this.getProductOptions();
  },
  methods: {
    /** 查询发货明细列表 */
    getList() {
      this.loading = true;
      listSalesmanDelivery(this.queryParams)
        .then((response) => {
          this.shippingList = response.rows;
          this.total = response.total;
          this.loading = false;
        })
        .catch((error) => {
          console.error("获取业务员发货明细列表失败:", error);
          this.loading = false;
        });
    },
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
        "bus/salesmanDelivery/export",
        {
          ...this.queryParams,
        },
        `shippingDetails_${new Date().getTime()}.xlsx`
      );
    },
    /** 获取客户选项 */
    getCustomerOptions() {
      listCustomer()
        .then((response) => {
          if (response.rows && response.rows.length > 0) {
            this.customerOptions = response.rows.map((item) => ({
              label: item.customerName,
              value: item.customerName,
            }));
          }
        })
        .catch((error) => {
          console.error("获取客户列表失败:", error);
        });
    },
    /** 获取项目选项 */
    getProjectOptions() {
      listProjectAll()
        .then((response) => {
          if (response.rows && response.rows.length > 0) {
            this.projectOptions = response.rows.map((item) => ({
              label: item.projectName,
              value: item.projectName,
            }));
          }
        })
        .catch((error) => {
          console.error("获取项目列表失败:", error);
        });
    },
    /** 获取品种选项 */
    getProductOptions() {
      listProduct()
        .then((response) => {
          if (response.rows && response.rows.length > 0) {
            this.productOptions = response.rows.map((item) => ({
              label: item.productType,
              value: item.productType,
            }));
          }
        })
        .catch((error) => {
          console.error("获取产品列表失败:", error);
        });
    },
  },
};
</script>

<style scoped>
.app-container {
  padding: 20px;
}

.mb8 {
  margin-bottom: 8px;
}

.el-table {
  font-size: 12px;
}

.el-table .cell {
  padding: 0 5px;
}

.el-form-item {
  margin-bottom: 10px;
}

.success {
  color: #67c23a;
}
.warning {
  color: #e6a23c;
}
.danger {
  color: #f56c6c;
}
</style>
