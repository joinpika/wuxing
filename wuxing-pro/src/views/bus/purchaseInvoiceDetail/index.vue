<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="收票单ID" prop="receiptId">
        <el-input
          v-model="queryParams.receiptId"
          placeholder="请输入收票单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="入库单ID" prop="warehouseTransactionId">
        <el-input
          v-model="queryParams.warehouseTransactionId"
          placeholder="请输入入库单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="入库单编号" prop="warehouseTransactionNo">
        <el-input
          v-model="queryParams.warehouseTransactionNo"
          placeholder="请输入入库单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开票件数" prop="invoicePieces">
        <el-input
          v-model="queryParams.invoicePieces"
          placeholder="请输入开票件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开票重量/T" prop="invoiceWeight">
        <el-input
          v-model="queryParams.invoiceWeight"
          placeholder="请输入开票重量/T"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开票单价" prop="invoiceUnitPrice">
        <el-input
          v-model="queryParams.invoiceUnitPrice"
          placeholder="请输入开票单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开票金额" prop="invoiceAmount">
        <el-input
          v-model="queryParams.invoiceAmount"
          placeholder="请输入开票金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="是否已价格调整：0-不需要 1-需要" prop="isPriceAdjusted">
        <el-input
          v-model="queryParams.isPriceAdjusted"
          placeholder="请输入是否已价格调整：0-不需要 1-需要"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="价格调整金额" prop="priceAdjustmentAmount">
        <el-input
          v-model="queryParams.priceAdjustmentAmount"
          placeholder="请输入价格调整金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="调整单号" prop="adjustmentDocumentNo">
        <el-input
          v-model="queryParams.adjustmentDocumentNo"
          placeholder="请输入调整单号"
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
          v-hasPermi="['bus:purchaseInvoiceDetail:add']"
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
          v-hasPermi="['bus:purchaseInvoiceDetail:edit']"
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
          v-hasPermi="['bus:purchaseInvoiceDetail:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:purchaseInvoiceDetail:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="purchaseInvoiceDetailList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="收票单ID" align="center" prop="receiptId" />
      <el-table-column label="入库单ID" align="center" prop="warehouseTransactionId" />
      <el-table-column label="入库单编号" align="center" prop="warehouseTransactionNo" />
      <el-table-column label="开票件数" align="center" prop="invoicePieces" />
      <el-table-column label="开票重量/T" align="center" prop="invoiceWeight" />
      <el-table-column label="开票单价" align="center" prop="invoiceUnitPrice" />
      <el-table-column label="开票金额" align="center" prop="invoiceAmount" />
      <el-table-column label="是否已价格调整：0-不需要 1-需要" align="center" prop="isPriceAdjusted" />
      <el-table-column label="价格调整金额" align="center" prop="priceAdjustmentAmount" />
      <el-table-column label="调整单号" align="center" prop="adjustmentDocumentNo" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:purchaseInvoiceDetail:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:purchaseInvoiceDetail:remove']"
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

    <!-- 添加或修改采购收票明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="收票单ID" prop="receiptId">
          <el-input v-model="form.receiptId" placeholder="请输入收票单ID" />
        </el-form-item>
        <el-form-item label="入库单ID" prop="warehouseTransactionId">
          <el-input v-model="form.warehouseTransactionId" placeholder="请输入入库单ID" />
        </el-form-item>
        <el-form-item label="入库单编号" prop="warehouseTransactionNo">
          <el-input v-model="form.warehouseTransactionNo" placeholder="请输入入库单编号" />
        </el-form-item>
        <el-form-item label="开票件数" prop="invoicePieces">
          <el-input v-model="form.invoicePieces" placeholder="请输入开票件数" />
        </el-form-item>
        <el-form-item label="开票重量/T" prop="invoiceWeight">
          <el-input v-model="form.invoiceWeight" placeholder="请输入开票重量/T" />
        </el-form-item>
        <el-form-item label="开票单价" prop="invoiceUnitPrice">
          <el-input v-model="form.invoiceUnitPrice" placeholder="请输入开票单价" />
        </el-form-item>
        <el-form-item label="开票金额" prop="invoiceAmount">
          <el-input v-model="form.invoiceAmount" placeholder="请输入开票金额" />
        </el-form-item>
        <el-form-item label="是否已价格调整：0-不需要 1-需要" prop="isPriceAdjusted">
          <el-input v-model="form.isPriceAdjusted" placeholder="请输入是否已价格调整：0-不需要 1-需要" />
        </el-form-item>
        <el-form-item label="价格调整金额" prop="priceAdjustmentAmount">
          <el-input v-model="form.priceAdjustmentAmount" placeholder="请输入价格调整金额" />
        </el-form-item>
        <el-form-item label="调整单号" prop="adjustmentDocumentNo">
          <el-input v-model="form.adjustmentDocumentNo" placeholder="请输入调整单号" />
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
import { listPurchaseInvoiceDetail, getPurchaseInvoiceDetail, delPurchaseInvoiceDetail, addPurchaseInvoiceDetail, updatePurchaseInvoiceDetail } from "@/api/bus/purchaseInvoiceDetail";

export default {
  name: "PurchaseInvoiceDetail",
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
      // 采购收票明细表格数据
      purchaseInvoiceDetailList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        receiptId: null,
        warehouseTransactionId: null,
        warehouseTransactionNo: null,
        invoicePieces: null,
        invoiceWeight: null,
        invoiceUnitPrice: null,
        invoiceAmount: null,
        isPriceAdjusted: null,
        priceAdjustmentAmount: null,
        adjustmentDocumentNo: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        receiptId: [
          { required: true, message: "收票单ID不能为空", trigger: "blur" }
        ],
        warehouseTransactionId: [
          { required: true, message: "入库单ID不能为空", trigger: "blur" }
        ],
        warehouseTransactionNo: [
          { required: true, message: "入库单编号不能为空", trigger: "blur" }
        ],
        invoicePieces: [
          { required: true, message: "开票件数不能为空", trigger: "blur" }
        ],
        invoiceWeight: [
          { required: true, message: "开票重量/T不能为空", trigger: "blur" }
        ],
        invoiceUnitPrice: [
          { required: true, message: "开票单价不能为空", trigger: "blur" }
        ],
        invoiceAmount: [
          { required: true, message: "开票金额不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询采购收票明细列表 */
    getList() {
      this.loading = true;
      listPurchaseInvoiceDetail(this.queryParams).then(response => {
        this.purchaseInvoiceDetailList = response.rows;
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
        receiptId: null,
        warehouseTransactionId: null,
        warehouseTransactionNo: null,
        invoicePieces: null,
        invoiceWeight: null,
        invoiceUnitPrice: null,
        invoiceAmount: null,
        isPriceAdjusted: null,
        priceAdjustmentAmount: null,
        adjustmentDocumentNo: null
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
      this.title = "添加采购收票明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getPurchaseInvoiceDetail(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改采购收票明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updatePurchaseInvoiceDetail(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addPurchaseInvoiceDetail(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除采购收票明细编号为"' + ids + '"的数据项？').then(function() {
        return delPurchaseInvoiceDetail(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/purchaseInvoiceDetail/export', {
        ...this.queryParams
      }, `purchaseInvoiceDetail_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
