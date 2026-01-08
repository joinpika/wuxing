<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="订单ID" prop="salesOrderId">
        <el-input
          v-model="queryParams.salesOrderId"
          placeholder="请输入订单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品id- 产品和钢厂有什么关联" prop="productId">
        <el-input
          v-model="queryParams.productId"
          placeholder="请输入产品id- 产品和钢厂有什么关联"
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
      <el-form-item label="仓库" prop="warehouse">
        <el-input
          v-model="queryParams.warehouse"
          placeholder="请输入仓库"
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
      <el-form-item label="库存可用件数" prop="availableQuantity">
        <el-input
          v-model="queryParams.availableQuantity"
          placeholder="请输入库存可用件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="库存可用重量" prop="availableWeight">
        <el-input
          v-model="queryParams.availableWeight"
          placeholder="请输入库存可用重量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单件数" prop="quantity">
        <el-input
          v-model="queryParams.quantity"
          placeholder="请输入订单件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单重量" prop="weight">
        <el-input
          v-model="queryParams.weight"
          placeholder="请输入订单重量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="已发货件数" prop="deliveryedQuantity">
        <el-input
          v-model="queryParams.deliveryedQuantity"
          placeholder="请输入已发货件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="已发货重量" prop="deliveryedWeight">
        <el-input
          v-model="queryParams.deliveryedWeight"
          placeholder="请输入已发货重量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售参考单价" prop="salesReferencePrice">
        <el-input
          v-model="queryParams.salesReferencePrice"
          placeholder="请输入销售参考单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售单价" prop="salesUnitPrice">
        <el-input
          v-model="queryParams.salesUnitPrice"
          placeholder="请输入销售单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="金额" prop="amount">
        <el-input
          v-model="queryParams.amount"
          placeholder="请输入金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="库存来源：1-自有库存 2-钢厂库存" prop="inventorySource">
        <el-input
          v-model="queryParams.inventorySource"
          placeholder="请输入库存来源：1-自有库存 2-钢厂库存"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="库存记录ID" prop="inventoryId">
        <el-input
          v-model="queryParams.inventoryId"
          placeholder="请输入库存记录ID"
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
          v-hasPermi="['bus:salesOrderItem:add']"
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
          v-hasPermi="['bus:salesOrderItem:edit']"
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
          v-hasPermi="['bus:salesOrderItem:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesOrderItem:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesOrderItemList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="订单ID" align="center" prop="salesOrderId" />
      <el-table-column label="产品id- 产品和钢厂有什么关联" align="center" prop="productId" />
      <el-table-column label="钢厂" align="center" prop="steelMill" />
      <el-table-column label="仓库id" align="center" prop="warehouseId" />
      <el-table-column label="仓库" align="center" prop="warehouse" />
      <el-table-column label="库存材质" align="center" prop="inventoryMaterial" />
      <el-table-column label="合同材质" align="center" prop="contractMaterial" />
      <el-table-column label="库存可用件数" align="center" prop="availableQuantity" />
      <el-table-column label="库存可用重量" align="center" prop="availableWeight" />
      <el-table-column label="订单件数" align="center" prop="quantity" />
      <el-table-column label="订单重量" align="center" prop="weight" />
      <el-table-column label="已发货件数" align="center" prop="deliveryedQuantity" />
      <el-table-column label="已发货重量" align="center" prop="deliveryedWeight" />
      <el-table-column label="发货状态：0-待发货 1-发货中 2-已完成" align="center" prop="deliveryStatus" />
      <el-table-column label="销售参考单价" align="center" prop="salesReferencePrice" />
      <el-table-column label="销售单价" align="center" prop="salesUnitPrice" />
      <el-table-column label="金额" align="center" prop="amount" />
      <el-table-column label="库存来源：1-自有库存 2-钢厂库存" align="center" prop="inventorySource" />
      <el-table-column label="库存记录ID" align="center" prop="inventoryId" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:salesOrderItem:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            style="color: #f56c6c;"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesOrderItem:remove']"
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

    <!-- 添加或修改销售订单明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="订单ID" prop="salesOrderId">
          <el-input v-model="form.salesOrderId" placeholder="请输入订单ID" />
        </el-form-item>
        <el-form-item label="产品id- 产品和钢厂有什么关联" prop="productId">
          <el-input v-model="form.productId" placeholder="请输入产品id- 产品和钢厂有什么关联" />
        </el-form-item>
        <el-form-item label="钢厂" prop="steelMill">
          <el-input v-model="form.steelMill" placeholder="请输入钢厂" />
        </el-form-item>
        <el-form-item label="仓库id" prop="warehouseId">
          <el-input v-model="form.warehouseId" placeholder="请输入仓库id" />
        </el-form-item>
        <el-form-item label="仓库" prop="warehouse">
          <el-input v-model="form.warehouse" placeholder="请输入仓库" />
        </el-form-item>
        <el-form-item label="库存材质" prop="inventoryMaterial">
          <el-input v-model="form.inventoryMaterial" placeholder="请输入库存材质" />
        </el-form-item>
        <el-form-item label="合同材质" prop="contractMaterial">
          <el-input v-model="form.contractMaterial" placeholder="请输入合同材质" />
        </el-form-item>
        <el-form-item label="库存可用件数" prop="availableQuantity">
          <el-input v-model="form.availableQuantity" placeholder="请输入库存可用件数" />
        </el-form-item>
        <el-form-item label="库存可用重量" prop="availableWeight">
          <el-input v-model="form.availableWeight" placeholder="请输入库存可用重量" />
        </el-form-item>
        <el-form-item label="订单件数" prop="quantity">
          <el-input v-model="form.quantity" placeholder="请输入订单件数" />
        </el-form-item>
        <el-form-item label="订单重量" prop="weight">
          <el-input v-model="form.weight" placeholder="请输入订单重量" />
        </el-form-item>
        <el-form-item label="已发货件数" prop="deliveryedQuantity">
          <el-input v-model="form.deliveryedQuantity" placeholder="请输入已发货件数" />
        </el-form-item>
        <el-form-item label="已发货重量" prop="deliveryedWeight">
          <el-input v-model="form.deliveryedWeight" placeholder="请输入已发货重量" />
        </el-form-item>
        <el-form-item label="销售参考单价" prop="salesReferencePrice">
          <el-input v-model="form.salesReferencePrice" placeholder="请输入销售参考单价" />
        </el-form-item>
        <el-form-item label="销售单价" prop="salesUnitPrice">
          <el-input v-model="form.salesUnitPrice" placeholder="请输入销售单价" />
        </el-form-item>
        <el-form-item label="金额" prop="amount">
          <el-input v-model="form.amount" placeholder="请输入金额" />
        </el-form-item>
        <el-form-item label="库存来源：1-自有库存 2-钢厂库存" prop="inventorySource">
          <el-input v-model="form.inventorySource" placeholder="请输入库存来源：1-自有库存 2-钢厂库存" />
        </el-form-item>
        <el-form-item label="库存记录ID" prop="inventoryId">
          <el-input v-model="form.inventoryId" placeholder="请输入库存记录ID" />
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
import { listSalesOrderItem, getSalesOrderItem, delSalesOrderItem, addSalesOrderItem, updateSalesOrderItem } from "@/api/bus/salesOrderItem";

export default {
  name: "SalesOrderItem",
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
      // 销售订单明细表格数据
      salesOrderItemList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        salesOrderId: null,
        productId: null,
        steelMill: null,
        warehouseId: null,
        warehouse: null,
        inventoryMaterial: null,
        contractMaterial: null,
        availableQuantity: null,
        availableWeight: null,
        quantity: null,
        weight: null,
        deliveryedQuantity: null,
        deliveryedWeight: null,
        deliveryStatus: null,
        salesReferencePrice: null,
        salesUnitPrice: null,
        amount: null,
        inventorySource: null,
        inventoryId: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        salesOrderId: [
          { required: true, message: "订单ID不能为空", trigger: "blur" }
        ],
        productId: [
          { required: true, message: "产品id- 产品和钢厂有什么关联不能为空", trigger: "blur" }
        ],
        inventoryMaterial: [
          { required: true, message: "库存材质不能为空", trigger: "blur" }
        ],
        quantity: [
          { required: true, message: "订单件数不能为空", trigger: "blur" }
        ],
        weight: [
          { required: true, message: "订单重量不能为空", trigger: "blur" }
        ],
        salesUnitPrice: [
          { required: true, message: "销售单价不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询销售订单明细列表 */
    getList() {
      this.loading = true;
      listSalesOrderItem(this.queryParams).then(response => {
        this.salesOrderItemList = response.rows;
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
        salesOrderId: null,
        productId: null,
        steelMill: null,
        warehouseId: null,
        warehouse: null,
        inventoryMaterial: null,
        contractMaterial: null,
        availableQuantity: null,
        availableWeight: null,
        quantity: null,
        weight: null,
        deliveryedQuantity: null,
        deliveryedWeight: null,
        deliveryStatus: null,
        salesReferencePrice: null,
        salesUnitPrice: null,
        amount: null,
        inventorySource: null,
        inventoryId: null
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
      this.title = "添加销售订单明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesOrderItem(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改销售订单明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesOrderItem(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesOrderItem(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除销售订单明细编号为"' + ids + '"的数据项？').then(function() {
        return delSalesOrderItem(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesOrderItem/export', {
        ...this.queryParams
      }, `salesOrderItem_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
