<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="产品ID" prop="productId">
        <el-input
          v-model="queryParams.productId"
          placeholder="请输入产品ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="件数" prop="quantity">
        <el-input
          v-model="queryParams.quantity"
          placeholder="请输入件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="重量(吨)" prop="weight">
        <el-input
          v-model="queryParams.weight"
          placeholder="请输入重量(吨)"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="单价(元/吨)" prop="unitPrice">
        <el-input
          v-model="queryParams.unitPrice"
          placeholder="请输入单价(元/吨)"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="金额(元)" prop="amount">
        <el-input
          v-model="queryParams.amount"
          placeholder="请输入金额(元)"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="采购单号" prop="purchaseOrderNo">
        <el-input
          v-model="queryParams.purchaseOrderNo"
          placeholder="请输入采购单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="供应商-钢厂" prop="steelMillId">
        <el-input
          v-model="queryParams.steelMillId"
          placeholder="请输入供应商-钢厂"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本方公司" prop="deptId">
        <el-input
          v-model="queryParams.deptId"
          placeholder="请输入本方公司"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售单号" prop="salesOrderNo">
        <el-input
          v-model="queryParams.salesOrderNo"
          placeholder="请输入销售单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户id" prop="customerId">
        <el-input
          v-model="queryParams.customerId"
          placeholder="请输入客户id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="仓库ID" prop="warehouseId">
        <el-input
          v-model="queryParams.warehouseId"
          placeholder="请输入仓库ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="${comment}" prop="createdTime">
        <el-date-picker clearable
          v-model="queryParams.createdTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择${comment}">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="${comment}" prop="updatedTime">
        <el-date-picker clearable
          v-model="queryParams.updatedTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择${comment}">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="${comment}" prop="createdBy">
        <el-input
          v-model="queryParams.createdBy"
          placeholder="请输入${comment}"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="${comment}" prop="updatedBy">
        <el-input
          v-model="queryParams.updatedBy"
          placeholder="请输入${comment}"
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
          v-hasPermi="['bus:warehouseTransaction:add']"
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
          v-hasPermi="['bus:warehouseTransaction:edit']"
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
          v-hasPermi="['bus:warehouseTransaction:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:warehouseTransaction:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="warehouseTransactionList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="产品ID" align="center" prop="productId" />
      <el-table-column label="交易类型：1-入库 2-出库 " align="center" prop="transactionType" />
      <el-table-column label="来源类型：1-采购 2 退货 ，3销售出库 " align="center" prop="sourceType" />
      <el-table-column label="件数" align="center" prop="quantity" />
      <el-table-column label="重量(吨)" align="center" prop="weight" />
      <el-table-column label="单价(元/吨)" align="center" prop="unitPrice" />
      <el-table-column label="金额(元)" align="center" prop="amount" />
      <el-table-column label="采购单号" align="center" prop="purchaseOrderNo" />
      <el-table-column label="采购收票标记：0-未开票 1-已开票 " align="center" prop="purchaseInvoiceStatus" />
      <el-table-column label="供应商-钢厂" align="center" prop="steelMillId" />
      <el-table-column label="本方公司" align="center" prop="deptId" />
      <el-table-column label="销售单号" align="center" prop="salesOrderNo" />
      <el-table-column label="客户id" align="center" prop="customerId" />
      <el-table-column label="仓库ID" align="center" prop="warehouseId" />
      <el-table-column label="${comment}" align="center" prop="createdTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="${comment}" align="center" prop="updatedTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.updatedTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="${comment}" align="center" prop="createdBy" />
      <el-table-column label="${comment}" align="center" prop="updatedBy" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:warehouseTransaction:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            style="color: #f56c6c;"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:warehouseTransaction:remove']"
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

    <!-- 添加或修改库存流水对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="产品ID" prop="productId">
          <el-input v-model="form.productId" placeholder="请输入产品ID" />
        </el-form-item>
        <el-form-item label="件数" prop="quantity">
          <el-input v-model="form.quantity" placeholder="请输入件数" />
        </el-form-item>
        <el-form-item label="重量(吨)" prop="weight">
          <el-input v-model="form.weight" placeholder="请输入重量(吨)" />
        </el-form-item>
        <el-form-item label="单价(元/吨)" prop="unitPrice">
          <el-input v-model="form.unitPrice" placeholder="请输入单价(元/吨)" />
        </el-form-item>
        <el-form-item label="金额(元)" prop="amount">
          <el-input v-model="form.amount" placeholder="请输入金额(元)" />
        </el-form-item>
        <el-form-item label="采购单号" prop="purchaseOrderNo">
          <el-input v-model="form.purchaseOrderNo" placeholder="请输入采购单号" />
        </el-form-item>
        <el-form-item label="供应商-钢厂" prop="steelMillId">
          <el-input v-model="form.steelMillId" placeholder="请输入供应商-钢厂" />
        </el-form-item>
        <el-form-item label="本方公司" prop="deptId">
          <el-input v-model="form.deptId" placeholder="请输入本方公司" />
        </el-form-item>
        <el-form-item label="销售单号" prop="salesOrderNo">
          <el-input v-model="form.salesOrderNo" placeholder="请输入销售单号" />
        </el-form-item>
        <el-form-item label="客户id" prop="customerId">
          <el-input v-model="form.customerId" placeholder="请输入客户id" />
        </el-form-item>
        <el-form-item label="仓库ID" prop="warehouseId">
          <el-input v-model="form.warehouseId" placeholder="请输入仓库ID" />
        </el-form-item>
        <el-form-item label="${comment}" prop="createdTime">
          <el-date-picker clearable
            v-model="form.createdTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择${comment}">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="${comment}" prop="updatedTime">
          <el-date-picker clearable
            v-model="form.updatedTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择${comment}">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="${comment}" prop="createdBy">
          <el-input v-model="form.createdBy" placeholder="请输入${comment}" />
        </el-form-item>
        <el-form-item label="${comment}" prop="updatedBy">
          <el-input v-model="form.updatedBy" placeholder="请输入${comment}" />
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
import { listWarehouseTransaction, getWarehouseTransaction, delWarehouseTransaction, addWarehouseTransaction, updateWarehouseTransaction } from "@/api/bus/warehouseTransaction";

export default {
  name: "WarehouseTransaction",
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
      // 库存流水表格数据
      warehouseTransactionList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        productId: null,
        transactionType: null,
        sourceType: null,
        quantity: null,
        weight: null,
        unitPrice: null,
        amount: null,
        purchaseOrderNo: null,
        purchaseInvoiceStatus: null,
        steelMillId: null,
        deptId: null,
        salesOrderNo: null,
        customerId: null,
        warehouseId: null,
        createdTime: null,
        updatedTime: null,
        createdBy: null,
        updatedBy: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        productId: [
          { required: true, message: "产品ID不能为空", trigger: "blur" }
        ],
        transactionType: [
          { required: true, message: "交易类型：1-入库 2-出库 不能为空", trigger: "change" }
        ],
        sourceType: [
          { required: true, message: "来源类型：1-采购 2 退货 ，3销售出库 不能为空", trigger: "change" }
        ],
        quantity: [
          { required: true, message: "件数不能为空", trigger: "blur" }
        ],
        weight: [
          { required: true, message: "重量(吨)不能为空", trigger: "blur" }
        ],
        purchaseInvoiceStatus: [
          { required: true, message: "采购收票标记：0-未开票 1-已开票 不能为空", trigger: "change" }
        ],
        warehouseId: [
          { required: true, message: "仓库ID不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询库存流水列表 */
    getList() {
      this.loading = true;
      listWarehouseTransaction(this.queryParams).then(response => {
        this.warehouseTransactionList = response.rows;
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
        productId: null,
        transactionType: null,
        sourceType: null,
        quantity: null,
        weight: null,
        unitPrice: null,
        amount: null,
        purchaseOrderNo: null,
        purchaseInvoiceStatus: null,
        steelMillId: null,
        deptId: null,
        salesOrderNo: null,
        customerId: null,
        warehouseId: null,
        createdTime: null,
        updatedTime: null,
        createdBy: null,
        updatedBy: null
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
      this.title = "添加库存流水";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getWarehouseTransaction(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改库存流水";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateWarehouseTransaction(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addWarehouseTransaction(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除库存流水编号为"' + ids + '"的数据项？').then(function() {
        return delWarehouseTransaction(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/warehouseTransaction/export', {
        ...this.queryParams
      }, `warehouseTransaction_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
