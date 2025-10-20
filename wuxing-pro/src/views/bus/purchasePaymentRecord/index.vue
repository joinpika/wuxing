<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="付款记录编号" prop="paymentRecordNo">
        <el-input
          v-model="queryParams.paymentRecordNo"
          placeholder="请输入付款记录编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本次申请金额" prop="applicationAmount">
        <el-input
          v-model="queryParams.applicationAmount"
          placeholder="请输入本次申请金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本次付款金额" prop="actualPaymentAmount">
        <el-input
          v-model="queryParams.actualPaymentAmount"
          placeholder="请输入本次付款金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="付款时间" prop="paymentTime">
        <el-date-picker clearable
          v-model="queryParams.paymentTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择付款时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="付款金额" prop="paymentAmount">
        <el-input
          v-model="queryParams.paymentAmount"
          placeholder="请输入付款金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="付款账号" prop="payerAccountNo">
        <el-input
          v-model="queryParams.payerAccountNo"
          placeholder="请输入付款账号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="付款户名" prop="payerAccountName">
        <el-input
          v-model="queryParams.payerAccountName"
          placeholder="请输入付款户名"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="付款开户行" prop="payerBankName">
        <el-input
          v-model="queryParams.payerBankName"
          placeholder="请输入付款开户行"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收款账户" prop="payeeAccountNo">
        <el-input
          v-model="queryParams.payeeAccountNo"
          placeholder="请输入收款账户"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收款户名" prop="payeeAccountName">
        <el-input
          v-model="queryParams.payeeAccountName"
          placeholder="请输入收款户名"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收款开户行" prop="payeeBankName">
        <el-input
          v-model="queryParams.payeeBankName"
          placeholder="请输入收款开户行"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="付款结果：1-待付款 2-已付款 3-付款失败 4-已取消" prop="paymentResult">
        <el-input
          v-model="queryParams.paymentResult"
          placeholder="请输入付款结果：1-待付款 2-已付款 3-付款失败 4-已取消"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="处理人ID" prop="processorId">
        <el-input
          v-model="queryParams.processorId"
          placeholder="请输入处理人ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="处理人" prop="processorName">
        <el-input
          v-model="queryParams.processorName"
          placeholder="请输入处理人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="关联采购申请单ID" prop="purchasePaymentId">
        <el-input
          v-model="queryParams.purchasePaymentId"
          placeholder="请输入关联采购申请单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="关联采购付款单号" prop="purchasePaymentNo">
        <el-input
          v-model="queryParams.purchasePaymentNo"
          placeholder="请输入关联采购付款单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="供应商ID" prop="supplierId">
        <el-input
          v-model="queryParams.supplierId"
          placeholder="请输入供应商ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="供应商名称" prop="supplierName">
        <el-input
          v-model="queryParams.supplierName"
          placeholder="请输入供应商名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="回单ID数组" prop="receiptIds">
        <el-input
          v-model="queryParams.receiptIds"
          placeholder="请输入回单ID数组"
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
          v-hasPermi="['bus:purchasePaymentRecord:add']"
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
          v-hasPermi="['bus:purchasePaymentRecord:edit']"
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
          v-hasPermi="['bus:purchasePaymentRecord:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:purchasePaymentRecord:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="purchasePaymentRecordList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="付款记录编号" align="center" prop="paymentRecordNo" />
      <el-table-column label="本次申请金额" align="center" prop="applicationAmount" />
      <el-table-column label="本次付款金额" align="center" prop="actualPaymentAmount" />
      <el-table-column label="付款时间" align="center" prop="paymentTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.paymentTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="付款金额" align="center" prop="paymentAmount" />
      <el-table-column label="付款账号" align="center" prop="payerAccountNo" />
      <el-table-column label="付款户名" align="center" prop="payerAccountName" />
      <el-table-column label="付款开户行" align="center" prop="payerBankName" />
      <el-table-column label="收款账户" align="center" prop="payeeAccountNo" />
      <el-table-column label="收款户名" align="center" prop="payeeAccountName" />
      <el-table-column label="收款开户行" align="center" prop="payeeBankName" />
      <el-table-column label="付款结果：1-待付款 2-已付款 3-付款失败 4-已取消" align="center" prop="paymentResult" />
      <el-table-column label="处理人ID" align="center" prop="processorId" />
      <el-table-column label="处理人" align="center" prop="processorName" />
      <el-table-column label="关联采购申请单ID" align="center" prop="purchasePaymentId" />
      <el-table-column label="关联采购付款单号" align="center" prop="purchasePaymentNo" />
      <el-table-column label="供应商ID" align="center" prop="supplierId" />
      <el-table-column label="供应商名称" align="center" prop="supplierName" />
      <el-table-column label="回单ID数组" align="center" prop="receiptIds" />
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
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:purchasePaymentRecord:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:purchasePaymentRecord:remove']"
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

    <!-- 添加或修改采购付款记录 对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="付款记录编号" prop="paymentRecordNo">
          <el-input v-model="form.paymentRecordNo" placeholder="请输入付款记录编号" />
        </el-form-item>
        <el-form-item label="本次申请金额" prop="applicationAmount">
          <el-input v-model="form.applicationAmount" placeholder="请输入本次申请金额" />
        </el-form-item>
        <el-form-item label="本次付款金额" prop="actualPaymentAmount">
          <el-input v-model="form.actualPaymentAmount" placeholder="请输入本次付款金额" />
        </el-form-item>
        <el-form-item label="付款时间" prop="paymentTime">
          <el-date-picker clearable
            v-model="form.paymentTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择付款时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="付款金额" prop="paymentAmount">
          <el-input v-model="form.paymentAmount" placeholder="请输入付款金额" />
        </el-form-item>
        <el-form-item label="付款账号" prop="payerAccountNo">
          <el-input v-model="form.payerAccountNo" placeholder="请输入付款账号" />
        </el-form-item>
        <el-form-item label="付款户名" prop="payerAccountName">
          <el-input v-model="form.payerAccountName" placeholder="请输入付款户名" />
        </el-form-item>
        <el-form-item label="付款开户行" prop="payerBankName">
          <el-input v-model="form.payerBankName" placeholder="请输入付款开户行" />
        </el-form-item>
        <el-form-item label="收款账户" prop="payeeAccountNo">
          <el-input v-model="form.payeeAccountNo" placeholder="请输入收款账户" />
        </el-form-item>
        <el-form-item label="收款户名" prop="payeeAccountName">
          <el-input v-model="form.payeeAccountName" placeholder="请输入收款户名" />
        </el-form-item>
        <el-form-item label="收款开户行" prop="payeeBankName">
          <el-input v-model="form.payeeBankName" placeholder="请输入收款开户行" />
        </el-form-item>
        <el-form-item label="付款结果：1-待付款 2-已付款 3-付款失败 4-已取消" prop="paymentResult">
          <el-input v-model="form.paymentResult" placeholder="请输入付款结果：1-待付款 2-已付款 3-付款失败 4-已取消" />
        </el-form-item>
        <el-form-item label="处理人ID" prop="processorId">
          <el-input v-model="form.processorId" placeholder="请输入处理人ID" />
        </el-form-item>
        <el-form-item label="处理人" prop="processorName">
          <el-input v-model="form.processorName" placeholder="请输入处理人" />
        </el-form-item>
        <el-form-item label="关联采购申请单ID" prop="purchasePaymentId">
          <el-input v-model="form.purchasePaymentId" placeholder="请输入关联采购申请单ID" />
        </el-form-item>
        <el-form-item label="关联采购付款单号" prop="purchasePaymentNo">
          <el-input v-model="form.purchasePaymentNo" placeholder="请输入关联采购付款单号" />
        </el-form-item>
        <el-form-item label="供应商ID" prop="supplierId">
          <el-input v-model="form.supplierId" placeholder="请输入供应商ID" />
        </el-form-item>
        <el-form-item label="供应商名称" prop="supplierName">
          <el-input v-model="form.supplierName" placeholder="请输入供应商名称" />
        </el-form-item>
        <el-form-item label="回单ID数组" prop="receiptIds">
          <el-input v-model="form.receiptIds" placeholder="请输入回单ID数组" />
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
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listPurchasePaymentRecord, getPurchasePaymentRecord, delPurchasePaymentRecord, addPurchasePaymentRecord, updatePurchasePaymentRecord } from "@/api/bus/purchasePaymentRecord";

export default {
  name: "PurchasePaymentRecord",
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
      // 采购付款记录 表格数据
      purchasePaymentRecordList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        paymentRecordNo: null,
        applicationAmount: null,
        actualPaymentAmount: null,
        paymentTime: null,
        paymentAmount: null,
        payerAccountNo: null,
        payerAccountName: null,
        payerBankName: null,
        payeeAccountNo: null,
        payeeAccountName: null,
        payeeBankName: null,
        paymentResult: null,
        processorId: null,
        processorName: null,
        purchasePaymentId: null,
        purchasePaymentNo: null,
        supplierId: null,
        supplierName: null,
        receiptIds: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        paymentRecordNo: [
          { required: true, message: "付款记录编号不能为空", trigger: "blur" }
        ],
        applicationAmount: [
          { required: true, message: "本次申请金额不能为空", trigger: "blur" }
        ],
        actualPaymentAmount: [
          { required: true, message: "本次付款金额不能为空", trigger: "blur" }
        ],
        paymentTime: [
          { required: true, message: "付款时间不能为空", trigger: "blur" }
        ],
        paymentAmount: [
          { required: true, message: "付款金额不能为空", trigger: "blur" }
        ],
        payerAccountNo: [
          { required: true, message: "付款账号不能为空", trigger: "blur" }
        ],
        payerAccountName: [
          { required: true, message: "付款户名不能为空", trigger: "blur" }
        ],
        payeeAccountNo: [
          { required: true, message: "收款账户不能为空", trigger: "blur" }
        ],
        payeeAccountName: [
          { required: true, message: "收款户名不能为空", trigger: "blur" }
        ],
        payeeBankName: [
          { required: true, message: "收款开户行不能为空", trigger: "blur" }
        ],
        paymentResult: [
          { required: true, message: "付款结果：1-待付款 2-已付款 3-付款失败 4-已取消不能为空", trigger: "blur" }
        ],
        processorId: [
          { required: true, message: "处理人ID不能为空", trigger: "blur" }
        ],
        processorName: [
          { required: true, message: "处理人不能为空", trigger: "blur" }
        ],
        purchasePaymentId: [
          { required: true, message: "关联采购申请单ID不能为空", trigger: "blur" }
        ],
        supplierId: [
          { required: true, message: "供应商ID不能为空", trigger: "blur" }
        ],
        supplierName: [
          { required: true, message: "供应商名称不能为空", trigger: "blur" }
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
    /** 查询采购付款记录 列表 */
    getList() {
      this.loading = true;
      listPurchasePaymentRecord(this.queryParams).then(response => {
        this.purchasePaymentRecordList = response.rows;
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
        paymentRecordNo: null,
        applicationAmount: null,
        actualPaymentAmount: null,
        paymentTime: null,
        paymentAmount: null,
        payerAccountNo: null,
        payerAccountName: null,
        payerBankName: null,
        payeeAccountNo: null,
        payeeAccountName: null,
        payeeBankName: null,
        paymentResult: null,
        processorId: null,
        processorName: null,
        purchasePaymentId: null,
        purchasePaymentNo: null,
        supplierId: null,
        supplierName: null,
        receiptIds: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
        delFlag: null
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
      this.title = "添加采购付款记录 ";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getPurchasePaymentRecord(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改采购付款记录 ";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updatePurchasePaymentRecord(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addPurchasePaymentRecord(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除采购付款记录 编号为"' + ids + '"的数据项？').then(function() {
        return delPurchasePaymentRecord(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/purchasePaymentRecord/export', {
        ...this.queryParams
      }, `purchasePaymentRecord_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
