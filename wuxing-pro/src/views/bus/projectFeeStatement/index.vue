<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="清单编号" prop="statementNo">
        <el-input
          v-model="queryParams.statementNo"
          placeholder="请输入清单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算单编号" prop="settleNo">
        <el-input
          v-model="queryParams.settleNo"
          placeholder="请输入结算单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算时间" prop="settleDate">
        <el-date-picker clearable
          v-model="queryParams.settleDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择结算时间">
        </el-date-picker>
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
      <el-form-item label="本方公司ID" prop="deptId">
        <el-input
          v-model="queryParams.deptId"
          placeholder="请输入本方公司ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本方公司名称" prop="deptName">
        <el-input
          v-model="queryParams.deptName"
          placeholder="请输入本方公司名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单id" prop="orderId">
        <el-input
          v-model="queryParams.orderId"
          placeholder="请输入订单id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单编号" prop="orderNo">
        <el-input
          v-model="queryParams.orderNo"
          placeholder="请输入订单编号"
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
      <el-form-item label="重量/T" prop="weight">
        <el-input
          v-model="queryParams.weight"
          placeholder="请输入重量/T"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="设计费单价" prop="designFeeUnitPrice">
        <el-input
          v-model="queryParams.designFeeUnitPrice"
          placeholder="请输入设计费单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="设计费总额" prop="designFeeTotal">
        <el-input
          v-model="queryParams.designFeeTotal"
          placeholder="请输入设计费总额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="佣金单价" prop="commissionUnitPrice">
        <el-input
          v-model="queryParams.commissionUnitPrice"
          placeholder="请输入佣金单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="佣金总额" prop="commissionTotal">
        <el-input
          v-model="queryParams.commissionTotal"
          placeholder="请输入佣金总额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="其他费用单价" prop="otherFeeUnitPrice">
        <el-input
          v-model="queryParams.otherFeeUnitPrice"
          placeholder="请输入其他费用单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="其他费用总额" prop="otherFeeTotal">
        <el-input
          v-model="queryParams.otherFeeTotal"
          placeholder="请输入其他费用总额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="费用总金额" prop="totalFeeAmount">
        <el-input
          v-model="queryParams.totalFeeAmount"
          placeholder="请输入费用总金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="清单所属月份" prop="ownMonth">
        <el-input
          v-model="queryParams.ownMonth"
          placeholder="请输入清单所属月份"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="确认人" prop="confirmUserId">
        <el-input
          v-model="queryParams.confirmUserId"
          placeholder="请输入确认人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="确认日期" prop="confirmDate">
        <el-date-picker clearable
          v-model="queryParams.confirmDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择确认日期">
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
          v-hasPermi="['bus:projectFeeStatement:add']"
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
          v-hasPermi="['bus:projectFeeStatement:edit']"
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
          v-hasPermi="['bus:projectFeeStatement:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:projectFeeStatement:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="projectFeeStatementList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="清单编号" align="center" prop="statementNo" />
      <el-table-column label="结算单编号" align="center" prop="settleNo" />
      <el-table-column label="结算时间" align="center" prop="settleDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.settleDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="项目ID" align="center" prop="projectId" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="客户ID" align="center" prop="companyId" />
      <el-table-column label="客户名称" align="center" prop="companyName" />
      <el-table-column label="本方公司ID" align="center" prop="deptId" />
      <el-table-column label="本方公司名称" align="center" prop="deptName" />
      <el-table-column label="订单id" align="center" prop="orderId" />
      <el-table-column label="订单编号" align="center" prop="orderNo" />
      <el-table-column label="产品id" align="center" prop="productId" />
      <el-table-column label="重量/T" align="center" prop="weight" />
      <el-table-column label="设计费单价" align="center" prop="designFeeUnitPrice" />
      <el-table-column label="设计费总额" align="center" prop="designFeeTotal" />
      <el-table-column label="佣金单价" align="center" prop="commissionUnitPrice" />
      <el-table-column label="佣金总额" align="center" prop="commissionTotal" />
      <el-table-column label="其他费用单价" align="center" prop="otherFeeUnitPrice" />
      <el-table-column label="其他费用总额" align="center" prop="otherFeeTotal" />
      <el-table-column label="费用总金额" align="center" prop="totalFeeAmount" />
      <el-table-column label="清单所属月份" align="center" prop="ownMonth" />
      <el-table-column label="确认状态：1-待确认 2-已确认 3-已驳回 4-已取消" align="center" prop="confirmStatus" />
      <el-table-column label="确认人" align="center" prop="confirmUserId" />
      <el-table-column label="确认日期" align="center" prop="confirmDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.confirmDate, '{y}-{m}-{d}') }}</span>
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
            v-hasPermi="['bus:projectFeeStatement:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:projectFeeStatement:remove']"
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

    <!-- 添加或修改项目费用清单主对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="清单编号" prop="statementNo">
          <el-input v-model="form.statementNo" placeholder="请输入清单编号" />
        </el-form-item>
        <el-form-item label="结算单编号" prop="settleNo">
          <el-input v-model="form.settleNo" placeholder="请输入结算单编号" />
        </el-form-item>
        <el-form-item label="结算时间" prop="settleDate">
          <el-date-picker clearable
            v-model="form.settleDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择结算时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="项目ID" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目ID" />
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="客户ID" prop="companyId">
          <el-input v-model="form.companyId" placeholder="请输入客户ID" />
        </el-form-item>
        <el-form-item label="客户名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="本方公司ID" prop="deptId">
          <el-input v-model="form.deptId" placeholder="请输入本方公司ID" />
        </el-form-item>
        <el-form-item label="本方公司名称" prop="deptName">
          <el-input v-model="form.deptName" placeholder="请输入本方公司名称" />
        </el-form-item>
        <el-form-item label="订单id" prop="orderId">
          <el-input v-model="form.orderId" placeholder="请输入订单id" />
        </el-form-item>
        <el-form-item label="订单编号" prop="orderNo">
          <el-input v-model="form.orderNo" placeholder="请输入订单编号" />
        </el-form-item>
        <el-form-item label="产品id" prop="productId">
          <el-input v-model="form.productId" placeholder="请输入产品id" />
        </el-form-item>
        <el-form-item label="重量/T" prop="weight">
          <el-input v-model="form.weight" placeholder="请输入重量/T" />
        </el-form-item>
        <el-form-item label="设计费单价" prop="designFeeUnitPrice">
          <el-input v-model="form.designFeeUnitPrice" placeholder="请输入设计费单价" />
        </el-form-item>
        <el-form-item label="设计费总额" prop="designFeeTotal">
          <el-input v-model="form.designFeeTotal" placeholder="请输入设计费总额" />
        </el-form-item>
        <el-form-item label="佣金单价" prop="commissionUnitPrice">
          <el-input v-model="form.commissionUnitPrice" placeholder="请输入佣金单价" />
        </el-form-item>
        <el-form-item label="佣金总额" prop="commissionTotal">
          <el-input v-model="form.commissionTotal" placeholder="请输入佣金总额" />
        </el-form-item>
        <el-form-item label="其他费用单价" prop="otherFeeUnitPrice">
          <el-input v-model="form.otherFeeUnitPrice" placeholder="请输入其他费用单价" />
        </el-form-item>
        <el-form-item label="其他费用总额" prop="otherFeeTotal">
          <el-input v-model="form.otherFeeTotal" placeholder="请输入其他费用总额" />
        </el-form-item>
        <el-form-item label="费用总金额" prop="totalFeeAmount">
          <el-input v-model="form.totalFeeAmount" placeholder="请输入费用总金额" />
        </el-form-item>
        <el-form-item label="清单所属月份" prop="ownMonth">
          <el-input v-model="form.ownMonth" placeholder="请输入清单所属月份" />
        </el-form-item>
        <el-form-item label="确认人" prop="confirmUserId">
          <el-input v-model="form.confirmUserId" placeholder="请输入确认人" />
        </el-form-item>
        <el-form-item label="确认日期" prop="confirmDate">
          <el-date-picker clearable
            v-model="form.confirmDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择确认日期">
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
import { listProjectFeeStatement, getProjectFeeStatement, delProjectFeeStatement, addProjectFeeStatement, updateProjectFeeStatement } from "@/api/bus/projectFeeStatement";

export default {
  name: "ProjectFeeStatement",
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
      // 项目费用清单主表格数据
      projectFeeStatementList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        statementNo: null,
        settleNo: null,
        settleDate: null,
        projectId: null,
        projectName: null,
        companyId: null,
        companyName: null,
        deptId: null,
        deptName: null,
        orderId: null,
        orderNo: null,
        productId: null,
        weight: null,
        designFeeUnitPrice: null,
        designFeeTotal: null,
        commissionUnitPrice: null,
        commissionTotal: null,
        otherFeeUnitPrice: null,
        otherFeeTotal: null,
        totalFeeAmount: null,
        ownMonth: null,
        confirmStatus: null,
        confirmUserId: null,
        confirmDate: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        statementNo: [
          { required: true, message: "清单编号不能为空", trigger: "blur" }
        ],
        settleNo: [
          { required: true, message: "结算单编号不能为空", trigger: "blur" }
        ],
        settleDate: [
          { required: true, message: "结算时间不能为空", trigger: "blur" }
        ],
        projectId: [
          { required: true, message: "项目ID不能为空", trigger: "blur" }
        ],
        projectName: [
          { required: true, message: "项目名称不能为空", trigger: "blur" }
        ],
        companyId: [
          { required: true, message: "客户ID不能为空", trigger: "blur" }
        ],
        companyName: [
          { required: true, message: "客户名称不能为空", trigger: "blur" }
        ],
        deptId: [
          { required: true, message: "本方公司ID不能为空", trigger: "blur" }
        ],
        deptName: [
          { required: true, message: "本方公司名称不能为空", trigger: "blur" }
        ],
        orderId: [
          { required: true, message: "订单id不能为空", trigger: "blur" }
        ],
        orderNo: [
          { required: true, message: "订单编号不能为空", trigger: "blur" }
        ],
        productId: [
          { required: true, message: "产品id不能为空", trigger: "blur" }
        ],
        weight: [
          { required: true, message: "重量/T不能为空", trigger: "blur" }
        ],
        designFeeUnitPrice: [
          { required: true, message: "设计费单价不能为空", trigger: "blur" }
        ],
        ownMonth: [
          { required: true, message: "清单所属月份不能为空", trigger: "blur" }
        ],
        confirmStatus: [
          { required: true, message: "确认状态：1-待确认 2-已确认 3-已驳回 4-已取消不能为空", trigger: "change" }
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
    /** 查询项目费用清单主列表 */
    getList() {
      this.loading = true;
      listProjectFeeStatement(this.queryParams).then(response => {
        this.projectFeeStatementList = response.rows;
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
        statementNo: null,
        settleNo: null,
        settleDate: null,
        projectId: null,
        projectName: null,
        companyId: null,
        companyName: null,
        deptId: null,
        deptName: null,
        orderId: null,
        orderNo: null,
        productId: null,
        weight: null,
        designFeeUnitPrice: null,
        designFeeTotal: null,
        commissionUnitPrice: null,
        commissionTotal: null,
        otherFeeUnitPrice: null,
        otherFeeTotal: null,
        totalFeeAmount: null,
        ownMonth: null,
        confirmStatus: null,
        confirmUserId: null,
        confirmDate: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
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
      this.title = "添加项目费用清单主";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getProjectFeeStatement(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改项目费用清单主";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateProjectFeeStatement(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addProjectFeeStatement(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除项目费用清单主编号为"' + ids + '"的数据项？').then(function() {
        return delProjectFeeStatement(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/projectFeeStatement/export', {
        ...this.queryParams
      }, `projectFeeStatement_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
