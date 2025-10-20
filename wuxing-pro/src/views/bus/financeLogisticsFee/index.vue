<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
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
      <el-form-item label="发货单id" prop="deliveryId">
        <el-input
          v-model="queryParams.deliveryId"
          placeholder="请输入发货单id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发货单号" prop="deliveryNo">
        <el-input
          v-model="queryParams.deliveryNo"
          placeholder="请输入发货单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算单id" prop="settleId">
        <el-input
          v-model="queryParams.settleId"
          placeholder="请输入结算单id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算单号" prop="settleNo">
        <el-input
          v-model="queryParams.settleNo"
          placeholder="请输入结算单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="物流公司ID" prop="logisticsCompanyId">
        <el-input
          v-model="queryParams.logisticsCompanyId"
          placeholder="请输入物流公司ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="物流公司名称" prop="logisticsCompanyName">
        <el-input
          v-model="queryParams.logisticsCompanyName"
          placeholder="请输入物流公司名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本公司ID" prop="deptId">
        <el-input
          v-model="queryParams.deptId"
          placeholder="请输入本公司ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本公司名称" prop="deptName">
        <el-input
          v-model="queryParams.deptName"
          placeholder="请输入本公司名称"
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
      <el-form-item label="结算重量/T" prop="settleWeight">
        <el-input
          v-model="queryParams.settleWeight"
          placeholder="请输入结算重量/T"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算重量/T" prop="settle">
        <el-input
          v-model="queryParams.settle"
          placeholder="请输入结算重量/T"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="运费总金额" prop="totalFreightAmount">
        <el-input
          v-model="queryParams.totalFreightAmount"
          placeholder="请输入运费总金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算日期" prop="settleDate">
        <el-date-picker clearable
          v-model="queryParams.settleDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择结算日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="发货日期" prop="deliveryDate">
        <el-date-picker clearable
          v-model="queryParams.deliveryDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择发货日期">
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
      <el-form-item label="更新人" prop="updatedBy">
        <el-input
          v-model="queryParams.updatedBy"
          placeholder="请输入更新人"
          clearable
          @keyup.enter.native="handleQuery"
        />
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
          v-hasPermi="['bus:financeLogisticsFee:add']"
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
          v-hasPermi="['bus:financeLogisticsFee:edit']"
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
          v-hasPermi="['bus:financeLogisticsFee:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:financeLogisticsFee:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="financeLogisticsFeeList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="销售订单id" align="center" prop="salesOrderId" />
      <el-table-column label="销售订单编号" align="center" prop="salesOrderNo" />
      <el-table-column label="发货单id" align="center" prop="deliveryId" />
      <el-table-column label="发货单号" align="center" prop="deliveryNo" />
      <el-table-column label="结算单id" align="center" prop="settleId" />
      <el-table-column label="结算单号" align="center" prop="settleNo" />
      <el-table-column label="物流公司ID" align="center" prop="logisticsCompanyId" />
      <el-table-column label="物流公司名称" align="center" prop="logisticsCompanyName" />
      <el-table-column label="本公司ID" align="center" prop="deptId" />
      <el-table-column label="本公司名称" align="center" prop="deptName" />
      <el-table-column label="客户ID" align="center" prop="companyId" />
      <el-table-column label="客户名称" align="center" prop="companyName" />
      <el-table-column label="项目ID" align="center" prop="projectId" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="结算重量/T" align="center" prop="settleWeight" />
      <el-table-column label="结算重量/T" align="center" prop="settle" />
      <el-table-column label="运费总金额" align="center" prop="totalFreightAmount" />
      <el-table-column label="物流结算状态：1-待结算 2-结算中 3-已结算 4-已取消" align="center" prop="settleStatus" />
      <el-table-column label="结算日期" align="center" prop="settleDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.settleDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发货日期" align="center" prop="deliveryDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.deliveryDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" align="center" prop="createdBy" />
      <el-table-column label="创建时间" align="center" prop="createdTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" align="center" prop="updatedBy" />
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
            v-hasPermi="['bus:financeLogisticsFee:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:financeLogisticsFee:remove']"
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

    <!-- 添加或修改物流运费待结算主对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="销售订单id" prop="salesOrderId">
          <el-input v-model="form.salesOrderId" placeholder="请输入销售订单id" />
        </el-form-item>
        <el-form-item label="销售订单编号" prop="salesOrderNo">
          <el-input v-model="form.salesOrderNo" placeholder="请输入销售订单编号" />
        </el-form-item>
        <el-form-item label="发货单id" prop="deliveryId">
          <el-input v-model="form.deliveryId" placeholder="请输入发货单id" />
        </el-form-item>
        <el-form-item label="发货单号" prop="deliveryNo">
          <el-input v-model="form.deliveryNo" placeholder="请输入发货单号" />
        </el-form-item>
        <el-form-item label="结算单id" prop="settleId">
          <el-input v-model="form.settleId" placeholder="请输入结算单id" />
        </el-form-item>
        <el-form-item label="结算单号" prop="settleNo">
          <el-input v-model="form.settleNo" placeholder="请输入结算单号" />
        </el-form-item>
        <el-form-item label="物流公司ID" prop="logisticsCompanyId">
          <el-input v-model="form.logisticsCompanyId" placeholder="请输入物流公司ID" />
        </el-form-item>
        <el-form-item label="物流公司名称" prop="logisticsCompanyName">
          <el-input v-model="form.logisticsCompanyName" placeholder="请输入物流公司名称" />
        </el-form-item>
        <el-form-item label="本公司ID" prop="deptId">
          <el-input v-model="form.deptId" placeholder="请输入本公司ID" />
        </el-form-item>
        <el-form-item label="本公司名称" prop="deptName">
          <el-input v-model="form.deptName" placeholder="请输入本公司名称" />
        </el-form-item>
        <el-form-item label="客户ID" prop="companyId">
          <el-input v-model="form.companyId" placeholder="请输入客户ID" />
        </el-form-item>
        <el-form-item label="客户名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="项目ID" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目ID" />
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="结算重量/T" prop="settleWeight">
          <el-input v-model="form.settleWeight" placeholder="请输入结算重量/T" />
        </el-form-item>
        <el-form-item label="结算重量/T" prop="settle">
          <el-input v-model="form.settle" placeholder="请输入结算重量/T" />
        </el-form-item>
        <el-form-item label="运费总金额" prop="totalFreightAmount">
          <el-input v-model="form.totalFreightAmount" placeholder="请输入运费总金额" />
        </el-form-item>
        <el-form-item label="结算日期" prop="settleDate">
          <el-date-picker clearable
            v-model="form.settleDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择结算日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="发货日期" prop="deliveryDate">
          <el-date-picker clearable
            v-model="form.deliveryDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择发货日期">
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
        <el-form-item label="更新人" prop="updatedBy">
          <el-input v-model="form.updatedBy" placeholder="请输入更新人" />
        </el-form-item>
        <el-form-item label="更新时间" prop="updatedTime">
          <el-date-picker clearable
            v-model="form.updatedTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择更新时间">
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
import { listFinanceLogisticsFee, getFinanceLogisticsFee, delFinanceLogisticsFee, addFinanceLogisticsFee, updateFinanceLogisticsFee } from "@/api/bus/financeLogisticsFee";

export default {
  name: "FinanceLogisticsFee",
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
      // 物流运费待结算主表格数据
      financeLogisticsFeeList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        salesOrderId: null,
        salesOrderNo: null,
        deliveryId: null,
        deliveryNo: null,
        settleId: null,
        settleNo: null,
        logisticsCompanyId: null,
        logisticsCompanyName: null,
        deptId: null,
        deptName: null,
        companyId: null,
        companyName: null,
        projectId: null,
        projectName: null,
        settleWeight: null,
        settle: null,
        totalFreightAmount: null,
        settleStatus: null,
        settleDate: null,
        deliveryDate: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        salesOrderId: [
          { required: true, message: "销售订单id不能为空", trigger: "blur" }
        ],
        salesOrderNo: [
          { required: true, message: "销售订单编号不能为空", trigger: "blur" }
        ],
        deliveryId: [
          { required: true, message: "发货单id不能为空", trigger: "blur" }
        ],
        deliveryNo: [
          { required: true, message: "发货单号不能为空", trigger: "blur" }
        ],
        settleId: [
          { required: true, message: "结算单id不能为空", trigger: "blur" }
        ],
        settleNo: [
          { required: true, message: "结算单号不能为空", trigger: "blur" }
        ],
        logisticsCompanyId: [
          { required: true, message: "物流公司ID不能为空", trigger: "blur" }
        ],
        logisticsCompanyName: [
          { required: true, message: "物流公司名称不能为空", trigger: "blur" }
        ],
        deptId: [
          { required: true, message: "本公司ID不能为空", trigger: "blur" }
        ],
        deptName: [
          { required: true, message: "本公司名称不能为空", trigger: "blur" }
        ],
        companyId: [
          { required: true, message: "客户ID不能为空", trigger: "blur" }
        ],
        companyName: [
          { required: true, message: "客户名称不能为空", trigger: "blur" }
        ],
        settleStatus: [
          { required: true, message: "物流结算状态：1-待结算 2-结算中 3-已结算 4-已取消不能为空", trigger: "change" }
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
    /** 查询物流运费待结算主列表 */
    getList() {
      this.loading = true;
      listFinanceLogisticsFee(this.queryParams).then(response => {
        this.financeLogisticsFeeList = response.rows;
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
        salesOrderNo: null,
        deliveryId: null,
        deliveryNo: null,
        settleId: null,
        settleNo: null,
        logisticsCompanyId: null,
        logisticsCompanyName: null,
        deptId: null,
        deptName: null,
        companyId: null,
        companyName: null,
        projectId: null,
        projectName: null,
        settleWeight: null,
        settle: null,
        totalFreightAmount: null,
        settleStatus: null,
        settleDate: null,
        deliveryDate: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null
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
      this.title = "添加物流运费待结算主";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getFinanceLogisticsFee(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改物流运费待结算主";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateFinanceLogisticsFee(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addFinanceLogisticsFee(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除物流运费待结算主编号为"' + ids + '"的数据项？').then(function() {
        return delFinanceLogisticsFee(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/financeLogisticsFee/export', {
        ...this.queryParams
      }, `financeLogisticsFee_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
