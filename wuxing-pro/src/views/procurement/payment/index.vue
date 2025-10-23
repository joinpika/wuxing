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
      title="采购付款详情"
      :visible.sync="drawerVisible"
      direction="rtl"
      size="90%"
      :before-close="handleDrawerClose"
    >
      <payment-info :detail-data="currentDetail" />
    </el-drawer>

    <!-- 搜索组件 -->
    <el-form
      v-show="showSearch"
      ref="queryForm"
      :model="queryParams"
      :inline="true"
    >
      <el-form-item
        label="采购付款申请单号"
        prop="paymentApplicationNo"
        style="margin-bottom: 10px"
      >
        <el-input
          v-model="queryParams.paymentApplicationNo"
          placeholder="请输入采购付款申请单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本方公司" prop="deptId" style="margin-bottom: 10px">
        <el-select
          v-model="queryParams.deptId"
          placeholder="请选择本方公司"
          clearable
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
        label="付款状态"
        prop="paymentStatus"
        style="margin-bottom: 10px"
      >
        <el-select
          v-model="queryParams.paymentStatus"
          placeholder="请选择付款状态"
          clearable
        >
          <el-option
            v-for="item in paymentStatusOptions"
            :key="item.value"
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
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['procurement:payment:add']"
          >新增付款申请</el-button
        >
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>

    <!-- 数据表格 -->
    <el-table
      v-loading="loading"
      :data="paymentList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column
        label="采购付款申请单号"
        align="center"
        prop="paymentApplicationNo"
      />
      <el-table-column label="审核状态" align="center" prop="auditStatus">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.procurement_audit_status"
            :value="scope.row.auditStatus"
          />
        </template>
      </el-table-column>
      <el-table-column label="付款状态" align="center" prop="paymentStatus">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.procurement_payment_status"
            :value="scope.row.paymentStatus"
          />
        </template>
      </el-table-column>
      <el-table-column label="供应商名称" align="center" prop="supplierName" />
      <el-table-column label="本方公司" align="center" prop="deptName" />
      <el-table-column label="采购件数" align="center" prop="purchasePieces" />
      <el-table-column label="采购重量" align="center" prop="purchaseWeight" />
      <el-table-column label="采购总金额" align="center" prop="totalAmount" />
      <el-table-column label="发起人" align="center" prop="createdBy" />
      <el-table-column
        label="发起时间"
        align="center"
        prop="createdTime"
        width="180"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, "{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="关联采购申请单"
        align="center"
        prop="applicationNo"
      />
      <el-table-column label="附件" align="center" width="100">
        <template slot-scope="scope">
          <el-button
            v-if="scope.row.attachmentCount > 0"
            type="text"
            size="mini"
            @click="handleViewAttachment(scope.row)"
            >查看</el-button
          >
          <span v-else>-</span>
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
            v-hasPermi="['procurement:payment:query']"
            size="mini"
            type="text"
            icon="el-icon-view"
            @click="handleView(scope.row)"
            style="margin-right: 5px"
            >查看明细</el-button
          >
          <el-button
            v-hasPermi="['procurement:payment:edit']"
            v-if="scope.row.paymentStatus === 'pending'"
            size="mini"
            type="text"
            icon="el-icon-money"
            @click="handlePayment(scope.row)"
            >付款</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 付款对话框 -->
    <el-dialog
      title="付款信息"
      :visible.sync="paymentDialog.visible"
      width="600px"
      append-to-body
    >
      <el-form ref="paymentForm" :model="paymentDialog" label-width="180px">
        <el-form-item label="供应商账户名称：">
          <span>{{ paymentDialog.supplierAccountName }}</span>
        </el-form-item>
        <el-form-item label="供应商对公账户：">
          <span>{{ paymentDialog.supplierPublicAccount }}</span>
        </el-form-item>
        <el-form-item label="供应商开户行：">
          <span>{{ paymentDialog.supplierBank }}</span>
        </el-form-item>
        <el-form-item label="本次申请金额：">
          <span>{{ paymentDialog.applyAmount }}元</span>
        </el-form-item>
        <el-form-item label="本次付款金额：">
          <el-input-number
            v-model="paymentDialog.paymentAmount"
            :min="0"
            :max="paymentDialog.applyAmount"
            :precision="2"
            controls-position="right"
            style="width: 200px"
          />
          <span style="margin-left: 10px">元</span>
        </el-form-item>
        <el-form-item label="上传回单：">
          <el-upload
            action="#"
            :file-list="paymentDialog.receiptFiles"
            :auto-upload="false"
            :limit="5"
            :on-exceed="handleExceed"
            :before-upload="beforeUpload"
            :on-change="handleFileChange"
            :on-remove="handleFileRemove"
          >
            <el-button size="small" type="primary">点击上传</el-button>
            <div slot="tip" class="el-upload__tip">
              支持上传jpg/png/pdf/doc/docx格式文件，单个文件不超过10MB
            </div>
          </el-upload>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="paymentDialog.visible = false">取消</el-button>
        <el-button type="primary" @click="confirmPayment">确认付款</el-button>
      </div>
    </el-dialog>

    <!-- 新增付款申请抽屉 -->
    <el-drawer
      :title="addPaymentDrawer.title"
      :visible.sync="addPaymentDrawer.visible"
      direction="rtl"
      size="90%"
      :before-close="handleAddPaymentDrawerClose"
    >
      <div style="height: 100%; overflow-y: auto">
        <add-payment-info ref="addPaymentInfo" />
      </div>
    </el-drawer>
  </div>
</template>

<script>
import PaymentInfo from "./paymentInfo.vue";
import AddPaymentInfo from "./addPaymentInfo.vue";

export default {
  name: "ProcurementPayment",
  components: {
    PaymentInfo,
    AddPaymentInfo,
  },
  dicts: ["procurement_audit_status", "procurement_payment_status"],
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
      // 采购付款表格数据
      paymentList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        paymentApplicationNo: null,
        deptId: null,
        supplierName: null,
        paymentStatus: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        paymentApplicationNo: [
          {
            required: true,
            message: "采购付款申请单号不能为空",
            trigger: "blur",
          },
        ],
      },
      // 当前激活的tab
      activeTab: "all",
      // 本方公司选项
      deptOptions: [
        { label: "本公司A", value: "1" },
        { label: "本公司B", value: "2" },
        { label: "本公司C", value: "3" },
      ],
      // 供应商选项
      supplierOptions: [
        { label: "供应商A", value: "supplierA" },
        { label: "供应商B", value: "supplierB" },
        { label: "供应商C", value: "supplierC" },
      ],
      // 付款状态选项
      paymentStatusOptions: [
        { label: "待付款", value: "pending" },
        { label: "已付款", value: "paid" },
        { label: "付款失败", value: "failed" },
      ],
      // 抽屉显示状态
      drawerVisible: false,
      // 当前详情数据
      currentDetail: {},
      // 付款对话框数据
      paymentDialog: {
        visible: false,
        supplierAccountName: "",
        supplierPublicAccount: "",
        supplierBank: "",
        applyAmount: 0,
        paymentAmount: 0,
        receiptFiles: [],
      },
      // 新增付款申请抽屉数据
      addPaymentDrawer: {
        visible: false,
        title: "新增付款申请",
      },
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询采购付款列表 */
    getList() {
      this.loading = true;
      // 模拟数据
      this.paymentList = [
        {
          id: 1,
          paymentApplicationNo: "PAY2024001",
          auditStatus: "approved",
          paymentStatus: "pending",
          supplierName: "供应商A",
          deptName: "本公司A",
          purchasePieces: 100,
          purchaseWeight: 5000,
          totalAmount: 50000,
          createdBy: "张三",
          createdTime: new Date(),
          applicationNo: "APP2024001",
          attachmentCount: 2,
        },
        {
          id: 2,
          paymentApplicationNo: "PAY2024002",
          auditStatus: "pending",
          paymentStatus: "pending",
          supplierName: "供应商B",
          deptName: "本公司B",
          purchasePieces: 200,
          purchaseWeight: 8000,
          totalAmount: 80000,
          createdBy: "李四",
          createdTime: new Date(),
          applicationNo: "APP2024002",
          attachmentCount: 0,
        },
      ];
      this.total = this.paymentList.length;
      this.loading = false;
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
        paymentApplicationNo: null,
        auditStatus: null,
        paymentStatus: null,
        supplierName: null,
        deptId: null,
        purchasePieces: null,
        purchaseWeight: null,
        totalAmount: null,
        applicationNo: null,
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
      this.single = selection.length != 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.addPaymentDrawer.visible = true;
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      this.form = { ...row };
      this.open = true;
      this.title = "修改采购付款";
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          this.$modal.msgSuccess("操作成功");
          this.open = false;
          this.getList();
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal
        .confirm('是否确认删除采购付款申请单号为"' + ids + '"的数据项？')
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.$modal.msgSuccess("导出功能待实现");
    },
    /** Tab切换事件 */
    handleTabClick(tab) {
      this.activeTab = tab.name;
      // 根据tab切换设置查询条件
      switch (tab.name) {
        case "all":
          this.queryParams.auditStatus = null;
          break;
        case "pending":
          this.queryParams.auditStatus = "pending";
          break;
        case "approved":
          this.queryParams.auditStatus = "approved";
          break;
        case "rejected":
          this.queryParams.auditStatus = "rejected";
          break;
      }
      this.getList();
    },
    /** 查看明细按钮操作 */
    handleView(row) {
      // 模拟获取详情数据
      this.currentDetail = {
        paymentApplicationNo: row.paymentApplicationNo,
        auditStatus: row.auditStatus,
        paymentStatus: row.paymentStatus,
        supplierName: row.supplierName,
        deptName: row.deptName,
        purchasePieces: row.purchasePieces,
        purchaseWeight: row.purchaseWeight,
        totalAmount: row.totalAmount,
        createdBy: row.createdBy,
        createdTime: row.createdTime,
        applicationNo: row.applicationNo,
        attachmentCount: row.attachmentCount,
      };
      this.drawerVisible = true;
    },
    /** 付款按钮操作 */
    handlePayment(row) {
      // 设置付款对话框数据
      this.paymentDialog = {
        visible: true,
        supplierAccountName: "供应商A银行账户",
        supplierPublicAccount: "6228480402564890016",
        supplierBank: "中国工商银行北京分行",
        applyAmount: row.totalAmount,
        paymentAmount: row.totalAmount,
        receiptFiles: [],
      };
    },
    /** 查看附件按钮操作 */
    handleViewAttachment(row) {
      this.$modal.msgSuccess("查看附件功能待实现");
    },
    /** 抽屉关闭事件 */
    handleDrawerClose(done) {
      this.currentDetail = {};
      done();
    },
    /** 新增付款申请抽屉关闭事件 */
    handleAddPaymentDrawerClose(done) {
      // 可以在这里添加关闭前的确认逻辑
      this.addPaymentDrawer.visible = false;
      done();
    },
    /** 文件超出限制 */
    handleExceed(files, fileList) {
      this.$modal.msgWarning(
        `当前限制选择 5 个文件，本次选择了 ${files.length} 个文件，共选择了 ${
          files.length + fileList.length
        } 个文件`
      );
    },
    /** 上传前校验 */
    beforeUpload(file) {
      const isLt10M = file.size / 1024 / 1024 < 10;
      if (!isLt10M) {
        this.$modal.msgError("上传文件大小不能超过 10MB!");
        return false;
      }
      return true;
    },
    /** 文件改变 */
    handleFileChange(file, fileList) {
      this.paymentDialog.receiptFiles = fileList;
    },
    /** 文件移除 */
    handleFileRemove(file, fileList) {
      this.paymentDialog.receiptFiles = fileList;
    },
    /** 确认付款 */
    confirmPayment() {
      if (this.paymentDialog.paymentAmount <= 0) {
        this.$modal.msgError("付款金额必须大于0");
        return;
      }

      this.$modal
        .confirm("确认进行付款操作？")
        .then(() => {
          // 模拟付款操作
          this.$modal.msgSuccess("付款成功");
          this.paymentDialog.visible = false;
          // 刷新列表
          this.getList();
        })
        .catch(() => {});
    },
  },
};
</script>

<style lang="scss" scoped>
.mb8 {
  margin-bottom: 8px;
}
</style>
