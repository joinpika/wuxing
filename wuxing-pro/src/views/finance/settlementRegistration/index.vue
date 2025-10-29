<template>
  <div class="app-container">
    <!-- 标签页 -->
    <el-tabs v-model="activeTab" @tab-click="handleTabClick" class="settlement-tabs">
      <el-tab-pane label="全部" name="all"></el-tab-pane>
      <el-tab-pane label="待审核" name="pending"></el-tab-pane>
      <el-tab-pane label="已完成" name="completed"></el-tab-pane>
      <el-tab-pane label="审核驳回" name="rejected"></el-tab-pane>
    </el-tabs>
    <!-- 统计卡片区域 -->
    <el-row :gutter="20" class="stats-cards">
      <el-col :span="8">
        <div class="stat-card">
          <div class="stat-title">待结算运费合计（元）</div>
          <div class="stat-value">20493.03</div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="stat-card">
          <div class="stat-title">待结算运费产品重量合计（吨）</div>
          <div class="stat-value">20493.03</div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="stat-card">
          <div class="stat-title">已结算运费合计（元）</div>
          <div class="stat-value">20493.03</div>
        </div>
      </el-col>
    </el-row>

    <!-- 搜索表单 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="120px">
      <el-form-item label="物流公司主体:" prop="logisticsCompany">
        <el-select v-model="queryParams.logisticsCompany" placeholder="XX建设工程有限公司" clearable style="width: 200px">
          <el-option label="XX建设工程有限公司" value="XX建设工程有限公司"></el-option>
          <el-option label="其他公司" value="其他公司"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="本方公司:" prop="ourCompany">
        <el-select v-model="queryParams.ourCompany" placeholder="XX建设工程有限公司" clearable style="width: 200px">
          <el-option label="XX建设工程有限公司" value="XX建设工程有限公司"></el-option>
          <el-option label="其他公司" value="其他公司"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="物流费结算单号:" prop="settlementNumber">
        <el-input v-model="queryParams.settlementNumber" placeholder="请输入" clearable style="width: 150px" />
      </el-form-item>
      <el-form-item label="发起时间:" prop="processTime">
        <el-date-picker v-model="dateRangeTime" style="width: 240px" value-format="timestamp" type="datetimerange" range-separator="-" start-placeholder="开始时间" end-placeholder="结束时间" :default-time="['00:00:00', '23:59:59']"></el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain size="mini" @click="handleFSInitiated">运费结算发起</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <!-- 数据表格 -->
    <el-table v-loading="loading" :data="settlementList" border style="width: 100%" class="settlement-table">
      <el-table-column label="物流费结算单据" align="center" prop="settlementNumber" />
      <el-table-column label="物流公司主体" align="center" prop="logisticsCompany" />
      <el-table-column label="运费总金额" align="center" prop="totalFreightAmount" />
      <el-table-column label="审核状态" align="center" prop="auditStatus">
        <template slot-scope="scope">
          <!-- <span type="primary">{{ scope.row.auditStatus }}</span> -->
          <span v-if="scope.row.auditStatus === '待审核'" class="primary">待审核</span>
          <!-- <span v-else-if="scope.row.auditStatus === '代车'" class="danger">代车</span>
          <span v-else>{{ scope.row.auditStatus }}</span> -->
        </template>
      </el-table-column>
      <el-table-column label="备注" align="center" prop="remark" />
      <el-table-column label="发起时间" align="center" prop="processTime">
        <template slot-scope="scope">
          <span>{{ scope.row.processTime }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发起人" align="center" prop="processor" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" @click="handleViewDetail(scope.row)" class="detail-link">查看明细</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize" @pagination="getList" />

    <!-- 批量结算登记对话框 -->
    <el-dialog title="批量结算登记" :visible.sync="batchDialogVisible" width="600px" append-to-body>
      <el-form ref="batchForm" :model="batchForm" :rules="batchRules" label-width="120px">
        <el-form-item label="物流公司主体:" prop="logisticsCompany">
          <el-select v-model="batchForm.logisticsCompany" placeholder="请选择" style="width: 100%">
            <el-option label="XX建设工程有限公司" value="XX建设工程有限公司"></el-option>
            <el-option label="其他公司" value="其他公司"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="本方公司:" prop="ourCompany">
          <el-select v-model="batchForm.ourCompany" placeholder="请选择" style="width: 100%">
            <el-option label="XX建设工程有限公司" value="XX建设工程有限公司"></el-option>
            <el-option label="其他公司" value="其他公司"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="结算时间范围:" prop="settlementTimeRange">
          <el-date-picker v-model="batchForm.settlementTimeRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="yyyy-MM-dd" style="width: 100%"></el-date-picker>
        </el-form-item>
        <el-form-item label="备注:" prop="remark">
          <el-input v-model="batchForm.remark" type="textarea" placeholder="请输入备注信息" :rows="3" style="width: 100%"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="batchDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitBatchForm">确 定</el-button>
      </div>
    </el-dialog>

    <!-- 查看明细对话框 -->
    <el-dialog title="结算明细" :visible.sync="detailVisible" width="800px" append-to-body>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="结算单号">{{ detailData.settlementNumber }}</el-descriptions-item>
        <el-descriptions-item label="物流公司主体">{{ detailData.logisticsCompany }}</el-descriptions-item>
        <el-descriptions-item label="运费总金额">{{ detailData.totalFreightAmount }}</el-descriptions-item>
        <el-descriptions-item label="审核状态">
          <el-tag v-if="detailData.auditStatus === '待审核'" type="warning">待审核</el-tag>
          <el-tag v-else-if="detailData.auditStatus === '已完成'" type="success">已完成</el-tag>
          <el-tag v-else-if="detailData.auditStatus === '审核驳回'" type="danger">审核驳回</el-tag>
          <el-tag v-else type="info">{{ detailData.auditStatus }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="处理时间">{{ detailData.processTime }}</el-descriptions-item>
        <el-descriptions-item label="处理人">{{ detailData.processor }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ detailData.remark || '无' }}</el-descriptions-item>
      </el-descriptions>
      <div slot="footer" class="dialog-footer">
        <el-button @click="detailVisible = false">关 闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'SettlementRegistration',
  data() {
    return {
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 结算登记表格数据
      settlementList: [],
      // 当前激活的标签页
      activeTab: 'all',
      // 批量登记对话框显示状态
      batchDialogVisible: false,
      // 详情对话框显示状态
      detailVisible: false,
      // 详情数据
      detailData: {},
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        logisticsCompany: null,
        ourCompany: null,
        settlementNumber: null,
        processTime: null,
        auditStatus: null,
      },
      // 批量登记表单
      batchForm: {
        logisticsCompany: null,
        ourCompany: null,
        settlementTimeRange: null,
        remark: '',
      },
      // 批量登记表单验证
      batchRules: {
        logisticsCompany: [{ required: true, message: '请选择物流公司主体', trigger: 'change' }],
        ourCompany: [{ required: true, message: '请选择本方公司', trigger: 'change' }],
        settlementTimeRange: [{ required: true, message: '请选择结算时间范围', trigger: 'change' }],
      },
      dateRangeTime: [],
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询结算登记列表 */
    getList() {
      this.loading = true;
      // 模拟数据
      setTimeout(() => {
        this.settlementList = [
          {
            id: 1,
            settlementNumber: '8839992',
            logisticsCompany: 'XXX',
            totalFreightAmount: '122,000',
            auditStatus: '待审核',
            remark: '',
            processTime: '2025-08-10 12:00:00',
            processor: '张三',
          },
          {
            id: 2,
            settlementNumber: '8839992',
            logisticsCompany: 'XXX',
            totalFreightAmount: '122,000',
            auditStatus: '待审核',
            remark: '',
            processTime: '2025-08-10 12:00:00',
            processor: '张三',
          },
          {
            id: 3,
            settlementNumber: '8839992',
            logisticsCompany: 'XXX',
            totalFreightAmount: '122,000',
            auditStatus: '待审核',
            remark: '',
            processTime: '2025-08-10 12:00:00',
            processor: '张三',
          },
          {
            id: 4,
            settlementNumber: '8839992',
            logisticsCompany: 'XXX',
            totalFreightAmount: '122,000',
            auditStatus: '待审核',
            remark: '',
            processTime: '2025-08-10 12:00:00',
            processor: '张三',
          },
          {
            id: 5,
            settlementNumber: '8839992',
            logisticsCompany: 'XXX',
            totalFreightAmount: '122,000',
            auditStatus: '待审核',
            remark: '',
            processTime: '2025-08-10 12:00:00',
            processor: '张三',
          },
          {
            id: 6,
            settlementNumber: '8839992',
            logisticsCompany: 'XXX',
            totalFreightAmount: '122,000',
            auditStatus: '待审核',
            remark: '',
            processTime: '2025-08-10 12:00:00',
            processor: '张三',
          },
          {
            id: 7,
            settlementNumber: '8839992',
            logisticsCompany: 'XXX',
            totalFreightAmount: '122,000',
            auditStatus: '待审核',
            remark: '',
            processTime: '2025-08-10 12:00:00',
            processor: '张三',
          },
          {
            id: 8,
            settlementNumber: '8839992',
            logisticsCompany: 'XXX',
            totalFreightAmount: '122,000',
            auditStatus: '待审核',
            remark: '',
            processTime: '2025-08-10 12:00:00',
            processor: '张三',
          },
          {
            id: 9,
            settlementNumber: '8839992',
            logisticsCompany: 'XXX',
            totalFreightAmount: '122,000',
            auditStatus: '待审核',
            remark: '',
            processTime: '2025-08-10 12:00:00',
            processor: '张三',
          },
          {
            id: 10,
            settlementNumber: '8839992',
            logisticsCompany: 'XXX',
            totalFreightAmount: '122,000',
            auditStatus: '待审核',
            remark: '',
            processTime: '2025-08-10 12:00:00',
            processor: '张三',
          },
          {
            id: 11,
            settlementNumber: '8839992',
            logisticsCompany: 'XXX',
            totalFreightAmount: '122,000',
            auditStatus: '待审核',
            remark: '',
            processTime: '2025-08-10 12:00:00',
            processor: '张三',
          },
          {
            id: 12,
            settlementNumber: '8839992',
            logisticsCompany: 'XXX',
            totalFreightAmount: '122,000',
            auditStatus: '待审核',
            remark: '',
            processTime: '2025-08-10 12:00:00',
            processor: '张三',
          },
        ];
        this.total = this.settlementList.length;
        this.loading = false;
      }, 500);
    },
    // 标签页切换
    handleTabClick(tab) {
      this.queryParams.auditStatus = tab.name === 'all' ? null : tab.name;
      this.getList();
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
    /** 运费结算发起 */
    handleFSInitiated() {
      //   this.resetBatchForm();
      //   this.batchDialogVisible = true;
      // this.$refs.launchDialog.showDialog();
      this.$router.push({ path: '/finance/finance/settlementRegistration/launch' });
    },
    /** 查看明细按钮操作 */
    handleViewDetail(row) {
      // this.detailData = { ...row };
      // this.detailVisible = true;
      this.$router.push({ path: '/finance/finance/settlementRegistration/details' });
    },
    /** 重置批量登记表单 */
    resetBatchForm() {
      this.batchForm = {
        logisticsCompany: null,
        ourCompany: null,
        settlementTimeRange: null,
        remark: '',
      };
      this.$refs.batchForm && this.$refs.batchForm.resetFields();
    },
    /** 提交批量登记表单 */
    submitBatchForm() {
      this.$refs.batchForm.validate(valid => {
        if (valid) {
          // 提交逻辑
          this.$message.success('批量结算登记成功');
          this.batchDialogVisible = false;
          this.getList();
        } else {
          this.$message.error('请完善必填信息');
        }
      });
    },
  },
};
</script>

<style scoped>
.app-container {
  padding: 20px;
}

/* 标签页样式 */
.settlement-tabs {
  margin-bottom: 20px;
}

.settlement-tabs .el-tabs__item {
  font-size: 14px;
  padding: 0 20px;
}

.settlement-tabs .el-tabs__item.is-active {
  color: #409eff;
  font-weight: bold;
}

/* 统计卡片样式 */
.stats-cards {
  margin-bottom: 20px;
}

.stat-card {
  background-color: rgba(240, 244, 255, 1);
  border: 1px solid rgba(154, 181, 255, 1);
  border-radius: 4px;
  padding: 20px;
  text-align: center;
}

.stat-title {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #409eff;
}

.mb8 {
  margin-bottom: 8px;
}

/* 表格样式 */
.settlement-table {
  font-size: 12px;
}

.settlement-table .el-table__cell {
  padding: 8px 0;
}

.detail-link {
  color: #409eff;
  text-decoration: none;
}

.detail-link:hover {
  color: #66b1ff;
}

.el-form-item {
  margin-bottom: 15px;
}

.dialog-footer {
  text-align: center;
}

.el-descriptions {
  margin-top: 20px;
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
