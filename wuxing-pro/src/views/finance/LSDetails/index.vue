<template>
  <div class="app-container">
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
          <div class="stat-title">待结算运费产品质量合计（吨）</div>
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
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="80px">
      <el-form-item label="客户名称:" prop="customerName">
        <el-select v-model="queryParams.customerName" placeholder="XX建设工程有限公司" clearable >
          <el-option label="XX建设工程有限公司" value="XX建设工程有限公司"></el-option>
          <el-option label="其他公司" value="其他公司"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="项目名称:" prop="projectName">
        <el-select v-model="queryParams.projectName" placeholder="XX建设工程" clearable >
          <el-option label="XX建设工程" value="XX建设工程"></el-option>
          <el-option label="其他项目" value="其他项目"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="结算日期:" prop="settlementDate">
        <el-input v-model="queryParams.settlementDate" placeholder="请输入" clearable style="width: 120px" />
      </el-form-item>
      <el-form-item label="结算单号:" prop="settlementNumber">
        <el-input v-model="queryParams.settlementNumber" placeholder="请输入" clearable style="width: 120px" />
      </el-form-item>
      <el-form-item label="结算状态:" prop="settlementStatus">
        <el-select v-model="queryParams.settlementStatus" placeholder="全部" clearable style="width: 100px">
          <el-option label="全部" value=""></el-option>
          <el-option label="待结算" value="0"></el-option>
          <el-option label="已结算" value="1"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <!-- 数据表格 -->
    <el-table v-loading="loading" :data="lsDetailsList" border style="width: 100%" class="ls-table">
      <el-table-column label="物流公司" align="center" prop="logisticsCompany" />
      <el-table-column label="本方公司" align="center" prop="ourCompany" />
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="销售订单编号" align="center" prop="salesOrderNumber" />
      <el-table-column label="经营单号" align="center" prop="businessNumber" />
      <el-table-column label="物流费单价/吨" align="center" prop="logisticsPricePerTon" />
      <el-table-column label="经营重量" align="center" prop="businessWeight" />
      <el-table-column label="经营费用总计" align="center" prop="totalBusinessFee" />
      <el-table-column label="运费总金额" align="center" prop="totalFreightAmount" />
      <el-table-column label="结算日期" align="center" prop="settlementDate" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" @click="handleViewDetail(scope.row)" class="detail-link">查看明细</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize" @pagination="getList" />

    <!-- 查看明细对话框 -->
    <el-dialog title="物流费明细" :visible.sync="detailVisible" width="800px" append-to-body>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="物流公司">{{ detailData.logisticsCompany }}</el-descriptions-item>
        <el-descriptions-item label="本方公司">{{ detailData.ourCompany }}</el-descriptions-item>
        <el-descriptions-item label="客户名称">{{ detailData.customerName }}</el-descriptions-item>
        <el-descriptions-item label="项目名称">{{ detailData.projectName }}</el-descriptions-item>
        <el-descriptions-item label="销售订单编号">{{ detailData.salesOrderNumber }}</el-descriptions-item>
        <el-descriptions-item label="经营单号">{{ detailData.businessNumber }}</el-descriptions-item>
        <el-descriptions-item label="物流费单价/吨">{{ detailData.logisticsPricePerTon }}</el-descriptions-item>
        <el-descriptions-item label="经营重量">{{ detailData.businessWeight }}</el-descriptions-item>
        <el-descriptions-item label="经营费用总计">{{ detailData.totalBusinessFee }}</el-descriptions-item>
        <el-descriptions-item label="运费总金额">{{ detailData.totalFreightAmount }}</el-descriptions-item>
        <el-descriptions-item label="结算日期">{{ detailData.settlementDate }}</el-descriptions-item>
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
  name: 'LSDetails',
  data() {
    return {
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // LS明细表格数据
      lsDetailsList: [],
      // 详情对话框显示状态
      detailVisible: false,
      // 详情数据
      detailData: {},
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        customerName: null,
        projectName: null,
        settlementDate: null,
        settlementNumber: null,
        settlementStatus: null,
      },
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询LS明细列表 */
    getList() {
      this.loading = true;
      // 模拟数据
      setTimeout(() => {
        this.lsDetailsList = [
          {
            id: 1,
            logisticsCompany: '物流1',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            businessNumber: '8839992',
            logisticsPricePerTon: '2',
            businessWeight: '220.00',
            totalBusinessFee: '122.000',
            totalFreightAmount: '2025-08-10 12:0 0:00',
            settlementDate: '2025-08-10 12:0 0:00',
            status: '待结算',
          },
          {
            id: 2,
            logisticsCompany: '物流1',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            businessNumber: '8839992',
            logisticsPricePerTon: '2',
            businessWeight: '220.00',
            totalBusinessFee: '122.000',
            totalFreightAmount: '2025-08-10 12:0 0:00',
            settlementDate: '2025-08-10 12:0 0:00',
            status: '待结算',
          },
          {
            id: 3,
            logisticsCompany: '物流1',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            businessNumber: '8839992',
            logisticsPricePerTon: '2',
            businessWeight: '220.00',
            totalBusinessFee: '122.000',
            totalFreightAmount: '2025-08-10 12:0 0:00',
            settlementDate: '2025-08-10 12:0 0:00',
            status: '待结算',
          },
          {
            id: 4,
            logisticsCompany: '物流1',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            businessNumber: '8839992',
            logisticsPricePerTon: '2',
            businessWeight: '220.00',
            totalBusinessFee: '122.000',
            totalFreightAmount: '2025-08-10 12:0 0:00',
            settlementDate: '2025-08-10 12:0 0:00',
            status: '待结算',
          },
          {
            id: 5,
            logisticsCompany: '物流1',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            businessNumber: '8839992',
            logisticsPricePerTon: '2',
            businessWeight: '220.00',
            totalBusinessFee: '122.000',
            totalFreightAmount: '2025-08-10 12:0 0:00',
            settlementDate: '2025-08-10 12:0 0:00',
            status: '待结算',
          },
          {
            id: 6,
            logisticsCompany: '物流1',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            businessNumber: '8839992',
            logisticsPricePerTon: '2',
            businessWeight: '220.00',
            totalBusinessFee: '122.000',
            totalFreightAmount: '2025-08-10 12:0 0:00',
            settlementDate: '2025-08-10 12:0 0:00',
            status: '待结算',
          },
          {
            id: 7,
            logisticsCompany: '物流1',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            businessNumber: '8839992',
            logisticsPricePerTon: '2',
            businessWeight: '220.00',
            totalBusinessFee: '122.000',
            totalFreightAmount: '2025-08-10 12:0 0:00',
            settlementDate: '2025-08-10 12:0 0:00',
            status: '待结算',
          },
          {
            id: 8,
            logisticsCompany: '物流1',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            businessNumber: '8839992',
            logisticsPricePerTon: '2',
            businessWeight: '220.00',
            totalBusinessFee: '122.000',
            totalFreightAmount: '2025-08-10 12:0 0:00',
            settlementDate: '2025-08-10 12:0 0:00',
            status: '已结算',
          },
          {
            id: 9,
            logisticsCompany: '物流1',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            businessNumber: '8839992',
            logisticsPricePerTon: '2',
            businessWeight: '220.00',
            totalBusinessFee: '122.000',
            totalFreightAmount: '2025-08-10 12:0 0:00',
            settlementDate: '2025-08-10 12:0 0:00',
            status: '已结算',
          },
          {
            id: 10,
            logisticsCompany: '物流1',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            businessNumber: '8839992',
            logisticsPricePerTon: '2',
            businessWeight: '220.00',
            totalBusinessFee: '122.000',
            totalFreightAmount: '2025-08-10 12:0 0:00',
            settlementDate: '2025-08-10 12:0 0:00',
            status: '已结算',
          },
          {
            id: 11,
            logisticsCompany: '物流1',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            businessNumber: '8839992',
            logisticsPricePerTon: '2',
            businessWeight: '220.00',
            totalBusinessFee: '122.000',
            totalFreightAmount: '2025-08-10 12:0 0:00',
            settlementDate: '2025-08-10 12:0 0:00',
            status: '已结算',
          },
        ];
        this.total = this.lsDetailsList.length;
        this.loading = false;
      }, 500);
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
    /** 查看明细按钮操作 */
    handleViewDetail(row) {
      this.detailData = { ...row };
      this.detailVisible = true;
    },
  },
};
</script>

<style scoped>
.app-container {
  padding: 20px;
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
</style>
