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
            <span class="info-label">物流主体公司：</span>
            <span class="info-value">{{ basicInfo.logisticsCompanyName || '--' }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">上传附件：</span>
            <span class="info-value file-link">{{ basicInfo.attachmentIds }}</span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <span class="info-label">备注：</span>
            <span class="info-value">{{ basicInfo.remark }}</span>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">总重量：</span>
            <span class="info-value">{{ basicInfo.totalWeight }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">运费总金额：</span>
            <span class="info-value">{{ basicInfo.totalAmount }}</span>
          </div>
        </el-col>
      </el-row>
    </div>

    <!-- 标签页区域 -->
    <div class="tabs-section">
      <el-tabs v-model="activeTab" class="detail-tabs">
        <el-tab-pane label="物流结算明细" name="logistics">
          <el-button
            type="primary"
            size="small"
            class="form-btn"
            icon="el-icon-download"
            mini
            plain
            style="margin-bottom: 10px"
            @click="handleExport"
          >导出</el-button>
          <!-- 数据表格 -->
          <el-table
            ref="logisticsTable"
            v-loading="loading"
            :data="detailList"
            show-summary :summary-method="getTableSummaries"
            style="width: 100%"
            :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            border
          >
             <el-table-column label="序号" type="index" align="center" />
            <el-table-column label="本方公司" align="center" prop="deptName" />
            <el-table-column label="客户名称" align="center" prop="companyName" />
            <el-table-column label="项目名称" align="center" prop="projectName" />
            <el-table-column
              label="销售订单编号"
              align="center"
              prop="salesOrderNo"
            />
            <el-table-column label="发货单" align="center" prop="deliveryNo" />
            <el-table-column label="结算单号" align="center" prop="settleNo" />
            <el-table-column label="结算件数" align="center" prop="quantity" />
            <el-table-column label="结算重量/T" align="center" prop="weight" />
            <el-table-column label="运费单价" align="center" prop="freightUnitPrice" />
            <el-table-column label="运费总金额" align="center" prop="freightAmount" />
            <el-table-column label="结算时间" align="center" prop="settleDate" />
          </el-table>
          <pagination
            v-show="totalDetail > 0"
            :total="totalDetail"
            :page.sync="queryParams.pageNum"
            :limit.sync="queryParams.pageSize"
            :page-sizes="[10, 20, 30, 50, 100]"
            @pagination="getDetailData"
          />
        </el-tab-pane>
        <el-tab-pane label="产品明细" name="product">
          <el-button
            type="primary"
            size="small"
            class="form-btn"
            icon="el-icon-download"
            mini
            plain
            style="margin-bottom: 10px"
            @click="handleExport"
          >导出</el-button>
          <!-- 数据表格 -->
          <el-table
            ref="productTable"
            :data="productDetailList"
            style="width: 100%"
            class="detail-table"
            show-summary
            :summary-method="getTableSummaries"
            :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            border
          >
            <el-table-column type="index" label="序号" width="50" align="center" />
            <el-table-column label="发货单号" align="center" prop="deliveryNo" />
            <!-- <el-table-column label="品种" align="center" prop="productType" width="80" /> -->
            <el-table-column label="库存材质" align="center" prop="material" />
            <el-table-column label="合同材质" align="center" prop="contractMaterial" />
            <el-table-column label="钢厂" align="center" prop="steelMill" />
            <el-table-column label="仓库" align="center" prop="warehouse" />
            <el-table-column label="规格" align="center" prop="specification" />
            <el-table-column label="米数" align="center" prop="length" />
            <el-table-column label="结算件数" align="center" prop="quantity" />
            <el-table-column label="结算重量/T" align="center" prop="weight" />
            <el-table-column label="运费单价" align="center" prop="freightUnitPrice" />
            <el-table-column label="运费总金额" align="center" prop="freightAmount" />
            <el-table-column label="结算时间" align="center" prop="settleDate" />
            <el-table-column label="本方公司" align="center" prop="deptName" />
            <el-table-column label="客户名称" align="center" prop="companyName" />
            <el-table-column label="项目名称" align="center" prop="projectName" />
            <el-table-column label="销售订单编号" align="center" prop="salesOrderNo" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import { listFinanceLogisticsFeeDetail } from '@/api/bus/financeLogisticsFeeDetail.js'
import { getFinanceLogisticsFeeSettle, getDetailProducts } from '@/api/bus/financeLogisticsFeeSettle.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  name: 'SettlementDetails',
  mixins: [useColumnAutoWidth],
  data() {
    return {
      // 遮罩层
      loading: true,
      // 当前激活的标签页
      activeTab: 'logistics',
      // 基础信息
      basicInfo: {},
      queryParams: {
        pageNum: 1,
        pageSize: 100
      },
      productDetailList: [],
      // 详情列表数据
      detailList: [],
      totalDetail: 0,
      queryId: Number(this.$route.query.id) || null,
      flowRecordList: []
    }
  },
  watch: {
    detailList: {
      handler() {
        this.autoFitColumns('logisticsTable')
      },
      deep: true
    },
    productDetailList: {
      handler() {
        this.autoFitColumns('productTable')
      },
      deep: true
    }
  },
  created() {
    this.getMainData()
    this.getDetailData()
    this.getProData()
  },
  mounted() {
    this.autoFitColumns('logisticsTable')
    this.autoFitColumns('productTable')
  },
  methods: {
    getMainData() {
      this.loading = true
      getFinanceLogisticsFeeSettle(this.queryId).then((res) => {
        console.log(res, '=======res22')
        if (res.code == 200) {
          this.basicInfo = res.data
          this.loading = false
        }
      })
    },
    onBack() {
      this.$router.push({
        path: '/finance/finance/settlementRegistration/index'
      })
    },
    getDetailData() {
      this.loading = true
      const params = {
        logisticsFeeId: this.queryId,
        ...this.queryParams
      }
      listFinanceLogisticsFeeDetail(params).then((res) => {
        console.log(res, '=======res33')
        this.detailList = res.rows
        this.totalDetail = res.total
        this.loading = false
        this.autoFitColumns('logisticsTable')
      })
    },
    getProData() {
      getDetailProducts(this.queryId).then((res) => {
        console.log(res, '=======res222777')
        if (res.code == 200) {
          this.productDetailList = res.rows
          this.autoFitColumns('productTable')
        }
      })
    },
    /** 打印按钮操作 */
    handlePrint() {
      this.$message.info('打印功能待开发')
    },
    /** 导出按钮操作 */
    handleExport() {
      this.$message.info('导出功能待开发')
    },
    /** 详情表格合计方法 */
    getDetailSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = ''
          return
        }
        if (index === 1) {
          sums[index] = ''
          return
        }
        if (index === 2) {
          sums[index] = ''
          return
        }
        if (index === 3) {
          sums[index] = ''
          return
        }
        if (index === 4) {
          sums[index] = ''
          return
        }
        if (index === 5) {
          sums[index] = ''
          return
        }
        if (index === 6) {
          sums[index] = ''
          return
        }
        if (index === 7) {
          sums[index] = ''
          return
        }
        if (index === 8) {
          sums[index] = ''
          return
        }
        if (index === 9) {
          // 经营重量
          // const values = data.map(item => Number(item.businessWeight) || 0);
          // sums[index] = values.reduce((prev, curr) => prev + curr, 0);
          // return;
          sums[index] = ''
          return
        }
        if (index === 10) {
          // 结算重量;
          const values = data.map(item => Number(item.businessQuantity) || 0)
          sums[index] = values.reduce((prev, curr) => prev + curr, 0).toFixed(2)
          return
        }
        if (index === 11) {
          // 经营金额
          // const values = data.map(item => Number(item.businessAmount) || 0);
          // sums[index] = values.reduce((prev, curr) => prev + curr, 0).toFixed(2);
          // return;
          sums[index] = ''
          return
        }
        if (index === 12) {
          // 运费金额
          const values = data.map(item => Number(item.freightAmount) || 0)
          sums[index] = values.reduce((prev, curr) => prev + curr, 0).toFixed(2)
          return
        }
        sums[index] = ''
      })
      return sums
    }
  }
}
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
  margin-bottom: 10px;
  display: flex;
  /* align-items: center; */
}

.info-label {
  font-weight: bold;
  color: #333;
  font-size: 14px;
  margin-right: 8px;
  min-width: 100px;
  text-align: right;
}

.info-value {
  color: #606266;
  font-size: 14px;
  width: 90%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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
