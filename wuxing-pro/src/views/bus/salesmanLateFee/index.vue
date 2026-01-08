<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="滞纳金编号" prop="lateFeeNo">
        <el-input
          v-model="queryParams.lateFeeNo"
          placeholder="请输入滞纳金编号"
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
      <el-form-item label="部门ID" prop="departmentId">
        <el-input
          v-model="queryParams.departmentId"
          placeholder="请输入部门ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="部门名称" prop="departmentName">
        <el-input
          v-model="queryParams.departmentName"
          placeholder="请输入部门名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="滞纳金总额" prop="lateFee">
        <el-input
          v-model="queryParams.lateFee"
          placeholder="请输入滞纳金总额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="其他扣款" prop="otherFee">
        <el-input
          v-model="queryParams.otherFee"
          placeholder="请输入其他扣款"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="备注" prop="remarks">
        <el-input
          v-model="queryParams.remarks"
          placeholder="请输入备注"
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
      <el-form-item label="审批人ID" prop="auditorId">
        <el-input
          v-model="queryParams.auditorId"
          placeholder="请输入审批人ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="审批人姓名" prop="auditorName">
        <el-input
          v-model="queryParams.auditorName"
          placeholder="请输入审批人姓名"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="审核日期" prop="auditDate">
        <el-date-picker clearable
          v-model="queryParams.auditDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择审核日期">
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
          v-hasPermi="['bus:salesmanLateFee:add']"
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
          v-hasPermi="['bus:salesmanLateFee:edit']"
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
          v-hasPermi="['bus:salesmanLateFee:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesmanLateFee:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesmanLateFeeList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="滞纳金编号" align="center" prop="lateFeeNo" />
      <el-table-column label="客户ID" align="center" prop="companyId" />
      <el-table-column label="客户名称" align="center" prop="companyName" />
      <el-table-column label="本方公司ID" align="center" prop="deptId" />
      <el-table-column label="本方公司名称" align="center" prop="deptName" />
      <el-table-column label="部门ID" align="center" prop="departmentId" />
      <el-table-column label="部门名称" align="center" prop="departmentName" />
      <el-table-column label="滞纳金总额" align="center" prop="lateFee" />
      <el-table-column label="其他扣款" align="center" prop="otherFee" />
      <el-table-column label="备注" align="center" prop="remarks" />
      <el-table-column label="审核状态：1-待审核 2-审核通过 3-已驳回" align="center" prop="auditStatus" />
      <el-table-column label="审核意见" align="center" prop="auditOpinion" />
      <el-table-column label="结算状态：1-未结算 2-已结算,业务员确认了登记明细中的扣款 3-冻结,已经登记到提成表中的" align="center" prop="settleStatus" />
      <el-table-column label="结算日期" align="center" prop="settleDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.settleDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="审批人ID" align="center" prop="auditorId" />
      <el-table-column label="审批人姓名" align="center" prop="auditorName" />
      <el-table-column label="审核日期" align="center" prop="auditDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.auditDate, '{y}-{m}-{d}') }}</span>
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
            v-hasPermi="['bus:salesmanLateFee:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            style="color: #f56c6c;"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesmanLateFee:remove']"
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

    <!-- 添加或修改业务员滞纳金主对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="滞纳金编号" prop="lateFeeNo">
          <el-input v-model="form.lateFeeNo" placeholder="请输入滞纳金编号" />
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
        <el-form-item label="部门ID" prop="departmentId">
          <el-input v-model="form.departmentId" placeholder="请输入部门ID" />
        </el-form-item>
        <el-form-item label="部门名称" prop="departmentName">
          <el-input v-model="form.departmentName" placeholder="请输入部门名称" />
        </el-form-item>
        <el-form-item label="滞纳金总额" prop="lateFee">
          <el-input v-model="form.lateFee" placeholder="请输入滞纳金总额" />
        </el-form-item>
        <el-form-item label="其他扣款" prop="otherFee">
          <el-input v-model="form.otherFee" placeholder="请输入其他扣款" />
        </el-form-item>
        <el-form-item label="备注" prop="remarks">
          <el-input v-model="form.remarks" placeholder="请输入备注" />
        </el-form-item>
        <el-form-item label="审核意见" prop="auditOpinion">
          <el-input v-model="form.auditOpinion" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="结算日期" prop="settleDate">
          <el-date-picker clearable
            v-model="form.settleDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择结算日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="审批人ID" prop="auditorId">
          <el-input v-model="form.auditorId" placeholder="请输入审批人ID" />
        </el-form-item>
        <el-form-item label="审批人姓名" prop="auditorName">
          <el-input v-model="form.auditorName" placeholder="请输入审批人姓名" />
        </el-form-item>
        <el-form-item label="审核日期" prop="auditDate">
          <el-date-picker clearable
            v-model="form.auditDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择审核日期">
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
import { listSalesmanLateFee, getSalesmanLateFee, delSalesmanLateFee, addSalesmanLateFee, updateSalesmanLateFee } from "@/api/bus/salesmanLateFee";

export default {
  name: "SalesmanLateFee",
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
      // 业务员滞纳金主表格数据
      salesmanLateFeeList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        lateFeeNo: null,
        companyId: null,
        companyName: null,
        deptId: null,
        deptName: null,
        departmentId: null,
        departmentName: null,
        lateFee: null,
        otherFee: null,
        remarks: null,
        auditStatus: null,
        auditOpinion: null,
        settleStatus: null,
        settleDate: null,
        auditorId: null,
        auditorName: null,
        auditDate: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        lateFeeNo: [
          { required: true, message: "滞纳金编号不能为空", trigger: "blur" }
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
        departmentId: [
          { required: true, message: "部门ID不能为空", trigger: "blur" }
        ],
        departmentName: [
          { required: true, message: "部门名称不能为空", trigger: "blur" }
        ],
        lateFee: [
          { required: true, message: "滞纳金总额不能为空", trigger: "blur" }
        ],
        otherFee: [
          { required: true, message: "其他扣款不能为空", trigger: "blur" }
        ],
        auditStatus: [
          { required: true, message: "审核状态：1-待审核 2-审核通过 3-已驳回不能为空", trigger: "change" }
        ],
        settleStatus: [
          { required: true, message: "结算状态：1-未结算 2-已结算,业务员确认了登记明细中的扣款 3-冻结,已经登记到提成表中的不能为空", trigger: "change" }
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
    /** 查询业务员滞纳金主列表 */
    getList() {
      this.loading = true;
      listSalesmanLateFee(this.queryParams).then(response => {
        this.salesmanLateFeeList = response.rows;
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
        lateFeeNo: null,
        companyId: null,
        companyName: null,
        deptId: null,
        deptName: null,
        departmentId: null,
        departmentName: null,
        lateFee: null,
        otherFee: null,
        remarks: null,
        auditStatus: null,
        auditOpinion: null,
        settleStatus: null,
        settleDate: null,
        auditorId: null,
        auditorName: null,
        auditDate: null,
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
      this.title = "添加业务员滞纳金主";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesmanLateFee(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改业务员滞纳金主";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesmanLateFee(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesmanLateFee(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除业务员滞纳金主编号为"' + ids + '"的数据项？').then(function() {
        return delSalesmanLateFee(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesmanLateFee/export', {
        ...this.queryParams
      }, `salesmanLateFee_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
