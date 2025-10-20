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
      <el-form-item label="单据id" prop="documentId">
        <el-input
          v-model="queryParams.documentId"
          placeholder="请输入单据id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="单据编号" prop="documentNo">
        <el-input
          v-model="queryParams.documentNo"
          placeholder="请输入单据编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户ID" prop="companyId">
        <el-input
          v-model="queryParams.companyId"
          placeholder="请输入客户ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="companyName">
        <el-input
          v-model="queryParams.companyName"
          placeholder="请输入客户名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本次开票金额" prop="invoiceAmount">
        <el-input
          v-model="queryParams.invoiceAmount"
          placeholder="请输入本次开票金额"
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
          v-hasPermi="['bus:salesInvoiceOther:add']"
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
          v-hasPermi="['bus:salesInvoiceOther:edit']"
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
          v-hasPermi="['bus:salesInvoiceOther:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesInvoiceOther:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesInvoiceOtherList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="开票单ID" align="center" prop="invoiceId" />
      <el-table-column label="单据类型：1-返利 2-承兑贴息 3-滞纳金" align="center" prop="documentType" />
      <el-table-column label="单据id" align="center" prop="documentId" />
      <el-table-column label="单据编号" align="center" prop="documentNo" />
      <el-table-column label="客户ID" align="center" prop="companyId" />
      <el-table-column label="客户名称" align="center" prop="companyName" />
      <el-table-column label="本次开票金额" align="center" prop="invoiceAmount" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:salesInvoiceOther:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesInvoiceOther:remove']"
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

    <!-- 添加或修改其他单据开票明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="开票单ID" prop="invoiceId">
          <el-input v-model="form.invoiceId" placeholder="请输入开票单ID" />
        </el-form-item>
        <el-form-item label="单据id" prop="documentId">
          <el-input v-model="form.documentId" placeholder="请输入单据id" />
        </el-form-item>
        <el-form-item label="单据编号" prop="documentNo">
          <el-input v-model="form.documentNo" placeholder="请输入单据编号" />
        </el-form-item>
        <el-form-item label="客户ID" prop="companyId">
          <el-input v-model="form.companyId" placeholder="请输入客户ID" />
        </el-form-item>
        <el-form-item label="客户名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="本次开票金额" prop="invoiceAmount">
          <el-input v-model="form.invoiceAmount" placeholder="请输入本次开票金额" />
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
import { listSalesInvoiceOther, getSalesInvoiceOther, delSalesInvoiceOther, addSalesInvoiceOther, updateSalesInvoiceOther } from "@/api/bus/salesInvoiceOther";

export default {
  name: "SalesInvoiceOther",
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
      // 其他单据开票明细表格数据
      salesInvoiceOtherList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        invoiceId: null,
        documentType: null,
        documentId: null,
        documentNo: null,
        companyId: null,
        companyName: null,
        invoiceAmount: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        invoiceId: [
          { required: true, message: "开票单ID不能为空", trigger: "blur" }
        ],
        documentType: [
          { required: true, message: "单据类型：1-返利 2-承兑贴息 3-滞纳金不能为空", trigger: "change" }
        ],
        documentId: [
          { required: true, message: "单据id不能为空", trigger: "blur" }
        ],
        documentNo: [
          { required: true, message: "单据编号不能为空", trigger: "blur" }
        ],
        companyId: [
          { required: true, message: "客户ID不能为空", trigger: "blur" }
        ],
        companyName: [
          { required: true, message: "客户名称不能为空", trigger: "blur" }
        ],
        invoiceAmount: [
          { required: true, message: "本次开票金额不能为空", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询其他单据开票明细列表 */
    getList() {
      this.loading = true;
      listSalesInvoiceOther(this.queryParams).then(response => {
        this.salesInvoiceOtherList = response.rows;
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
        documentType: null,
        documentId: null,
        documentNo: null,
        companyId: null,
        companyName: null,
        invoiceAmount: null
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
      this.title = "添加其他单据开票明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesInvoiceOther(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改其他单据开票明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesInvoiceOther(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesInvoiceOther(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除其他单据开票明细编号为"' + ids + '"的数据项？').then(function() {
        return delSalesInvoiceOther(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesInvoiceOther/export', {
        ...this.queryParams
      }, `salesInvoiceOther_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
