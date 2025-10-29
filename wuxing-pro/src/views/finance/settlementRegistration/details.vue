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
            <span class="info-label">上传附件:</span>
            <span class="info-value file-link">{{ basicInfo.attachment }}</span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <span class="info-label">备注:</span>
            <span class="info-value" style="display: inline-block; width: 60%; word-break: break-word">{{ basicInfo.remark }}</span>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">总重量:</span>
            <span class="info-value">{{ basicInfo.totalAmount }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">运费总金额:</span>
            <span class="info-value">{{ basicInfo.totalFreightAmount }}</span>
          </div>
        </el-col>
      </el-row>
    </div>

    <!-- 标签页区域 -->
    <div class="tabs-section">
      <el-tabs v-model="activeTab" class="detail-tabs">
        <el-tab-pane label="物流结算明细" name="logistics">
          <el-button type="primary" size="small" @click="handleExport" style="margin-bottom: 10px">导出</el-button>
          <!-- 数据表格 -->
          <el-table v-loading="loading" :data="detailList" border style="width: 100%" class="detail-table">
            <el-table-column label="序号" type="index" align="center" />
            <el-table-column label="本方公司" align="center" prop="ourCompany" />
            <el-table-column label="客户名称" align="center" prop="customerName" />
            <el-table-column label="项目名称" align="center" prop="projectName" />
            <el-table-column label="销售订单编号" align="center" prop="salesOrderNumber" />
            <el-table-column label="发货单" align="center" prop="deliveryNumber" />
            <el-table-column label="结算单号" align="center" prop="businessNumber" />
            <el-table-column label="结算件数" align="center" prop="businessQuantity" />
            <el-table-column label="结算重量/T" align="center" prop="businessWeight" />
            <el-table-column label="运费单价" align="center" prop="freightUnitPrice" />
            <el-table-column label="运费总金额" align="center" prop="totalFreightAmount" />
            <el-table-column label="结算时间" align="center" prop="deliveryTime" />
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="产品明细" name="product">
          <el-button type="primary" size="small" @click="handleExport" style="margin-bottom: 10px">导出</el-button>
          <!-- 数据表格 -->
          <el-table :data="productDetailList" border style="width: 100%" class="detail-table" show-summary :summary-method="getDetailSummaries">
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
  </div>
</template>

<script>
export default {
  name: 'SettlementDetails',
  data() {
    return {
      // 遮罩层
      loading: true,
      // 当前激活的标签页
      activeTab: 'logistics',
      // 基础信息
      basicInfo: {
        logisticsCompany: 'CXXXXXX司',
        totalAmount: '900.00',
        totalFreightAmount: '900,000.00',
        attachment: '9396483.pdf',
        remark: '这是备注1111111111111111111111111111111114322222222222222222222222222222222222255555555555555555555555555555555555555555555555555555555555555555',
      },
       productDetailList: [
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
      // 详情列表数据
      detailList: [],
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
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            deliveryNumber: '8839992',
            businessNumber: '8839992',
            businessQuantity: '2',
            businessWeight: '220.00',
            freightUnitPrice: '160',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
          },
          {
            id: 2,
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            deliveryNumber: '8839992',
            businessNumber: '8839992',
            businessQuantity: '2',
            businessWeight: '220.00',
            freightUnitPrice: '160',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
          },
          {
            id: 3,
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            deliveryNumber: '8839992',
            businessNumber: '8839992',
            businessQuantity: '2',
            businessWeight: '220.00',
            freightUnitPrice: '160',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
          },
          {
            id: 4,
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            deliveryNumber: '8839992',
            businessNumber: '8839992',
            businessQuantity: '2',
            businessWeight: '220.00',
            freightUnitPrice: '160',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
          },
          {
            id: 5,
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            deliveryNumber: '8839992',
            businessNumber: '8839992',
            businessQuantity: '2',
            businessWeight: '220.00',
            freightUnitPrice: '160',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
          },
          {
            id: 6,
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            deliveryNumber: '8839992',
            businessNumber: '8839992',
            businessQuantity: '2',
            businessWeight: '220.00',
            freightUnitPrice: '160',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
          },
          {
            id: 7,
            ourCompany: '青兴',
            customerName: 'XX建设工程有限公司',
            projectName: 'XXX',
            salesOrderNumber: '8839992',
            deliveryNumber: '8839992',
            businessNumber: '8839992',
            businessQuantity: '2',
            businessWeight: '220.00',
            freightUnitPrice: '160',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
            remark: '本次公司备案中国人寿保险每工1年+保险月日中号',
          },
        ];
        this.loading = false;
      }, 500);
    },
    /** 打印按钮操作 */
    handlePrint() {
      this.$message.info('打印功能待开发');
    },
    /** 导出按钮操作 */
    handleExport() {
      this.$message.info('导出功能待开发');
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
  },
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

/* .basic-info-section {
  margin-bottom: 30px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 4px;
  border: 1px solid #e9ecef;
} */

.info-item {
  /* margin-bottom: 10px; */
  display: flex;
  /* align-items: center; */
}

.info-label {
  font-weight: bold;
  color: #333;
  font-size: 14px;
  /* margin-right: 8px;
  min-width: 100px; */
}

.info-value {
  color: #606266;
  font-size: 14px;
}

.file-link {
  color: #409eff;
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
  color: #409eff;
  font-weight: bold;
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
  border-right: 1px solid #ebeef5;
}

.detail-table.el-table--border .el-table__header th:first-child .cell,
.detail-table.el-table--border .el-table__body td:first-child .cell {
  padding-left: 10px;
}
</style>
