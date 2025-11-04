<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="项目名称" prop="projectName">
        <el-select
          v-model="queryParams.projectName"
          placeholder="请选择项目名称"
          clearable
          style="width: 200px"
        >
          <el-option
            v-for="item in projectOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="时间段" prop="timeRange">
        <el-select
          v-model="queryParams.timeRange"
          placeholder="请选择时间段"
          clearable
          style="width: 200px"
        >
          <el-option
            v-for="item in timeRangeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['finance:refund:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['finance:refund:export']"
        >导出</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="info"
          plain
          icon="el-icon-upload2"
          size="mini"
          @click="handleImport"
          v-hasPermi="['finance:refund:import']"
        >导入</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="refundList">
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="本方公司" align="center" prop="companyName" />
      <el-table-column label="退款金额" align="center" prop="refundAmount">
        <template slot-scope="scope">
          <span>{{ formatAmount(scope.row.refundAmount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" align="center" prop="remark" :show-overflow-tooltip="true" />
      <el-table-column label="审批状态" align="center" prop="approvalStatus">
        <template slot-scope="scope">
          <el-tag
            :type="getApprovalStatusType(scope.row.approvalStatus)"
            effect="plain"
          >
            {{ getApprovalStatusText(scope.row.approvalStatus) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="退款状态" align="center" prop="refundStatus">
        <template slot-scope="scope">
          <el-tag
            :type="getRefundStatusType(scope.row.refundStatus)"
            effect="plain"
          >
            {{ getRefundStatusText(scope.row.refundStatus) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建人" align="center" prop="createdBy" />
      <el-table-column label="创建时间" align="center" prop="createdTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-view"
            @click="handleView(scope.row)"
            v-hasPermi="['finance:refund:view']"
          >查看</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script>
export default {
  name: "Refund",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 退款表格数据
      refundList: [],
      // 项目选项
      projectOptions: [],
      // 时间段选项
      timeRangeOptions: [
        { value: "today", label: "今天" },
        { value: "yesterday", label: "昨天" },
        { value: "thisWeek", label: "本周" },
        { value: "lastWeek", label: "上周" },
        { value: "thisMonth", label: "本月" },
        { value: "lastMonth", label: "上月" },
        { value: "thisQuarter", label: "本季度" },
        { value: "lastQuarter", label: "上季度" },
        { value: "thisYear", label: "本年" },
        { value: "lastYear", label: "去年" },
      ],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        projectName: null,
        timeRange: null,
      },
    };
  },
  created() {
    this.getList();
    this.getProjectOptions();
  },
  methods: {
    /** 查询退款列表 */
    getList() {
      this.loading = true;
      // 模拟数据，实际项目中需要调用API
      setTimeout(() => {
        this.refundList = [
          {
            id: 1,
            customerName: "客户A",
            companyName: "本公司",
            refundAmount: 1000.00,
            remark: "订单取消退款",
            approvalStatus: "approved",
            refundStatus: "completed",
            createdBy: "张三",
            createdTime: "2024-01-15 10:30:00",
          },
          {
            id: 2,
            customerName: "客户B",
            companyName: "本公司",
            refundAmount: 500.00,
            remark: "多付款项退款",
            approvalStatus: "pending",
            refundStatus: "processing",
            createdBy: "李四",
            createdTime: "2024-01-14 09:15:00",
          },
          {
            id: 3,
            customerName: "客户C",
            companyName: "本公司",
            refundAmount: 2000.00,
            remark: "质量问题退款",
            approvalStatus: "rejected",
            refundStatus: "failed",
            createdBy: "王五",
            createdTime: "2024-01-13 14:20:00",
          },
        ];
        this.total = this.refundList.length;
        this.loading = false;
      }, 500);
    },
    /** 获取项目选项 */
    getProjectOptions() {
      // 模拟获取项目列表，实际项目中需要调用API
      this.projectOptions = [
        { value: "项目A", label: "项目A" },
        { value: "项目B", label: "项目B" },
        { value: "项目C", label: "项目C" },
      ];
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
    /** 新增按钮操作 */
    handleAdd() {
      // 新增退款记录逻辑
      this.$message.info("新增退款记录功能待实现");
    },
    /** 导出按钮操作 */
    handleExport() {
      // 导出退款记录逻辑
      this.$message.info("导出退款记录功能待实现");
    },
    /** 导入按钮操作 */
    handleImport() {
      // 导入退款记录逻辑
      this.$message.info("导入退款记录功能待实现");
    },
    /** 查看按钮操作 */
    handleView(row) {
      // 查看详情逻辑
      this.$message.info(`查看退款记录：${row.id}`);
    },
    /** 格式化金额 */
    formatAmount(amount) {
      if (!amount) return "0.00";
      return new Intl.NumberFormat('zh-CN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(amount);
    },
    /** 获取审批状态类型 */
    getApprovalStatusType(status) {
      const statusMap = {
        "pending": "warning",
        "approved": "success",
        "rejected": "danger"
      };
      return statusMap[status] || "info";
    },
    /** 获取审批状态文本 */
    getApprovalStatusText(status) {
      const statusMap = {
        "pending": "待审批",
        "approved": "已通过",
        "rejected": "已拒绝"
      };
      return statusMap[status] || "未知";
    },
    /** 获取退款状态类型 */
    getRefundStatusType(status) {
      const statusMap = {
        "processing": "warning",
        "completed": "success",
        "failed": "danger"
      };
      return statusMap[status] || "info";
    },
    /** 获取退款状态文本 */
    getRefundStatusText(status) {
      const statusMap = {
        "processing": "处理中",
        "completed": "已完成",
        "failed": "失败"
      };
      return statusMap[status] || "未知";
    },
  }
};
</script>

<style lang="scss" scoped></style>
