<template>
  <div class="app-container">
    <!-- 标签页 -->
    <el-tabs v-model="activeTab" @tab-click="handleTabClick" class="rebate-tabs">
      <el-tab-pane label="全部" name="all"></el-tab-pane>
      <el-tab-pane label="待审核" name="pending"></el-tab-pane>
      <el-tab-pane label="审核通过" name="approved"></el-tab-pane>
      <el-tab-pane label="审核驳回" name="rejected"></el-tab-pane>
    </el-tabs>

    <!-- 搜索表单 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="80px">
      <el-form-item label="客户名称:" prop="customerName">
        <el-select v-model="queryParams.customerName" placeholder="请选择" clearable style="width: 150px">
          <el-option label="全部" value=""></el-option>
          <el-option label="客户A" value="客户A"></el-option>
          <el-option label="客户B" value="客户B"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="结算状态:" prop="settlementStatus">
        <el-select v-model="queryParams.settlementStatus" placeholder="全部" clearable style="width: 150px">
          <el-option label="全部" value=""></el-option>
          <el-option label="未结算" value="0"></el-option>
          <el-option label="已结算" value="1"></el-option>
        </el-select>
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
        <el-button type="success" plain icon="el-icon-download" size="mini" @click="handleExport">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <!-- 数据表格 -->
    <el-table v-loading="loading" :data="rebateList" @selection-change="handleSelectionChange" border>
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="本方公司" align="center" prop="ourCompany" />
      <el-table-column label="返利金额" align="center" prop="projectName" />
      <el-table-column label="审核状态" align="center" prop="auditStatus">
        <template slot-scope="scope">
          <span class="primary" @click="handleViewDetail(scope.row)">{{ scope.row.auditStatus }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" align="center" prop="remark" />
      <el-table-column label="结算状态" align="center" prop="businessStatus">
        <template slot-scope="scope">
          <span v-if="scope.row.businessStatus === '未结算'" class="warning">未结算</span>
          <span v-else-if="scope.row.businessStatus === '已结算'" class="success">已结算</span>
          <span v-else class="warning">{{ scope.row.businessStatus }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" align="center" prop="registrar" />
      <el-table-column label="创建时间" align="center" prop="registrationTime">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.registrationTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="审批人" align="center" prop="applicant" />
      <el-table-column label="审核时间" align="center" prop="applyTime">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.applyTime, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="120">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-view" @click="handleView(scope.row)">查看</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize" @pagination="getList" />

    <!-- 新增/编辑对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="客户名称:" prop="customerName">
          <el-select v-model="form.customerName" placeholder="请选择客户" style="width: 100%">
            <el-option label="客户A" value="客户A"></el-option>
            <el-option label="客户B" value="客户B"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="本方公司:" prop="ourCompany">
          <el-input v-model="form.ourCompany" placeholder="请输入本方公司" />
        </el-form-item>
        <el-form-item label="项目名称:" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="备注:" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入备注" :rows="3" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="submitForm">确 定</el-button>
      </div>
    </el-dialog>

    <!-- 查看详情对话框 -->
    <!-- <el-dialog title="返利详情" :visible.sync="detailVisible" width="800px" append-to-body>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="客户名称">{{ detailData.customerName }}</el-descriptions-item>
        <el-descriptions-item label="本方公司">{{ detailData.ourCompany }}</el-descriptions-item>
        <el-descriptions-item label="项目名称">{{ detailData.projectName }}</el-descriptions-item>
        <el-descriptions-item label="审核状态">
          <el-tag v-if="detailData.auditStatus === '审核通过'" type="success">审核通过</el-tag>
          <el-tag v-else-if="detailData.auditStatus === '待审核'" type="warning">待审核</el-tag>
          <el-tag v-else-if="detailData.auditStatus === '审核驳回'" type="danger">审核驳回</el-tag>
          <el-tag v-else type="info">{{ detailData.auditStatus }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="经营状况">
          <el-tag v-if="detailData.businessStatus === '已结算'" type="success">已结算</el-tag>
          <el-tag v-else-if="detailData.businessStatus === '未结算'" type="warning">未结算</el-tag>
          <el-tag v-else type="info">{{ detailData.businessStatus }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="登记人">{{ detailData.registrar }}</el-descriptions-item>
        <el-descriptions-item label="登记时间">{{ detailData.registrationTime }}</el-descriptions-item>
        <el-descriptions-item label="申请人">{{ detailData.applicant }}</el-descriptions-item>
        <el-descriptions-item label="申请时间">{{ detailData.applyTime }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ detailData.remark || '无' }}</el-descriptions-item>
      </el-descriptions>
      <div slot="footer" class="dialog-footer">
        <el-button @click="detailVisible = false">关 闭</el-button>
      </div>
    </el-dialog> -->
  </div>
</template>

<script>
export default {
  name: 'FinanceRebate',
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
      // 返利表格数据
      rebateList: [],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      // 详情对话框显示状态
      detailVisible: false,
      // 详情数据
      detailData: {},
      // 当前激活的标签页
      activeTab: 'all',
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        customerName: null,
        settlementStatus: null,
        auditStatus: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        customerName: [{ required: true, message: '客户名称不能为空', trigger: 'change' }],
        ourCompany: [{ required: true, message: '本方公司不能为空', trigger: 'blur' }],
        projectName: [{ required: true, message: '项目名称不能为空', trigger: 'blur' }],
      },
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询返利列表 */
    getList() {
      this.loading = true;
      // 模拟数据
      setTimeout(() => {
        this.rebateList = [
          {
            id: 1,
            customerName: 'XXX',
            ourCompany: '青兴',
            projectName: 'XXX',
            auditStatus: '审核通过',
            remark: '备注',
            businessStatus: '未结算',
            registrar: '张三',
            registrationTime: '2025-08-19',
            applicant: '李四',
            applyTime: '2025-08-19 19:00:00',
          },
          {
            id: 2,
            customerName: 'XXX',
            ourCompany: '青兴',
            projectName: 'XXX',
            auditStatus: '审核通过',
            remark: '备注',
            businessStatus: '已结算',
            registrar: '张三',
            registrationTime: '2025-08-19',
            applicant: '李四',
            applyTime: '2025-08-19 19:00:00',
          },
          {
            id: 3,
            customerName: 'XXX',
            ourCompany: '青兴',
            projectName: 'XXX',
            auditStatus: '审核通过',
            remark: '备注',
            businessStatus: '未结算',
            registrar: '张三',
            registrationTime: '2025-08-19',
            applicant: '李四',
            applyTime: '2025-08-19 19:00:00',
          },
        ];
        this.total = this.rebateList.length;
        this.loading = false;
      }, 500);
    },
    // 标签页切换
    handleTabClick(tab) {
      this.queryParams.auditStatus = tab.name === 'all' ? null : tab.name;
      this.getList();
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
        customerName: null,
        ourCompany: null,
        projectName: null,
        remark: null,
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
      this.title = '添加返利';
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      // 模拟获取详情
      this.form = { ...row };
      this.open = true;
      this.title = '修改返利';
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            // 修改逻辑
            this.$message.success('修改成功');
            this.open = false;
            this.getList();
          } else {
            // 新增逻辑
            this.$message.success('新增成功');
            this.open = false;
            this.getList();
          }
        }
      });
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.detailData = { ...row };
      this.detailVisible = true;
    },
    /** 查看详情链接操作 */
    handleViewDetail(row) {
      this.handleView(row);
    },
    /** 导出按钮操作 */
    handleExport() {
      this.$message.info('导出功能待开发');
    },
  },
};
</script>

<style scoped>
.app-container {
  padding: 20px;
}

.rebate-tabs {
  margin-bottom: 20px;
}

.rebate-tabs .el-tabs__item {
  font-size: 14px;
  padding: 0 20px;
}

.rebate-tabs .el-tabs__item.is-active {
  color: #409eff;
  font-weight: bold;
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

.el-descriptions {
  margin-top: 20px;
}

.el-link {
  font-weight: normal;
}
.success {
  color: #67c23a;
}
.warning {
  color: #e6a23c;
}
.danger {
  color: #f56c6c;
}
.primary {
  color: #409eff;
}
</style>
