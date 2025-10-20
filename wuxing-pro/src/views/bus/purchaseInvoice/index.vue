<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="收票单号" prop="invoiceReceiptNo">
        <el-input
          v-model="queryParams.invoiceReceiptNo"
          placeholder="请输入收票单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本方公司ID" prop="deptId">
        <el-input
          v-model="queryParams.deptId"
          placeholder="请输入本方公司ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本公司" prop="deptName">
        <el-input
          v-model="queryParams.deptName"
          placeholder="请输入本公司"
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
      <el-form-item label="开票期间" prop="invoiceDate">
        <el-input
          v-model="queryParams.invoiceDate"
          placeholder="请输入开票期间"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开票件数" prop="invoiceQuantity">
        <el-input
          v-model="queryParams.invoiceQuantity"
          placeholder="请输入开票件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开票重量(吨)" prop="invoiceWeight">
        <el-input
          v-model="queryParams.invoiceWeight"
          placeholder="请输入开票重量(吨)"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="登记日期" prop="registDate">
        <el-date-picker clearable
          v-model="queryParams.registDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择登记日期">
        </el-date-picker>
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
          v-hasPermi="['bus:purchaseInvoice:add']"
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
          v-hasPermi="['bus:purchaseInvoice:edit']"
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
          v-hasPermi="['bus:purchaseInvoice:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:purchaseInvoice:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="purchaseInvoiceList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="收票单号" align="center" prop="invoiceReceiptNo" />
      <el-table-column label="本方公司ID" align="center" prop="deptId" />
      <el-table-column label="本公司" align="center" prop="deptName" />
      <el-table-column label="供应商ID" align="center" prop="supplierId" />
      <el-table-column label="供应商名称" align="center" prop="supplierName" />
      <el-table-column label="开票期间" align="center" prop="invoiceDate" />
      <el-table-column label="开票件数" align="center" prop="invoiceQuantity" />
      <el-table-column label="开票重量(吨)" align="center" prop="invoiceWeight" />
      <el-table-column label="收票状态：1-草稿 2-待审核 3-审核通过 4-审核驳回 5-已登记" align="center" prop="receiptStatus" />
      <el-table-column label="登记日期" align="center" prop="registDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.registDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" align="center" prop="createdBy" />
      <el-table-column label="创建时间" align="center" prop="createdTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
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
            v-hasPermi="['bus:purchaseInvoice:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:purchaseInvoice:remove']"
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

    <!-- 添加或修改采购收票对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="收票单号" prop="invoiceReceiptNo">
          <el-input v-model="form.invoiceReceiptNo" placeholder="请输入收票单号" />
        </el-form-item>
        <el-form-item label="本方公司ID" prop="deptId">
          <el-input v-model="form.deptId" placeholder="请输入本方公司ID" />
        </el-form-item>
        <el-form-item label="本公司" prop="deptName">
          <el-input v-model="form.deptName" placeholder="请输入本公司" />
        </el-form-item>
        <el-form-item label="供应商ID" prop="supplierId">
          <el-input v-model="form.supplierId" placeholder="请输入供应商ID" />
        </el-form-item>
        <el-form-item label="供应商名称" prop="supplierName">
          <el-input v-model="form.supplierName" placeholder="请输入供应商名称" />
        </el-form-item>
        <el-form-item label="开票期间" prop="invoiceDate">
          <el-input v-model="form.invoiceDate" placeholder="请输入开票期间" />
        </el-form-item>
        <el-form-item label="开票件数" prop="invoiceQuantity">
          <el-input v-model="form.invoiceQuantity" placeholder="请输入开票件数" />
        </el-form-item>
        <el-form-item label="开票重量(吨)" prop="invoiceWeight">
          <el-input v-model="form.invoiceWeight" placeholder="请输入开票重量(吨)" />
        </el-form-item>
        <el-form-item label="登记日期" prop="registDate">
          <el-date-picker clearable
            v-model="form.registDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择登记日期">
          </el-date-picker>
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
import { listPurchaseInvoice, getPurchaseInvoice, delPurchaseInvoice, addPurchaseInvoice, updatePurchaseInvoice } from "@/api/bus/purchaseInvoice";

export default {
  name: "PurchaseInvoice",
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
      // 采购收票表格数据
      purchaseInvoiceList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        invoiceReceiptNo: null,
        deptId: null,
        deptName: null,
        supplierId: null,
        supplierName: null,
        invoiceDate: null,
        invoiceQuantity: null,
        invoiceWeight: null,
        receiptStatus: null,
        registDate: null,
        createdBy: null,
        createdTime: null,
        updatedTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        invoiceReceiptNo: [
          { required: true, message: "收票单号不能为空", trigger: "blur" }
        ],
        deptId: [
          { required: true, message: "本方公司ID不能为空", trigger: "blur" }
        ],
        deptName: [
          { required: true, message: "本公司不能为空", trigger: "blur" }
        ],
        supplierId: [
          { required: true, message: "供应商ID不能为空", trigger: "blur" }
        ],
        supplierName: [
          { required: true, message: "供应商名称不能为空", trigger: "blur" }
        ],
        invoiceQuantity: [
          { required: true, message: "开票件数不能为空", trigger: "blur" }
        ],
        invoiceWeight: [
          { required: true, message: "开票重量(吨)不能为空", trigger: "blur" }
        ],
        receiptStatus: [
          { required: true, message: "收票状态：1-草稿 2-待审核 3-审核通过 4-审核驳回 5-已登记不能为空", trigger: "change" }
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
    /** 查询采购收票列表 */
    getList() {
      this.loading = true;
      listPurchaseInvoice(this.queryParams).then(response => {
        this.purchaseInvoiceList = response.rows;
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
        invoiceReceiptNo: null,
        deptId: null,
        deptName: null,
        supplierId: null,
        supplierName: null,
        invoiceDate: null,
        invoiceQuantity: null,
        invoiceWeight: null,
        receiptStatus: null,
        registDate: null,
        createdBy: null,
        createdTime: null,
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
      this.title = "添加采购收票";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getPurchaseInvoice(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改采购收票";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updatePurchaseInvoice(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addPurchaseInvoice(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除采购收票编号为"' + ids + '"的数据项？').then(function() {
        return delPurchaseInvoice(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/purchaseInvoice/export', {
        ...this.queryParams
      }, `purchaseInvoice_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
