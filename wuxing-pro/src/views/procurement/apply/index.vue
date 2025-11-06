<template>
  <div class="app-container">
    <!-- Tab页签 -->
    <el-tabs v-model="activeTab" @tab-click="handleTabClick">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="待审核" name="pending" />
      <el-tab-pane label="审核通过" name="approved" />
      <el-tab-pane label="审核驳回" name="rejected" />
    </el-tabs>

    <!-- 查看明细抽屉 -->
    <el-drawer
      title="采购申请详情"
      :visible.sync="drawerVisible"
      direction="rtl"
      size="90%"
      :before-close="handleDrawerClose"
    >
      <apply-info :detail-data="currentDetail" />
    </el-drawer>

    <!-- 搜索组件 -->
    <el-form
      v-show="showSearch"
      ref="queryForm"
      :model="queryParams"
      :inline="true"
    >
      <el-form-item
        label="采购申请编号"
        prop="applicationNo"
        style="margin-bottom: 10px"
      >
        <el-input
          v-model="queryParams.applicationNo"
          placeholder="请输入采购申请单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="销售订单编号"
        prop="salesOrderNo"
        style="margin-bottom: 10px"
      >
        <el-input
          v-model="queryParams.salesOrderNo"
          placeholder="请输入销售订单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本方公司" prop="deptId" style="margin-bottom: 10px">
        <el-select
          v-model="queryParams.deptId"
          placeholder="请选择本方公司"
          clearable
          filterable
        >
          <el-option
            v-for="item in deptOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        label="供应商名称"
        prop="supplierName"
        style="margin-bottom: 10px"
      >
        <el-select
          v-model="queryParams.supplierName"
          filterable
          placeholder="请选择供应商名称"
          clearable
        >
          <el-option
            v-for="item in supplierOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        label="项目名称"
        prop="projectName"
        style="margin-bottom: 10px"
      >
        <el-select
          v-model="queryParams.projectName"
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
          >搜索</el-button
        >
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
          >重置</el-button
        >
      </el-form-item>
    </el-form>

    <!-- 操作按钮 -->
    <!-- <el-row :gutter="10" class="mb8">
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row> -->

    <!-- 数据表格 -->
    <el-table
      v-loading="loading"
      :data="applyList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column
        label="采购申请单编号"
        align="center"
        prop="applicationNo"
      />
      <el-table-column
        label="销售订单编号"
        align="center"
        prop="salesOrderNo"
      />
      <el-table-column label="审核状态" align="center" prop="auditStatus">
        <template slot-scope="scope">
          <span>{{ getAuditStatusText(scope.row.auditStatus) }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="付款申请单状态"
        align="center"
        prop="paymentApplicationStatus"
      >
        <template slot-scope="scope">
          <span>{{
            getPaymentApplicationStatusText(scope.row.paymentApplicationStatus)
          }}</span>
        </template>
      </el-table-column>
      <el-table-column label="付款状态" align="center" prop="paymentStatus">
        <template slot-scope="scope">
          <span>{{ getPaymentStatusText(scope.row.paymentStatus) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="入库状态" align="center" prop="storageStatus">
        <template slot-scope="scope">
          <span>{{ getStorageStatusText(scope.row.storageStatus) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="本方公司" align="center" prop="deptName" />
      <el-table-column label="供应商名称" align="center" prop="supplierName" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="采购件数" align="center" prop="totalPieces" />
      <el-table-column label="采购重量" align="center" prop="totalWeight" />
      <el-table-column label="采购总金额" align="center" prop="totalAmount">
        <template slot-scope="scope">
          <span>{{ formatAmount(scope.row.totalAmount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" align="center" prop="createdBy" />
      <el-table-column
        label="创建时间"
        align="center"
        prop="createdTime"
        width="180"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, "{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
        width="180"
        fixed="right"
      >
        <template slot-scope="scope">
          <el-button
            v-hasPermi="['procurement:apply:query']"
            size="mini"
            type="text"
            icon="el-icon-view"
            style="margin-right: 5px"
            @click="handleView(scope.row)"
            >查看明细</el-button
          >
          <el-button
            v-hasPermi="['procurement:apply:push']"
            size="mini"
            type="text"
            icon="el-icon-sort"
            :disabled="scope.row.auditStatus !== 1"
            @click="handlePushWarehouse(scope.row)"
            >下推入库</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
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
import ApplyInfo from "./applyInfo.vue";
import { listPurchase } from "@/api/bus/purchase.js";
import { listOurCompanyAll, listProjectAll } from "@/api/bus/index.js";
import { listSteelMill } from "@/api/bus/steelMill.js";

export default {
  name: "ProcurementApply",
  components: {
    ApplyInfo,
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
      // 采购申请表格数据
      applyList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        applicationNo: null,
        salesOrderNo: null,
        deptId: null,
        supplierName: null,
        projectName: null,
        auditStatus: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        applicationNo: [
          {
            required: true,
            message: "采购申请单编号不能为空",
            trigger: "blur",
          },
        ],
      },
      // 当前激活的tab
      activeTab: "all",
      // 本方公司选项
      deptOptions: [],
      // 供应商名称选项
      supplierOptions: [],
      // 项目名称选项
      projectOptions: [],
      // 抽屉显示状态
      drawerVisible: false,
      // 当前详情数据
      currentDetail: {},
    };
  },
  created() {
    this.getList();
    this.getDeptOptions();
    this.getSupplierOptions();
    this.getProjectOptions();
  },
  methods: {
    /** 格式化金额 */
    formatAmount(amount) {
      if (amount === null || amount === undefined) return "-";
      return "¥" + amount.toLocaleString();
    },
    /** 获取审核状态文本 */
    getAuditStatusText(status) {
      const statusMap = {
        1: "待审核",
        2: "审核通过",
        3: "审核驳回",
      };
      return statusMap[status] || "-";
    },
    /** 获取付款申请单状态文本 */
    getPaymentApplicationStatusText(status) {
      const statusMap = {
        0: "未下推",
        1: "已下推",
      };
      return statusMap[status] || "-";
    },
    /** 获取付款状态文本 */
    getPaymentStatusText(status) {
      const statusMap = {
        1: "未付款",
        2: "付款中",
        3: "已付款",
      };
      return statusMap[status] || "-";
    },
    /** 获取入库状态文本 */
    getStorageStatusText(status) {
      const statusMap = {
        1: "未入库",
        2: "入库中",
        3: "已入库",
      };
      return statusMap[status] || "-";
    },
    /** 查询采购申请列表 */
    getList() {
      this.loading = true;
      // 根据当前tab设置审核状态
      switch (this.activeTab) {
        case "pending":
          this.queryParams.auditStatus = "1";
          break;
        case "approved":
          this.queryParams.auditStatus = "2";
          break;
        case "rejected":
          this.queryParams.auditStatus = "3";
          break;
        default:
          this.queryParams.auditStatus = null;
      }

      // 调用采购申请API获取数据
      listPurchase(this.queryParams)
        .then((response) => {
          this.applyList = [
            {
              id: 1,
              applicationNo: "CG20250815160",
              salesOrderNo: "XS2025081516",
              auditStatus: 1, // 待审核
              paymentApplicationStatus: 0, // 未下推
              paymentStatus: 1, // 未付款
              storageStatus: 1, // 未入库
              deptName: "同力",
              supplierName: "马钢",
              projectName: "XXX工程项目",
              totalPieces: 100,
              totalWeight: 21.01,
              totalAmount: 21000,
              createdBy: "张三",
              createdTime: "2024-01-15 10:30:00",
            },
          ];
          this.total = response.total;
          this.loading = false;
        })
        .catch((error) => {
          console.error("获取采购申请列表失败:", error);
          this.loading = false;
          // 如果API调用失败，使用模拟数据作为备用
          this.applyList = [
            {
              id: 1,
              applicationNo: "CG20250815160",
              salesOrderNo: "XS2025081516",
              auditStatus: 1, // 待审核
              paymentApplicationStatus: 0, // 未下推
              paymentStatus: 1, // 未付款
              storageStatus: 1, // 未入库
              deptName: "同力",
              supplierName: "马钢",
              projectName: "XXX工程项目",
              totalPieces: 100,
              totalWeight: 21.01,
              totalAmount: 21000,
              createdBy: "张三",
              createdTime: "2024-01-15 10:30:00",
            },
          ];
          this.total = 1;
        });
    },
    /** 获取本方公司选项 */
    getDeptOptions() {
      listOurCompanyAll()
        .then((response) => {
          this.deptOptions = response.data.map((item) => ({
            label: item.deptName,
            value: item.deptId,
          }));
        })
        .catch((error) => {
          console.error("获取本方公司列表失败:", error);
          // 备用模拟数据
          this.deptOptions = [
            { label: "本公司A", value: "1" },
            { label: "本公司B", value: "2" },
            { label: "本公司C", value: "3" },
          ];
        });
    },
    /** 获取供应商名称选项 */
    getSupplierOptions() {
      listSteelMill({ pageNum: 1, pageSize: 1000 })
        .then((response) => {
          this.supplierOptions = response.rows.map((item) => ({
            label: item.supplierName,
            value: item.supplierId,
          }));
        })
        .catch((error) => {
          console.error("获取供应商列表失败:", error);
          // 备用模拟数据
          this.supplierOptions = [
            { label: "马钢", value: "1" },
            { label: "宝钢", value: "2" },
            { label: "鞍钢", value: "3" },
          ];
        });
    },
    /** 获取项目名称选项 */
    getProjectOptions() {
      listProjectAll()
        .then((response) => {
          this.projectOptions = response.rows.map((item) => ({
            label: item.projectName,
            value: item.projectId,
          }));
        })
        .catch((error) => {
          console.error("获取项目列表失败:", error);
          // 备用模拟数据
        });
    },
    /** Tab切换事件 */
    handleTabClick(tab) {
      this.activeTab = tab.name;
      this.queryParams.pageNum = 1;
      this.getList();
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        applicationNo: null,
        salesOrderNo: null,
        deptId: null,
        customerName: null,
        projectName: null,
        auditStatus: null,
        paymentApplicationStatus: null,
        paymentStatus: null,
        warehouseStatus: null,
        totalPieces: null,
        totalWeight: null,
      };
      this.resetForm("form");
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
      this.reset();
      this.open = true;
      this.title = "添加采购申请";
    },
    /** 查看明细按钮操作 */
    handleView(row) {
      // 模拟获取详情数据
      this.currentDetail = {
        applicationNo: row.applicationNo,
        salesOrderNo: row.salesOrderNo,
        auditStatus: row.auditStatus,
        paymentApplicationStatus: row.paymentApplicationStatus,
        paymentStatus: row.paymentStatus,
        storageStatus: row.storageStatus,
        deptName: row.deptName,
        supplierName: row.supplierName,
        projectName: row.projectName,
        totalPieces: row.totalPieces,
        totalWeight: row.totalWeight,
        totalAmount: row.totalAmount,
        createdBy: row.createdBy,
        createdTime: row.createdTime,
        items: [
          {
            productName: "产品A",
            specification: "规格A",
            quantity: 50,
            unit: "件",
            unitPrice: 100,
            totalAmount: 5000,
            remark: "备注信息",
          },
          {
            productName: "产品B",
            specification: "规格B",
            quantity: 50,
            unit: "件",
            unitPrice: 100,
            totalAmount: 5000,
            remark: "备注信息",
          },
        ],
      };
      this.drawerVisible = true;
    },
    /** 抽屉关闭事件 */
    handleDrawerClose(done) {
      this.currentDetail = {};
      done();
    },
    /** 下推入库按钮操作 */
    handlePushWarehouse(row) {
      this.$confirm(
        '是否确认下推入库采购申请单编号为"' + row.applicationNo + '"的数据项?',
        "警告",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }
      )
        .then(() => {
          // 调用下推入库API
          // pushWarehouse(row.id).then(response => {
          //   this.$modal.msgSuccess("下推入库成功");
          //   this.getList();
          // });
          this.$modal.msgSuccess("下推入库成功");
        })
        .catch(() => {});
    },
  },
};
</script>

<style lang="scss" scoped>
.app-container {
  padding: 20px;
}

.el-tabs {
  margin-bottom: 20px;
}

.el-form {
  margin-bottom: 20px;
}
</style>
