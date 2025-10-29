<template>
  <div class="app-container">
    <!-- 基础信息 -->
    <el-form :model="basicForm" ref="basicForm" size="small" :inline="true" label-width="120px">
      <div class="basic-info-section">
        <h3 class="section-title">基础信息</h3>

        <el-form-item label="物流主体公司:" prop="logisticsCompany">
          <el-select v-model="basicForm.logisticsCompany" placeholder="青兴洋" s>
            <el-option label="青兴洋" value="青兴洋"></el-option>
            <el-option label="其他公司" value="其他公司"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="发货时间:" prop="deliveryTime">
          <el-date-picker v-model="dateRangeTime" value-format="timestamp" type="datetimerange" range-separator="-" start-placeholder="开始时间" end-placeholder="结束时间" :default-time="['00:00:00', '23:59:59']"></el-date-picker>
        </el-form-item>
        <h3 class="section-title">本次物流结算明细</h3>
        <el-form-item label="上传附件:" prop="attachment">
          <el-upload class="upload-demo" action="#" :on-preview="handlePreview" :on-remove="handleRemove" :file-list="fileList" :auto-upload="false">
            <el-button size="small" type="primary">上传</el-button>
            <!-- <div slot="tip" class="el-upload__tip">支持上传jpg,jpeg,png,pdf</div> -->
          </el-upload>
        </el-form-item>
        <el-form-item label="备注:" class="remark-item">
          <el-input v-model="remarkText" placeholder="请输入" size="small" style="width: 200%" />
        </el-form-item>
      </div>

      <!-- 本次物流费结算明细 -->
      <div class="settlement-detail-section">
        <!-- 操作区域 -->
        <div class="operation-section">
          <el-form :inline="true" size="small" class="operation-form"></el-form>
        </div>

        <!-- 数据表格 -->
        <el-table v-loading="loading" :data="settlementDetailList" border style="width: 100%" class="settlement-detail-table" @selection-change="handleSelectionChange" show-summary :summary-method="getSummaries">
          <el-table-column type="selection" width="55" align="center" />
          <el-table-column label="客户名称" align="center" prop="customerName" />
          <el-table-column label="本方公司" align="center" prop="ourCompany" />
          <el-table-column label="项目名称" align="center" prop="projectName">
            <template slot-scope="scope">
              <el-tag v-if="scope.row.projectName === '待结算'" type="warning">待结算</el-tag>
              <el-tag v-else-if="scope.row.projectName === '已结算'" type="success">已结算</el-tag>
              <el-tag v-else type="info">{{ scope.row.projectName }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="物流结算状态" align="center" prop="logisticsSettlementStatus">
            <template slot-scope="scope">
              <el-tag v-if="scope.row.logisticsSettlementStatus === '待结算'" type="warning">待结算</el-tag>
              <el-tag v-else-if="scope.row.logisticsSettlementStatus === '已结算'" type="success">已结算</el-tag>
              <el-tag v-else type="info">{{ scope.row.logisticsSettlementStatus }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="结算件数" align="center" prop="settlementQuantity">
            <template slot-scope="scope">
              <!-- <span>{{ scope.row.settlementQuantity }}</span> -->
              <el-input v-model="scope.row.settlementQuantity" placeholder="请输入" size="small" style="width: 100%" />
            </template>
          </el-table-column>
          <el-table-column label="结算重量/T" align="center" prop="settlementWeight">
            <template slot-scope="scope">
              <el-input v-model="scope.row.settleemntWeight" placeholder="请输入" size="small" style="width: 100%" />
            </template>
          </el-table-column>
          <el-table-column label="运费单价" align="center" prop="freightUnitPrice">
            <template slot-scope="scope">
              <el-input v-model="scope.row.freightUnitPrice" placeholder="请输入" size="small" style="width: 100%" />
            </template>
          </el-table-column>
          <el-table-column label="运费总金额" align="center" prop="totalFreightAmount" />
          <el-table-column label="发货时间" align="center" prop="deliveryTime">
            <template slot-scope="scope">
              <span>{{ scope.row.deliveryTime }}</span>
            </template>
          </el-table-column>
          <el-table-column label="发货单编号" align="center" prop="deliveryNumber" />
          <el-table-column label="销售订单编号" align="center" prop="salesOrderNumber" />
          <el-table-column label="结算单号" align="center" prop="settlementNumber" />
          <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="120">
            <template slot-scope="scope">
              <el-button size="mini" type="text" @click="handleViewDetail(scope.row)" class="detail-link">查看明细</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-form>
    <!-- 底部操作区域 -->
    <div slot="footer" class="dialog-footer">
      <el-button @click="handleBack">返回</el-button>
      <el-button type="primary" @click="handleUploadSubmit">提交</el-button>
    </div>

    <!-- 上传对话框 -->
    <el-dialog title="上传文件" :visible.sync="uploadDialogVisible" width="500px" append-to-body>
      <el-form ref="uploadForm" :model="uploadForm" label-width="100px">
        <el-form-item label="选择文件:">
          <el-upload class="upload-demo" action="#" :on-preview="handlePreview" :on-remove="handleRemove" :file-list="fileList" :auto-upload="false" accept=".xlsx,.xls,.csv">
            <el-button size="small" type="primary">选择文件</el-button>
            <div slot="tip" class="el-upload__tip">支持上传Excel文件(.xlsx, .xls, .csv)</div>
          </el-upload>
        </el-form-item>
        <el-form-item label="备注:">
          <el-input v-model="uploadForm.remark" type="textarea" placeholder="请输入备注信息" :rows="3" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="uploadDialogVisible = false">返回</el-button>
        <el-button type="primary" @click="handleUploadSubmit">提交</el-button>
      </div>
    </el-dialog>

    <!-- 查看明细对话框 -->
    <el-dialog title="结算明细" :visible.sync="detailVisible" width="800px" append-to-body>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="客户名称">{{ detailData.customerName }}</el-descriptions-item>
        <el-descriptions-item label="本方公司">{{ detailData.ourCompany }}</el-descriptions-item>
        <el-descriptions-item label="项目名称">{{ detailData.projectName }}</el-descriptions-item>
        <el-descriptions-item label="物流费单价/吨">{{ detailData.logisticsPricePerTon }}</el-descriptions-item>
        <el-descriptions-item label="经营单号">{{ detailData.businessNumber }}</el-descriptions-item>
        <el-descriptions-item label="经营单号数量">{{ detailData.businessNumberQty }}</el-descriptions-item>
        <el-descriptions-item label="运费单价">{{ detailData.freightUnitPrice }}</el-descriptions-item>
        <el-descriptions-item label="运费总金额">{{ detailData.totalFreightAmount }}</el-descriptions-item>
        <el-descriptions-item label="处理时间">{{ detailData.processTime }}</el-descriptions-item>
        <el-descriptions-item label="处理单号">{{ detailData.processNumber }}</el-descriptions-item>
        <el-descriptions-item label="科融物流费">{{ detailData.kerongLogisticsFee }}</el-descriptions-item>
        <el-descriptions-item label="结算单号">{{ detailData.settlementNumber }}</el-descriptions-item>
      </el-descriptions>
      <div slot="footer" class="dialog-footer">
        <el-button @click="detailVisible = false">关 闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'SettlementLaunch',
  data() {
    return {
      // 遮罩层
      loading: true,
      // 基础表单
      basicForm: {
        logisticsCompany: '青兴洋',
        deliveryTime: null,
      },
      // 时间范围选择器
      dateRangeTime: [],
      // 备注文本
      remarkText: '',
      // 结算明细表格数据
      settlementDetailList: [],
      // 选中的数据
      selectedRows: [],
      // 上传对话框显示状态
      uploadDialogVisible: false,
      // 详情对话框显示状态
      detailVisible: false,
      // 详情数据
      detailData: {},
      // 上传表单
      uploadForm: {
        remark: '',
      },
      // 文件列表
      fileList: [],
      dateRangeTime: [],
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询结算明细列表 */
    getList() {
      this.loading = true;
      // 模拟数据
      setTimeout(() => {
        this.settlementDetailList = [
          {
            id: 1,
            customerName: 'XX建设工程有限公司',
            ourCompany: 'XXX',
            projectName: '待结算',
            logisticsSettlementStatus: '待结算',
            settlementQuantity: '2',
            settlementWeight: '220.00',
            freightUnitPrice: '1 100',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
            deliveryNumber: '8839992',
            salesOrderNumber: '8839992',
            settlementNumber: '8839992',
          },
          {
            id: 2,
            customerName: 'XX建设工程有限公司',
            ourCompany: 'XXX',
            projectName: '待结算',
            logisticsSettlementStatus: '待结算',
            settlementQuantity: '2',
            settlementWeight: '220.00',
            freightUnitPrice: '1 100',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
            deliveryNumber: '8839992',
            salesOrderNumber: '8839992',
            settlementNumber: '8839992',
          },
          {
            id: 3,
            customerName: 'XX建设工程有限公司',
            ourCompany: 'XXX',
            projectName: '待结算',
            logisticsSettlementStatus: '待结算',
            settlementQuantity: '2',
            settlementWeight: '220.00',
            freightUnitPrice: '1 100',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
            deliveryNumber: '8839992',
            salesOrderNumber: '8839992',
            settlementNumber: '8839992',
          },
          {
            id: 4,
            customerName: 'XX建设工程有限公司',
            ourCompany: 'XXX',
            projectName: '待结算',
            logisticsSettlementStatus: '待结算',
            settlementQuantity: '2',
            settlementWeight: '220.00',
            freightUnitPrice: '1 100',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
            deliveryNumber: '8839992',
            salesOrderNumber: '8839992',
            settlementNumber: '8839992',
          },
          {
            id: 5,
            customerName: 'XX建设工程有限公司',
            ourCompany: 'XXX',
            projectName: '待结算',
            logisticsSettlementStatus: '待结算',
            settlementQuantity: '2',
            settlementWeight: '220.00',
            freightUnitPrice: '1 100',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
            deliveryNumber: '8839992',
            salesOrderNumber: '8839992',
            settlementNumber: '8839992',
          },
          {
            id: 6,
            customerName: 'XX建设工程有限公司',
            ourCompany: 'XXX',
            projectName: '待结算',
            logisticsSettlementStatus: '待结算',
            settlementQuantity: '2',
            settlementWeight: '220.00',
            freightUnitPrice: '1 100',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
            deliveryNumber: '8839992',
            salesOrderNumber: '8839992',
            settlementNumber: '8839992',
          },
          {
            id: 7,
            customerName: 'XX建设工程有限公司',
            ourCompany: 'XXX',
            projectName: '待结算',
            logisticsSettlementStatus: '待结算',
            settlementQuantity: '2',
            settlementWeight: '220.00',
            freightUnitPrice: '1 100',
            totalFreightAmount: '122,000',
            deliveryTime: '2025-08-10 12:00:00',
            deliveryNumber: '8839992',
            salesOrderNumber: '8839992',
            settlementNumber: '8839992',
          },
        ];
        this.loading = false;
      }, 500);
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.selectedRows = selection;
    },
    /** 上传按钮操作 - 发起FS */
    handleFSInitiated() {
      this.uploadDialogVisible = true;
    },
    /** 查看明细按钮操作 */
    handleViewDetail(row) {
      this.detailData = { ...row };
      this.detailVisible = true;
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
    /** 上传提交 */
    handleUploadSubmit() {
      if (this.fileList.length === 0) {
        this.$message.warning('请选择要上传的文件');
        return;
      }

      // 上传逻辑
      this.$message.success('文件上传成功');
      this.uploadDialogVisible = false;
      this.fileList = [];
      this.uploadForm.remark = '';
      this.getList();
    },

    handleBack() {
      this.$router.go(-1);
    },
    /** 自定义合计行 */
    getSummaries(param) {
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
        if (index === 5) {
          // 结算件数列
          const values = data.map(item => Number(item.settlementQuantity) || 0);
          sums[index] = values.reduce((prev, curr) => prev + curr, 0);
          return;
        }
        if (index === 6) {
          // 结算重量列
          const values = data.map(item => Number(item.settlementWeight) || 0);
          sums[index] = values.reduce((prev, curr) => prev + curr, 0).toFixed(2);
          return;
        }
        if (index === 8) {
          // 运费总金额列
          const values = data.map(item => Number(item.totalFreightAmount) || 0);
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

.basic-info-section,
.settlement-detail-section {
  margin-bottom: 30px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 15px;
  padding-bottom: 8px;
}

.operation-row {
  margin-bottom: 15px;
  padding: 10px;
  /* background-color: #f8f9fa; */
  border-radius: 4px;
}

.operation-label {
  font-weight: bold;
  margin-right: 10px;
}

.settlement-detail-table {
  font-size: 12px;
}

.settlement-detail-table .el-table__cell {
  padding: 6px 0;
}

.summary-row {
  margin-top: 10px;
  padding: 10px;
  background-color: #f0f9ff;
  border: 1px solid #b3d8ff;
  border-radius: 4px;
}

.summary-label {
  font-weight: bold;
  color: #333;
}

.summary-value.blue {
  color: #409eff;
  font-weight: bold;
}

.summary-action.red {
  color: #f56c6c;
  font-weight: bold;
  cursor: pointer;
}

.summary-action.red:hover {
  color: #f78989;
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
  margin-top: 30px;
}

.el-descriptions {
  margin-top: 20px;
}

.el-upload__tip {
  color: #999;
  font-size: 12px;
  margin-top: 5px;
}
</style>
