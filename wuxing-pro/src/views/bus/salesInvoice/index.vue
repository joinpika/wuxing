<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="开票单号" prop="invoiceNo">
        <el-input
          v-model="queryParams.invoiceNo"
          placeholder="请输入开票单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户ID" prop="companyId">
        <el-input
          v-model="queryParams.companyId"
          placeholder="请输入客户ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="companyName">
        <el-input
          v-model="queryParams.companyName"
          placeholder="请输入客户名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发票抬头" prop="invoiceTitle">
        <el-input
          v-model="queryParams.invoiceTitle"
          placeholder="请输入发票抬头"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="税号" prop="taxNumber">
        <el-input
          v-model="queryParams.taxNumber"
          placeholder="请输入税号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开户行" prop="bankName">
        <el-input
          v-model="queryParams.bankName"
          placeholder="请输入开户行"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="银行账户" prop="bankAccount">
        <el-input
          v-model="queryParams.bankAccount"
          placeholder="请输入银行账户"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本次开票金额" prop="invoiceAmount">
        <el-input
          v-model="queryParams.invoiceAmount"
          placeholder="请输入本次开票金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品金额" prop="productAmount">
        <el-input
          v-model="queryParams.productAmount"
          placeholder="请输入产品金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="返利金额" prop="rebateAmount">
        <el-input
          v-model="queryParams.rebateAmount"
          placeholder="请输入返利金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="承兑贴息金额" prop="acceptanceDiscountAmount">
        <el-input
          v-model="queryParams.acceptanceDiscountAmount"
          placeholder="请输入承兑贴息金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="滞纳金金额" prop="lateFeeAmount">
        <el-input
          v-model="queryParams.lateFeeAmount"
          placeholder="请输入滞纳金金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="是否已推送税务局" prop="isPushedToTax">
        <el-input
          v-model="queryParams.isPushedToTax"
          placeholder="请输入是否已推送税务局"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开票日期" prop="invoiceDate">
        <el-input
          v-model="queryParams.invoiceDate"
          placeholder="请输入开票日期"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="推送税务局时间" prop="taxPushTime">
        <el-date-picker clearable
          v-model="queryParams.taxPushTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择推送税务局时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="税务局审核时间" prop="taxAuditTime">
        <el-date-picker clearable
          v-model="queryParams.taxAuditTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择税务局审核时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="是否锁定" prop="isLocked">
        <el-input
          v-model="queryParams.isLocked"
          placeholder="请输入是否锁定"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="创建人" prop="createdBy">
        <el-input
          v-model="queryParams.createdBy"
          placeholder="请输入创建人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="创建时间" prop="createdTime">
        <el-date-picker clearable
          v-model="queryParams.createdTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择创建时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="更新人" prop="updatedBy">
        <el-input
          v-model="queryParams.updatedBy"
          placeholder="请输入更新人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="更新时间" prop="updatedTime">
        <el-date-picker clearable
          v-model="queryParams.updatedTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择更新时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="版本号" prop="version">
        <el-input
          v-model="queryParams.version"
          placeholder="请输入版本号"
          clearable
          @keyup.enter.native="handleQuery"
        />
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
          v-hasPermi="['bus:salesInvoice:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['bus:salesInvoice:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['bus:salesInvoice:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesInvoice:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesInvoiceList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="开票单号" align="center" prop="invoiceNo" />
      <el-table-column label="客户ID" align="center" prop="companyId" />
      <el-table-column label="客户名称" align="center" prop="companyName" />
      <el-table-column label="发票抬头" align="center" prop="invoiceTitle" />
      <el-table-column label="税号" align="center" prop="taxNumber" />
      <el-table-column label="开户行" align="center" prop="bankName" />
      <el-table-column label="银行账户" align="center" prop="bankAccount" />
      <el-table-column label="本次开票金额" align="center" prop="invoiceAmount" />
      <el-table-column label="产品金额" align="center" prop="productAmount" />
      <el-table-column label="返利金额" align="center" prop="rebateAmount" />
      <el-table-column label="承兑贴息金额" align="center" prop="acceptanceDiscountAmount" />
      <el-table-column label="滞纳金金额" align="center" prop="lateFeeAmount" />
      <el-table-column label="开票状态：1-草稿 2-待审核 3-审核通过 4-审核驳回 5-已推送税务局 6-税务局审核通过 7-税务局审核驳回" align="center" prop="invoiceStatus" />
      <el-table-column label="是否已推送税务局" align="center" prop="isPushedToTax" />
      <el-table-column label="税务局审核意见" align="center" prop="taxAuditNotes" />
      <el-table-column label="开票日期" align="center" prop="invoiceDate" />
      <el-table-column label="推送税务局时间" align="center" prop="taxPushTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.taxPushTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="税务局审核时间" align="center" prop="taxAuditTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.taxAuditTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否锁定" align="center" prop="isLocked" />
      <el-table-column label="创建人" align="center" prop="createdBy" />
      <el-table-column label="创建时间" align="center" prop="createdTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" align="center" prop="updatedBy" />
      <el-table-column label="更新时间" align="center" prop="updatedTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.updatedTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="版本号" align="center" prop="version" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:salesInvoice:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesInvoice:remove']"
          >删除</el-button>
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

    <!-- 添加或修改销售开票主对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="开票单号" prop="invoiceNo">
          <el-input v-model="form.invoiceNo" placeholder="请输入开票单号" />
        </el-form-item>
        <el-form-item label="客户ID" prop="companyId">
          <el-input v-model="form.companyId" placeholder="请输入客户ID" />
        </el-form-item>
        <el-form-item label="客户名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="发票抬头" prop="invoiceTitle">
          <el-input v-model="form.invoiceTitle" placeholder="请输入发票抬头" />
        </el-form-item>
        <el-form-item label="税号" prop="taxNumber">
          <el-input v-model="form.taxNumber" placeholder="请输入税号" />
        </el-form-item>
        <el-form-item label="开户行" prop="bankName">
          <el-input v-model="form.bankName" placeholder="请输入开户行" />
        </el-form-item>
        <el-form-item label="银行账户" prop="bankAccount">
          <el-input v-model="form.bankAccount" placeholder="请输入银行账户" />
        </el-form-item>
        <el-form-item label="本次开票金额" prop="invoiceAmount">
          <el-input v-model="form.invoiceAmount" placeholder="请输入本次开票金额" />
        </el-form-item>
        <el-form-item label="产品金额" prop="productAmount">
          <el-input v-model="form.productAmount" placeholder="请输入产品金额" />
        </el-form-item>
        <el-form-item label="返利金额" prop="rebateAmount">
          <el-input v-model="form.rebateAmount" placeholder="请输入返利金额" />
        </el-form-item>
        <el-form-item label="承兑贴息金额" prop="acceptanceDiscountAmount">
          <el-input v-model="form.acceptanceDiscountAmount" placeholder="请输入承兑贴息金额" />
        </el-form-item>
        <el-form-item label="滞纳金金额" prop="lateFeeAmount">
          <el-input v-model="form.lateFeeAmount" placeholder="请输入滞纳金金额" />
        </el-form-item>
        <el-form-item label="是否已推送税务局" prop="isPushedToTax">
          <el-input v-model="form.isPushedToTax" placeholder="请输入是否已推送税务局" />
        </el-form-item>
        <el-form-item label="税务局审核意见" prop="taxAuditNotes">
          <el-input v-model="form.taxAuditNotes" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="开票日期" prop="invoiceDate">
          <el-input v-model="form.invoiceDate" placeholder="请输入开票日期" />
        </el-form-item>
        <el-form-item label="推送税务局时间" prop="taxPushTime">
          <el-date-picker clearable
            v-model="form.taxPushTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择推送税务局时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="税务局审核时间" prop="taxAuditTime">
          <el-date-picker clearable
            v-model="form.taxAuditTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择税务局审核时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="是否锁定" prop="isLocked">
          <el-input v-model="form.isLocked" placeholder="请输入是否锁定" />
        </el-form-item>
        <el-form-item label="创建人" prop="createdBy">
          <el-input v-model="form.createdBy" placeholder="请输入创建人" />
        </el-form-item>
        <el-form-item label="创建时间" prop="createdTime">
          <el-date-picker clearable
            v-model="form.createdTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择创建时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="更新人" prop="updatedBy">
          <el-input v-model="form.updatedBy" placeholder="请输入更新人" />
        </el-form-item>
        <el-form-item label="更新时间" prop="updatedTime">
          <el-date-picker clearable
            v-model="form.updatedTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择更新时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="删除标记：0-正常 1-删除" prop="delFlag">
          <el-input v-model="form.delFlag" placeholder="请输入删除标记：0-正常 1-删除" />
        </el-form-item>
        <el-form-item label="版本号" prop="version">
          <el-input v-model="form.version" placeholder="请输入版本号" />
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
import { listSalesInvoice, getSalesInvoice, delSalesInvoice, addSalesInvoice, updateSalesInvoice } from "@/api/bus/salesInvoice";

export default {
  name: "SalesInvoice",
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
      // 销售开票主表格数据
      salesInvoiceList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        invoiceNo: null,
        companyId: null,
        companyName: null,
        invoiceTitle: null,
        taxNumber: null,
        bankName: null,
        bankAccount: null,
        invoiceAmount: null,
        productAmount: null,
        rebateAmount: null,
        acceptanceDiscountAmount: null,
        lateFeeAmount: null,
        invoiceStatus: null,
        isPushedToTax: null,
        taxAuditNotes: null,
        invoiceDate: null,
        taxPushTime: null,
        taxAuditTime: null,
        isLocked: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
        version: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        invoiceNo: [
          { required: true, message: "开票单号不能为空", trigger: "blur" }
        ],
        companyId: [
          { required: true, message: "客户ID不能为空", trigger: "blur" }
        ],
        companyName: [
          { required: true, message: "客户名称不能为空", trigger: "blur" }
        ],
        invoiceTitle: [
          { required: true, message: "发票抬头不能为空", trigger: "blur" }
        ],
        taxNumber: [
          { required: true, message: "税号不能为空", trigger: "blur" }
        ],
        bankName: [
          { required: true, message: "开户行不能为空", trigger: "blur" }
        ],
        bankAccount: [
          { required: true, message: "银行账户不能为空", trigger: "blur" }
        ],
        invoiceStatus: [
          { required: true, message: "开票状态：1-草稿 2-待审核 3-审核通过 4-审核驳回 5-已推送税务局 6-税务局审核通过 7-税务局审核驳回不能为空", trigger: "change" }
        ],
        invoiceDate: [
          { required: true, message: "开票日期不能为空", trigger: "blur" }
        ],
        createdBy: [
          { required: true, message: "创建人不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询销售开票主列表 */
    getList() {
      this.loading = true;
      listSalesInvoice(this.queryParams).then(response => {
        this.salesInvoiceList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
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
        invoiceNo: null,
        companyId: null,
        companyName: null,
        invoiceTitle: null,
        taxNumber: null,
        bankName: null,
        bankAccount: null,
        invoiceAmount: null,
        productAmount: null,
        rebateAmount: null,
        acceptanceDiscountAmount: null,
        lateFeeAmount: null,
        invoiceStatus: null,
        isPushedToTax: null,
        taxAuditNotes: null,
        invoiceDate: null,
        taxPushTime: null,
        taxAuditTime: null,
        isLocked: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
        delFlag: null,
        version: null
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
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加销售开票主";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesInvoice(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改销售开票主";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesInvoice(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesInvoice(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除销售开票主编号为"' + ids + '"的数据项？').then(function() {
        return delSalesInvoice(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesInvoice/export', {
        ...this.queryParams
      }, `salesInvoice_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
