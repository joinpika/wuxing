<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="退货单ID" prop="salesReturnId">
        <el-input
          v-model="queryParams.salesReturnId"
          placeholder="请输入退货单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算明细ID" prop="settleDetailId">
        <el-input
          v-model="queryParams.settleDetailId"
          placeholder="请输入结算明细ID"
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
      <el-form-item label="合同材质" prop="contractMaterial">
        <el-input
          v-model="queryParams.contractMaterial"
          placeholder="请输入合同材质"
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
      <el-form-item label="退货件数" prop="returnQuantity">
        <el-input
          v-model="queryParams.returnQuantity"
          placeholder="请输入退货件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="退货重量/T" prop="returnWeight">
        <el-input
          v-model="queryParams.returnWeight"
          placeholder="请输入退货重量/T"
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
          v-hasPermi="['bus:salesReturnDetail:add']"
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
          v-hasPermi="['bus:salesReturnDetail:edit']"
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
          v-hasPermi="['bus:salesReturnDetail:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesReturnDetail:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesReturnDetailList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="退货单ID" align="center" prop="salesReturnId" />
      <el-table-column label="结算明细ID" align="center" prop="settleDetailId" />
      <el-table-column label="产品id" align="center" prop="productId" />
      <el-table-column label="合同材质" align="center" prop="contractMaterial" />
      <el-table-column label="钢厂" align="center" prop="steelMill" />
      <el-table-column label="仓库" align="center" prop="warehouseId" />
      <el-table-column label="退货件数" align="center" prop="returnQuantity" />
      <el-table-column label="退货重量/T" align="center" prop="returnWeight" />
      <el-table-column label="销售单价，结算时使用" align="center" prop="salesUnitPrice" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:salesReturnDetail:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            style="color: #f56c6c;"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesReturnDetail:remove']"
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

    <!-- 添加或修改退货明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="退货单ID" prop="salesReturnId">
          <el-input v-model="form.salesReturnId" placeholder="请输入退货单ID" />
        </el-form-item>
        <el-form-item label="结算明细ID" prop="settleDetailId">
          <el-input v-model="form.settleDetailId" placeholder="请输入结算明细ID" />
        </el-form-item>
        <el-form-item label="产品id" prop="productId">
          <el-input v-model="form.productId" placeholder="请输入产品id" />
        </el-form-item>
        <el-form-item label="合同材质" prop="contractMaterial">
          <el-input v-model="form.contractMaterial" placeholder="请输入合同材质" />
        </el-form-item>
        <el-form-item label="钢厂" prop="steelMill">
          <el-input v-model="form.steelMill" placeholder="请输入钢厂" />
        </el-form-item>
        <el-form-item label="仓库" prop="warehouseId">
          <el-input v-model="form.warehouseId" placeholder="请输入仓库" />
        </el-form-item>
        <el-form-item label="退货件数" prop="returnQuantity">
          <el-input v-model="form.returnQuantity" placeholder="请输入退货件数" />
        </el-form-item>
        <el-form-item label="退货重量/T" prop="returnWeight">
          <el-input v-model="form.returnWeight" placeholder="请输入退货重量/T" />
        </el-form-item>
        <el-form-item label="销售单价，结算时使用" prop="salesUnitPrice">
          <el-input v-model="form.salesUnitPrice" placeholder="请输入销售单价，结算时使用" />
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
import { listSalesReturnDetail, getSalesReturnDetail, delSalesReturnDetail, addSalesReturnDetail, updateSalesReturnDetail } from "@/api/bus/salesReturnDetail";

export default {
  name: "SalesReturnDetail",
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
      // 退货明细表格数据
      salesReturnDetailList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        salesReturnId: null,
        settleDetailId: null,
        productId: null,
        contractMaterial: null,
        steelMill: null,
        warehouseId: null,
        returnQuantity: null,
        returnWeight: null,
        salesUnitPrice: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        salesReturnId: [
          { required: true, message: "退货单ID不能为空", trigger: "blur" }
        ],
        settleDetailId: [
          { required: true, message: "结算明细ID不能为空", trigger: "blur" }
        ],
        productId: [
          { required: true, message: "产品id不能为空", trigger: "blur" }
        ],
        steelMill: [
          { required: true, message: "钢厂不能为空", trigger: "blur" }
        ],
        warehouseId: [
          { required: true, message: "仓库不能为空", trigger: "blur" }
        ],
        salesUnitPrice: [
          { required: true, message: "销售单价，结算时使用不能为空", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询退货明细列表 */
    getList() {
      this.loading = true;
      listSalesReturnDetail(this.queryParams).then(response => {
        this.salesReturnDetailList = response.rows;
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
        salesReturnId: null,
        settleDetailId: null,
        productId: null,
        contractMaterial: null,
        steelMill: null,
        warehouseId: null,
        returnQuantity: null,
        returnWeight: null,
        salesUnitPrice: null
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
      this.title = "添加退货明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesReturnDetail(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改退货明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesReturnDetail(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesReturnDetail(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除退货明细编号为"' + ids + '"的数据项？').then(function() {
        return delSalesReturnDetail(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesReturnDetail/export', {
        ...this.queryParams
      }, `salesReturnDetail_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
