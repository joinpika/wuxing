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

    <!-- 新增返利对话框 -->
    <el-dialog title="新增返利" :visible.sync="open" width="800px" append-to-body class="rebate-dialog">
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <!-- 本方公司 -->
        <el-form-item label="本方公司:" prop="ourCompany" required>
          <el-select v-model="form.ourCompany" placeholder="1" style="width: 100%" @change="handleCompanyChange">
            <el-option label="1" value="1"></el-option>
            <el-option label="青兴" value="青兴"></el-option>
            <el-option label="其他公司" value="其他公司"></el-option>
          </el-select>
        </el-form-item>

        <!-- 客户 -->
        <el-form-item label="客户:" prop="customerName" required>
          <el-select v-model="form.customerName" placeholder="1" style="width: 100%" @change="handleCustomerChange">
            <el-option label="1" value="1"></el-option>
            <el-option label="客户A" value="客户A"></el-option>
            <el-option label="客户B" value="客户B"></el-option>
          </el-select>
        </el-form-item>

        <!-- 金额信息显示区域 -->
        <div class="amount-info-section">
          <div class="amount-item">
            <span class="amount-label">应收款:</span>
            <span class="amount-value red">200,000.00</span>
          </div>
          <div class="amount-item">
            <span class="amount-label">已收款:</span>
            <span class="amount-value">49,000.00</span>
          </div>
          <div class="amount-item">
            <span class="amount-label">已开票:</span>
            <span class="amount-value">49,000.00</span>
          </div>
          <div class="amount-item">
            <span class="amount-label">未开票:</span>
            <span class="amount-value">49,000.00</span>
          </div>
        </div>

        <!-- 返利金额 -->
        <el-form-item label="返利金额:" prop="rebateAmount" required>
          <div class="rebate-amount-container">
            <el-input v-model="form.rebateAmount" placeholder="请输入" style="width: 100%" />
            <!-- <div class="rebate-tooltip">
              <div class="tooltip-number">2</div>
              <div class="tooltip-content">
                <div class="tooltip-title">带出的内容包括计算保证金一致</div>
                <div class="tooltip-detail">详情</div>
              </div>
            </div> -->
          </div>
        </el-form-item>

        <!-- 月份 -->
        <el-form-item label="月份:" prop="month" required>
          <el-input v-model="form.month" placeholder="请输入" style="width: 100%" />
        </el-form-item>

        <!-- 备注 -->
        <el-form-item label="备注:" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入" :rows="4" style="width: 100%" />
        </el-form-item>

        <!-- 附件 -->
        <el-form-item label="附件:" prop="attachment">
          <!-- <el-upload
            class="upload-demo"
            action="#"
            :on-preview="handlePreview"
            :on-remove="handleRemove"
            :file-list="fileList"
            :auto-upload="false"
          >
            <el-button size="small" type="primary">上传</el-button>
            <div slot="tip" class="el-upload__tip">支持上传jpg,jpeg,png,pdf</div>
          </el-upload> -->
          <!-- <CustomUpload v-model="form.attachment" /> -->
          <custom-upload v-model="form.attachment" :max-size="10" accept=".jpg,.jpeg,.png,.pdf"  />
          <!-- <span>支持上传jpeg,jpg,png,pdf格式文件</span> -->
        </el-form-item>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">提交</el-button>
        <el-button @click="cancel">取消</el-button>
      </div>
    </el-dialog>

    <!-- 查看详情对话框 -->
    <el-dialog title="返利详情" :visible.sync="detailVisible" width="800px" append-to-body>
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
    </el-dialog>
  </div>
</template>

<script>
import CustomUpload from '@/components/upload/upload.vue';
export default {
  name: 'FinanceRebate',
  components: {
    CustomUpload,
  },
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
      // 文件列表
      fileList: [],
      // 表单校验
      rules: {
        customerName: [{ required: true, message: '客户名称不能为空', trigger: 'change' }],
        ourCompany: [{ required: true, message: '本方公司不能为空', trigger: 'change' }],
        rebateAmount: [{ required: true, message: '返利金额不能为空', trigger: 'blur' }],
        month: [{ required: true, message: '月份不能为空', trigger: 'blur' }],
      },
      fileUrl: [],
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
        rebateAmount: null,
        month: null,
        remark: null,
      };
      this.fileList = [];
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
    /** 公司变更处理 */
    handleCompanyChange(value) {
      console.log('公司变更:', value);
      // 这里可以根据公司变更加载对应的客户列表
    },
    /** 客户变更处理 */
    handleCustomerChange(value) {
      console.log('客户变更:', value);
      // 这里可以根据客户变更加载对应的金额信息
    },
    /** 文件预览 */
    handlePreview(file) {
      console.log('预览文件:', file);
    },
    /** 文件删除 */
    handleRemove(file, fileList) {
      console.log('删除文件:', file);
      this.fileList = fileList;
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

/* 新增返利对话框样式 */
.rebate-dialog .el-dialog__body {
  padding: 20px 25px;
}

.amount-info-section {
  display: flex;
  justify-content: space-between;
  background-color: #f5f5f5;
  padding: 15px;
  margin: 15px 0;
  border-radius: 4px;
  border: 1px solid #e4e7ed;
}

.amount-item {
  text-align: center;
}

.amount-label {
  font-weight: bold;
  margin-right: 8px;
  color: #606266;
}

.amount-value {
  font-weight: bold;
  font-size: 16px;
  color: #606266;
}

.amount-value.red {
  color: #f56c6c;
}

.rebate-amount-container {
  display: flex;
  align-items: flex-start;
  position: relative;
}

/* .rebate-tooltip {
  margin-left: 10px;
  position: relative;
}

.tooltip-number {
  width: 20px;
  height: 20px;
  background-color: #ffd04b;
  color: #333;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  cursor: pointer;
}

.tooltip-content {
  position: absolute;
  top: 25px;
  left: -100px;
  width: 200px;
  background-color: #ffd04b;
  border: 1px solid #e6a23c;
  border-radius: 4px;
  padding: 10px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.tooltip-title {
  font-size: 12px;
  color: #333;
  margin-bottom: 5px;
  font-weight: bold;
}

.tooltip-detail {
  font-size: 11px;
  color: #666;
} */

.el-upload__tip {
  color: #999;
  font-size: 12px;
  margin-top: 5px;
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
