<template>
  <div class="app-container">
    <!-- 搜索表单 -->
    <el-form
      v-show="showSearch"
      ref="queryForm"
      :model="queryParams"
      size="small"
      :inline="true"
      label-width="80px"
    >
      <el-form-item label="客户名称:" prop="companyName">
        <el-select
          v-model="queryParams.companyName"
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
      <el-form-item label="审核状态:" prop="auditStatus">
        <el-select
          v-model="queryParams.auditStatus"
          placeholder="全部"
          clearable
          style="width: 150px"
        >
          <el-option label="全部" value="" />
          <el-option label="待审核" :value="1" />
          <el-option label="审核通过" :value="2" />
          <el-option label="已驳回" :value="3" />
        </el-select>
      </el-form-item>
      <el-form-item label="结算状态:" prop="settleStatus">
        <el-select
          v-model="queryParams.settleStatus"
          placeholder="全部"
          clearable
          style="width: 150px"
        >
          <el-option label="全部" value="" />
          <el-option label="未结算" :value="0" />
          <el-option label="已结算" :value="1" />
          <el-option label="冻结" :value="2" />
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
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          >新增</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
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
      :data="latefeeList"
      border
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="客户名称" align="center" prop="companyName" />
      <el-table-column label="本方公司" align="center" prop="deptName" />
      <el-table-column label="业务员名称" align="center" prop="createdBy" />
      <el-table-column label="部门" align="center" prop="departmentName" />
      <el-table-column label="审核状态" align="center" prop="auditStatus">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.auditStatus === 1" type="warning"
            >待审核</el-tag
          >
          <el-tag v-else-if="scope.row.auditStatus === 2" type="success"
            >审核通过</el-tag
          >
          <el-tag v-else-if="scope.row.auditStatus === 3" type="danger"
            >已驳回</el-tag
          >
          <el-tag v-else type="info">{{ scope.row.auditStatus }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="滞纳金总额" align="center" prop="lateFee" />
      <el-table-column label="其他扣款" align="center" prop="otherFee" />
      <el-table-column label="备注" align="center" prop="remarks" width="100" />
      <el-table-column label="结算状态" align="center" prop="settleStatus">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.settleStatus === 0" type="warning"
            >未结算</el-tag
          >
          <el-tag v-else-if="scope.row.settleStatus === 1" type="success"
            >已结算</el-tag
          >
          <el-tag v-else-if="scope.row.settleStatus === 2" type="info"
            >冻结</el-tag
          >
          <el-tag v-else type="info">{{ scope.row.settleStatus }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建人" align="center" prop="createdBy" />
      <el-table-column label="创建时间" align="center" prop="createdTime">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, "{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column label="审批人" align="center" prop="auditorName" />
      <el-table-column label="审批时间" align="center" prop="auditDate">
        <template slot-scope="scope">
          <span>{{
            parseTime(scope.row.auditDate, "{y}-{m}-{d} {h}:{i}:{s}")
          }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-view"
            @click="handleView(scope.row)"
            >查看</el-button
          >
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
    <!-- 提示信息
    <div class="notice-area" style="margin-top: 20px; text-align: center; color: #f56c6c;">
      <p>已结算——业务员确认</p>
      <p>冻结——已经登记到业务员确认的中间状态</p>
    </div> -->

    <!-- 新增滞纳金弹框 -->
    <AddLatefeeDialog
      ref="addLateFeeRef"
      :visible.sync="openAddDialog"
      @success="getList"
    />
  </div>
</template>

<script>
import AddLatefeeDialog from "./addlatefee.vue";
import { listCustomerLateFee } from "@/api/bus/customerLateFee.js";
import { listCustomer } from "@/api/bus/customer.js";

export default {
  name: "SalespersonLatefee",
  components: {
    AddLatefeeDialog,
  },
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 滞纳金表格数据
      latefeeList: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        companyName: null,
        auditStatus: null,
        settleStatus: null,
      },
      // 客户选项数据
      customerOptions: [],
      // 新增弹框显示状态
      //   openAddDialog: false,
    };
  },
  created() {
    this.getList();
    this.getCustomerOptions();
  },
  methods: {
    /** 查询滞纳金列表 */
    getList() {
      this.loading = true;
      listCustomerLateFee(this.queryParams)
        .then((response) => {
          this.latefeeList = response.rows;
          this.total = response.total;
          this.loading = false;
        })
        .catch((error) => {
          console.error("获取客户滞纳金列表失败:", error);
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
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      //   this.openAddDialog = true;
      this.$refs.addLateFeeRef.dialogVisible = true;
    },
    /** 修改按钮操作 */
    handleExport() {
      this.download(
        "bus/customerLateFee/export",
        {
          ...this.queryParams,
        },
        `latefee_${new Date().getTime()}.xlsx`
      );
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.$message.info(`查看 ${row.companyName} 的详细信息`);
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
  },
};
</script>

<style scoped>
.notice-area {
  background-color: #fef0f0;
  border: 1px solid #fbc4c4;
  border-radius: 4px;
  padding: 15px;
  margin-top: 20px;
}

.notice-area p {
  margin: 5px 0;
  font-size: 14px;
}
</style>
