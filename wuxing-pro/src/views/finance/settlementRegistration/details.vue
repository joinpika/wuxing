<template>
  <div class="app-container">
    <!-- 基础信息标题 -->
    <div class="page-header">
      <h3 class="page-title">基础信息</h3>
    </div>

    <!-- 基础信息区域 -->
    <div class="basic-info-section">
      <el-row :gutter="20">
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">物流主体公司:</span>
            <span class="info-value">{{ basicInfo.logisticsCompany }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">合计:</span>
            <span class="info-value">{{ basicInfo.totalAmount }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">运费总金额:</span>
            <span class="info-value">{{ basicInfo.totalFreightAmount }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">上传附件:</span>
            <span class="info-value file-link">{{ basicInfo.attachment }}</span>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 15px;">
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">备注:</span>
            <span class="info-value">{{ basicInfo.remark }}</span>
          </div>
        </el-col>
      </el-row>
    </div>

    <!-- 标签页区域 -->
    <div class="tabs-section">
      <el-tabs v-model="activeTab" class="detail-tabs">
        <el-tab-pane label="物流结算明细" name="logistics"></el-tab-pane>
        <el-tab-pane label="产品明细" name="product"></el-tab-pane>
      </el-tabs>

      <!-- 操作按钮 -->
      <div class="tab-actions">
        <el-button type="primary" size="small" @click="handlePrint">打印</el-button>
      </div>
    </div>

    <!-- 数据表格 -->
    <el-table 
      v-loading="loading" 
      :data="detailList" 
      border 
      style="width: 100%" 
      class="detail-table"
    >
      <el-table-column label="序号" type="index" width="60" align="center" />
      <el-table-column label="本方公司" align="center" prop="ourCompany" width="80" />
      <el-table-column label="客户名称" align="center" prop="customerName" width="140" />
      <el-table-column label="项目名称" align="center" prop="projectName" width="100" />
      <el-table-column label="销售订单编号" align="center" prop="salesOrderNumber" width="120" />
      <el-table-column label="发货单号" align="center" prop="deliveryNumber" width="100" />
      <el-table-column label="经营单号" align="center" prop="businessNumber" width="100" />
      <el-table-column label="经营件数" align="center" prop="businessQuantity" width="80" />
      <el-table-column label="经营重量/T" align="center" prop="businessWeight" width="100" />
      <el-table-column label="运费单价" align="center" prop="freightUnitPrice" width="80" />
      <el-table-column label="运费总金额" align="center" prop="totalFreightAmount" width="100" />
      <el-table-column label="发货时间" align="center" prop="deliveryTime" width="140" />
    </el-table>
  </div>
</template>

<script>
export default {
  name: "SettlementDetails",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 当前激活的标签页
      activeTab: "logistics",
      // 基础信息
      basicInfo: {
        logisticsCompany: "CXXXXXX司",
        totalAmount: "900.00",
        totalFreightAmount: "900,000.00",
        attachment: "9396483.pdf",
        remark: "这是备注"
      },
      // 详情列表数据
      detailList: []
    };
  },
  created() {
    this.getDetailData();
  },
  methods: {
    /** 获取详情数据 */
    getDetailData() {
      this.loading = true;
      // 模拟数据
      setTimeout(() => {
        this.detailList = [
          {
            id: 1,
            ourCompany: "青兴",
            customerName: "XX建设工程有限公司",
            projectName: "XXX",
            salesOrderNumber: "8839992",
            deliveryNumber: "8839992",
            businessNumber: "8839992",
            businessQuantity: "2",
            businessWeight: "220.00",
            freightUnitPrice: "160",
            totalFreightAmount: "122,000",
            deliveryTime: "2025-08-10 12:00:00"
          },
          {
            id: 2,
            ourCompany: "青兴",
            customerName: "XX建设工程有限公司",
            projectName: "XXX",
            salesOrderNumber: "8839992",
            deliveryNumber: "8839992",
            businessNumber: "8839992",
            businessQuantity: "2",
            businessWeight: "220.00",
            freightUnitPrice: "160",
            totalFreightAmount: "122,000",
            deliveryTime: "2025-08-10 12:00:00"
          },
          {
            id: 3,
            ourCompany: "青兴",
            customerName: "XX建设工程有限公司",
            projectName: "XXX",
            salesOrderNumber: "8839992",
            deliveryNumber: "8839992",
            businessNumber: "8839992",
            businessQuantity: "2",
            businessWeight: "220.00",
            freightUnitPrice: "160",
            totalFreightAmount: "122,000",
            deliveryTime: "2025-08-10 12:00:00"
          },
          {
            id: 4,
            ourCompany: "青兴",
            customerName: "XX建设工程有限公司",
            projectName: "XXX",
            salesOrderNumber: "8839992",
            deliveryNumber: "8839992",
            businessNumber: "8839992",
            businessQuantity: "2",
            businessWeight: "220.00",
            freightUnitPrice: "160",
            totalFreightAmount: "122,000",
            deliveryTime: "2025-08-10 12:00:00"
          },
          {
            id: 5,
            ourCompany: "青兴",
            customerName: "XX建设工程有限公司",
            projectName: "XXX",
            salesOrderNumber: "8839992",
            deliveryNumber: "8839992",
            businessNumber: "8839992",
            businessQuantity: "2",
            businessWeight: "220.00",
            freightUnitPrice: "160",
            totalFreightAmount: "122,000",
            deliveryTime: "2025-08-10 12:00:00"
          },
          {
            id: 6,
            ourCompany: "青兴",
            customerName: "XX建设工程有限公司",
            projectName: "XXX",
            salesOrderNumber: "8839992",
            deliveryNumber: "8839992",
            businessNumber: "8839992",
            businessQuantity: "2",
            businessWeight: "220.00",
            freightUnitPrice: "160",
            totalFreightAmount: "122,000",
            deliveryTime: "2025-08-10 12:00:00"
          },
          {
            id: 7,
            ourCompany: "青兴",
            customerName: "XX建设工程有限公司",
            projectName: "XXX",
            salesOrderNumber: "8839992",
            deliveryNumber: "8839992",
            businessNumber: "8839992",
            businessQuantity: "2",
            businessWeight: "220.00",
            freightUnitPrice: "160",
            totalFreightAmount: "122,000",
            deliveryTime: "2025-08-10 12:00:00",
            remark: "本次公司备案中国人寿保险每工1年+保险月日中号"
          }
        ];
        this.loading = false;
      }, 500);
    },
    /** 打印按钮操作 */
    handlePrint() {
      this.$message.info("打印功能待开发");
    }
  }
};
</script>

<style scoped>
.app-container {
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.page-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin: 0;
}

.basic-info-section {
  margin-bottom: 30px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 4px;
  border: 1px solid #e9ecef;
}

.info-item {
  margin-bottom: 10px;
  display: flex;
  align-items: center;
}

.info-label {
  font-weight: bold;
  color: #333;
  margin-right: 8px;
  min-width: 100px;
}

.info-value {
  color: #606266;
  flex: 1;
}

.file-link {
  color: #409EFF;
  cursor: pointer;
}

.file-link:hover {
  color: #66b1ff;
}

.tabs-section {
  position: relative;
  margin-bottom: 20px;
}

.detail-tabs {
  margin-bottom: 0;
}

.detail-tabs .el-tabs__item {
  font-size: 14px;
  padding: 0 20px;
}

.detail-tabs .el-tabs__item.is-active {
  color: #409EFF;
  font-weight: bold;
}

.tab-actions {
  position: absolute;
  right: 0;
  top: 0;
  z-index: 10;
}

.detail-table {
  font-size: 12px;
}

.detail-table .el-table__cell {
  padding: 8px 0;
}

.detail-table .el-table__header-wrapper {
  background-color: #f5f7fa;
}

.detail-table .el-table__header th {
  background-color: #f5f7fa;
  color: #333;
  font-weight: bold;
}

/* 表格边框样式 */
.detail-table.el-table--border .el-table__cell {
  border-right: 1px solid #EBEEF5;
}

.detail-table.el-table--border .el-table__header th:first-child .cell,
.detail-table.el-table--border .el-table__body td:first-child .cell {
  padding-left: 10px;
}
</style>