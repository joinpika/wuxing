<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="开票单ID" prop="invoiceId">
        <el-input
          v-model="queryParams.invoiceId"
          placeholder="请输入开票单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算单ID" prop="settleId">
        <el-input
          v-model="queryParams.settleId"
          placeholder="请输入结算单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算单编号" prop="settleNo">
        <el-input
          v-model="queryParams.settleNo"
          placeholder="请输入结算单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算时间" prop="settleDate">
        <el-date-picker clearable
          v-model="queryParams.settleDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择结算时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="项目ID" prop="projectId">
        <el-input
          v-model="queryParams.projectId"
          placeholder="请输入项目ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="queryParams.projectName"
          placeholder="请输入项目名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单ID" prop="orderId">
        <el-input
          v-model="queryParams.orderId"
          placeholder="请输入订单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单编号" prop="orderNo">
        <el-input
          v-model="queryParams.orderNo"
          placeholder="请输入订单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品id" prop="productId">
        <el-input
          v-model="queryParams.productId"
          placeholder="请输入产品id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="品种" prop="productCategory">
        <el-input
          v-model="queryParams.productCategory"
          placeholder="请输入品种"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="库存材质" prop="inventoryMaterial">
        <el-input
          v-model="queryParams.inventoryMaterial"
          placeholder="请输入库存材质"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="合同材质" prop="contractMaterial">
        <el-input
          v-model="queryParams.contractMaterial"
          placeholder="请输入合同材质"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="规格" prop="specification">
        <el-input
          v-model="queryParams.specification"
          placeholder="请输入规格"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="米数" prop="length">
        <el-input
          v-model="queryParams.length"
          placeholder="请输入米数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="钢厂" prop="steelMill">
        <el-input
          v-model="queryParams.steelMill"
          placeholder="请输入钢厂"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="仓库id" prop="warehouseId">
        <el-input
          v-model="queryParams.warehouseId"
          placeholder="请输入仓库id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="仓库" prop="warehouseName">
        <el-input
          v-model="queryParams.warehouseName"
          placeholder="请输入仓库"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算件数" prop="settleQuantity">
        <el-input
          v-model="queryParams.settleQuantity"
          placeholder="请输入结算件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算重量/T" prop="settleWeight">
        <el-input
          v-model="queryParams.settleWeight"
          placeholder="请输入结算重量/T"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本次开票单价" prop="invoiceUnitPrice">
        <el-input
          v-model="queryParams.invoiceUnitPrice"
          placeholder="请输入本次开票单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开票金额" prop="invoiceTotalAmount">
        <el-input
          v-model="queryParams.invoiceTotalAmount"
          placeholder="请输入开票金额"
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
          v-hasPermi="['bus:salesInvoiceProduct:add']"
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
          v-hasPermi="['bus:salesInvoiceProduct:edit']"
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
          v-hasPermi="['bus:salesInvoiceProduct:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesInvoiceProduct:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesInvoiceProductList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="开票单ID" align="center" prop="invoiceId" />
      <el-table-column label="结算单ID" align="center" prop="settleId" />
      <el-table-column label="结算单编号" align="center" prop="settleNo" />
      <el-table-column label="结算时间" align="center" prop="settleDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.settleDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="项目ID" align="center" prop="projectId" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="订单ID" align="center" prop="orderId" />
      <el-table-column label="订单编号" align="center" prop="orderNo" />
      <el-table-column label="产品id" align="center" prop="productId" />
      <el-table-column label="品种" align="center" prop="productCategory" />
      <el-table-column label="库存材质" align="center" prop="inventoryMaterial" />
      <el-table-column label="合同材质" align="center" prop="contractMaterial" />
      <el-table-column label="规格" align="center" prop="specification" />
      <el-table-column label="米数" align="center" prop="length" />
      <el-table-column label="钢厂" align="center" prop="steelMill" />
      <el-table-column label="仓库id" align="center" prop="warehouseId" />
      <el-table-column label="仓库" align="center" prop="warehouseName" />
      <el-table-column label="结算件数" align="center" prop="settleQuantity" />
      <el-table-column label="结算重量/T" align="center" prop="settleWeight" />
      <el-table-column label="本次开票单价" align="center" prop="invoiceUnitPrice" />
      <el-table-column label="开票金额" align="center" prop="invoiceTotalAmount" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:salesInvoiceProduct:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesInvoiceProduct:remove']"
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

    <!-- 添加或修改产品开票明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="开票单ID" prop="invoiceId">
          <el-input v-model="form.invoiceId" placeholder="请输入开票单ID" />
        </el-form-item>
        <el-form-item label="结算单ID" prop="settleId">
          <el-input v-model="form.settleId" placeholder="请输入结算单ID" />
        </el-form-item>
        <el-form-item label="结算单编号" prop="settleNo">
          <el-input v-model="form.settleNo" placeholder="请输入结算单编号" />
        </el-form-item>
        <el-form-item label="结算时间" prop="settleDate">
          <el-date-picker clearable
            v-model="form.settleDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择结算时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="项目ID" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目ID" />
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="订单ID" prop="orderId">
          <el-input v-model="form.orderId" placeholder="请输入订单ID" />
        </el-form-item>
        <el-form-item label="订单编号" prop="orderNo">
          <el-input v-model="form.orderNo" placeholder="请输入订单编号" />
        </el-form-item>
        <el-form-item label="产品id" prop="productId">
          <el-input v-model="form.productId" placeholder="请输入产品id" />
        </el-form-item>
        <el-form-item label="品种" prop="productCategory">
          <el-input v-model="form.productCategory" placeholder="请输入品种" />
        </el-form-item>
        <el-form-item label="库存材质" prop="inventoryMaterial">
          <el-input v-model="form.inventoryMaterial" placeholder="请输入库存材质" />
        </el-form-item>
        <el-form-item label="合同材质" prop="contractMaterial">
          <el-input v-model="form.contractMaterial" placeholder="请输入合同材质" />
        </el-form-item>
        <el-form-item label="规格" prop="specification">
          <el-input v-model="form.specification" placeholder="请输入规格" />
        </el-form-item>
        <el-form-item label="米数" prop="length">
          <el-input v-model="form.length" placeholder="请输入米数" />
        </el-form-item>
        <el-form-item label="钢厂" prop="steelMill">
          <el-input v-model="form.steelMill" placeholder="请输入钢厂" />
        </el-form-item>
        <el-form-item label="仓库id" prop="warehouseId">
          <el-input v-model="form.warehouseId" placeholder="请输入仓库id" />
        </el-form-item>
        <el-form-item label="仓库" prop="warehouseName">
          <el-input v-model="form.warehouseName" placeholder="请输入仓库" />
        </el-form-item>
        <el-form-item label="结算件数" prop="settleQuantity">
          <el-input v-model="form.settleQuantity" placeholder="请输入结算件数" />
        </el-form-item>
        <el-form-item label="结算重量/T" prop="settleWeight">
          <el-input v-model="form.settleWeight" placeholder="请输入结算重量/T" />
        </el-form-item>
        <el-form-item label="本次开票单价" prop="invoiceUnitPrice">
          <el-input v-model="form.invoiceUnitPrice" placeholder="请输入本次开票单价" />
        </el-form-item>
        <el-form-item label="开票金额" prop="invoiceTotalAmount">
          <el-input v-model="form.invoiceTotalAmount" placeholder="请输入开票金额" />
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
import { listSalesInvoiceProduct, getSalesInvoiceProduct, delSalesInvoiceProduct, addSalesInvoiceProduct, updateSalesInvoiceProduct } from "@/api/bus/salesInvoiceProduct";

export default {
  name: "SalesInvoiceProduct",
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
      // 产品开票明细表格数据
      salesInvoiceProductList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        invoiceId: null,
        settleId: null,
        settleNo: null,
        settleDate: null,
        projectId: null,
        projectName: null,
        orderId: null,
        orderNo: null,
        productId: null,
        productCategory: null,
        inventoryMaterial: null,
        contractMaterial: null,
        specification: null,
        length: null,
        steelMill: null,
        warehouseId: null,
        warehouseName: null,
        settleQuantity: null,
        settleWeight: null,
        invoiceUnitPrice: null,
        invoiceTotalAmount: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        invoiceId: [
          { required: true, message: "开票单ID不能为空", trigger: "blur" }
        ],
        settleId: [
          { required: true, message: "结算单ID不能为空", trigger: "blur" }
        ],
        settleNo: [
          { required: true, message: "结算单编号不能为空", trigger: "blur" }
        ],
        settleDate: [
          { required: true, message: "结算时间不能为空", trigger: "blur" }
        ],
        projectId: [
          { required: true, message: "项目ID不能为空", trigger: "blur" }
        ],
        projectName: [
          { required: true, message: "项目名称不能为空", trigger: "blur" }
        ],
        orderId: [
          { required: true, message: "订单ID不能为空", trigger: "blur" }
        ],
        orderNo: [
          { required: true, message: "订单编号不能为空", trigger: "blur" }
        ],
        productId: [
          { required: true, message: "产品id不能为空", trigger: "blur" }
        ],
        productCategory: [
          { required: true, message: "品种不能为空", trigger: "blur" }
        ],
        inventoryMaterial: [
          { required: true, message: "库存材质不能为空", trigger: "blur" }
        ],
        specification: [
          { required: true, message: "规格不能为空", trigger: "blur" }
        ],
        length: [
          { required: true, message: "米数不能为空", trigger: "blur" }
        ],
        steelMill: [
          { required: true, message: "钢厂不能为空", trigger: "blur" }
        ],
        warehouseId: [
          { required: true, message: "仓库id不能为空", trigger: "blur" }
        ],
        warehouseName: [
          { required: true, message: "仓库不能为空", trigger: "blur" }
        ],
        settleQuantity: [
          { required: true, message: "结算件数不能为空", trigger: "blur" }
        ],
        settleWeight: [
          { required: true, message: "结算重量/T不能为空", trigger: "blur" }
        ],
        invoiceUnitPrice: [
          { required: true, message: "本次开票单价不能为空", trigger: "blur" }
        ],
        invoiceTotalAmount: [
          { required: true, message: "开票金额不能为空", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询产品开票明细列表 */
    getList() {
      this.loading = true;
      listSalesInvoiceProduct(this.queryParams).then(response => {
        this.salesInvoiceProductList = response.rows;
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
        invoiceId: null,
        settleId: null,
        settleNo: null,
        settleDate: null,
        projectId: null,
        projectName: null,
        orderId: null,
        orderNo: null,
        productId: null,
        productCategory: null,
        inventoryMaterial: null,
        contractMaterial: null,
        specification: null,
        length: null,
        steelMill: null,
        warehouseId: null,
        warehouseName: null,
        settleQuantity: null,
        settleWeight: null,
        invoiceUnitPrice: null,
        invoiceTotalAmount: null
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
      this.title = "添加产品开票明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesInvoiceProduct(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改产品开票明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesInvoiceProduct(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesInvoiceProduct(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除产品开票明细编号为"' + ids + '"的数据项？').then(function() {
        return delSalesInvoiceProduct(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesInvoiceProduct/export', {
        ...this.queryParams
      }, `salesInvoiceProduct_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
