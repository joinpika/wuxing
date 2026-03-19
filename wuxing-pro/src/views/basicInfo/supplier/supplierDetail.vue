<template>
  <div class="container">
    <div class="padding-form">
      <div class="font-bold mb-20">{{ supplierInfo.supplierName }}</div>
      <el-row class="mb-10">
        <el-col :span="8" style="display: flex;">
          <span class="font-gray" style="flex-shrink: 0;">全称：</span>
          <span style="word-break: break-all;">{{ supplierInfo.supplierFullName || '--' }}</span>
        </el-col>
        <el-col :span="8">
          <span class="font-gray">联系人：</span><span>{{ supplierInfo.contactPerson }}</span>
        </el-col>
        <el-col :span="8">
          <span class="font-gray">联系电话：</span><span>{{ supplierInfo.contactPhone }}</span>
        </el-col>
      </el-row>
      <el-row class="mb-10">
        <el-col :span="8">
          <span class="font-gray">开户行：</span><span>{{ supplierInfo.bankName }}</span>
        </el-col>
        <el-col :span="8">
          <span class="font-gray">对公账号：</span><span>{{ supplierInfo.publicAccount }}</span>
        </el-col>
        <el-col :span="8">
          <span class="font-gray">开户地址：</span><span>{{ supplierInfo.bankAddress }}</span>
        </el-col>
      </el-row>
      <el-row class="mb-10">
        <el-col :span="8">
          <span class="font-gray">本方公司：</span><span>{{ supplierInfo.companyNames }}</span>
        </el-col>
      </el-row>
      <div class="mt-20 card-list">
        <div v-for="item in feeGroup" :key="item.name">
          <el-card shadow="hover" class="card-font">
            <div class="font-gray mb-10">{{ item.name }}</div>
            <div class="font-blue">{{ item.num.toFixed(2) }}</div>
          </el-card>
        </div>
      </div>
      <el-table :data="feeTableData" border style="width: 100%" show-summary :summary-method="getTableSummaries" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column prop="deptName" label="本方公司" align="center" />
        <el-table-column prop="accountBalance" label="账户余额" align="center" />
        <el-table-column prop="paidAmount" label="已付款金额" align="center" />
        <el-table-column prop="receivedInvoiceAmount" label="已收票金额" align="center" />
        <el-table-column prop="unReceivedInvoiceAmount" label="未收票金额" align="center" />
        <el-table-column prop="receivedAmount" label="入库金额" align="center" />
      </el-table>
      <div class="mt-20">
        <el-tabs v-model="activeName" style="min-height:300px" @tab-click="handleClick">
          <el-tab-pane label="入库明细" name="second">
            <el-table
              :data="recordTableDetail"
              border
              style="width: 100%"
              show-summary :summary-method="getTableSummaries"
              :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            >
              <el-table-column type="index" align="center" width="50" label="序号" />
              <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
              <el-table-column prop="material" label="材质" align="center" />
              <el-table-column prop="specification" label="规格" align="center" width="50" />
              <el-table-column prop="length" label="米数" align="center" width="50" />
              <el-table-column prop="warehouseName" label="仓库" align="center" />
              <el-table-column prop="pieceWeight" label="件重" align="center" />
              <el-table-column prop="quantity" label="入库件数" align="center" />
              <el-table-column prop="weight" label="入库重量" align="center" />
              <el-table-column prop="unitPrice" label="入库单价" align="center" />
              <el-table-column prop="amount" label="入库总价" align="center" />
              <el-table-column prop="purchaseOrderNo" label="入库单号" align="center" width="210" />
              <el-table-column prop="createTime" label="入库时间" align="center" width="200" fixed="right" />
            </el-table>
            <pagination
              v-show="totalIn > 0"
              :total="totalIn"
              :page.sync="queryParamsIn.pageNum"
              :limit.sync="queryParamsIn.pageSize"
              @pagination="getDetail"
            />
          </el-tab-pane>
          <el-tab-pane label="入库记录" name="first">
            <el-table
              :data="recordTableData"
              border
              style="width: 100%"
              show-summary :summary-method="getTableSummaries"
              :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            >
              <el-table-column prop="inboundNo" label="采购入库单" align="center" />
              <el-table-column prop="totalQuantity" label="入库件数" align="center" />
              <el-table-column prop="totalWeight" label="入库重量" align="center" width="150" />
              <el-table-column prop="totalAmount" label="入库总金额" align="center" />
              <el-table-column prop="createBy" label="创建人" align="center" width="150" />
              <el-table-column prop="createTime" label="入库时间" align="center" width="200" />
              <el-table-column label="操作" align="center" width="150" fixed="right">
                <template slot-scope="scope">
                  <el-button type="text" size="small" @click="handleView2(scope.row)">查看明细</el-button>
                </template>
              </el-table-column>
            </el-table>
            <pagination
              v-show="totalCheck > 0"
              :total="totalCheck"
              :page.sync="queryParamsCheck.pageNum"
              :limit.sync="queryParamsCheck.pageSize"
              @pagination="getRecord"
            />
          </el-tab-pane>
          <el-tab-pane label="付款记录" name="third">
            <!-- <el-table :data="infoTableData" style="width: 100%"> -->
            <!-- 数据表格 -->
            <el-table
              :data="paymentList"
              border
              style="width: 100%"
              show-summary :summary-method="getTableSummaries"
              :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            >
              <el-table-column
                label="采购付款申请单号"
                align="center"
                prop="paymentApplicationNo"
                width="210px"
              />
              <el-table-column label="审核状态" align="center" prop="auditStatus">
                <template slot-scope="scope">
                  <span>{{ getAuditStatusText(scope.row.auditStatus) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="付款状态" align="center" prop="paymentStatus">
                <template slot-scope="scope">
                  <span>{{ getPaymentStatusText(scope.row.paymentStatus) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="供应商名称" align="center" prop="steelMillName" width="150px" />
              <el-table-column label="本方公司" align="center" prop="deptName" width="180px" />
              <el-table-column label="采购件数" align="center" prop="purchasePieces" />
              <el-table-column label="采购重量" align="center" prop="purchaseWeight" />
              <el-table-column label="采购总金额" align="center" prop="purchaseTotalAmount" width="150px">
                <template slot-scope="scope">
                  <span>{{ formatAmount(scope.row.purchaseTotalAmount) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="发起人" align="center" prop="createByName" />
              <el-table-column
                label="发起时间"
                align="center"
                prop="createTime"
                width="180"
              />
              <el-table-column
                label="关联采购申请单"
                align="center"
                prop="purchaseNo"
                width="130px"
              />
              <el-table-column label="附件" align="center" width="100">
                <template slot-scope="scope">
                  <el-button
                    v-if="scope.row.attachmentIds > 0"
                    type="text"
                    size="mini"
                    @click="handleViewAttachment(scope.row)"
                  >查看</el-button>
                  <span v-else>-</span>
                </template>
              </el-table-column>
              <el-table-column
                label="操作"
                align="center"
                class-name="small-padding fixed-width"
                width="180"
                fixed="right"
              >
                <template slot-scope="scope">
                  <el-button
                    v-hasPermi="['procurement:payment:query']"
                    size="mini"
                    type="text"
                    icon="el-icon-view"
                    style="margin-right: 5px"
                    @click="handleView(scope.row)"
                  >查看明细</el-button>
                  <el-button
                    v-if="scope.row.paymentStatus === 1 && scope.row.auditStatus === 2"
                    v-hasPermi="['procurement:payment:edit']"
                    size="mini"
                    type="text"
                    icon="el-icon-money"
                    @click="handlePaymentDetails(scope.row)"
                  >付款记录</el-button>
                </template>
              </el-table-column>
            </el-table>

            <pagination
              v-show="totalpay > 0"
              :total="totalpay"
              :page.sync="queryParamspay.pageNum"
              :limit.sync="queryParamspay.pageSize"
              @pagination="getPay"
            />
          </el-tab-pane>
        </el-tabs>
      </div>
      <div class="action-buttons">
        <el-button @click="cancelEdit">返回</el-button>
      </div>

      <!-- 查看明细抽屉 -->
      <el-drawer
        title="采购付款详情"
        :visible.sync="drawerVisible"
        direction="rtl"
        size="90%"
        :before-close="handleDrawerClose"
      >
        <PaymentSupplier
          v-if="drawerVisible"
          :detail-data="currentDetail"
        />
      </el-drawer>

      <el-dialog
        title="付款记录"
        :visible.sync="paymentDetailVisible"
        width="1200px"
      >
        <el-table
          ref="payDetail"
          :data="payDetail"
          border
          show-summary :summary-method="getTableSummaries"
          style="width: 100%; margin-top: 15px"
        >
          <el-table-column type="paymentTime" label="付款时间" align="center">
            <template slot-scope="scope">
              <!-- <span>{{ parseTime(scope.row.paymentTime, "{y}-{m}-{d}") }}</span> -->
              <span>{{ parseTime(scope.row.paymentTime, "{y}-{m}-{d} {h}:{i}:{s}") }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="actualPaymentAmount" label="付款金额" align="center" />
          <el-table-column prop="payerAccountNo" label="付款账号" align="center" />
          <el-table-column prop="payeeAccountNo" label="收款账户" align="center" />
          <el-table-column prop="paymentResult" label="付款结果" align="center" />
          <el-table-column label="回单" align="center" width="120">
            <template slot-scope="scope">
              <div v-if="scope.row.receiptIds">
                <a
                  v-for="(url, idx) in scope.row.receiptIds.split(',')"
                  :key="idx"
                  :href="url"
                  target="_blank"
                  style="color: #409EFF; margin-right: 6px;"
                  @click.prevent="handleReceiptView(url, idx, scope.row.receiptIds.split(','))"
                >
                  {{ getReceiptDisplayName(url, idx) }}
                </a>
              </div>
              <span v-else>-</span>
            </template>
          </el-table-column>
          <el-table-column prop="processorName" label="处理人" align="center" />
        </el-table>
      </el-dialog>

      <!-- 查看入库明细抽屉 -->
      <el-drawer
        :title="viewWarehousingDrawer.title"
        :visible.sync="viewWarehousingDrawer.visible"
        direction="rtl"
        size="90%"
        :before-close="handleViewDrawerClose"
      >
        <div style="height: 100%; overflow-y: auto">
          <warehousing-info
            :info="viewWarehousingDrawer.info"
            @close="handleViewDrawerClose"
          />
        </div>
      </el-drawer>
    </div>
  </div>
</template>

<script>
import { getSteelMill, getSteelMillFinance, getInboundRecord, getInboundDetail, getPaymentRecord } from '@/api/bus/steelMill.js'
import { listPurchasePayment, getPurchasePayment, updatePurchasePayment, addPushPayment, addPaymentAdd, addPurchasePaymentAdd } from '@/api/bus/purchasePayment.js'
import { getPurchasePaymentDetail } from '@/api/bus/busPurchasePaymentDetail.js'
import PaymentSupplier from './components/paymentSupplier.vue'
import { listPurchasePaymentRecord, updatePurchasePaymentRecord } from '@/api/bus/purchasePaymentRecord.js'
import { listInboundList, listMainInboundList } from '@/api/bus/warehouseTransaction.js'
import WarehousingInfo from '@/views/procurement/warehousing/warehousingInfo.vue'
export default {
  name: 'SupplierDetail',
  components: {
    PaymentSupplier,
    WarehousingInfo
  },
  data() {
    return {
      totalIn: 0,
      totalCheck: 0,
      payDetail: [],
      paymentDetailVisible: false,
      // 抽屉显示状态
      drawerVisible: false,
      // 当前详情数据
      currentDetail: {},
      queryParamsCheck: {
        pageNum: 1,
        pageSize: 10,
        supplierId: this.$route.query.id
      },
      queryParamsIn: {
        pageNum: 1,
        pageSize: 10,
        sourceType: 1,
        steelMillId: this.$route.query.id
      },
      queryParamspay: {
        pageNum: 1,
        pageSize: 10,
        steelMillId: this.$route.query.id
      },
      totalpay: 0,
      // 采购付款表格数据
      paymentList: [],
      //   feeGroup: [
      //     { name: '账户余额合计（元）', num: 20493.03 },
      //     { name: '已付金额合计（元）', num: 20493.03 },
      //     { name: '已收票金额合计（元）', num: 20493.03 },
      //     { name: '未收票金额合计（元）', num: 20493.03 },
      //     { name: '入库金额（元）', num: 20493.03 }
      //   ],
      recordTableData: [],
      recordTableDetail: [],
      feeTableData: [
        // { deptName: '销售单号1', accountBalance: 100, paidAmount: 100, receivedInvoiceAmount: '10', unReceivedInvoiceAmount: '100', receivedAmount: '1000', fzsl: '50', ztsl: '50', je: '500', kje: '500', weikje: '0', ywbm: '业务部门1', ywy: '业务员1', kdrq: '2023-01-01', fzjh: '是', zt: '已完成' },
        // { deptName: '销售单号2', accountBalance: 200, paidAmount: 200, receivedInvoiceAmount: '20', unReceivedInvoiceAmount: '200', receivedAmount: '2000', fzsl: '75', ztsl: '75', je: '750', kje: '750', weikje: '0', ywbm: '业务部门2', ywy: '业务员2', kdrq: '2023-01-02', fzjh: '是', zt: '已完成' },
        // { deptName: '销售单号3', accountBalance: 300, paidAmount: 300, receivedInvoiceAmount: '30', unReceivedInvoiceAmount: '300', receivedAmount: '3000', fzsl: '100', ztsl: '100', je: '1000', kje: '1000', weikje: '0', ywbm: '业务部门3', ywy: '业务员3', kdrq: '2023-01-03', fzjh: '是', zt: '已完成' },
        // { deptName: '销售单号4', accountBalance: 400, paidAmount: 400, receivedInvoiceAmount: '40', unReceivedInvoiceAmount: '400', receivedAmount: '4000', fzsl: '125', ztsl: '125', je: '1250', kje: '1250', weikje: '0', ywbm: '业务部门4', ywy: '业务员4', kdrq: '2023-01-04', fzjh: '是', zt: '已完成' }

      ],
      activeName: 'second',
      infoTableData: [
        // { name: '结算单编号1', fzdy: '2023-01-01', xmmc: '项目名称1', dztz: '订单编号1', pz: '品种1', kccz: '库存材质1', htcz: '合同材质1', fgbh: '钢厂1', ckbh: '仓库1', gg: '规格1', ms: '1000', jsl: '50', ztsl: '50', jsdj: '1000', jszje: '50000' },
      ],
      supplierInfo: {},
      // queryId: '',
      // 查看明细抽屉数据
      viewWarehousingDrawer: {
        visible: false,
        title: '入库详情',
        info: {}
      },
      queryId: ''
    }
  },
  computed: {
  // 使用计算属性自动响应数据变化
    feeGroup() {
      if (!this.feeTableData || this.feeTableData.length === 0) {
        return this.getEmptyFeeGroup()
      }

      // 使用reduce一次性计算所有统计值
      const statistics = this.feeTableData.reduce((acc, item) => {
        acc.accountBalance += Number(item.accountBalance) || 0
        acc.paidAmount += Number(item.paidAmount) || 0
        acc.receivedInvoiceAmount += Number(item.receivedInvoiceAmount) || 0
        acc.unReceivedInvoiceAmount += Number(item.unReceivedInvoiceAmount) || 0
        acc.receivedAmount += Number(item.receivedAmount) || 0
        return acc
      }, {
        accountBalance: 0,
        paidAmount: 0,
        receivedInvoiceAmount: 0,
        unReceivedInvoiceAmount: 0,
        receivedAmount: 0
      })

      return [
        { name: '账户余额合计（元）', num: statistics.accountBalance },
        { name: '已付金额合计（元）', num: statistics.paidAmount },
        { name: '已收票金额合计（元）', num: statistics.receivedInvoiceAmount },
        { name: '未收票金额合计（元）', num: statistics.unReceivedInvoiceAmount },
        { name: '入库金额（元）', num: statistics.receivedAmount }
      ]
    }
  },
  watch: {
  // 路由参数变化就重新拉数据
    '$route.query.id': {
      immediate: true, // 第一次也执行
      handler(newVal) {
        if (!newVal) return
        this.queryId = newVal
        this.getSupplierDetail() // 重新调接口
        this.getStatistics()
        this.getRecord()
        this.getDetail()
        this.getPay()
      }
    }
  },
  created() {
    if (this.$route.query.id) {
      this.queryId = this.$route.query.id
    }
    console.log('this.queryId', this.queryId)
    this.getSupplierDetail()
    this.getStatistics()
    this.getRecord()
    this.getDetail()
    this.getPay()
  },
  methods: {
    handleViewDrawerClose() {
      this.viewWarehousingDrawer.visible = false
    },
    handleAddWarehousingDrawerClose() {
      this.addWarehousingDrawer.visible = false
    },
    /** 获取回单显示名称 */
    getReceiptDisplayName(url, index) {
    // 根据文件类型显示不同的名称
      const extension = url.split('.').pop().toLowerCase()
      const fileTypes = {
        'jpg': '图片',
        'jpeg': '图片',
        'png': '图片',
        'pdf': 'PDF',
        'doc': '文档',
        'docx': '文档',
        'xlsx': 'Excel',
        'xls': 'Excel'
      }
      const typeName = fileTypes[extension] || '文件'
      return `${typeName}${index + 1}`
    },
    /** 处理回单查看 */
    handleReceiptView(url, index, allUrls) {
      const extension = url.split('.').pop().toLowerCase()
      const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp']

      if (imageExtensions.includes(extension)) {
      // 图片文件：使用预览功能
        this.previewList = allUrls.map(url => ({ url }))
        this.previewIndex = index
        this.previewVisible = true
      } else {
      // 非图片文件：直接下载
        window.open(url, '_blank')
      }
    },
    openPreview(ids) {
      if (!ids) return
      const arr = ids.split(',').filter(Boolean)
      if (!arr.length) return // 没有有效地址直接返回
      this.previewList = arr.map(url => ({ url }))
      this.previewIndex = 0
      this.previewVisible = true
    },
    // 付款记录
    handlePaymentDetails(row) {
      this.paymentDetailVisible = true
      const param = {
        purchasePaymentId: row.id
      }
      this.getPurchasePaymentList(param)
    },
    // 获取采购付款记录列表
    getPurchasePaymentList(param) {
      listPurchasePaymentRecord(param).then(res => {
        if (res.code === 200) {
          this.payDetail = res.rows
        }
      })
    },
    /** 抽屉关闭事件 */
    handleDrawerClose() {
      this.drawerVisible = false

      this.currentDetail = {}
    },
    // 付款产品明细
    getPurchaseDetailEcho(params) {
      return getPurchasePaymentDetail(params).then(res => {
        return res.rows
      })
    },
    // 查询采购入库详情
    getInboundList(id) {
      return listInboundList({ purchaseOrderNo: id }).then((res) => {
        if (res.code === 200) {
          return res.rows
        }
      })
    },
    async handleView2(row) {
      console.log('入库名词row', row)
      // 入库明细
      const productList = await this.getInboundList(row.inboundNo)
      this.viewWarehousingDrawer.info = {
        ...row,
        productList: productList
      }
      this.viewWarehousingDrawer.visible = true
    },
    /** 查看明细按钮操作 */
    async handleView(row) {
      // 调用API获取详细数据
      const responseTwo = await this.getPurchaseDetailEcho(row.id)

      this.currentDetail = {
        // ...response.data,
        ...row,
        item: responseTwo
      }
      this.drawerVisible = true
    },
    /** 格式化金额 */
    formatAmount(amount) {
      if (amount === null || amount === undefined) return '-'
      return '¥' + amount.toLocaleString()
    },
    /** 获取审核状态文本 */
    getAuditStatusText(status) {
      const statusMap = {
        '1': '待审核',
        '2': '审核通过',
        '3': '审核驳回'
      }
      return statusMap[status] || '-'
    },
    /** 获取付款状态文本 */
    getPaymentStatusText(status) {
      const statusMap = {
        '0': '未付款',
        '1': '已付款'
      }
      return statusMap[status] || '-'
    },
    cancelEdit(row) {
      this.$router.push({
        path: '/basicInfo/supplier'
      })
    },
    getEmptyFeeGroup() {
      return [
        { name: '账户余额合计（元）', num: 0 },
        { name: '已付金额合计（元）', num: 0 },
        { name: '已收票金额合计（元）', num: 0 },
        { name: '未收票金额合计（元）', num: 0 },
        { name: '入库金额（元）', num: 0 }
      ]
    },
    getSupplierDetail() {
      getSteelMill(this.queryId).then(res => {
        console.log(res, '=======供应商详情')
        if (res.code === 200) {
          this.supplierInfo = res.data
        }
      })
    },
    getStatistics() {
      getSteelMillFinance(this.queryId).then(res => {
        console.log(res, '=======供应商财务详情')
        if (res.code === 200) {
          this.feeTableData = res.data.list ? res.data.list : []
          console.log('this.feeTableData :>> ', this.feeTableData)
        }
      })
    },
    // 入库记录
    getRecord() {
      listMainInboundList(this.queryParamsCheck).then(res => {
        console.log(res, '=======入库记录')
        if (res.code === 200) {
          this.recordTableData = res.rows
          this.totalCheck = res.total
        }
      })
    },
    // 入库明细
    getDetail() {
      console.log('this.queryParamsIn :>> ', this.queryParamsIn)
      getInboundDetail(this.queryParamsIn).then(res => {
        console.log(res, '=======入库明细')
        if (res.code === 200) {
          this.recordTableDetail = res.rows
          this.totalIn = res.total
        }
      })
    },
    // 付款记录
    getPay() {
      // 调用采购付款API获取数据
      listPurchasePayment(this.queryParamspay)
        .then((response) => {
          this.paymentList = response.rows
          this.totalpay = response.total
        })
        .catch((error) => {
          console.error('获取采购付款列表失败:', error)
        })
    },

    handleClick(tab, event) {
      console.log(tab, event)
    }
  }
}
</script>

<style scoped>
.action-buttons {
  margin-top: 30px;
  display: flex;
  /* justify-content: center;
  align-items: center; */
  gap: 15px; /* 按钮间距 */
  padding: 20px 0;
}
.font-gray {
    color: #909399;
}

.font-blue {
    color: #409eff;
}

.card-font {
    text-align: center;
    margin: 0 15px 15px 0;
    width: 250px;
}

.card-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
}

.font-bold {
    font-weight: bold;
    font-size: 16px;
}

.mt-20 {
    margin-top: 20px;
}

.mb-10 {
    margin-bottom: 10px;
}

.mb-20 {
    margin-bottom: 20px;
}
</style>
