<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="提货单ID" prop="pickupId">
        <el-input
          v-model="queryParams.pickupId"
          placeholder="请输入提货单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发货单明细ID" prop="deliveryDetailId">
        <el-input
          v-model="queryParams.deliveryDetailId"
          placeholder="请输入发货单明细ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="车辆信息(牌照/司机名称/手机号)" prop="carInfo">
        <el-input
          v-model="queryParams.carInfo"
          placeholder="请输入车辆信息(牌照/司机名称/手机号)"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品名称" prop="productId">
        <el-input
          v-model="queryParams.productId"
          placeholder="请输入产品名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品名称" prop="productName">
        <el-input
          v-model="queryParams.productName"
          placeholder="请输入产品名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="库存材质--产品id的材质" prop="inventoryMaterial">
        <el-input
          v-model="queryParams.inventoryMaterial"
          placeholder="请输入库存材质--产品id的材质"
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
      <el-form-item label="钢厂" prop="steelMill">
        <el-input
          v-model="queryParams.steelMill"
          placeholder="请输入钢厂"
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
      <el-form-item label="提单件数" prop="pickupQuantity">
        <el-input
          v-model="queryParams.pickupQuantity"
          placeholder="请输入提单件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="提单件重" prop="pieceWeight">
        <el-input
          v-model="queryParams.pieceWeight"
          placeholder="请输入提单件重"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单总重量/T --?是发货单的，还是订单的，有什么实际意义？" prop="totalOrderWeight">
        <el-input
          v-model="queryParams.totalOrderWeight"
          placeholder="请输入订单总重量/T --?是发货单的，还是订单的，有什么实际意义？"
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
          v-hasPermi="['bus:salesPickupDetail:add']"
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
          v-hasPermi="['bus:salesPickupDetail:edit']"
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
          v-hasPermi="['bus:salesPickupDetail:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesPickupDetail:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesPickupDetailList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="提货单ID" align="center" prop="pickupId" />
      <el-table-column label="发货单明细ID" align="center" prop="deliveryDetailId" />
      <el-table-column label="车辆信息(牌照/司机名称/手机号)" align="center" prop="carInfo" />
      <el-table-column label="产品名称" align="center" prop="productId" />
      <el-table-column label="产品名称" align="center" prop="productName" />
      <el-table-column label="库存材质--产品id的材质" align="center" prop="inventoryMaterial" />
      <el-table-column label="合同材质" align="center" prop="contractMaterial" />
      <el-table-column label="规格" align="center" prop="specification" />
      <el-table-column label="钢厂" align="center" prop="steelMill" />
      <el-table-column label="仓库" align="center" prop="warehouse" />
      <el-table-column label="提单件数" align="center" prop="pickupQuantity" />
      <el-table-column label="提单件重" align="center" prop="pieceWeight" />
      <el-table-column label="订单总重量/T --?是发货单的，还是订单的，有什么实际意义？" align="center" prop="totalOrderWeight" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:salesPickupDetail:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            style="color: #f56c6c;"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesPickupDetail:remove']"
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

    <!-- 添加或修改提货明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="提货单ID" prop="pickupId">
          <el-input v-model="form.pickupId" placeholder="请输入提货单ID" />
        </el-form-item>
        <el-form-item label="发货单明细ID" prop="deliveryDetailId">
          <el-input v-model="form.deliveryDetailId" placeholder="请输入发货单明细ID" />
        </el-form-item>
        <el-form-item label="车辆信息(牌照/司机名称/手机号)" prop="carInfo">
          <el-input v-model="form.carInfo" placeholder="请输入车辆信息(牌照/司机名称/手机号)" />
        </el-form-item>
        <el-form-item label="产品名称" prop="productId">
          <el-input v-model="form.productId" placeholder="请输入产品名称" />
        </el-form-item>
        <el-form-item label="产品名称" prop="productName">
          <el-input v-model="form.productName" placeholder="请输入产品名称" />
        </el-form-item>
        <el-form-item label="库存材质--产品id的材质" prop="inventoryMaterial">
          <el-input v-model="form.inventoryMaterial" placeholder="请输入库存材质--产品id的材质" />
        </el-form-item>
        <el-form-item label="合同材质" prop="contractMaterial">
          <el-input v-model="form.contractMaterial" placeholder="请输入合同材质" />
        </el-form-item>
        <el-form-item label="规格" prop="specification">
          <el-input v-model="form.specification" placeholder="请输入规格" />
        </el-form-item>
        <el-form-item label="钢厂" prop="steelMill">
          <el-input v-model="form.steelMill" placeholder="请输入钢厂" />
        </el-form-item>
        <el-form-item label="仓库" prop="warehouse">
          <el-input v-model="form.warehouse" placeholder="请输入仓库" />
        </el-form-item>
        <el-form-item label="提单件数" prop="pickupQuantity">
          <el-input v-model="form.pickupQuantity" placeholder="请输入提单件数" />
        </el-form-item>
        <el-form-item label="提单件重" prop="pieceWeight">
          <el-input v-model="form.pieceWeight" placeholder="请输入提单件重" />
        </el-form-item>
        <el-form-item label="订单总重量/T --?是发货单的，还是订单的，有什么实际意义？" prop="totalOrderWeight">
          <el-input v-model="form.totalOrderWeight" placeholder="请输入订单总重量/T --?是发货单的，还是订单的，有什么实际意义？" />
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
import { listSalesPickupDetail, getSalesPickupDetail, delSalesPickupDetail, addSalesPickupDetail, updateSalesPickupDetail } from "@/api/bus/salesPickupDetail";

export default {
  name: "SalesPickupDetail",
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
      // 提货明细表格数据
      salesPickupDetailList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        pickupId: null,
        deliveryDetailId: null,
        carInfo: null,
        productId: null,
        productName: null,
        inventoryMaterial: null,
        contractMaterial: null,
        specification: null,
        steelMill: null,
        warehouse: null,
        pickupQuantity: null,
        pieceWeight: null,
        totalOrderWeight: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        pickupId: [
          { required: true, message: "提货单ID不能为空", trigger: "blur" }
        ],
        deliveryDetailId: [
          { required: true, message: "发货单明细ID不能为空", trigger: "blur" }
        ],
        productId: [
          { required: true, message: "产品名称不能为空", trigger: "blur" }
        ],
        productName: [
          { required: true, message: "产品名称不能为空", trigger: "blur" }
        ],
        inventoryMaterial: [
          { required: true, message: "库存材质--产品id的材质不能为空", trigger: "blur" }
        ],
        specification: [
          { required: true, message: "规格不能为空", trigger: "blur" }
        ],
        pieceWeight: [
          { required: false, message: '请输入件重', trigger: 'blur' },
          { pattern: /^-?\d+\.\d{3}$/, message: '件重必须保留三位小数', trigger: 'blur' }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询提货明细列表 */
    getList() {
      this.loading = true;
      listSalesPickupDetail(this.queryParams).then(response => {
        this.salesPickupDetailList = response.rows;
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
        pickupId: null,
        deliveryDetailId: null,
        carInfo: null,
        productId: null,
        productName: null,
        inventoryMaterial: null,
        contractMaterial: null,
        specification: null,
        steelMill: null,
        warehouse: null,
        pickupQuantity: null,
        pieceWeight: null,
        totalOrderWeight: null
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
      this.title = "添加提货明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesPickupDetail(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改提货明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesPickupDetail(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesPickupDetail(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除提货明细编号为"' + ids + '"的数据项？').then(function() {
        return delSalesPickupDetail(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesPickupDetail/export', {
        ...this.queryParams
      }, `salesPickupDetail_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
