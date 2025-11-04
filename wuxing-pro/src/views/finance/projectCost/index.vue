<template>
  <div class="app-container">
    <!-- 搜索组件 -->
    <el-form
      v-show="showSearch"
      ref="queryForm"
      :model="queryParams"
      size="small"
      :inline="true"
      label-width="80px"
    >
      <el-form-item label="项目名称:" prop="projectName">
        <el-select
          v-model="queryParams.projectName"
          placeholder="请选择项目"
          clearable
          style="width: 150px"
        >
          <el-option label="全部" value="" />
          <el-option
            v-for="item in projectOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="时间段:" prop="timeRange">
        <el-select
          v-model="queryParams.timeRange"
          placeholder="请选择时间段"
          clearable
          style="width: 150px"
        >
          <el-option label="全部" value="" />
          <el-option label="本月" value="currentMonth" />
          <el-option label="上个月" value="lastMonth" />
          <el-option label="本季度" value="currentQuarter" />
          <el-option label="本年度" value="currentYear" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          icon="el-icon-search"
          size="mini"
          @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
          >重置</el-button
        >
      </el-form-item>
    </el-form>

    <!-- 表格上方按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['finance:projectCost:add']"
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          >新增</el-button
        >
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>

    <!-- 数据表格 -->
    <el-table
      v-loading="loading"
      :data="projectCostList"
    >
      <el-table-column label="月份" align="center" prop="month" width="100" />
      <el-table-column label="项目名称" align="center" prop="projectName" min-width="150" />
      
      <!-- 设计费单价 -->
      <el-table-column label="设计费单价" align="center" prop="designFee" width="120">
        <template slot-scope="scope">
          <el-input
            v-if="scope.row.editing"
            v-model="scope.row.editDesignFee"
            size="small"
            placeholder="设计费"
          />
          <span v-else>{{ scope.row.designFee || '0.00' }}</span>
        </template>
      </el-table-column>
      
      <!-- 佣金单价 -->
      <el-table-column label="佣金单价" align="center" prop="commissionFee" width="120">
        <template slot-scope="scope">
          <el-input
            v-if="scope.row.editing"
            v-model="scope.row.editCommissionFee"
            size="small"
            placeholder="佣金"
          />
          <span v-else>{{ scope.row.commissionFee || '0.00' }}</span>
        </template>
      </el-table-column>
      
      <!-- 其他费用单价 -->
      <el-table-column label="其他费用单价" align="center" prop="otherFee" width="120">
        <template slot-scope="scope">
          <el-input
            v-if="scope.row.editing"
            v-model="scope.row.editOtherFee"
            size="small"
            placeholder="其他费用"
          />
          <span v-else>{{ scope.row.otherFee || '0.00' }}</span>
        </template>
      </el-table-column>
      
      <el-table-column label="创建人" align="center" prop="createdBy" width="100" />
      <el-table-column
        label="创建时间"
        align="center"
        prop="createdTime"
        width="180"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, "{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
        width="200"
      >
        <template slot-scope="scope">
          <!-- 编辑状态显示保存和取消按钮 -->
          <template v-if="scope.row.editing">
            <el-button
              size="mini"
              type="text"
              icon="el-icon-check"
              @click="handleSave(scope.row)"
              >保存</el-button
            >
            <el-button
              size="mini"
              type="text"
              icon="el-icon-close"
              @click="handleCancel(scope.row)"
              >取消</el-button
            >
          </template>
          <!-- 非编辑状态显示编辑按钮 -->
          <template v-else>
            <el-button
              v-hasPermi="['finance:projectCost:edit']"
              size="mini"
              type="text"
              icon="el-icon-edit"
              @click="handleEdit(scope.row)"
              >编辑</el-button
            >
          </template>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 新增项目费用对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="项目名称" prop="projectName">
          <el-select
            v-model="form.projectName"
            placeholder="请选择项目"
            clearable
            style="width: 100%"
          >
            <el-option
              v-for="item in projectOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="规则" prop="rules">
          <el-checkbox-group v-model="form.rules" style="width: 100%">
            <el-checkbox label="designFee">设计费</el-checkbox>
            <el-checkbox label="commissionFee">佣金</el-checkbox>
            <el-checkbox label="otherFee">其他费用</el-checkbox>
          </el-checkbox-group>
        </el-form-item>

        <el-form-item v-if="form.rules.includes('designFee')" label="设计费单价" prop="designFee">
          <el-input
            v-model="form.designFee"
            placeholder="请输入设计费单价"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item v-if="form.rules.includes('commissionFee')" label="佣金单价" prop="commissionFee">
          <el-input
            v-model="form.commissionFee"
            placeholder="请输入佣金单价"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item v-if="form.rules.includes('otherFee')" label="其他费用单价" prop="otherFee">
          <el-input
            v-model="form.otherFee"
            placeholder="请输入其他费用单价"
            style="width: 100%"
          />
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
export default {
  name: "ProjectCost",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 项目费用表格数据
      projectCostList: [],
      // 项目选项
      projectOptions: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        projectName: null,
        timeRange: null,
      },
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 表单参数
      form: {
        projectName: null,
        rules: [],
        designFee: null,
        commissionFee: null,
        otherFee: null,
      },
      // 表单校验
      rules: {
        projectName: [
          { required: true, message: "项目名称不能为空", trigger: "change" },
        ],
        rules: [
          { required: true, message: "请至少选择一项规则", trigger: "change" },
        ],
        designFee: [
          {
            pattern: /^\d+(\.\d{1,2})?$/,
            message: "请输入正确的金额格式",
            trigger: "blur",
          },
        ],
        commissionFee: [
          {
            pattern: /^\d+(\.\d{1,2})?$/,
            message: "请输入正确的金额格式",
            trigger: "blur",
          },
        ],
        otherFee: [
          {
            pattern: /^\d+(\.\d{1,2})?$/,
            message: "请输入正确的金额格式",
            trigger: "blur",
          },
        ],
      },
    };
  },
  created() {
    this.getList();
    this.getProjectOptions();
  },
  methods: {
    /** 查询项目费用列表 */
    getList() {
      this.loading = true;
      // 模拟数据，实际项目中需要调用API
      setTimeout(() => {
        this.projectCostList = [
          {
            id: 1,
            month: "2024-01",
            projectName: "项目A",
            designFee: "1,000.00",
            commissionFee: "500.00",
            otherFee: "200.00",
            createdBy: "张三",
            createdTime: "2024-01-15 10:30:00",
            editing: false,
            editDesignFee: "",
            editCommissionFee: "",
            editOtherFee: "",
          },
          {
            id: 2,
            month: "2024-01",
            projectName: "项目B",
            designFee: "1,500.00",
            commissionFee: "800.00",
            otherFee: "300.00",
            createdBy: "李四",
            createdTime: "2024-01-14 09:15:00",
            editing: false,
            editDesignFee: "",
            editCommissionFee: "",
            editOtherFee: "",
          },
          {
            id: 3,
            month: "2024-02",
            projectName: "项目A",
            designFee: "1,200.00",
            commissionFee: "600.00",
            otherFee: "250.00",
            createdBy: "王五",
            createdTime: "2024-02-10 14:20:00",
            editing: false,
            editDesignFee: "",
            editCommissionFee: "",
            editOtherFee: "",
          },
        ];
        this.total = this.projectCostList.length;
        this.loading = false;
      }, 500);
    },
    /** 获取项目选项 */
    getProjectOptions() {
      // 模拟获取项目列表，实际项目中需要调用API
      this.projectOptions = [
        { value: "项目A", label: "项目A" },
        { value: "项目B", label: "项目B" },
        { value: "项目C", label: "项目C" },
      ];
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
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "新增项目费用";
    },
    /** 编辑按钮操作 */
    handleEdit(row) {
      // 进入编辑状态
      row.editing = true;
      row.editDesignFee = row.designFee;
      row.editCommissionFee = row.commissionFee;
      row.editOtherFee = row.otherFee;
    },
    /** 保存按钮操作 */
    handleSave(row) {
      // 验证输入
      if (!this.validateFeeInput(row.editDesignFee) || 
          !this.validateFeeInput(row.editCommissionFee) || 
          !this.validateFeeInput(row.editOtherFee)) {
        this.$message.error("请输入正确的金额格式");
        return;
      }
      
      // 保存数据
      row.designFee = row.editDesignFee;
      row.commissionFee = row.editCommissionFee;
      row.otherFee = row.editOtherFee;
      row.editing = false;
      
      // 模拟保存到服务器
      this.$message.success("保存成功");
    },
    /** 取消按钮操作 */
    handleCancel(row) {
      // 取消编辑，恢复原值
      row.editing = false;
      row.editDesignFee = "";
      row.editCommissionFee = "";
      row.editOtherFee = "";
    },
    /** 验证金额输入 */
    validateFeeInput(value) {
      if (!value) return true; // 允许为空
      const pattern = /^\d+(\.\d{1,2})?$/;
      return pattern.test(value.replace(/,/g, ''));
    },
    
    /** 表单重置 */
    reset() {
      this.form = {
        projectName: null,
        rules: [],
        designFee: null,
        commissionFee: null,
        otherFee: null,
      };
      this.resetForm("form");
    },
    
    /** 取消按钮 */
    cancel() {
      this.open = false;
      this.reset();
    },
    
    /** 提交表单 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          // 验证选中的规则对应的金额是否填写
          if (this.form.rules.includes('designFee') && !this.form.designFee) {
            this.$message.error("请填写设计费单价");
            return;
          }
          if (this.form.rules.includes('commissionFee') && !this.form.commissionFee) {
            this.$message.error("请填写佣金单价");
            return;
          }
          if (this.form.rules.includes('otherFee') && !this.form.otherFee) {
            this.$message.error("请填写其他费用单价");
            return;
          }
          
          // 模拟提交数据，实际项目中需要调用API
          const currentMonth = new Date().toISOString().slice(0, 7); // 获取当前月份 YYYY-MM
          
          // 创建新的项目费用记录
          const newRecord = {
            id: Date.now(),
            month: currentMonth,
            projectName: this.form.projectName,
            designFee: this.form.designFee || "0.00",
            commissionFee: this.form.commissionFee || "0.00",
            otherFee: this.form.otherFee || "0.00",
            createdBy: "当前用户", // 实际项目中应该获取当前登录用户
            createdTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
            editing: false,
            editDesignFee: "",
            editCommissionFee: "",
            editOtherFee: "",
          };
          
          // 添加到表格数据
          this.projectCostList.unshift(newRecord);
          this.total = this.projectCostList.length;
          
          this.$modal.msgSuccess("新增成功");
          this.open = false;
        }
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.project-cost-table {
  margin-top: 20px;
}

.el-table .cell {
  white-space: nowrap;
}

.el-input {
  width: 100%;
}
</style>
