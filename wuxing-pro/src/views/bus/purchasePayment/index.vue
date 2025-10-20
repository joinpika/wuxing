<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="采购付款申请单编号" prop="paymentApplicationNo">
        <el-input
          v-model="queryParams.paymentApplicationNo"
          placeholder="请输入采购付款申请单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="关联采购申请单ID" prop="purchaseId">
        <el-input
          v-model="queryParams.purchaseId"
          placeholder="请输入关联采购申请单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="关联采购申请单编号" prop="purchaseNo">
        <el-input
          v-model="queryParams.purchaseNo"
          placeholder="请输入关联采购申请单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="采购件数" prop="purchasePieces">
        <el-input
          v-model="queryParams.purchasePieces"
          placeholder="请输入采购件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="采购重量/T" prop="purchaseWeight">
        <el-input
          v-model="queryParams.purchaseWeight"
          placeholder="请输入采购重量/T"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="采购总金额" prop="purchaseTotalAmount">
        <el-input
          v-model="queryParams.purchaseTotalAmount"
          placeholder="请输入采购总金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="附件ID数组" prop="attachmentIds">
        <el-input
          v-model="queryParams.attachmentIds"
          placeholder="请输入附件ID数组"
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
          v-hasPermi="['bus:purchasePayment:add']"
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
          v-hasPermi="['bus:purchasePayment:edit']"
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
          v-hasPermi="['bus:purchasePayment:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:purchasePayment:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="purchasePaymentList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="采购付款申请单编号" align="center" prop="paymentApplicationNo" />
      <el-table-column label="关联采购申请单ID" align="center" prop="purchaseId" />
      <el-table-column label="关联采购申请单编号" align="center" prop="purchaseNo" />
      <el-table-column label="采购件数" align="center" prop="purchasePieces" />
      <el-table-column label="采购重量/T" align="center" prop="purchaseWeight" />
      <el-table-column label="采购总金额" align="center" prop="purchaseTotalAmount" />
      <el-table-column label="审核状态：1-待审核 2-审核通过 3-审核驳回" align="center" prop="auditStatus" />
      <el-table-column label="付款状态：1-未付款 2-已付款" align="center" prop="paymentStatus" />
      <el-table-column label="附件ID数组" align="center" prop="attachmentIds" />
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
            v-hasPermi="['bus:purchasePayment:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:purchasePayment:remove']"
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

    <!-- 添加或修改采购付款对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="采购付款申请单编号" prop="paymentApplicationNo">
          <el-input v-model="form.paymentApplicationNo" placeholder="请输入采购付款申请单编号" />
        </el-form-item>
        <el-form-item label="关联采购申请单ID" prop="purchaseId">
          <el-input v-model="form.purchaseId" placeholder="请输入关联采购申请单ID" />
        </el-form-item>
        <el-form-item label="关联采购申请单编号" prop="purchaseNo">
          <el-input v-model="form.purchaseNo" placeholder="请输入关联采购申请单编号" />
        </el-form-item>
        <el-form-item label="采购件数" prop="purchasePieces">
          <el-input v-model="form.purchasePieces" placeholder="请输入采购件数" />
        </el-form-item>
        <el-form-item label="采购重量/T" prop="purchaseWeight">
          <el-input v-model="form.purchaseWeight" placeholder="请输入采购重量/T" />
        </el-form-item>
        <el-form-item label="采购总金额" prop="purchaseTotalAmount">
          <el-input v-model="form.purchaseTotalAmount" placeholder="请输入采购总金额" />
        </el-form-item>
        <el-form-item label="附件ID数组" prop="attachmentIds">
          <el-input v-model="form.attachmentIds" placeholder="请输入附件ID数组" />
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
import { listPurchasePayment, getPurchasePayment, delPurchasePayment, addPurchasePayment, updatePurchasePayment } from "@/api/bus/purchasePayment";

export default {
  name: "PurchasePayment",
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
      purchasePaymentList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        paymentApplicationNo: null,
        purchaseId: null,
        purchaseNo: null,
        purchasePieces: null,
        purchaseWeight: null,
        purchaseTotalAmount: null,
        auditStatus: null,
        paymentStatus: null,
        attachmentIds: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        paymentApplicationNo: [
          { required: true, message: "采购付款申请单编号不能为空", trigger: "blur" }
        ],
        purchaseId: [
          { required: true, message: "关联采购申请单ID不能为空", trigger: "blur" }
        ],
        purchaseNo: [
          { required: true, message: "关联采购申请单编号不能为空", trigger: "blur" }
        ],
        purchasePieces: [
          { required: true, message: "采购件数不能为空", trigger: "blur" }
        ],
        purchaseWeight: [
          { required: true, message: "采购重量/T不能为空", trigger: "blur" }
        ],
        purchaseTotalAmount: [
          { required: true, message: "采购总金额不能为空", trigger: "blur" }
        ],
        auditStatus: [
          { required: true, message: "审核状态：1-待审核 2-审核通过 3-审核驳回不能为空", trigger: "change" }
        ],
        paymentStatus: [
          { required: true, message: "付款状态：1-未付款 2-已付款不能为空", trigger: "change" }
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
    /** 查询采购付款列表 */
    getList() {
      this.loading = true;
      listPurchasePayment(this.queryParams).then(response => {
        this.purchasePaymentList = response.rows;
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
        paymentApplicationNo: null,
        purchaseId: null,
        purchaseNo: null,
        purchasePieces: null,
        purchaseWeight: null,
        purchaseTotalAmount: null,
        auditStatus: null,
        paymentStatus: null,
        attachmentIds: null,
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
      this.title = "添加采购付款";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getPurchasePayment(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改采购付款";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updatePurchasePayment(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addPurchasePayment(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除采购付款编号为"' + ids + '"的数据项？').then(function() {
        return delPurchasePayment(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/purchasePayment/export', {
        ...this.queryParams
      }, `purchasePayment_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
