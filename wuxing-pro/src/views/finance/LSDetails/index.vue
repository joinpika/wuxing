<template>
  <div class="container">
    <!-- 统计卡片区域 -->
    <div class="form-function" style="margin-top:0;">
      <el-row :gutter="20" class="stats-cards">
        <el-col :span="8">
          <div class="stat-card">
            <div class="stat-title">待结算运费合计（元）</div>
            <div class="stat-value">{{ infoData.pendingTotalFreightAmount || 0 }}</div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="stat-card">
            <div class="stat-title">待结算运费产品质量合计（吨）</div>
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
        <el-form-item label="客户名称:" prop="companyId">
          <el-select v-model="queryForm.companyId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称:" prop="projectId">
          <el-select
            v-model="queryForm.projectId"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loadingPro"
          >
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="销售订单号:" prop="salesOrderNo">
          <el-input v-model="queryForm.salesOrderNo" placeholder="请输入" class="form-input" clearable @keyup.enter.native="handleQuery" />
        </el-form-item>
        <el-form-item label="结算单号:" prop="settleNo">
          <el-input v-model="queryForm.settleNo" placeholder="请输入" class="form-input" clearable @keyup.enter.native="handleQuery" />
        </el-form-item>
        <el-form-item label="结算状态:" prop="settleStatus">
          <el-select v-model="queryForm.settleStatus" placeholder="请选择" class="form-input" filterable clearable>
            <el-option label="全部" value="" />
            <el-option label="待结算" value="1" />
            <el-option label="已结算" value="2" />
            <el-option label="结算中" value="3" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table
        v-loading="loading"
        show-summary :summary-method="getTableSummaries"
        :data="lsDetailsList"
        style="width: 100%"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
      >
        <el-table-column label="物流公司" align="center" prop="logisticsCompanyName" width="150" :show-overflow-tooltip="true" />
        <el-table-column label="本方公司" align="center" prop="deptName" width="200px" :show-overflow-tooltip="true" />
        <el-table-column label="客户名称" align="center" prop="companyName" width="200px" :show-overflow-tooltip="true" />
        <el-table-column label="项目名称" align="center" prop="projectName" width="200px" :show-overflow-tooltip="true" />
        <el-table-column
          label="销售订单编号"
          align="center"
          prop="salesOrderNo"
          width="200px"
          :show-overflow-tooltip="true"
        />
        <el-table-column label="结算单号" align="center" prop="settleNo" width="200px" :show-overflow-tooltip="true" />
        <el-table-column label="物流结算状态" align="center" prop="settleStatus" width="120px">
          <template slot-scope="scope">
            <span v-if="scope.row.settleStatus === 1">待结算</span>
            <span v-else-if="scope.row.settleStatus === 2">已结算</span>
            <span v-else-if="scope.row.settleStatus === 3">结算中</span>

          </template>
        </el-table-column>
        <el-table-column label="结算件数" align="center" prop="settleQuantity" />
        <el-table-column label="结算重量/T" align="center" prop="settleWeight" width="130" />
        <el-table-column label="运费总金额" align="center" prop="totalFreightAmount" width="130" />
        <el-table-column label="结算时间" align="center" prop="settleDate" width="180" />
        <!-- <el-table-column prop="createBy" label="创建人" align="center" width="120" fixed="right" />
        <el-table-column prop="createTime" label="创建时间" align="center" width="170" fixed="right" /> -->
        <el-table-column label="操作" align="center" width="120" fixed="right" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button size="mini" type="text" class="detail-link" @click="handleViewDetail(scope.row)">查看明细</el-button>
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

  </div>
</template>

<script>
import { listCustomerAll } from '@/api/bus/index.js'
import { listFinanceLogisticsFee, getFinanceLogistics } from '@/api/bus/financeLogisticsFee.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
export default {
  name: 'LSDetails',
  data() {
    return {
      labelWidth: '120px',
      loadingPro: false,
      projectOptions: [],
      // 遮罩层
      // loading: true,
      loading: false,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // LS明细表格数据
      lsDetailsList: [],
      // 详情对话框显示状态
      detailVisible: false,
      customerOptions: [],
      // 详情数据
      // detailData: {},
      // 查询参数
      queryForm: {
        pageNum: 1,
        pageSize: 100,
        companyId: null,
        projectId: null,
        salesOrderNo: '',
        settleNo: '',
        settleStatus: null
      },
      infoData: {}
    }
  },
  created() {
    this.getList()
    this.getStatistics() // 统计
    this.getCustomerList()
  },
  methods: {
    getStatistics() {
      getFinanceLogistics(this.queryForm).then(res => {
        console.log(res, '========LS明细统计')
        if (res.code == 200) {
          this.infoData = res.data || {}
        }
      })
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code == 200) {
          this.customerOptions = res.rows
        }
      })
    },
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loadingPro = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        pageNum: 1,
        pageSize: 100,
        projectName: query
      }).then(res => {
        console.log(res, '========查询项目结果')
        if (res.code === 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(error => {
        this.projectOptions = []
      }).finally(() => {
        this.loadingPro = false
      })
    },
    /** 查询LS明细列表 */
    getList() {
      this.loading = true
      listFinanceLogisticsFee(this.queryForm).then(res => {
        console.log(res, '========LS明细列表')
        if (res.code == 200) {
          this.lsDetailsList = res.rows || []
          this.total = res.total || 0
        }
      }).finally(() => {
        this.loading = false
      })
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
      this.handleQuery()
    },
    /** 查看明细按钮操作 */
    handleViewDetail(row) {
      // this.detailData = { ...row };
      // this.detailVisible = true;
      // this.getDetailData(row.id);

      this.$router.push({
        path: '/finance/finance/LSDetails/details',
        query: {
          id: row.id
        }
      })
    }

  }
}
</script>

<style scoped>
/* 统计卡片样式 */
.stats-cards {
  margin-bottom: 20px;
}

.form-input {
  width: 220px;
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
  color: #3f6dea;
}

/* 表格样式 */
.ls-table {
  font-size: 12px;
}

.ls-table .el-table__cell {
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

/* 详情对话框样式 */
.detail-dialog .el-dialog__body {
  padding: 20px 25px;
}

/*
.basic-info-section {
  margin-bottom: 20px;
  padding: 15px;
  background-color: #f8f9fa;
  border-radius: 4px;
} */

.info-item {
  margin-bottom: 10px;
}

.info-label {
  font-weight: bold;
  color: #333;
  margin-right: 8px;
}

.info-value {
  color: #606266;
}

.product-detail-section {
  margin-top: 20px;
}

.detail-tabs .el-tabs__item {
  font-size: 14px;
  padding: 0 20px;
}

.detail-tabs .el-tabs__item.is-active {
  color: #409eff;
  font-weight: bold;
}

.detail-table {
  font-size: 12px;
}

.detail-table .el-table__cell {
  padding: 6px 0;
}

/* 详情表格合计行样式 */
.detail-table .el-table__footer-wrapper .el-table__footer .cell {
  font-weight: bold;
  color: #409eff;
}
</style>
