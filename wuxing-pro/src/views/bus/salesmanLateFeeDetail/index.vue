<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="滞纳金主表ID" prop="lateFeeId">
        <el-input
          v-model="queryParams.lateFeeId"
          placeholder="请输入滞纳金主表ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="业务员ID" prop="salesmanId">
        <el-input
          v-model="queryParams.salesmanId"
          placeholder="请输入业务员ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="业务员名称" prop="salesmanName">
        <el-input
          v-model="queryParams.salesmanName"
          placeholder="请输入业务员名称"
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
      <el-form-item label="下单日期 yyyy-MM-dd HH:mm:ss" prop="salesOrderTime">
        <el-input
          v-model="queryParams.salesOrderTime"
          placeholder="请输入下单日期 yyyy-MM-dd HH:mm:ss"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="利率" prop="empInterestRate">
        <el-input
          v-model="queryParams.empInterestRate"
          placeholder="请输入利率"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="扣款金额" prop="deductionAmount">
        <el-input
          v-model="queryParams.deductionAmount"
          placeholder="请输入扣款金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="扣款日期，yyyy-MM-dd" prop="deductionDate">
        <el-input
          v-model="queryParams.deductionDate"
          placeholder="请输入扣款日期，yyyy-MM-dd"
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
          v-hasPermi="['bus:salesmanLateFeeDetail:add']"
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
          v-hasPermi="['bus:salesmanLateFeeDetail:edit']"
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
          v-hasPermi="['bus:salesmanLateFeeDetail:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesmanLateFeeDetail:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesmanLateFeeDetailList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="滞纳金主表ID" align="center" prop="lateFeeId" />
      <el-table-column label="业务员ID" align="center" prop="salesmanId" />
      <el-table-column label="业务员名称" align="center" prop="salesmanName" />
      <el-table-column label="销售订单id" align="center" prop="salesOrderId" />
      <el-table-column label="销售订单编号" align="center" prop="salesOrderNo" />
      <el-table-column label="下单日期 yyyy-MM-dd HH:mm:ss" align="center" prop="salesOrderTime" />
      <el-table-column label="利率规则：按利率 按日(单价)" align="center" prop="empInterestRuleType" />
      <el-table-column label="利率" align="center" prop="empInterestRate" />
      <el-table-column label="扣款金额" align="center" prop="deductionAmount" />
      <el-table-column label="扣款日期，yyyy-MM-dd" align="center" prop="deductionDate" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:salesmanLateFeeDetail:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            style="color: #f56c6c;"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesmanLateFeeDetail:remove']"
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

    <!-- 添加或修改业务员滞纳金明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="滞纳金主表ID" prop="lateFeeId">
          <el-input v-model="form.lateFeeId" placeholder="请输入滞纳金主表ID" />
        </el-form-item>
        <el-form-item label="业务员ID" prop="salesmanId">
          <el-input v-model="form.salesmanId" placeholder="请输入业务员ID" />
        </el-form-item>
        <el-form-item label="业务员名称" prop="salesmanName">
          <el-input v-model="form.salesmanName" placeholder="请输入业务员名称" />
        </el-form-item>
        <el-form-item label="销售订单id" prop="salesOrderId">
          <el-input v-model="form.salesOrderId" placeholder="请输入销售订单id" />
        </el-form-item>
        <el-form-item label="销售订单编号" prop="salesOrderNo">
          <el-input v-model="form.salesOrderNo" placeholder="请输入销售订单编号" />
        </el-form-item>
        <el-form-item label="下单日期 yyyy-MM-dd HH:mm:ss" prop="salesOrderTime">
          <el-input v-model="form.salesOrderTime" placeholder="请输入下单日期 yyyy-MM-dd HH:mm:ss" />
        </el-form-item>
        <el-form-item label="利率" prop="empInterestRate">
          <el-input v-model="form.empInterestRate" placeholder="请输入利率" />
        </el-form-item>
        <el-form-item label="扣款金额" prop="deductionAmount">
          <el-input v-model="form.deductionAmount" placeholder="请输入扣款金额" />
        </el-form-item>
        <el-form-item label="扣款日期，yyyy-MM-dd" prop="deductionDate">
          <el-input v-model="form.deductionDate" placeholder="请输入扣款日期，yyyy-MM-dd" />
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
import { listSalesmanLateFeeDetail, getSalesmanLateFeeDetail, delSalesmanLateFeeDetail, addSalesmanLateFeeDetail, updateSalesmanLateFeeDetail } from "@/api/bus/salesmanLateFeeDetail";

export default {
  name: "SalesmanLateFeeDetail",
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
      // 业务员滞纳金明细表格数据
      salesmanLateFeeDetailList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        lateFeeId: null,
        salesmanId: null,
        salesmanName: null,
        salesOrderId: null,
        salesOrderNo: null,
        salesOrderTime: null,
        empInterestRuleType: null,
        empInterestRate: null,
        deductionAmount: null,
        deductionDate: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        lateFeeId: [
          { required: true, message: "滞纳金主表ID不能为空", trigger: "blur" }
        ],
        salesmanId: [
          { required: true, message: "业务员ID不能为空", trigger: "blur" }
        ],
        salesmanName: [
          { required: true, message: "业务员名称不能为空", trigger: "blur" }
        ],
        salesOrderId: [
          { required: true, message: "销售订单id不能为空", trigger: "blur" }
        ],
        salesOrderNo: [
          { required: true, message: "销售订单编号不能为空", trigger: "blur" }
        ],
        salesOrderTime: [
          { required: true, message: "下单日期 yyyy-MM-dd HH:mm:ss不能为空", trigger: "blur" }
        ],
        deductionAmount: [
          { required: true, message: "扣款金额不能为空", trigger: "blur" }
        ],
        deductionDate: [
          { required: true, message: "扣款日期，yyyy-MM-dd不能为空", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询业务员滞纳金明细列表 */
    getList() {
      this.loading = true;
      listSalesmanLateFeeDetail(this.queryParams).then(response => {
        this.salesmanLateFeeDetailList = response.rows;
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
        lateFeeId: null,
        salesmanId: null,
        salesmanName: null,
        salesOrderId: null,
        salesOrderNo: null,
        salesOrderTime: null,
        empInterestRuleType: null,
        empInterestRate: null,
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
      this.title = "添加业务员滞纳金明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesmanLateFeeDetail(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改业务员滞纳金明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesmanLateFeeDetail(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesmanLateFeeDetail(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除业务员滞纳金明细编号为"' + ids + '"的数据项？').then(function() {
        return delSalesmanLateFeeDetail(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesmanLateFeeDetail/export', {
        ...this.queryParams
      }, `salesmanLateFeeDetail_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
