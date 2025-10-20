<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="登记单ID" prop="registId">
        <el-input
          v-model="queryParams.registId"
          placeholder="请输入登记单ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="业务员发货单ID" prop="salesmanDeliveryId">
        <el-input
          v-model="queryParams.salesmanDeliveryId"
          placeholder="请输入业务员发货单ID"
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
      <el-form-item label="业务员姓名" prop="salesmanName">
        <el-input
          v-model="queryParams.salesmanName"
          placeholder="请输入业务员姓名"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户公司ID" prop="companyId">
        <el-input
          v-model="queryParams.companyId"
          placeholder="请输入客户公司ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户公司名称" prop="companyName">
        <el-input
          v-model="queryParams.companyName"
          placeholder="请输入客户公司名称"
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
      <el-form-item label="前期单价" prop="earlyStagePrice">
        <el-input
          v-model="queryParams.earlyStagePrice"
          placeholder="请输入前期单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="前期提成金额" prop="earlyCommissionAmount">
        <el-input
          v-model="queryParams.earlyCommissionAmount"
          placeholder="请输入前期提成金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="前期推送：0 未推送，1 已推送" prop="earlyPush">
        <el-input
          v-model="queryParams.earlyPush"
          placeholder="请输入前期推送：0 未推送，1 已推送"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="前期 业务员是否确认：0 否，1 是" prop="earlyComfirm">
        <el-input
          v-model="queryParams.earlyComfirm"
          placeholder="请输入前期 业务员是否确认：0 否，1 是"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="后期单价" prop="lateStagePrice">
        <el-input
          v-model="queryParams.lateStagePrice"
          placeholder="请输入后期单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="后期提成金额" prop="lateCommissionAmount">
        <el-input
          v-model="queryParams.lateCommissionAmount"
          placeholder="请输入后期提成金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="后期推送：0 未推送，1 已推送" prop="latePush">
        <el-input
          v-model="queryParams.latePush"
          placeholder="请输入后期推送：0 未推送，1 已推送"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="后期 业务员是否确认：0 否，1 是" prop="lateComfirm">
        <el-input
          v-model="queryParams.lateComfirm"
          placeholder="请输入后期 业务员是否确认：0 否，1 是"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="提成总金额" prop="commissionAmount">
        <el-input
          v-model="queryParams.commissionAmount"
          placeholder="请输入提成总金额"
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
          v-hasPermi="['bus:salesmanCommissionRegistDetail:add']"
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
          v-hasPermi="['bus:salesmanCommissionRegistDetail:edit']"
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
          v-hasPermi="['bus:salesmanCommissionRegistDetail:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesmanCommissionRegistDetail:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesmanCommissionRegistDetailList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="登记单ID" align="center" prop="registId" />
      <el-table-column label="业务员发货单ID" align="center" prop="salesmanDeliveryId" />
      <el-table-column label="业务员ID" align="center" prop="salesmanId" />
      <el-table-column label="业务员姓名" align="center" prop="salesmanName" />
      <el-table-column label="客户公司ID" align="center" prop="companyId" />
      <el-table-column label="客户公司名称" align="center" prop="companyName" />
      <el-table-column label="项目ID" align="center" prop="projectId" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="结算重量/T" align="center" prop="settleWeight" />
      <el-table-column label="前期单价" align="center" prop="earlyStagePrice" />
      <el-table-column label="前期提成金额" align="center" prop="earlyCommissionAmount" />
      <el-table-column label="前期推送：0 未推送，1 已推送" align="center" prop="earlyPush" />
      <el-table-column label="前期 业务员是否确认：0 否，1 是" align="center" prop="earlyComfirm" />
      <el-table-column label="后期单价" align="center" prop="lateStagePrice" />
      <el-table-column label="后期提成金额" align="center" prop="lateCommissionAmount" />
      <el-table-column label="后期推送：0 未推送，1 已推送" align="center" prop="latePush" />
      <el-table-column label="后期 业务员是否确认：0 否，1 是" align="center" prop="lateComfirm" />
      <el-table-column label="提成总金额" align="center" prop="commissionAmount" />
      <el-table-column label="扣款金额" align="center" prop="deductionAmount" />
      <el-table-column label="扣款明细列表,数组格式-对应业务员滞纳金的id" align="center" prop="deductionDetails" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:salesmanCommissionRegistDetail:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesmanCommissionRegistDetail:remove']"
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

    <!-- 添加或修改业务员提成登记明细对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="登记单ID" prop="registId">
          <el-input v-model="form.registId" placeholder="请输入登记单ID" />
        </el-form-item>
        <el-form-item label="业务员发货单ID" prop="salesmanDeliveryId">
          <el-input v-model="form.salesmanDeliveryId" placeholder="请输入业务员发货单ID" />
        </el-form-item>
        <el-form-item label="业务员ID" prop="salesmanId">
          <el-input v-model="form.salesmanId" placeholder="请输入业务员ID" />
        </el-form-item>
        <el-form-item label="业务员姓名" prop="salesmanName">
          <el-input v-model="form.salesmanName" placeholder="请输入业务员姓名" />
        </el-form-item>
        <el-form-item label="客户公司ID" prop="companyId">
          <el-input v-model="form.companyId" placeholder="请输入客户公司ID" />
        </el-form-item>
        <el-form-item label="客户公司名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入客户公司名称" />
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
        <el-form-item label="前期单价" prop="earlyStagePrice">
          <el-input v-model="form.earlyStagePrice" placeholder="请输入前期单价" />
        </el-form-item>
        <el-form-item label="前期提成金额" prop="earlyCommissionAmount">
          <el-input v-model="form.earlyCommissionAmount" placeholder="请输入前期提成金额" />
        </el-form-item>
        <el-form-item label="前期推送：0 未推送，1 已推送" prop="earlyPush">
          <el-input v-model="form.earlyPush" placeholder="请输入前期推送：0 未推送，1 已推送" />
        </el-form-item>
        <el-form-item label="前期 业务员是否确认：0 否，1 是" prop="earlyComfirm">
          <el-input v-model="form.earlyComfirm" placeholder="请输入前期 业务员是否确认：0 否，1 是" />
        </el-form-item>
        <el-form-item label="后期单价" prop="lateStagePrice">
          <el-input v-model="form.lateStagePrice" placeholder="请输入后期单价" />
        </el-form-item>
        <el-form-item label="后期提成金额" prop="lateCommissionAmount">
          <el-input v-model="form.lateCommissionAmount" placeholder="请输入后期提成金额" />
        </el-form-item>
        <el-form-item label="后期推送：0 未推送，1 已推送" prop="latePush">
          <el-input v-model="form.latePush" placeholder="请输入后期推送：0 未推送，1 已推送" />
        </el-form-item>
        <el-form-item label="后期 业务员是否确认：0 否，1 是" prop="lateComfirm">
          <el-input v-model="form.lateComfirm" placeholder="请输入后期 业务员是否确认：0 否，1 是" />
        </el-form-item>
        <el-form-item label="提成总金额" prop="commissionAmount">
          <el-input v-model="form.commissionAmount" placeholder="请输入提成总金额" />
        </el-form-item>
        <el-form-item label="扣款金额" prop="deductionAmount">
          <el-input v-model="form.deductionAmount" placeholder="请输入扣款金额" />
        </el-form-item>
        <el-form-item label="扣款明细列表,数组格式-对应业务员滞纳金的id" prop="deductionDetails">
          <el-input v-model="form.deductionDetails" type="textarea" placeholder="请输入内容" />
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
import { listSalesmanCommissionRegistDetail, getSalesmanCommissionRegistDetail, delSalesmanCommissionRegistDetail, addSalesmanCommissionRegistDetail, updateSalesmanCommissionRegistDetail } from "@/api/bus/salesmanCommissionRegistDetail";

export default {
  name: "SalesmanCommissionRegistDetail",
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
      // 业务员提成登记明细表格数据
      salesmanCommissionRegistDetailList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        registId: null,
        salesmanDeliveryId: null,
        salesmanId: null,
        salesmanName: null,
        companyId: null,
        companyName: null,
        projectId: null,
        projectName: null,
        settleWeight: null,
        earlyStagePrice: null,
        earlyCommissionAmount: null,
        earlyPush: null,
        earlyComfirm: null,
        lateStagePrice: null,
        lateCommissionAmount: null,
        latePush: null,
        lateComfirm: null,
        commissionAmount: null,
        deductionAmount: null,
        deductionDetails: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        registId: [
          { required: true, message: "登记单ID不能为空", trigger: "blur" }
        ],
        salesmanDeliveryId: [
          { required: true, message: "业务员发货单ID不能为空", trigger: "blur" }
        ],
        salesmanId: [
          { required: true, message: "业务员ID不能为空", trigger: "blur" }
        ],
        salesmanName: [
          { required: true, message: "业务员姓名不能为空", trigger: "blur" }
        ],
        companyId: [
          { required: true, message: "客户公司ID不能为空", trigger: "blur" }
        ],
        companyName: [
          { required: true, message: "客户公司名称不能为空", trigger: "blur" }
        ],
        projectName: [
          { required: true, message: "项目名称不能为空", trigger: "blur" }
        ],
        settleWeight: [
          { required: true, message: "结算重量/T不能为空", trigger: "blur" }
        ],
        earlyStagePrice: [
          { required: true, message: "前期单价不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询业务员提成登记明细列表 */
    getList() {
      this.loading = true;
      listSalesmanCommissionRegistDetail(this.queryParams).then(response => {
        this.salesmanCommissionRegistDetailList = response.rows;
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
        registId: null,
        salesmanDeliveryId: null,
        salesmanId: null,
        salesmanName: null,
        companyId: null,
        companyName: null,
        projectId: null,
        projectName: null,
        settleWeight: null,
        earlyStagePrice: null,
        earlyCommissionAmount: null,
        earlyPush: null,
        earlyComfirm: null,
        lateStagePrice: null,
        lateCommissionAmount: null,
        latePush: null,
        lateComfirm: null,
        commissionAmount: null,
        deductionAmount: null,
        deductionDetails: null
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
      this.title = "添加业务员提成登记明细";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesmanCommissionRegistDetail(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改业务员提成登记明细";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesmanCommissionRegistDetail(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesmanCommissionRegistDetail(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除业务员提成登记明细编号为"' + ids + '"的数据项？').then(function() {
        return delSalesmanCommissionRegistDetail(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesmanCommissionRegistDetail/export', {
        ...this.queryParams
      }, `salesmanCommissionRegistDetail_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
