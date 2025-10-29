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
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="90px">
      <el-form-item label="客户名称:" prop="customerName">
        <el-select v-model="queryParams.customerName" placeholder="XX建设工程有限公司" clearable>
          <el-option label="XX建设工程有限公司" value="XX建设工程有限公司"></el-option>
          <el-option label="其他公司" value="其他公司"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="项目名称:" prop="projectName">
        <el-select v-model="queryParams.projectName" placeholder="XX建设工程" clearable>
          <el-option label="XX建设工程" value="XX建设工程"></el-option>
          <el-option label="其他项目" value="其他项目"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="销售订单号:" prop="settlementDate">
        <el-input v-model="queryParams.settlementDate" placeholder="请输入" clearable />
      </el-form-item>
      <el-form-item label="结算单号:" prop="settlementNumber">
        <el-input v-model="queryParams.settlementNumber" placeholder="请输入" clearable />
      </el-form-item>
      <el-form-item label="结算状态:" prop="settlementStatus">
        <el-select v-model="queryParams.settlementStatus" placeholder="全部" clearable>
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
      <el-table-column label="结算单号" align="center" prop="businessNumber" />
      <el-table-column label="物流结算状态" align="center" prop="logisticsPricePerTon" />
      <el-table-column label="结算件数" align="center" prop="businessWeight" />
      <el-table-column label="结算重量/T" align="center" prop="totalBusinessFee" />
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
    <el-dialog title="基础信息" :visible.sync="detailVisible" width="1200px" append-to-body class="detail-dialog">
      <!-- 基础信息区域 -->
      <div class="basic-info-section">
        <el-row>
          <div class="info-item">
            <span class="info-label">物流主体公司:</span>
            <span class="info-value">{{ detailInfo.basicInfo.logisticsCompany }}</span>
          </div>
        </el-row>
        <el-row>
          <el-col :span="8">
            <div class="info-item">
              <span class="info-label">合计:</span>
              <span class="info-value">{{ detailInfo.basicInfo.totalAmount }}</span>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="info-item">
              <span class="info-label">运费总金额:</span>
              <span class="info-value">{{ detailInfo.basicInfo.totalFreightAmount }}</span>
            </div>
          </el-col>
        </el-row>
      </div>

      <!-- 产品明细标签页 -->
      <div class="product-detail-section">
        <el-tabs v-model="activeDetailTab" class="detail-tabs">
          <el-tab-pane label="产品明细" name="product">
            <el-button type="primary" size="mini" @click="handleExport" style="margin-bottom: 10px">导出</el-button>
            <!-- 详细数据表格 -->
            <el-table :data="detailInfo.detailList" border style="width: 100%" class="detail-table" show-summary :summary-method="getDetailSummaries">
              <el-table-column type="index" label="序号" width="50" align="center" />
              <el-table-column label="发货单号" align="center" prop="salesOrderNumber" width="100" />
              <el-table-column label="品种" align="center" prop="brand" width="80" />
              <el-table-column label="库存材质" align="center" prop="vehicleNumber" width="100" />
              <el-table-column label="合同材质" align="center" prop="plateNumber" width="100" />
              <el-table-column label="钢厂" align="center" prop="material" width="80" />
              <el-table-column label="仓库" align="center" prop="color" width="80" />
              <el-table-column label="规格" align="center" prop="model" width="80" />
              <el-table-column label="米数" align="center" prop="specification" width="80" />
              <el-table-column label="结算件数" align="center" prop="businessWeight" width="100" />
              <el-table-column label="结算重量/T" align="center" prop="businessQuantity" width="100" />
              <el-table-column label="运费单价" align="center" prop="businessAmount" width="100" />
              <el-table-column label="运费总金额" align="center" prop="freightAmount" width="100" />
              <el-table-column label="结算时间" align="center" prop="deliveryTime" width="140" />
              <el-table-column label="本方公司" align="center" prop="ourCompany" width="100" />
              <el-table-column label="客户名称" align="center" prop="customerName" width="120" />
              <el-table-column label="项目名称" align="center" prop="projectName" width="100" />
              <el-table-column label="销售订单编号" align="center" prop="salesOrderNumber2" width="120" />
            </el-table>
          </el-tab-pane>
        </el-tabs>
      </div>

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
      // 详细信息数据
      detailInfo: {
        basicInfo: {},
        detailList: [],
      },
      // 详情标签页
      activeDetailTab: 'product',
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
      // 模拟获取详细数据
      this.getDetailData(row.id);
    },

    /** 获取详细数据 */
    getDetailData(id) {
      // 模拟详细数据
      this.detailInfo = {
        basicInfo: {
          logisticsCompany: 'CXXXXXX司',
          totalAmount: '900.00',
          totalFreightAmount: '900,000.00',
        },
        detailList: [
          {
            id: 1,
            salesOrderNumber: '8839992',
            brand: '德龙',
            vehicleNumber: '马钢6546C',
            plateNumber: '马钢6546C',
            material: '钢筋',
            color: '金色',
            model: 'φ22*9',
            specification: '米',
            businessWeight: '2',
            businessQuantity: '220.00',
            businessAmount: '100',
            freightAmount: '122.000',
            deliveryTime: '2025-08-10 1 2:00:00',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber2: '8839992',
          },
          {
            id: 2,
            salesOrderNumber: '8839992',
            brand: '德龙',
            vehicleNumber: '马钢6546C',
            plateNumber: '马钢6546C',
            material: '钢筋',
            color: '金色',
            model: 'φ22*9',
            specification: '米',
            businessWeight: '2',
            businessQuantity: '220.00',
            businessAmount: '100',
            freightAmount: '122.000',
            deliveryTime: '2025-08-10 1 2:00:00',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber2: '8839992',
          },
          {
            id: 3,
            salesOrderNumber: '8839992',
            brand: '德龙',
            vehicleNumber: '马钢6546C',
            plateNumber: '马钢6546C',
            material: '钢筋',
            color: '金色',
            model: 'φ22*9',
            specification: '米',
            businessWeight: '2',
            businessQuantity: '220.00',
            businessAmount: '166',
            freightAmount: '122.000',
            deliveryTime: '2025-08-10 1 2:00:00',
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber2: '8839992',
          },
        ],
      };
    },

    /** 详情表格合计方法 */
    getDetailSummaries(param) {
      const { columns, data } = param;
      const sums = [];
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '';
          return;
        }
        if (index === 1) {
          sums[index] = '';
          return;
        }
        if (index === 2) {
          sums[index] = '';
          return;
        }
        if (index === 3) {
          sums[index] = '';
          return;
        }
        if (index === 4) {
          sums[index] = '';
          return;
        }
        if (index === 5) {
          sums[index] = '';
          return;
        }
        if (index === 6) {
          sums[index] = '';
          return;
        }
        if (index === 7) {
          sums[index] = '';
          return;
        }
        if (index === 8) {
          sums[index] = '';
          return;
        }
        if (index === 9) {
          // 经营重量
          // const values = data.map(item => Number(item.businessWeight) || 0);
          // sums[index] = values.reduce((prev, curr) => prev + curr, 0);
          // return;
          sums[index] = '';
          return;
        }
        if (index === 10) {
          //结算重量;
          const values = data.map(item => Number(item.businessQuantity) || 0);
          sums[index] = values.reduce((prev, curr) => prev + curr, 0).toFixed(2);
          return;
        }
        if (index === 11) {
          // 经营金额
          // const values = data.map(item => Number(item.businessAmount) || 0);
          // sums[index] = values.reduce((prev, curr) => prev + curr, 0).toFixed(2);
          // return;
          sums[index] = '';
          return;
        }
        if (index === 12) {
          // 运费金额
          const values = data.map(item => Number(item.freightAmount) || 0);
          sums[index] = values.reduce((prev, curr) => prev + curr, 0).toFixed(2);
          return;
        }
        sums[index] = '';
      });
      return sums;
    },
    handleExport() {
      // 导出逻辑
      console.log('导出');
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
