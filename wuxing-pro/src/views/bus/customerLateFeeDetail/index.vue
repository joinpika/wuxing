<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="违约金主表ID，在未登记时，为空" prop="customerLateFeeId">
        <el-input
          v-model="queryParams.customerLateFeeId"
          placeholder="请输入违约金主表ID，在未登记时，为空"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售订单id" prop="salesOrderId">
        <el-input
          v-model="queryParams.salesOrderId"
          placeholder="请输入销售订单id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售订单编号" prop="salesOrderNo">
        <el-input
          v-model="queryParams.salesOrderNo"
          placeholder="请输入销售订单编号"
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
      <el-form-item label="下单日期" prop="salesOrderTime">
        <el-input
          v-model="queryParams.salesOrderTime"
          placeholder="请输入下单日期"
          clearable
          @keyup.enter.native="handleQuery"
        />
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
      <el-form-item label="利率" prop="interestRate">
        <el-input
          v-model="queryParams.interestRate"
          placeholder="请输入利率"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="滞纳金金额" prop="deductionAmount">
        <el-input
          v-model="queryParams.deductionAmount"
          placeholder="请输入滞纳金金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="违约日期" prop="deductionDate">
        <el-date-picker clearable
          v-model="queryParams.deductionDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择违约日期">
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
          v-hasPermi="['bus:customerLateFeeDetail:add']"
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
          v-hasPermi="['bus:customerLateFeeDetail:edit']"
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
          v-hasPermi="['bus:customerLateFeeDetail:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:customerLateFeeDetail:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="customerLateFeeDetailList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="违约金主表ID，在未登记时，为空" align="center" prop="customerLateFeeId" />
      <el-table-column label="销售订单id" align="center" prop="salesOrderId" />
      <el-table-column label="销售订单编号" align="center" prop="salesOrderNo" />
      <el-table-column label="客户ID" align="center" prop="companyId" />
      <el-table-column label="客户名称" align="center" prop="companyName" />
      <el-table-column label="下单日期" align="center" prop="salesOrderTime" />
      <el-table-column label="项目ID" align="center" prop="projectId" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="利率规则：1-按年 2-按月 3-按日(利率) 4-按日(单价)" align="center" prop="interestRuleType" />
      <el-table-column label="利率" align="center" prop="interestRate" />
      <el-table-column label="滞纳金金额" align="center" prop="deductionAmount" />
      <el-table-column label="违约日期" align="center" prop="deductionDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.deductionDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:customerLateFeeDetail:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:customerLateFeeDetail:remove']"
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

    <!-- 添加或修改客户滞纳金明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="违约金主表ID，在未登记时，为空" prop="customerLateFeeId">
          <el-input v-model="form.customerLateFeeId" placeholder="请输入违约金主表ID，在未登记时，为空" />
        </el-form-item>
        <el-form-item label="销售订单id" prop="salesOrderId">
          <el-input v-model="form.salesOrderId" placeholder="请输入销售订单id" />
        </el-form-item>
        <el-form-item label="销售订单编号" prop="salesOrderNo">
          <el-input v-model="form.salesOrderNo" placeholder="请输入销售订单编号" />
        </el-form-item>
        <el-form-item label="客户ID" prop="companyId">
          <el-input v-model="form.companyId" placeholder="请输入客户ID" />
        </el-form-item>
        <el-form-item label="客户名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="下单日期" prop="salesOrderTime">
          <el-input v-model="form.salesOrderTime" placeholder="请输入下单日期" />
        </el-form-item>
        <el-form-item label="项目ID" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目ID" />
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="利率" prop="interestRate">
          <el-input v-model="form.interestRate" placeholder="请输入利率" />
        </el-form-item>
        <el-form-item label="滞纳金金额" prop="deductionAmount">
          <el-input v-model="form.deductionAmount" placeholder="请输入滞纳金金额" />
        </el-form-item>
        <el-form-item label="违约日期" prop="deductionDate">
          <el-date-picker clearable
            v-model="form.deductionDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择违约日期">
          </el-date-picker>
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
import { listCustomerLateFeeDetail, getCustomerLateFeeDetail, delCustomerLateFeeDetail, addCustomerLateFeeDetail, updateCustomerLateFeeDetail } from "@/api/bus/customerLateFeeDetail";

export default {
  name: "CustomerLateFeeDetail",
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
      // 客户滞纳金明细表格数据
      customerLateFeeDetailList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        customerLateFeeId: null,
        salesOrderId: null,
        salesOrderNo: null,
        companyId: null,
        companyName: null,
        salesOrderTime: null,
        projectId: null,
        projectName: null,
        interestRuleType: null,
        interestRate: null,
        deductionAmount: null,
        deductionDate: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        customerLateFeeId: [
          { required: true, message: "违约金主表ID，在未登记时，为空不能为空", trigger: "blur" }
        ],
        salesOrderId: [
          { required: true, message: "销售订单id不能为空", trigger: "blur" }
        ],
        salesOrderNo: [
          { required: true, message: "销售订单编号不能为空", trigger: "blur" }
        ],
        companyId: [
          { required: true, message: "客户ID不能为空", trigger: "blur" }
        ],
        companyName: [
          { required: true, message: "客户名称不能为空", trigger: "blur" }
        ],
        salesOrderTime: [
          { required: true, message: "下单日期不能为空", trigger: "blur" }
        ],
        projectName: [
          { required: true, message: "项目名称不能为空", trigger: "blur" }
        ],
        deductionAmount: [
          { required: true, message: "滞纳金金额不能为空", trigger: "blur" }
        ],
        deductionDate: [
          { required: true, message: "违约日期不能为空", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询客户滞纳金明细列表 */
    getList() {
      this.loading = true;
      listCustomerLateFeeDetail(this.queryParams).then(response => {
        this.customerLateFeeDetailList = response.rows;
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
        customerLateFeeId: null,
        salesOrderId: null,
        salesOrderNo: null,
        companyId: null,
        companyName: null,
        salesOrderTime: null,
        projectId: null,
        projectName: null,
        interestRuleType: null,
        interestRate: null,
        deductionAmount: null,
        deductionDate: null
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
      this.title = "添加客户滞纳金明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getCustomerLateFeeDetail(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改客户滞纳金明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateCustomerLateFeeDetail(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addCustomerLateFeeDetail(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除客户滞纳金明细编号为"' + ids + '"的数据项？').then(function() {
        return delCustomerLateFeeDetail(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/customerLateFeeDetail/export', {
        ...this.queryParams
      }, `customerLateFeeDetail_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
