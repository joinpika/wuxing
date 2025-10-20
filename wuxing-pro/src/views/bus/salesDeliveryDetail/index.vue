<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="发货单ID" prop="deliveryId">
        <el-input
          v-model="queryParams.deliveryId"
          placeholder="请输入发货单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单id，结算时使用" prop="salesOrderId">
        <el-input
          v-model="queryParams.salesOrderId"
          placeholder="请输入订单id，结算时使用"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售单价，结算时使用" prop="salesUnitPrice">
        <el-input
          v-model="queryParams.salesUnitPrice"
          placeholder="请输入销售单价，结算时使用"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单明细id，与订单明细中的id进行关联" prop="salesOrderItemId">
        <el-input
          v-model="queryParams.salesOrderItemId"
          placeholder="请输入订单明细id，与订单明细中的id进行关联"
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
      <el-form-item label="合同材质,销售明细里" prop="contractMaterial">
        <el-input
          v-model="queryParams.contractMaterial"
          placeholder="请输入合同材质,销售明细里"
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
      <el-form-item label="仓库" prop="warehouseId">
        <el-input
          v-model="queryParams.warehouseId"
          placeholder="请输入仓库"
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
      <el-form-item label="订单件数" prop="orderQuantity">
        <el-input
          v-model="queryParams.orderQuantity"
          placeholder="请输入订单件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单重量" prop="orderWeight">
        <el-input
          v-model="queryParams.orderWeight"
          placeholder="请输入订单重量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单当前已发件数" prop="orderDeliveryQuantity">
        <el-input
          v-model="queryParams.orderDeliveryQuantity"
          placeholder="请输入订单当前已发件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单当前已发重量" prop="orderDeliveryWeight">
        <el-input
          v-model="queryParams.orderDeliveryWeight"
          placeholder="请输入订单当前已发重量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发货件数" prop="deliveryQuantity">
        <el-input
          v-model="queryParams.deliveryQuantity"
          placeholder="请输入发货件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发货重量" prop="deliveryWeight">
        <el-input
          v-model="queryParams.deliveryWeight"
          placeholder="请输入发货重量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="已提货件数" prop="pickedQuantity">
        <el-input
          v-model="queryParams.pickedQuantity"
          placeholder="请输入已提货件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="已提货重量" prop="pickedWeight">
        <el-input
          v-model="queryParams.pickedWeight"
          placeholder="请输入已提货重量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="已结算件数" prop="settledQuantity">
        <el-input
          v-model="queryParams.settledQuantity"
          placeholder="请输入已结算件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="已结算重量" prop="settledWeight">
        <el-input
          v-model="queryParams.settledWeight"
          placeholder="请输入已结算重量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算运费单价" prop="freightUnitPrice">
        <el-input
          v-model="queryParams.freightUnitPrice"
          placeholder="请输入结算运费单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算运费总价" prop="freightTotal">
        <el-input
          v-model="queryParams.freightTotal"
          placeholder="请输入结算运费总价"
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
          v-hasPermi="['bus:salesDeliveryDetail:add']"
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
          v-hasPermi="['bus:salesDeliveryDetail:edit']"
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
          v-hasPermi="['bus:salesDeliveryDetail:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesDeliveryDetail:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesDeliveryDetailList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="发货单ID" align="center" prop="deliveryId" />
      <el-table-column label="订单id，结算时使用" align="center" prop="salesOrderId" />
      <el-table-column label="销售单价，结算时使用" align="center" prop="salesUnitPrice" />
      <el-table-column label="订单明细id，与订单明细中的id进行关联" align="center" prop="salesOrderItemId" />
      <el-table-column label="产品id- 产品和钢厂有什么关联" align="center" prop="productId" />
      <el-table-column label="合同材质,销售明细里" align="center" prop="contractMaterial" />
      <el-table-column label="钢厂" align="center" prop="steelMill" />
      <el-table-column label="仓库" align="center" prop="warehouseId" />
      <el-table-column label="仓库" align="center" prop="warehouse" />
      <el-table-column label="订单件数" align="center" prop="orderQuantity" />
      <el-table-column label="订单重量" align="center" prop="orderWeight" />
      <el-table-column label="订单当前已发件数" align="center" prop="orderDeliveryQuantity" />
      <el-table-column label="订单当前已发重量" align="center" prop="orderDeliveryWeight" />
      <el-table-column label="发货件数" align="center" prop="deliveryQuantity" />
      <el-table-column label="发货重量" align="center" prop="deliveryWeight" />
      <el-table-column label="已提货件数" align="center" prop="pickedQuantity" />
      <el-table-column label="已提货重量" align="center" prop="pickedWeight" />
      <el-table-column label="提货状态：0-未提货 1-部分提货 2-全部提货" align="center" prop="pickStatus" />
      <el-table-column label="已结算件数" align="center" prop="settledQuantity" />
      <el-table-column label="已结算重量" align="center" prop="settledWeight" />
      <el-table-column label="结算状态：0-未结算 1-部分结算 2-全部结算" align="center" prop="settleStatus" />
      <el-table-column label="结算运费单价" align="center" prop="freightUnitPrice" />
      <el-table-column label="结算运费总价" align="center" prop="freightTotal" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:salesDeliveryDetail:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesDeliveryDetail:remove']"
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

    <!-- 添加或修改销售发货明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="发货单ID" prop="deliveryId">
          <el-input v-model="form.deliveryId" placeholder="请输入发货单ID" />
        </el-form-item>
        <el-form-item label="订单id，结算时使用" prop="salesOrderId">
          <el-input v-model="form.salesOrderId" placeholder="请输入订单id，结算时使用" />
        </el-form-item>
        <el-form-item label="销售单价，结算时使用" prop="salesUnitPrice">
          <el-input v-model="form.salesUnitPrice" placeholder="请输入销售单价，结算时使用" />
        </el-form-item>
        <el-form-item label="订单明细id，与订单明细中的id进行关联" prop="salesOrderItemId">
          <el-input v-model="form.salesOrderItemId" placeholder="请输入订单明细id，与订单明细中的id进行关联" />
        </el-form-item>
        <el-form-item label="产品id- 产品和钢厂有什么关联" prop="productId">
          <el-input v-model="form.productId" placeholder="请输入产品id- 产品和钢厂有什么关联" />
        </el-form-item>
        <el-form-item label="合同材质,销售明细里" prop="contractMaterial">
          <el-input v-model="form.contractMaterial" placeholder="请输入合同材质,销售明细里" />
        </el-form-item>
        <el-form-item label="钢厂" prop="steelMill">
          <el-input v-model="form.steelMill" placeholder="请输入钢厂" />
        </el-form-item>
        <el-form-item label="仓库" prop="warehouseId">
          <el-input v-model="form.warehouseId" placeholder="请输入仓库" />
        </el-form-item>
        <el-form-item label="仓库" prop="warehouse">
          <el-input v-model="form.warehouse" placeholder="请输入仓库" />
        </el-form-item>
        <el-form-item label="订单件数" prop="orderQuantity">
          <el-input v-model="form.orderQuantity" placeholder="请输入订单件数" />
        </el-form-item>
        <el-form-item label="订单重量" prop="orderWeight">
          <el-input v-model="form.orderWeight" placeholder="请输入订单重量" />
        </el-form-item>
        <el-form-item label="订单当前已发件数" prop="orderDeliveryQuantity">
          <el-input v-model="form.orderDeliveryQuantity" placeholder="请输入订单当前已发件数" />
        </el-form-item>
        <el-form-item label="订单当前已发重量" prop="orderDeliveryWeight">
          <el-input v-model="form.orderDeliveryWeight" placeholder="请输入订单当前已发重量" />
        </el-form-item>
        <el-form-item label="发货件数" prop="deliveryQuantity">
          <el-input v-model="form.deliveryQuantity" placeholder="请输入发货件数" />
        </el-form-item>
        <el-form-item label="发货重量" prop="deliveryWeight">
          <el-input v-model="form.deliveryWeight" placeholder="请输入发货重量" />
        </el-form-item>
        <el-form-item label="已提货件数" prop="pickedQuantity">
          <el-input v-model="form.pickedQuantity" placeholder="请输入已提货件数" />
        </el-form-item>
        <el-form-item label="已提货重量" prop="pickedWeight">
          <el-input v-model="form.pickedWeight" placeholder="请输入已提货重量" />
        </el-form-item>
        <el-form-item label="已结算件数" prop="settledQuantity">
          <el-input v-model="form.settledQuantity" placeholder="请输入已结算件数" />
        </el-form-item>
        <el-form-item label="已结算重量" prop="settledWeight">
          <el-input v-model="form.settledWeight" placeholder="请输入已结算重量" />
        </el-form-item>
        <el-form-item label="结算运费单价" prop="freightUnitPrice">
          <el-input v-model="form.freightUnitPrice" placeholder="请输入结算运费单价" />
        </el-form-item>
        <el-form-item label="结算运费总价" prop="freightTotal">
          <el-input v-model="form.freightTotal" placeholder="请输入结算运费总价" />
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
import { listSalesDeliveryDetail, getSalesDeliveryDetail, delSalesDeliveryDetail, addSalesDeliveryDetail, updateSalesDeliveryDetail } from "@/api/bus/salesDeliveryDetail";

export default {
  name: "SalesDeliveryDetail",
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
      // 销售发货明细表格数据
      salesDeliveryDetailList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        deliveryId: null,
        salesOrderId: null,
        salesUnitPrice: null,
        salesOrderItemId: null,
        productId: null,
        contractMaterial: null,
        steelMill: null,
        warehouseId: null,
        warehouse: null,
        orderQuantity: null,
        orderWeight: null,
        orderDeliveryQuantity: null,
        orderDeliveryWeight: null,
        deliveryQuantity: null,
        deliveryWeight: null,
        pickedQuantity: null,
        pickedWeight: null,
        pickStatus: null,
        settledQuantity: null,
        settledWeight: null,
        settleStatus: null,
        freightUnitPrice: null,
        freightTotal: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        deliveryId: [
          { required: true, message: "发货单ID不能为空", trigger: "blur" }
        ],
        salesOrderId: [
          { required: true, message: "订单id，结算时使用不能为空", trigger: "blur" }
        ],
        salesUnitPrice: [
          { required: true, message: "销售单价，结算时使用不能为空", trigger: "blur" }
        ],
        salesOrderItemId: [
          { required: true, message: "订单明细id，与订单明细中的id进行关联不能为空", trigger: "blur" }
        ],
        productId: [
          { required: true, message: "产品id- 产品和钢厂有什么关联不能为空", trigger: "blur" }
        ],
        deliveryQuantity: [
          { required: true, message: "发货件数不能为空", trigger: "blur" }
        ],
        deliveryWeight: [
          { required: true, message: "发货重量不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询销售发货明细列表 */
    getList() {
      this.loading = true;
      listSalesDeliveryDetail(this.queryParams).then(response => {
        this.salesDeliveryDetailList = response.rows;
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
        deliveryId: null,
        salesOrderId: null,
        salesUnitPrice: null,
        salesOrderItemId: null,
        productId: null,
        contractMaterial: null,
        steelMill: null,
        warehouseId: null,
        warehouse: null,
        orderQuantity: null,
        orderWeight: null,
        orderDeliveryQuantity: null,
        orderDeliveryWeight: null,
        deliveryQuantity: null,
        deliveryWeight: null,
        pickedQuantity: null,
        pickedWeight: null,
        pickStatus: null,
        settledQuantity: null,
        settledWeight: null,
        settleStatus: null,
        freightUnitPrice: null,
        freightTotal: null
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
      this.title = "添加销售发货明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesDeliveryDetail(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改销售发货明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesDeliveryDetail(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesDeliveryDetail(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除销售发货明细编号为"' + ids + '"的数据项？').then(function() {
        return delSalesDeliveryDetail(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesDeliveryDetail/export', {
        ...this.queryParams
      }, `salesDeliveryDetail_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
