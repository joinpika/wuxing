<template>
  <div class="approval-detail-container">
    <!-- 订单头部信息 -->
    <div class="order-header">
      <div class="order-basic-info">
        <div class="order-number">
          <span class="label">销售订单编号：</span>
          <span class="value">2023051202222394884</span>
        </div>
        <!-- 基础信息 -->
        <div class="order-headerInfo">
          <div class="project-info">
            <span class="label">本方公司：</span>
            <span class="value">XXXX公司</span>
          </div>
          <div class="project-info">
            <span class="label">客户名称：</span>
            <span class="value">XXXX客户</span>
          </div>
          <div class="project-info">
            <span class="label">项目名称：</span>
            <span class="value">XXXX项目</span>
          </div>
        </div>

      </div>

      <!-- 金额信息 -->
      <div class="amount-info">
        <div class="amount-item">
          <span class="label">合同金额：</span>
          <span class="value">2,000,000.00元</span>
        </div>
        <div class="amount-item">
          <span class="label">已开发票：</span>
          <span class="value">100,000.00元</span>
        </div>
        <div class="amount-item">
          <span class="label">未开票：</span>
          <span class="value">1,500,000.00元</span>
        </div>
        <div class="amount-item">
          <span class="label">已收款：</span>
          <span class="value">3,020,900.00元</span>
        </div>
        <div class="amount-item">
          <span class="label">欠款数：</span>
          <span class="value highlight-negative">838,100.00元</span>
        </div>
        <div class="amount-item">
          <span class="label">账期：</span>
          <span class="value">30天</span>
        </div>
        <div class="amount-item">
          <span class="label">额度：</span>
          <span class="value">38,000.00元</span>
        </div>
      </div>
    </div>

    <!-- 订单详情信息 -->
    <div class="order-detail-section">
      <div class="detail-row">
        <div class="detail-item">
          <span class="label">销售流水号：</span>
          <span class="value">2020050409823</span>
        </div>
        <div class="detail-item">
          <span class="label">业务员：</span>
          <span class="value">张三</span>
        </div>
        <div class="detail-item">
          <span class="label">部门：</span>
          <span class="value">销售业务部</span>
        </div>
        <div class="detail-item">
          <span class="label">开单率：</span>
          <span class="value">张三</span>
        </div>
      </div>

      <div class="detail-row">
        <div class="detail-item">
          <span class="label">开单日期：</span>
          <span class="value">2025-05-01</span>
        </div>
        <div class="detail-item">
          <span class="label">运营管理要求：</span>
          <span class="value">广州客户经理</span>
        </div>
        <div class="detail-item">
          <span class="label">是否有待审批：</span>
          <span class="value">是</span>
        </div>
        <div class="detail-item">
          <span class="label">框架合同：</span>
          <span class="value">JTD949823</span>
        </div>
      </div>

      <div class="detail-row">
        <div class="detail-item">
          <span class="label">收货地址：</span>
          <span class="value">广东省广州市黄埔区XXXX路详细地址。</span>
        </div>
        <div class="detail-item">
          <span class="label">发货地址：</span>
          <span class="value">广东省广州市黄埔区XXXX路详细地址。</span>
        </div>
      </div>

      <div class="detail-row">
        <div class="detail-item">
          <span class="label">客户：</span>
          <span class="value">客户四(1384889833333)</span>
        </div>
        <div class="detail-item">
          <span class="label">附件：</span>
          <a href="#" class="file-link">补充协议补充协议补充.pdf</a>
        </div>
        <div class="detail-item">
          <span class="label">备注：</span>
          <span class="value">这是备注这是备注</span>
        </div>
        <div class="detail-item">
          <span class="label">是否需要发票：</span>
          <span class="value">是</span>
        </div>
      </div>

      <div class="detail-row">
        <div class="detail-item">
          <span class="label">销售加价规则：</span>
          <span class="value">钢管市场价格+0.86元/吨，现款（具体根据有关关，加价70%，返息（主要按照销售发货合同）</span>
        </div>
      </div>

      <div class="detail-row">
        <div class="detail-item">
          <span class="label">采购成本结算规则：</span>
          <span class="value">钢管XX，加价金额XX，运费金额XX</span>
        </div>
      </div>

      <div class="detail-row">
        <div class="detail-item">
          <span class="label">返附件：</span>
          <a href="#" class="file-link">返附件.pdf</a>
        </div>
      </div>
    </div>

    <!-- 产品明细表格 -->
    <div class="product-section">
      <h3>产品明细</h3>
      <div class="table-container">
        <el-table :data="productList" stripe border>
          <el-table-column prop="index" label="序号" width="60" />
          <el-table-column prop="type" label="品种" width="80" />
          <el-table-column prop="stockMaterial" label="库存材质" width="100" />
          <el-table-column prop="contractMaterial" label="合同材质" width="100" />
          <el-table-column prop="spec" label="规格" width="80" />
          <el-table-column prop="length" label="米数" width="60" />
          <el-table-column prop="steelMill" label="钢厂" width="80" />
          <el-table-column prop="warehouse" label="仓库" width="80" />
          <el-table-column prop="pieceWeight" label="件重" width="80" />
          <el-table-column prop="pieceCount" label="件数" width="80" />
          <el-table-column prop="weight" label="重量" width="80" />
          <el-table-column prop="referencePrice" label="销售参考单价(元)" width="120" />
          <el-table-column prop="salePrice" label="销售单价" width="80" />
          <el-table-column prop="totalPrice" label="总价(元)" width="100" />
          <el-table-column prop="purchasePrice" label="采购成本单价" width="100" />
          <el-table-column prop="purchaseCost" label="采购成本" width="100" />
        </el-table>
      </div>
    </div>

    <!-- 审批流程 -->
    <div class="approval-flow-section">
      <h3>审批流程</h3>
      <div class="approval-steps">
        <div class="step completed">
          <div class="step-number">1</div>
          <div class="step-content">
            <div class="step-title">发起流程</div>
            <div class="step-info">张三 2025-07-10 18:02:02</div>
          </div>
        </div>
        <div class="step-line completed" />
        <div class="step processing">
          <div class="step-number">2</div>
          <div class="step-content">
            <div class="step-title">审批通过</div>
            <div class="step-info">李间 2025-07-10 18:02:02</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 操作按钮 -->
    <div class="action-buttons">
      <el-button type="error" style="background-color: #eb5304; color: #ffffff;" @click="rejectOrder">拒绝</el-button>
      <el-button type="primary" @click="saveOrder">通过</el-button>
      <el-button @click="cancelEdit">返回</el-button>
    </div>

    <el-dialog title="审批" :visible.sync="dialogVisible" width="500px" :before-close="handleClose">
      <p>您已选择审批同意，是否确认</p>
      <el-form :model="confirmData">
        <el-form-item label="审批意见" prop="approvalComment">
          <el-input v-model="confirmData.approvalComment" type="textarea" placeholder="请输入审批意见" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </div>
    </el-dialog>
  </div>

</template>

<script>
import { listSalesOrder } from '@/api/bus/salesOrder.js'

export default {
  name: 'ApprovalDetail',
  data() {
    return {
      dialogVisible: false,
      imageList: [],
      confirmData: {
        approvalComment: '11111'
      },
      productList: [
        {
          index: 1,
          type: '螺纹',
          stockMaterial: 'HRB400E',
          contractMaterial: 'HRB400E',
          spec: 'φ22',
          length: 9,
          steelMill: '马钢',
          warehouse: '总仓',
          pieceWeight: 2.1,
          pieceCount: 3,
          weight: 5.00,
          referencePrice: 300,
          salePrice: 300,
          totalPrice: 63000,
          purchasePrice: 200,
          purchaseCost: 30000
        },
        {
          index: 2,
          type: '螺纹',
          stockMaterial: 'HRB400E',
          contractMaterial: 'HRB400E',
          spec: 'φ22',
          length: 9,
          steelMill: '马钢',
          warehouse: '总仓',
          pieceWeight: 1.76,
          pieceCount: 3,
          weight: 5.00,
          referencePrice: 219,
          salePrice: 219,
          totalPrice: 43990,
          purchasePrice: 200,
          purchaseCost: 43000
        }
      ]
    }
  },

  created() {
    // 在组件创建时执行的逻辑
    this.getOrderDetail(this.$route.query.id)
  },
  methods: {
    // 获取传入id查询详情
    getOrderDetail(salesOrderId) {
      console.log('获取订单详情')
      const params = { orderSerialNo: salesOrderId }
      listSalesOrder(params).then(res => {
        // 处理返回的数据
        const data = res.rows
        console.log('data :>> ', data)
        // 订单主表
        // const object = {

        // }
        // 产品明细
        // const details = {

        // }
      }).catch(error => {
        console.error('获取未发货销售订单明细列表失败:', error)
      })
    },
    handleClose() {
      this.dialogVisible = false
    },
    cancelEdit() {
      this.$router.push({ path: 'salesManagement/orderInventory' })
    },
    rejectOrder() {
      this.$message.info('订单已拒绝')
    },
    submitUpload() {
      // 这里可以添加图片上传的逻辑
      console.log('开始上传图片:', this.imageList)
      // 模拟上传成功
      this.$message.success('图片上传成功')
    },
    saveOrder() {
      this.dialogVisible = true
    },
    submitForm() {
      // 提交审批意见
      this.dialogVisible = false
      this.$message.success('审批已提交')
    }
  }
}
</script>

<style scoped>
.approval-detail-container {
    padding: 20px;
    background-color: #f5f7fa;
    min-height: 100vh;
}

/* 订单头部样式 */
.order-header {
    background-color: #fff;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
.order-headerInfo{
  display: flex;
  gap:20px;
}
.order-basic-info {
    margin-bottom: 20px;
}

.order-number {
    font-size: 16px;
    font-weight: bold;
    margin-bottom: 10px;
}

.order-number .value {
    color: #409eff;
}

.amount-info {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
}

.amount-item {
    flex: 1;
    min-width: 150px;
}

.amount-item .label {
    color: #606266;
}

.amount-item .value {
    font-weight: bold;
    color: #303133;
}

.highlight-negative {
    color: #f56c6c;
}

/* 订单详情样式 */
.order-detail-section {
    background-color: #fff;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.detail-row {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 15px;
    gap: 20px;
}

.detail-item {
    flex: 1;
    min-width: 200px;
}

.detail-item .label {
    color: #606266;
    margin-right: 8px;
}

.detail-item .value {
    color: #303133;
}

.file-link {
    color: #409eff;
    text-decoration: none;
}

.file-link:hover {
    text-decoration: underline;
}

/* 产品明细样式 */
.product-section {
    background-color: #fff;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.product-section h3 {
    margin-bottom: 20px;
    color: #303133;
    font-size: 16px;
}

.table-container {
    overflow-x: auto;
}

.action-buttons {
  margin-top: 30px;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  gap: 15px; /* 按钮间距 */
  padding: 20px 0;
}

.action-buttons .el-button {
  min-width: 100px;
  padding: 12px 24px;
}

/* 图片上传样式 */
.upload-section {
    background-color: #fff;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.upload-section h3 {
    margin-bottom: 20px;
    color: #303133;
    font-size: 16px;
}

.image-uploader {
    margin-bottom: 20px;
}

/* 审批流程样式 */
.approval-flow-section {
    background-color: #fff;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.approval-flow-section h3 {
    margin-bottom: 20px;
    color: #303133;
    font-size: 16px;
}

.approval-steps {
    display: flex;
    align-items: flex-start;
    padding: 20px 0;
}

.step {
    display: flex;
    align-items: flex-start;
    position: relative;
    min-width: 200px;
}

.step-number {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    margin-right: 12px;
    flex-shrink: 0;
}

.step-content {
    flex: 1;
}

.step-title {
    font-weight: bold;
    margin-bottom: 4px;
    color: #303133;
}

.step-info {
    color: #909399;
    font-size: 12px;
}

.step-line {
    flex: 1;
    height: 2px;
    margin: 15px 0;
}

/* 审批状态样式 */
.step.completed .step-number {
    background-color: #67c23a;
    color: #fff;
}

.step.processing .step-number {
    background-color: #409eff;
    color: #fff;
}

.step-line.completed {
    background-color: #67c23a;
}
</style>
