<template>
  <div class="app-container">
    <!-- 搜索表单 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="60px">
      <el-form-item label="业务员:" prop="salesperson">
        <el-select v-model="queryParams.salesperson" placeholder="请选择" clearable style="width: 150px">
          <el-option label="全部" value=""></el-option>
          <el-option label="张三" value="张三"></el-option>
          <el-option label="李四" value="李四"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="项目:" prop="project">
        <el-select v-model="queryParams.project" placeholder="请选择" clearable style="width: 150px">
          <el-option label="全部" value=""></el-option>
          <el-option label="项目1" value="项目1"></el-option>
          <el-option label="项目2" value="项目2"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="月份:" prop="month">
        <el-date-picker v-model="value2" type="month" placeholder="选择月"></el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate">导出</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="info" plain icon="el-icon-upload2" size="mini" @click="handleImport">导入</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <!-- 数据表格 -->
    <el-table v-loading="loading" :data="commissionList" @selection-change="handleSelectionChange" border>
      <el-table-column type="selection" align="center" />
      <el-table-column label="月份" align="center" prop="month" />
      <el-table-column label="业务员姓名" align="center" prop="salespersonName" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="材质" align="center" prop="material" />
      <el-table-column label="提成元素数量" align="center" prop="commissionElementQty" />
      <el-table-column label="提成元素单价" align="center" prop="commissionElementPrice" />
      <el-table-column label="更新时间" align="center" prop="updateTime">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.updateTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" align="center" prop="updater" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize" @pagination="getList" />

    <!-- 添加或修改提成规则对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="业务姓名:" prop="salespersonName">
          <el-select v-model="form.salespersonName" placeholder="请选择业务员" style="width: 100%">
            <el-option label="张三" value="张三"></el-option>
            <el-option label="李四" value="李四"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称:" prop="projectName">
          <!-- <el-input v-model="form.projectName" placeholder="请输入项目名称" /> -->
          <el-select v-model="form.salespersonName" placeholder="请选择项目" style="width: 100%">
            <el-option v-for="item in projectOption" :key="item.value" :label="item.label" :value="item.value" clearable />
          </el-select>
        </el-form-item>
        <el-form-item label="材质:" prop="material">
          <!-- <el-input v-model="form.material" placeholder="请输入材质" /> -->
          <el-select v-model="form.material" placeholder="请选择项目" style="width: 100%">
            <el-option v-for="item in materialOption" :key="item.value" :label="item.label" :value="item.value" clearable />
          </el-select>
        </el-form-item>
        <el-form-item label="前期提成单价:" prop="commissionElementQty">
          <el-input v-model="form.commissionElementQty" placeholder="请输入前期提成单价" />
        </el-form-item>
        <el-form-item label="后期提成单价:" prop="commissionElementPrice">
          <el-input v-model="form.commissionElementPrice" placeholder="请输入后期提成单价" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="submitForm">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'CommissionRules',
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
      // 提成规则表格数据
      commissionList: [],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        salesperson: null,
        project: null,
        month: '3',
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        salespersonName: [{ required: true, message: '业务员不能为空', trigger: 'change' }],
        projectName: [{ required: true, message: '项目名称不能为空', trigger: 'blur' }],
        material: [{ required: true, message: '材质不能为空', trigger: 'blur' }],
        commissionElementQty: [{ required: true, message: '提成元素数量不能为空', trigger: 'blur' }],
        commissionElementPrice: [{ required: true, message: '提成元素单价不能为空', trigger: 'blur' }],
      },
      value2: '',
      // 项目选项
      projectOption: [
        { label: '项目1', value: '项目1' },
        { label: '项目2', value: '项目2' },
        { label: '项目3', value: '项目3' },
      ],
      // 材质选项
      materialOption: [
        { label: '60', value: '60' },
        { label: '80', value: '80' },
        { label: '100', value: '100' },
      ],
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询提成规则列表 */
    getList() {
      this.loading = true;
      // 模拟数据
      setTimeout(() => {
        this.commissionList = [
          {
            id: 1,
            month: '2025-08',
            salespersonName: '张三',
            projectName: 'XXX',
            material: '60',
            commissionElementQty: '50',
            commissionElementPrice: '2025-08-19',
            updateTime: '2025-08-19',
            updater: '张三',
          },
          {
            id: 2,
            month: '2025-08',
            salespersonName: '张三',
            projectName: 'XXX',
            material: '60',
            commissionElementQty: '50',
            commissionElementPrice: '2025-08-19',
            updateTime: '2025-08-19',
            updater: '张三',
          },
          {
            id: 3,
            month: '2025-08',
            salespersonName: '张三',
            projectName: 'XXX',
            material: '60',
            commissionElementQty: '50',
            commissionElementPrice: '2025-08-19',
            updateTime: '2025-08-19',
            updater: '张三',
          },
        ];
        this.total = this.commissionList.length;
        this.loading = false;
      }, 500);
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
        salespersonName: null,
        projectName: null,
        material: null,
        commissionElementQty: null,
        commissionElementPrice: null,
        month: null,
      };
      this.resetForm('form');
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm');
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = '新增';
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      // 模拟获取详情
      this.form = { ...row };
      this.open = true;
      this.title = '修改';
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            // 修改逻辑
            this.$modal.msgSuccess('修改成功');
            this.open = false;
            this.getList();
          } else {
            // 新增逻辑
            this.$modal.msgSuccess('新增成功');
            this.open = false;
            this.getList();
          }
        }
      });
    },
    /** 导入按钮操作 */
    handleImport() {
      this.$message.info('导入功能待开发');
    },
  },
};
</script>

<style scoped>
.app-container {
  padding: 20px;
}

.mb8 {
  margin-bottom: 8px;
}

.el-table {
  font-size: 14px;
}

.el-form-item {
  margin-bottom: 18px;
}

.dialog-footer {
  text-align: center;
}
</style>
