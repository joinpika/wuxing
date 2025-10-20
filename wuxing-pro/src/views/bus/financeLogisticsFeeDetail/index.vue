<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="物流待结算主单ID" prop="logisticsFeeId">
        <el-input
          v-model="queryParams.logisticsFeeId"
          placeholder="请输入物流待结算主单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算单明细表ID" prop="salesSettleDetailId">
        <el-input
          v-model="queryParams.salesSettleDetailId"
          placeholder="请输入结算单明细表ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品品种" prop="productId">
        <el-input
          v-model="queryParams.productId"
          placeholder="请输入产品品种"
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
      <el-form-item label="数量" prop="quantity">
        <el-input
          v-model="queryParams.quantity"
          placeholder="请输入数量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="重量/T" prop="weight">
        <el-input
          v-model="queryParams.weight"
          placeholder="请输入重量/T"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="运费单价" prop="freightUnitPrice">
        <el-input
          v-model="queryParams.freightUnitPrice"
          placeholder="请输入运费单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="运费金额" prop="freightAmount">
        <el-input
          v-model="queryParams.freightAmount"
          placeholder="请输入运费金额"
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
          v-hasPermi="['bus:financeLogisticsFeeDetail:add']"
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
          v-hasPermi="['bus:financeLogisticsFeeDetail:edit']"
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
          v-hasPermi="['bus:financeLogisticsFeeDetail:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:financeLogisticsFeeDetail:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="financeLogisticsFeeDetailList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="物流待结算主单ID" align="center" prop="logisticsFeeId" />
      <el-table-column label="结算单明细表ID" align="center" prop="salesSettleDetailId" />
      <el-table-column label="产品品种" align="center" prop="productId" />
      <el-table-column label="合同材质,销售明细里" align="center" prop="contractMaterial" />
      <el-table-column label="钢厂" align="center" prop="steelMill" />
      <el-table-column label="仓库" align="center" prop="warehouseId" />
      <el-table-column label="仓库" align="center" prop="warehouse" />
      <el-table-column label="数量" align="center" prop="quantity" />
      <el-table-column label="重量/T" align="center" prop="weight" />
      <el-table-column label="运费单价" align="center" prop="freightUnitPrice" />
      <el-table-column label="运费金额" align="center" prop="freightAmount" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:financeLogisticsFeeDetail:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:financeLogisticsFeeDetail:remove']"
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

    <!-- 添加或修改物流待结算明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="物流待结算主单ID" prop="logisticsFeeId">
          <el-input v-model="form.logisticsFeeId" placeholder="请输入物流待结算主单ID" />
        </el-form-item>
        <el-form-item label="结算单明细表ID" prop="salesSettleDetailId">
          <el-input v-model="form.salesSettleDetailId" placeholder="请输入结算单明细表ID" />
        </el-form-item>
        <el-form-item label="产品品种" prop="productId">
          <el-input v-model="form.productId" placeholder="请输入产品品种" />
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
        <el-form-item label="数量" prop="quantity">
          <el-input v-model="form.quantity" placeholder="请输入数量" />
        </el-form-item>
        <el-form-item label="重量/T" prop="weight">
          <el-input v-model="form.weight" placeholder="请输入重量/T" />
        </el-form-item>
        <el-form-item label="运费单价" prop="freightUnitPrice">
          <el-input v-model="form.freightUnitPrice" placeholder="请输入运费单价" />
        </el-form-item>
        <el-form-item label="运费金额" prop="freightAmount">
          <el-input v-model="form.freightAmount" placeholder="请输入运费金额" />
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
import { listFinanceLogisticsFeeDetail, getFinanceLogisticsFeeDetail, delFinanceLogisticsFeeDetail, addFinanceLogisticsFeeDetail, updateFinanceLogisticsFeeDetail } from "@/api/bus/financeLogisticsFeeDetail";

export default {
  name: "FinanceLogisticsFeeDetail",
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
      // 物流待结算明细表格数据
      financeLogisticsFeeDetailList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        logisticsFeeId: null,
        salesSettleDetailId: null,
        productId: null,
        contractMaterial: null,
        steelMill: null,
        warehouseId: null,
        warehouse: null,
        quantity: null,
        weight: null,
        freightUnitPrice: null,
        freightAmount: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        logisticsFeeId: [
          { required: true, message: "物流待结算主单ID不能为空", trigger: "blur" }
        ],
        salesSettleDetailId: [
          { required: true, message: "结算单明细表ID不能为空", trigger: "blur" }
        ],
        productId: [
          { required: true, message: "产品品种不能为空", trigger: "blur" }
        ],
        quantity: [
          { required: true, message: "数量不能为空", trigger: "blur" }
        ],
        weight: [
          { required: true, message: "重量/T不能为空", trigger: "blur" }
        ],
        freightUnitPrice: [
          { required: true, message: "运费单价不能为空", trigger: "blur" }
        ],
        freightAmount: [
          { required: true, message: "运费金额不能为空", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询物流待结算明细列表 */
    getList() {
      this.loading = true;
      listFinanceLogisticsFeeDetail(this.queryParams).then(response => {
        this.financeLogisticsFeeDetailList = response.rows;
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
        logisticsFeeId: null,
        salesSettleDetailId: null,
        productId: null,
        contractMaterial: null,
        steelMill: null,
        warehouseId: null,
        warehouse: null,
        quantity: null,
        weight: null,
        freightUnitPrice: null,
        freightAmount: null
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
      this.title = "添加物流待结算明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getFinanceLogisticsFeeDetail(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改物流待结算明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateFinanceLogisticsFeeDetail(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addFinanceLogisticsFeeDetail(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除物流待结算明细编号为"' + ids + '"的数据项？').then(function() {
        return delFinanceLogisticsFeeDetail(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/financeLogisticsFeeDetail/export', {
        ...this.queryParams
      }, `financeLogisticsFeeDetail_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
