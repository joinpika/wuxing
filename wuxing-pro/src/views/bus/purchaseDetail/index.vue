<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="采购申请单ID" prop="applicationId">
        <el-input
          v-model="queryParams.applicationId"
          placeholder="请输入采购申请单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售订单ID" prop="productId">
        <el-input
          v-model="queryParams.productId"
          placeholder="请输入销售订单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="需采购件数" prop="requiredPurchasePieces">
        <el-input
          v-model="queryParams.requiredPurchasePieces"
          placeholder="请输入需采购件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="需采购重量/T" prop="requiredPurchaseWeight">
        <el-input
          v-model="queryParams.requiredPurchaseWeight"
          placeholder="请输入需采购重量/T"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="采购成本单价" prop="purchaseCostUnitPrice">
        <el-input
          v-model="queryParams.purchaseCostUnitPrice"
          placeholder="请输入采购成本单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="采购总价" prop="purchaseTotalAmount">
        <el-input
          v-model="queryParams.purchaseTotalAmount"
          placeholder="请输入采购总价"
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
          v-hasPermi="['bus:purchaseDetail:add']"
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
          v-hasPermi="['bus:purchaseDetail:edit']"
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
          v-hasPermi="['bus:purchaseDetail:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:purchaseDetail:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="purchaseDetailList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="采购申请单ID" align="center" prop="applicationId" />
      <el-table-column label="销售订单ID" align="center" prop="productId" />
      <el-table-column label="需采购件数" align="center" prop="requiredPurchasePieces" />
      <el-table-column label="需采购重量/T" align="center" prop="requiredPurchaseWeight" />
      <el-table-column label="采购成本单价" align="center" prop="purchaseCostUnitPrice" />
      <el-table-column label="采购总价" align="center" prop="purchaseTotalAmount" />
      <el-table-column label="供应商ID" align="center" prop="supplierId" />
      <el-table-column label="供应商名称" align="center" prop="supplierName" />
      <el-table-column label="采购状态：1-待采购 2-采购中 3-已采购" align="center" prop="purchaseStatus" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:purchaseDetail:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:purchaseDetail:remove']"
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

    <!-- 添加或修改采购申请明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="采购申请单ID" prop="applicationId">
          <el-input v-model="form.applicationId" placeholder="请输入采购申请单ID" />
        </el-form-item>
        <el-form-item label="销售订单ID" prop="productId">
          <el-input v-model="form.productId" placeholder="请输入销售订单ID" />
        </el-form-item>
        <el-form-item label="需采购件数" prop="requiredPurchasePieces">
          <el-input v-model="form.requiredPurchasePieces" placeholder="请输入需采购件数" />
        </el-form-item>
        <el-form-item label="需采购重量/T" prop="requiredPurchaseWeight">
          <el-input v-model="form.requiredPurchaseWeight" placeholder="请输入需采购重量/T" />
        </el-form-item>
        <el-form-item label="采购成本单价" prop="purchaseCostUnitPrice">
          <el-input v-model="form.purchaseCostUnitPrice" placeholder="请输入采购成本单价" />
        </el-form-item>
        <el-form-item label="采购总价" prop="purchaseTotalAmount">
          <el-input v-model="form.purchaseTotalAmount" placeholder="请输入采购总价" />
        </el-form-item>
        <el-form-item label="供应商ID" prop="supplierId">
          <el-input v-model="form.supplierId" placeholder="请输入供应商ID" />
        </el-form-item>
        <el-form-item label="供应商名称" prop="supplierName">
          <el-input v-model="form.supplierName" placeholder="请输入供应商名称" />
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
import { listPurchaseDetail, getPurchaseDetail, delPurchaseDetail, addPurchaseDetail, updatePurchaseDetail } from "@/api/bus/purchaseDetail";

export default {
  name: "PurchaseDetail",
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
      // 采购申请明细表格数据
      purchaseDetailList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        applicationId: null,
        productId: null,
        requiredPurchasePieces: null,
        requiredPurchaseWeight: null,
        purchaseCostUnitPrice: null,
        purchaseTotalAmount: null,
        supplierId: null,
        supplierName: null,
        purchaseStatus: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        applicationId: [
          { required: true, message: "采购申请单ID不能为空", trigger: "blur" }
        ],
        requiredPurchasePieces: [
          { required: true, message: "需采购件数不能为空", trigger: "blur" }
        ],
        requiredPurchaseWeight: [
          { required: true, message: "需采购重量/T不能为空", trigger: "blur" }
        ],
        purchaseCostUnitPrice: [
          { required: true, message: "采购成本单价不能为空", trigger: "blur" }
        ],
        purchaseStatus: [
          { required: true, message: "采购状态：1-待采购 2-采购中 3-已采购不能为空", trigger: "change" }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询采购申请明细列表 */
    getList() {
      this.loading = true;
      listPurchaseDetail(this.queryParams).then(response => {
        this.purchaseDetailList = response.rows;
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
        applicationId: null,
        productId: null,
        requiredPurchasePieces: null,
        requiredPurchaseWeight: null,
        purchaseCostUnitPrice: null,
        purchaseTotalAmount: null,
        supplierId: null,
        supplierName: null,
        purchaseStatus: null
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
      this.title = "添加采购申请明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getPurchaseDetail(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改采购申请明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updatePurchaseDetail(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addPurchaseDetail(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除采购申请明细编号为"' + ids + '"的数据项？').then(function() {
        return delPurchaseDetail(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/purchaseDetail/export', {
        ...this.queryParams
      }, `purchaseDetail_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
