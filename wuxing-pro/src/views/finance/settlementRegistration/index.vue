<template>
  <div class="container">
    <!-- 标签页 -->
    <div class="padding-form" style="margin-top:0;">
      <el-tabs v-model="activeTab" class="settlement-tabs" @tab-click="handleTabClick">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待审核" name="pending" />
        <el-tab-pane label="已完成" name="completed" />
        <el-tab-pane label="审核驳回" name="rejected" />
      </el-tabs>
      <!-- 统计卡片区域 -->
      <el-row :gutter="20" class="stats-cards">
        <el-col :span="8">
          <div class="stat-card">
            <div class="stat-title">待结算运费合计（元）</div>
            <div class="stat-value">{{ infoData.pendingTotalFreightAmount || 0 }}</div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="stat-card">
            <div class="stat-title">待结算运费产品重量合计（吨）</div>
            <div class="stat-value">{{ infoData.pendingTotalWeight || 0 }}</div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="stat-card">
            <div class="stat-title">已结算运费合计（元）</div>
            <div class="stat-value">{{ infoData.settledTotalFreightAmount || 0 }}</div>
          </div>
        </el-col>
      </el-row>
      <!-- 搜索表单 -->
      <el-form
        v-show="showSearch"
        ref="queryForm"
        :model="queryForm"
        size="small"
        :inline="true"
        :label-width="labelWidth"
      >
        <el-form-item label="物流公司主体:" prop="logisticsCompanyId">
          <el-select v-model="queryForm.logisticsCompanyId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in logisticsOptions" :key="item.id" :label="item.companyName" :value="item.id" />
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="本方公司:" prop="deptId">
          <el-select v-model="queryForm.deptId" placeholder="请选择" style="width: 100%" clearable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item> -->
        <el-form-item label="物流运费结算单号:" prop="registrationNo">
          <el-input v-model="queryForm.registrationNo" placeholder="请输入" clearable class="form-input" @keyup.enter.native="handleQuery" />
        </el-form-item>
        <el-form-item label="发起时间:">
          <el-date-picker
            v-model="dateRangeTime"
            style="width: 240px"
            value-format="yyyy-MM-dd HH:mm:ss"
            type="datetimerange"
            range-separator="-"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            :default-time="['00:00:00', '23:59:59']"
          />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮 -->
    <div class="form-function btn-group">
      <el-button type="primary" icon="el-icon-plus" size="mini" @click="handleFSInitiated">运费结算发起</el-button>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table
        ref="mainTable"
        v-loading="loading"
        show-summary :summary-method="getTableSummaries"
        :data="tableData"
        style="width: 100%"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        border
      >
        <el-table-column
          label="物流运费结算单据"
          align="center"
          prop="registrationNo"
        />
        <el-table-column label="物流公司主体" align="center" prop="logisticsCompanyName" />
        <el-table-column label="运费总金额" align="center" prop="totalAmount" />
        <el-table-column label="审核状态" align="center" prop="registrationStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.registrationStatus === 0" class="info">未审核</span>
            <span v-if="scope.row.registrationStatus === 1" class="primary">待审核</span>
            <span v-else-if="scope.row.registrationStatus === 2" class="success">审核通过</span>
            <span v-else-if="scope.row.registrationStatus === 3" class="danger">审核驳回</span>
          </template>
        </el-table-column>
        <el-table-column label="备注" align="center" prop="remark" />
        <el-table-column label="发起时间" align="center" prop="createTime" />
        <el-table-column label="发起人" align="center" prop="createByName" />
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button
              size="mini"
              icon="el-icon-view"
              type="text"
              class="detail-link"
              @click="handleViewDetail(scope.row)"
            >查看</el-button>
            <!-- v-if="scope.row.registrationStatus == 0" -->
            <!-- 0-未审核 状态下可以发起审核 -->
            <el-button
              type="text"
              icon="el-icon-chat-line-square"
              class="form-btn-function"
              @click="handleApproval(scope.row)"
            >审核流程</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页 -->
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryForm.pageNum"
        :limit.sync="queryForm.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList"
      />
    </div>

    <!-- 批量结算登记对话框 -->
    <el-dialog title="批量结算登记" :visible.sync="batchDialogVisible" width="600px" append-to-body>
      <el-form ref="batchForm" :model="batchForm" :rules="batchRules" label-width="120px">
        <el-form-item label="物流公司主体:" prop="logisticsCompany">
          <el-select v-model="batchForm.logisticsCompany" placeholder="请选择" class="form-input">
            <el-option v-for="item in logisticsOptions" :key="item.id" :label="item.companyName" :value="item.id" />
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="本方公司:" prop="ourCompany">
          <el-select v-model="batchForm.deptId" placeholder="请选择" style="width: 100%" clearable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item> -->
        <el-form-item label="结算时间范围:" prop="settlementTimeRange">
          <el-date-picker
            v-model="batchForm.settlementTimeRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="备注:" prop="remark">
          <el-input
            v-model="batchForm.remark"
            type="textarea"
            placeholder="请输入备注信息"
            :rows="3"
            style="width: 100%"
          />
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
import { listBusLogisticsCompany } from '@/api/bus/busLogisticsCompany.js'
import { listOurCompanyAll } from '@/api/bus/index.js'
import { getFinanceLogistics } from '@/api/bus/financeLogisticsFee.js'
import { listFinanceLogisticsFeeSettle } from '@/api/bus/financeLogisticsFeeSettle.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  name: 'SettlementRegistration',
  mixins: [useColumnAutoWidth],
  data() {
    return {
      // 遮罩层
      loading: false,
      labelWidth: '140px',
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 结算登记表格数据
      tableData: [],
      // 当前激活的标签页
      activeTab: 'all',
      // 批量登记对话框显示状态
      batchDialogVisible: false,
      // 详情对话框显示状态
      detailVisible: false,
      // 详情数据
      detailData: {},
      logisticsOptions: [],
      companyOptions: [],
      // 查询参数
      queryForm: {
        pageNum: 1,
        pageSize: 100,
        logisticsCompanyId: null,
        registrationNo: '',
        beginTime: '',
        endTime: ''
      },
      // 批量登记表单
      batchForm: {
        logisticsCompany: null,
        ourCompany: null,
        settlementTimeRange: null,
        remark: ''
      },
      // 批量登记表单验证
      batchRules: {
        logisticsCompany: [{ required: true, message: '请选择物流公司主体', trigger: 'change' }],
        ourCompany: [{ required: true, message: '请选择本方公司', trigger: 'change' }],
        settlementTimeRange: [{ required: true, message: '请选择结算时间范围', trigger: 'change' }]
      },
      dateRangeTime: [],
      infoData: {}
    }
  },
  watch: {
    tableData: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getList()
    this.getStatistics()
    this.getLogistics()
    this.getCompanyList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    getStatistics() {
      const params = {
        logisticsCompanyId: this.queryForm.logisticsCompanyId,
        settleNo: this.queryForm.registrationNo,
        beginTime: this.dateRangeTime?.[0],
        endTime: this.dateRangeTime?.[1],
        pageNum: this.queryForm.pageNum,
        pageSize: this.queryForm.pageSize
      }
      getFinanceLogistics(params).then(res => {
        console.log(res, '========LS明细统计')
        if (res.code == 200) {
          this.infoData = res.data || {}
        }
      })
    },
    getLogistics() {
      listBusLogisticsCompany().then(res => {
        console.log(res, '======res物流公司')
        if (res.code == 200) {
          this.logisticsOptions = res.rows
        }
      })
    },
    getCompanyList() {
      listOurCompanyAll().then(res => {
        // console.log(res, '========所有本方公司')
        if (res.code == 200) {
          this.companyOptions = res.data
        }
      })
    },
    /** 查询结算登记列表 */
    getList() {
      this.loading = true
      const params = {
        pageNum: this.queryForm.pageNum,
        pageSize: this.queryForm.pageSize,
        logisticsCompanyId: this.queryForm.logisticsCompanyId,
        registrationNo: this.queryForm.registrationNo,
        beginTime: this.dateRangeTime?.[0],
        endTime: this.dateRangeTime?.[1],
        registrationStatus: this.queryForm.registrationStatus
      }
      listFinanceLogisticsFeeSettle(params).then(res => {
        console.log(res, '========结算登记列表')
        this.tableData = res.rows
        this.total = res.total
        this.loading = false
        this.autoFitColumns('mainTable')
      })
    },
    // 标签页切换
    handleTabClick(tab) {
      // 1-待审核 2-审核通过 3-审核驳回
      if (tab.name === 'all') {
        this.queryForm.registrationStatus = null
      } else if (tab.name === 'pending') {
        this.queryForm.registrationStatus = 1
      } else if (tab.name === 'completed') {
        this.queryForm.registrationStatus = 2
      } else if (tab.name === 'rejected') {
        this.queryForm.registrationStatus = 3
      }
      this.getList()
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryForm.pageNum = 1
      this.getStatistics()
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm')
      this.dateRangeTime = []
      this.handleQuery()
    },
    /** 运费结算发起 */
    handleFSInitiated() {
      //   this.resetBatchForm();
      //   this.batchDialogVisible = true;
      // this.$refs.launchDialog.showDialog();
      this.$router.push({ path: '/finance/finance/settlementRegistration/launch' })
    },
    /** 查看明细按钮操作 */
    handleViewDetail(row) {
      // this.detailData = { ...row };
      // this.detailVisible = true;
      this.$router.push({
        path: '/finance/finance/settlementRegistration/details',
        query: { id: row.id }
      })
    },
    handleApproval(row) {
      console.log(row, '=======发起审批')
      this.$router.push({
        path: '/salesManagement/review',
        query: {
          row: JSON.stringify(row)
        }
      })
    },
    /** 重置批量登记表单 */
    resetBatchForm() {
      this.batchForm = {
        logisticsCompany: null,
        ourCompany: null,
        settlementTimeRange: null,
        remark: ''
      }
      this.$refs.batchForm && this.$refs.batchForm.resetFields()
    },
    /** 提交批量登记表单 */
    submitBatchForm() {
      this.$refs.batchForm.validate(valid => {
        if (valid) {
          // 提交逻辑
          this.$message.success('批量结算登记成功')
          this.batchDialogVisible = false
          this.getList()
        } else {
          this.$message.error('请完善必填信息')
        }
      })
    }
  }
}
</script>

<style scoped>
/* 标签页样式 */
.settlement-tabs {
  margin-bottom: 20px;
}

.form-input {
  width: 220px;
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
