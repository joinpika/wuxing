<template>
  <div class="app-container">
    <!-- Tab页签 -->
    <el-tabs
      v-model="activeTab"
      class="latefee-tabs"
      @tab-click="handleTabClick"
    >
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="待审核" name="pending" />
      <el-tab-pane label="已完成" name="completed" />
      <el-tab-pane label="审核驳回" name="rejected" />
    </el-tabs>

    <!-- 搜索组件 -->
    <el-form
      v-show="showSearch"
      ref="queryForm"
      :model="queryParams"
      size="small"
      :inline="true"
      label-width="80px"
    >
      <el-form-item label="客户名称:" prop="customerName">
        <el-select
          v-model="queryParams.customerName"
          placeholder="请选择客户"
          clearable
          style="width: 150px"
        >
          <el-option label="全部" value="" />
          <el-option
            v-for="item in customerOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="审核状态:" prop="auditStatus">
        <el-select v-model="queryParams.auditStatus" placeholder="全部" clearable style="width: 150px">
          <el-option label="全部" value=""></el-option>
          <el-option label="待审核" value="pending"></el-option>
          <el-option label="已完成" value="completed"></el-option>
          <el-option label="审核驳回" value="rejected"></el-option>
        </el-select>
      </el-form-item> -->
      <el-form-item label="结算状态:" prop="settlementStatus">
        <el-select
          v-model="queryParams.settlementStatus"
          placeholder="全部"
          clearable
          style="width: 150px"
        >
          <el-option label="全部" value="" />
          <el-option label="已结算" value="1" />
          <el-option label="未结算" value="0" />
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

    <!-- 表格上方按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['finance:lateFee:add']"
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
          v-hasPermi="['finance:lateFee:export']"
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          >导出</el-button
        >
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>

    <!-- 数据表格 -->
    <el-table
      v-loading="loading"
      :data="lateFeeList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="本方公司" align="center" prop="ourCompany" />
      <el-table-column label="滞纳金金额" align="center" prop="lateFeeAmount" />
      <el-table-column
        label="备注"
        align="center"
        prop="remark"
        :show-overflow-tooltip="true"
      />
      <el-table-column label="结算状态" align="center" prop="settlementStatus">
        <template slot-scope="scope">
          <dict-tag
            :options="settlementStatusOptions"
            :value="scope.row.settlementStatus"
          />
        </template>
      </el-table-column>
      <el-table-column label="附件" align="center" prop="attachment">
        <template slot-scope="scope">
          <el-button
            v-if="scope.row.attachment"
            type="text"
            size="mini"
            @click="handleDownload(scope.row.attachment)"
            >下载</el-button
          >
          <span v-else>-</span>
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
      <el-table-column label="审批人" align="center" prop="approver" />
      <el-table-column
        label="审批时间"
        align="center"
        prop="approvalTime"
        width="180"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.approvalTime, "{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <el-button
            v-hasPermi="['finance:lateFee:query']"
            size="mini"
            type="text"
            icon="el-icon-view"
            @click="handleView(scope.row)"
            >查看</el-button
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

    <!-- 新增滞纳金对话框 -->
    <el-dialog
      :title="title"
      :visible.sync="open"
      width="1200px"
      append-to-body
    >
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="本方公司" prop="ourCompany">
          <el-select
            v-model="form.ourCompany"
            placeholder="请选择本方公司"
            clearable
            style="width: 100%"
          >
            <el-option
              v-for="item in ourCompanyOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="客户" prop="customerName">
          <el-select
            v-model="form.customerName"
            placeholder="请选择客户"
            clearable
            style="width: 100%"
            @change="handleCustomerChange"
          >
            <el-option
              v-for="item in customerOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>

        <!-- 客户信息提示区域 -->
        <div
          v-if="form.customerName"
          style="display: flex; justify-content: right; width: 100%"
        >
          <div class="customer-info-panel">
            <div class="info-row">
              <span class="info-label">已下单未发货：</span>
              <span class="info-value"
                >{{ customerInfo.orderedNotShipped || "0.00" }}元</span
              >
            </div>
            <div class="info-row">
              <span class="info-label">已发货未结算：</span>
              <span class="info-value"
                >{{ customerInfo.shippedNotSettled || "0.00" }}元</span
              >
            </div>
            <div class="info-row">
              <span class="info-label">已结算：</span>
              <span class="info-value"
                >{{ customerInfo.settled || "0.00" }}元</span
              >
            </div>
            <div class="info-row">
              <span class="info-label">账期：</span>
              <span class="info-value"
                >{{ customerInfo.accountPeriod || "0" }}天</span
              >
            </div>
            <div class="info-row">
              <span class="info-label">已开票：</span>
              <span class="info-value"
                >{{ customerInfo.invoiced || "0.00" }}元</span
              >
            </div>
            <div class="info-row">
              <span class="info-label">未开票：</span>
              <span class="info-value"
                >{{ customerInfo.notInvoiced || "0.00" }}元</span
              >
            </div>
            <div class="info-row">
              <span class="info-label">已收款：</span>
              <span class="info-value"
                >{{ customerInfo.received || "0.00" }}元</span
              >
            </div>
            <div class="info-row">
              <span class="info-label">应收款：</span>
              <span class="info-value"
                >{{ customerInfo.receivable || "0.00" }}元</span
              >
            </div>
            <div class="info-row">
              <span class="info-label">额度：</span>
              <span class="info-value"
                >{{ customerInfo.creditLimit || "0.00" }}元</span
              >
            </div>
          </div>
        </div>
        <el-form-item label="滞纳金金额" prop="lateFeeAmount">
          <el-input
            v-model="form.lateFeeAmount"
            placeholder="请输入滞纳金金额"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="form.remark"
            type="textarea"
            placeholder="请输入备注"
            :rows="3"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item label="其他扣款" prop="otherDeduction">
          <el-input
            v-model="form.otherDeduction"
            placeholder="请输入其他扣款金额"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item label="附件" prop="attachment">
          <el-upload
            class="upload-demo"
            action="#"
            :on-preview="handlePreview"
            :on-remove="handleRemove"
            :before-remove="beforeRemove"
            :limit="5"
            :on-exceed="handleExceed"
            :file-list="fileList"
            accept=".jpg,.jpeg,.png,.pdf"
            style="width: 100%"
          >
            <el-button size="small" type="primary">点击上传</el-button>
            <div slot="tip" class="el-upload__tip">
              支持上传 jpg、jpeg、png、pdf 格式文件，单个文件不超过5MB
            </div>
          </el-upload>
        </el-form-item>

        <!-- 滞纳金明细表格 -->
        <el-form-item label="滞纳金明细" prop="lateFeeDetails">
          <div class="latefee-details-table">
            <el-table
              :data="lateFeeDetails"
              size="small"
              border
              @selection-change="handleDetailSelectionChange"
            >
              <el-table-column type="selection" width="55" align="center" />
              <el-table-column
                label="序号"
                type="index"
                width="60"
                align="center"
              />
              <el-table-column
                label="项目名称"
                prop="projectName"
                align="center"
                min-width="120"
              >
                <template slot-scope="scope">
                  <el-input
                    v-model="scope.row.projectName"
                    placeholder="请输入项目名称"
                    size="small"
                  />
                </template>
              </el-table-column>
              <el-table-column
                label="销售订单编号"
                prop="salesOrderNo"
                align="center"
                min-width="140"
              >
                <template slot-scope="scope">
                  <el-input
                    v-model="scope.row.salesOrderNo"
                    placeholder="请输入销售订单编号"
                    size="small"
                  />
                </template>
              </el-table-column>
              <el-table-column
                label="下单日期"
                prop="orderDate"
                align="center"
                width="120"
              >
                <template slot-scope="scope">
                  <el-date-picker
                    v-model="scope.row.orderDate"
                    type="date"
                    placeholder="选择日期"
                    size="small"
                    style="width: 100%"
                  />
                </template>
              </el-table-column>
              <el-table-column
                label="计息规则"
                prop="interestRule"
                align="center"
                min-width="120"
              >
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.interestRule"
                    placeholder="请选择计息规则"
                    size="small"
                    style="width: 100%"
                  >
                    <el-option label="按天计息" value="daily" />
                    <el-option label="按月计息" value="monthly" />
                    <el-option label="按年计息" value="yearly" />
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column
                label="利率"
                prop="interestRate"
                align="center"
                width="100"
              >
                <template slot-scope="scope">
                  <el-input
                    v-model="scope.row.interestRate"
                    placeholder="利率"
                    size="small"
                  >
                    <template slot="append">%</template>
                  </el-input>
                </template>
              </el-table-column>
              <el-table-column
                label="违约金金额"
                prop="penaltyAmount"
                align="center"
                min-width="120"
              >
                <template slot-scope="scope">
                  <el-input
                    v-model="scope.row.penaltyAmount"
                    placeholder="请输入金额"
                    size="small"
                  />
                </template>
              </el-table-column>
              <el-table-column
                label="操作"
                align="center"
                width="80"
                fixed="right"
              >
                <template slot-scope="scope">
                  <el-button
                    size="mini"
                    type="text"
                    icon="el-icon-delete"
                    @click="handleDeleteDetail(scope.$index)"
                    >删除</el-button
                  >
                </template>
              </el-table-column>
            </el-table>

            <!-- 添加明细按钮 -->
            <div style="margin-top: 10px; text-align: center">
              <el-button
                type="primary"
                size="small"
                icon="el-icon-plus"
                @click="handleAddDetail"
                >添加明细</el-button
              >
            </div>
          </div>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "LateFee",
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
      lateFeeList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 当前激活的Tab
      activeTab: "all",
      // 客户选项
      customerOptions: [],
      // 本方公司选项
      ourCompanyOptions: [
        { value: "公司A", label: "本公司A" },
        { value: "公司B", label: "本公司B" },
        { value: "公司C", label: "本公司C" },
      ],
      // 结算状态选项
      settlementStatusOptions: [
        { dictValue: "0", dictLabel: "未结算" },
        { dictValue: "1", dictLabel: "已结算" },
      ],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        customerName: null,
        auditStatus: null,
        settlementStatus: null,
      },
      // 表单参数
      form: {},
      // 客户信息
      customerInfo: {},
      // 文件列表
      fileList: [],
      // 表单校验
      rules: {
        ourCompany: [
          { required: true, message: "本方公司不能为空", trigger: "change" },
        ],
        customerName: [
          { required: true, message: "客户不能为空", trigger: "change" },
        ],
        lateFeeAmount: [
          { required: true, message: "滞纳金金额不能为空", trigger: "blur" },
          {
            pattern: /^\d+(\.\d{1,2})?$/,
            message: "请输入正确的金额格式",
            trigger: "blur",
          },
        ],
      },
      // 滞纳金明细数据
      lateFeeDetails: [],
      // 选中的明细ID
      detailIds: [],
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
      // 模拟数据，实际项目中需要调用API
      setTimeout(() => {
        this.lateFeeList = [
          {
            id: 1,
            customerName: "客户A",
            ourCompany: "本公司A",
            lateFeeAmount: "5,000.00",
            remark: "滞纳金备注",
            settlementStatus: "0",
            attachment: "file1.pdf",
            createdBy: "张三",
            createdTime: "2024-01-15 10:30:00",
            approver: "李四",
            approvalTime: "2024-01-16 14:20:00",
          },
          {
            id: 2,
            customerName: "客户B",
            ourCompany: "本公司B",
            lateFeeAmount: "3,000.00",
            remark: "已结算滞纳金",
            settlementStatus: "1",
            attachment: null,
            createdBy: "王五",
            createdTime: "2024-01-14 09:15:00",
            approver: "赵六",
            approvalTime: "2024-01-15 11:30:00",
          },
        ];
        this.total = this.lateFeeList.length;
        this.loading = false;
      }, 500);
    },
    /** 获取客户选项 */
    getCustomerOptions() {
      // 模拟获取客户列表，实际项目中需要调用API
      this.customerOptions = [
        { value: "客户A", label: "客户A" },
        { value: "客户B", label: "客户B" },
        { value: "客户C", label: "客户C" },
      ];
    },
    // 标签页切换
    handleTabClick(tab) {
      this.queryParams.auditStatus = tab.name === "all" ? null : tab.name;
      this.getList();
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
      this.title = "新增滞纳金";
    },
    /** 查看按钮操作 */
    handleView(row) {
      const id = row.id;
      this.$router.push("/finance/lateFee/detail/" + id);
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        "finance/lateFee/export",
        {
          ...this.queryParams,
        },
        `lateFee_${new Date().getTime()}.xlsx`
      );
    },
    /** 下载附件 */
    handleDownload(fileName) {
      // 模拟下载附件
      this.$message.success(`下载文件: ${fileName}`);
    },
    /** 客户选择变化 */
    handleCustomerChange(customerName) {
      if (customerName) {
        // 模拟根据客户名称获取客户信息
        this.getCustomerInfo(customerName);
      } else {
        this.customerInfo = {};
      }
    },
    /** 获取客户信息 */
    getCustomerInfo(customerName) {
      // 模拟API调用，实际项目中需要调用真实接口
      setTimeout(() => {
        this.customerInfo = {
          orderedNotShipped: "2,000.00",
          shippedNotSettled: "2,000.00",
          settled: "2,000.00",
          accountPeriod: "30",
          invoiced: "1,000.00",
          notInvoiced: "1,000.00",
          received: "3,020,900.00",
          receivable: "830,100.00",
          creditLimit: "30,000.00",
        };
      }, 300);
    },
    /** 表单重置 */
    reset() {
      this.form = {
        ourCompany: null,
        customerName: null,
        lateFeeAmount: null,
        remark: null,
        otherDeduction: null,
      };
      this.customerInfo = {};
      this.fileList = [];
      this.lateFeeDetails = [];
      this.detailIds = [];
      this.resetForm("form");
    },

    /** 明细表格选择变化 */
    handleDetailSelectionChange(selection) {
      this.detailIds = selection.map((item, index) => index);
    },

    /** 添加明细行 */
    handleAddDetail() {
      this.lateFeeDetails.push({
        projectName: "",
        salesOrderNo: "",
        orderDate: "",
        interestRule: "",
        interestRate: "",
        penaltyAmount: "",
      });
    },

    /** 删除明细行 */
    handleDeleteDetail(index) {
      this.lateFeeDetails.splice(index, 1);
    },
    /** 取消按钮 */
    cancel() {
      this.open = false;
      this.reset();
    },
    /** 提交表单 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          // 模拟提交数据，实际项目中需要调用API
          this.$modal.msgSuccess("新增成功");
          this.open = false;
          this.getList();
        }
      });
    },
    /** 文件上传相关方法 */
    handleRemove(file, fileList) {
      console.log(file, fileList);
    },
    handlePreview(file) {
      console.log(file);
    },
    handleExceed(files, fileList) {
      this.$message.warning(
        `当前限制选择 5 个文件，本次选择了 ${files.length} 个文件，共选择了 ${
          files.length + fileList.length
        } 个文件`
      );
    },
    beforeRemove(file, fileList) {
      return this.$confirm(`确定移除 ${file.name}？`);
    },
  },
};
</script>

<style lang="scss" scoped>
.latefee-tabs {
  margin-bottom: 20px;
}

.customer-info-panel {
  background-color: #f0f0f0;
  border-radius: 4px;
  padding: 15px;
  margin-bottom: 20px;
  border: 1px solid #e0e0e0;
  width: 90%;
  box-sizing: border-box;

  .info-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
    font-size: 14px;

    &:last-child {
      margin-bottom: 0;
    }

    .info-label {
      color: #333;
      font-weight: 500;
    }

    .info-value {
      color: #666;
    }
  }
}

.upload-demo {
  width: 100%;
}

.el-upload__tip {
  font-size: 12px;
  color: #909399;
  margin-top: 7px;
}
</style>
