<template>
  <div class="app-container">
    <!-- 基础信息区域 -->
    <div class="basic-info-section">
      <div class="section-title">基础信息</div>
      <el-row>
        <div class="info-item">
          <span class="info-label">物流主体公司:</span>
          <span class="info-value">{{ detailInfo.basicInfo.logisticsCompany }}</span>
        </div>
      </el-row>
      <el-row>
        <el-col :span="8">
          <div >
            <span class="info-label">合计:</span>
            <span class="info-value">{{ detailInfo.basicInfo.totalAmount }}</span>
          </div>
        </el-col>
        <el-col :span="8">
          <div >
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
<!-- 
    <div slot="footer" class="dialog-footer">
      <el-button @click="goBack">返回</el-button>
    </div> -->
  </div>
</template>

<script>
export default {
  data() {
    return {
      detailInfo: {
        basicInfo: {},
        detailList: [],
      },
      activeDetailTab: 'product',
    };
  },
  created() {
    this.getDetailData();
  },
  methods: {
    /** 导出按钮操作 */
    handleExport() {
      this.$message.info('导出功能待开发');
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
    /** 返回按钮操作 */
    // goBack() {
    //   this.$router.go(-1);
    // },
  },
};
</script>

<style scoped>
.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 10px;
}

.info-item {
  margin-bottom: 10px;
}

.info-label {
  font-weight: bold;
  color: #333;
  font-size: 14px;
}

.info-value {
  color: #606266;
  font-size: 14px;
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
.dialog-footer {
  text-align: center;
  margin-top: 30px;
}
</style>
