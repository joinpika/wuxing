<template>
  <div class="container">
    <!-- 订单头部信息 -->
    <!-- <div class="order-header"> -->
    <div class="form-con">
      <div class="form-detail-title">
        <div class="form-detail-left">
          这是客户名称{{ headerInfo.customerName }}工程有限公司
          <span v-if="headerInfo.orderStatus === 0" class="form-audit">草稿</span>
          <span v-if="headerInfo.orderStatus === 1" class="form-audit">待审核</span>
          <span v-if="headerInfo.orderStatus === 2" class="form-process">发货中</span>
          <span v-if="headerInfo.orderStatus === 3" class="form-done">已完成</span>
          <span v-if="headerInfo.orderStatus === 4" class="form-cancel">作废</span>
          <span v-if="headerInfo.orderStatus === 5" class="form-cancel">驳回</span>
        </div>
        <div class="form-detail-right">
          <el-row>
            <el-col :span="12" style="display: flex; align-items: center;">
              <span class="form-font-fray" style="white-space: nowrap;">销售单号：</span>
              <el-tooltip effect="dark" :content="headerInfo.orderSerialNo" placement="top">
                <span
                  class="form-font-fray"
                  style="width: 270px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: inline-block;"
                >
                  {{ headerInfo.orderSerialNo }}
                </span>
              </el-tooltip>
            </el-col>
            <el-col :span="4" style="text-align: left;display: flex; align-items: center;padding-left: 10px;">
              <span class="form-font-fray" style="padding-right:5px">开单人:</span>
              <el-tooltip effect="dark" :content="detailData.orderCreatorName" placement="top">
                <span
                  class="form-font-fray"
                  style="width: 60px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: inline-block;"
                >
                  {{ detailData.orderCreatorName }}
                </span>
              </el-tooltip>
            </el-col>
            <el-col :span="8">
              <span class="form-font-fray">开单时间：{{ detailData.orderDate }}</span>
            </el-col>
          </el-row>
        </div>
      </div>
      <div class="mt-10 mb-10" style="font-size: 14px;">
        <el-row>
          <el-col :span="6" style="display: flex; align-items: center;padding:0 5px;">
            <span class="font-desc-title">本方公司：</span>
            <el-tooltip effect="dark" :content="headerInfo.deptName" placement="top">
              <span
                style="width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: inline-block;"
              >
                {{ headerInfo.deptName }}
              </span>
            </el-tooltip>
          </el-col>
          <el-col :span="6" style="display: flex; align-items: center;padding:0 5px;">
            <span class="font-desc-title">项目名称：</span>
            <el-tooltip effect="dark" :content="headerInfo.projectName" placement="top">
              <span
                style="width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: inline-block;"
              >
                {{ headerInfo.projectName }}
              </span>
            </el-tooltip>
          </el-col>
          <el-col :span="4">
            <span class="font-desc-title">业务员：</span>
            <span>{{ detailData.empName }}</span>
          </el-col>
          <el-col :span="3">
            <span class="font-desc-title">担保人：</span>
            <span>{{ detailData.guarantorName }}</span>
          </el-col>
          <el-col :span="3">
            <span class="font-desc-title">是否需要开票：</span>
            <span>{{ detailData.needInvoice }}</span>
          </el-col>
        </el-row>
      </div>
      <div class="form-line">
        <div class="mb-10 mr-10">已下单未发货 ：{{ financialSummary.orderNoDeliveryAmount }}元</div>
        <div class="mb-10 mr-10">已发货未结算 ：{{ financialSummary.deliveryNoSettledAmount }}元</div>
        <div class="mb-10 mr-10">已结算 ：{{ financialSummary.settledAmount }}元</div>
        <div class="mb-10 mr-10">已开票 ：{{ financialSummary.invoicedAmount }}元</div>
        <div class="mr-10">未开票 ：{{ financialSummary.unInvoicedAmount }}元</div>
        <div class="mr-10">已收款 ：{{ financialSummary.receivedAmount }}元</div>
        <div class="mr-10">应收款 ：{{ financialSummary.shouldReceiveAmount }}元</div>
        <div class="mr-10">账期 ：{{ financialSummary.accountPeriod }}天</div>
        <div class="mr-10">额度 ：{{ financialSummary.financingLimit }}万元</div>
      </div>
    </div>
    <div class="form-con">
      <el-descriptions
        border
        :column="2"
        :content-style="{ 'width': '35%' }"
        :label-style="{ 'width': '15%', 'background': '#f5f7fa', 'font-weight': 'bold', 'color': '#606266' }"
      >
        <el-descriptions-item label="区域信息">
          运费结算路线：{{ detailData.freightSettlementRoute || '--' }}，
          收货区域：{{ detailData.receiveRegion || '--' }}，
          发货省份：{{ detailData.deliveryProvince || '--' }}
        </el-descriptions-item>
        <el-descriptions-item label="合同信息">
          {{ detailData.isFrameworkContract == 1 ? '有框架合同' : '无框架合同' }}，
          合同编号：{{ detailData.contractNo || '--' }}
        </el-descriptions-item>

        <el-descriptions-item label="收货地址">
          {{ detailData.shippingAddress || '--' }}
        </el-descriptions-item>
        <el-descriptions-item label="订单备注">
          {{ detailData.orderNotes || '--' }}
        </el-descriptions-item>

        <el-descriptions-item label="发货要求" :span="2">
          {{ detailData.deliveryRequirements || '--' }}
        </el-descriptions-item>

        <el-descriptions-item label="销售加价规则">
          <div v-for="item in saleDatas" :key="item.id">
            {{ item.referenceRegionMill }}{{ item.dailyFourEPrice }}元，
            {{ item.material }}（{{ item.salesMarkupAmount }}元）
            运费{{ item.salesShippingFee }}元；
          </div>
        </el-descriptions-item>
        <el-descriptions-item label="附件">
          <div v-if="detailData.filePath && detailData.filePath.length > 0">
            <div v-for="(file, index) in detailData.filePath" :key="index">
              <a :href="file" target="_blank">{{ file }}</a>
            </div>
          </div>
          <div v-else>无</div>
        </el-descriptions-item>
      </el-descriptions>
    </div>

    <!-- 产品明细表格 -->
    <div class="form-con">
      <!-- <div class="ship-title mt-10 mb-10">
        <div class="title-line" />
        <div>产品明细</div>
      </div> -->
      <div class="table-container">
        <el-table :data="productList" stripe border show-summary :summary-method="getOwnSummaries">
          <el-table-column type="index" label="序号" width="60" align="center" />
          <!-- <el-table-column prop="productType" align="center" label="品种" width="80" /> -->
          <el-table-column prop="inventoryMaterial" align="center" label="库存材质" width="100" />
          <el-table-column prop="contractMaterial" align="center" label="合同材质" width="100" />
          <el-table-column prop="specification" align="center" label="规格" width="80" />
          <el-table-column prop="length" align="center" label="米数" width="60" />
          <el-table-column prop="steelMill" align="center" label="钢厂" width="120" :show-overflow-tooltip="true" />
          <el-table-column prop="warehouse" align="center" label="仓库" width="120" :show-overflow-tooltip="true" />
          <el-table-column prop="pieceWeight" align="center" label="件重" width="80" />
          <el-table-column prop="quantity" align="center" label="件数" width="80" />
          <el-table-column prop="weight" align="center" label="重量" width="80" />
          <el-table-column prop="salesReferencePrice" align="center" label="销售参考单价(元)" width="140" />
          <el-table-column prop="salesUnitPrice" align="center" label="销售单价" width="80" />
          <el-table-column prop="amount" align="center" label="总价(元)" width="100" />
          <el-table-column prop="purchaseUnitPrice" align="center" label="采购成本单价" width="100" />
          <el-table-column prop="purchaseAmount" align="center" label="采购成本" width="100" />
          <el-table-column prop="freightPrice" align="center" label="物流结算运价" width="150" />
          <el-table-column prop="freightRate" align="center" label="运价总金额" width="120" />
          <el-table-column prop="totalPrice" align="center" label="销售参考利润单价" width="150" />
          <el-table-column prop="totalPriceAll" align="center" label="销售参考利润" width="150" />
          <el-table-column prop="referenceRegionMill" align="center" label="参考区域+钢厂" width="150" />
          <el-table-column prop="dailyFourEPrice" align="center" label="每日400E网价" width="150" />
          <el-table-column prop="priceGap" align="center" label="极差" />
          <el-table-column prop="salesMarkup" align="center" label="销售加价" />
          <el-table-column prop="salesShippingFee" align="center" label="销售发货运费" width="150" fixed="right" />
        </el-table>
      </div>
    </div>

    <!-- 审批流程 -->
    <!-- <div class="approval-flow-section">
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
    </div> -->
    <!-- <div v-if="isRowData.auditStatus !== 0 && flowRecordList.length > 0" class="form-function"> -->
    <!-- <div class="form-function"> -->
    <!-- auditStatus 审核状态!==0（未审核）时， 展示审核记录-->
    <!-- <h4>审核记录</h4>
      <el-timeline>
        <el-timeline-item
          v-for="(item, index) in flowRecordList"
          :key="index"
          :icon="uiUtil.setIcon(item.finishTime)"
          :color="uiUtil.setColor(item.finishTime)"
        >
          <p style="font-weight: 700">{{ item.taskName }}</p>
          <el-card :body-style="{ padding: '10px' }">
            <el-descriptions class="margin-top" :column="1" size="small" border>
              <el-descriptions-item v-if="item.assigneeName" label-class-name="my-label">
                <template slot="label"><i class="el-icon-user" />办理人</template>
{{ item.assigneeName }}
<el-tag type="info" size="mini">{{ item.deptName }}</el-tag>
</el-descriptions-item>
<el-descriptions-item v-if="item.candidate" label-class-name="my-label">
  <template slot="label"><i class="el-icon-user" />候选办理</template>
  {{ item.candidate }}
</el-descriptions-item>
<el-descriptions-item label-class-name="my-label">
  <template slot="label"><i class="el-icon-date" />接收时间</template>
  {{ item.createTime }}
</el-descriptions-item>
<el-descriptions-item v-if="item.finishTime" label-class-name="my-label">
  <template slot="label"><i class="el-icon-date" />处理时间</template>
  {{ item.finishTime }}
</el-descriptions-item>
<el-descriptions-item v-if="item.duration" label-class-name="my-label">
  <template slot="label"><i class="el-icon-time" />耗时</template>
  {{ item.duration }}
</el-descriptions-item>
<el-descriptions-item v-if="item.comment" label-class-name="my-label">
  <template slot="label"><i class="el-icon-tickets" />
                  处理意见
                  <span v-if="item.comment.type === '1'">(正常意见)</span>
                  <span v-if="item.comment.type === '2'">(退回意见)</span>
                  <span v-if="item.comment.type === '3'">(驳回意见)</span>
                  <span v-if="item.comment.type === '4'">(委派意见)</span>
                  <span v-if="item.comment.type === '5'">(转办意见)</span>
                  <span v-if="item.comment.type === '6'">(终止流程)</span> -->
    <!-- NORMAL("1", "正常意见"),
                                        REBACK("2", "退回意见"),
                                        REJECT("3", "驳回意见"),
                                        DELEGATE("4", "委派意见"),
                                        ASSIGN("5", "转办意见"),
                                        STOP("6", "终止流程"); -->
    <!-- </template>
  {{ item.comment.comment }}
</el-descriptions-item>
</el-descriptions>
</el-card>
</el-timeline-item>
</el-timeline>
</div> -->
    <!-- 操作按钮 -->
    <!-- <div class="action-buttons">
      <el-button type="error" style="background-color: #eb5304; color: #ffffff;" @click="rejectOrder">拒绝</el-button>
      <el-button type="primary" @click="saveOrder">通过</el-button>
      <el-button @click="cancelEdit">返回</el-button>
    </div> -->

    <el-dialog title="审批" :visible.sync="dialogVisible" width="500px" :before-close="handleClose">
      <p>{{ dialogMessage }}</p>
      <el-form ref="approvalFormRef" :model="confirmData">
        <el-form-item label="审批意见" prop="approvalComment">
          <el-input v-model="confirmData.approvalComment" type="textarea" placeholder="请输入审批意见" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </div>
    </el-dialog>

    <!-- </div> -->

    <div
      v-if="isShow && isFinish && flowRecordList[0].assigneeId === userId"
      class="form-submit"
    >
      <el-button
        type="primary"
        icon="el-icon-document-checked"
        class="form-btn"
        mini
        @click="onReview('approve')"
      >通过</el-button>
      <el-button
        type="danger"
        icon="el-icon-document-delete"
        class="form-btn"
        mini
        @click="onReview('reject')"
      >拒绝</el-button>
    </div>
  </div>
</template>

<script>
import { listSalesOrder, updateSalesOrder } from '@/api/bus/salesOrder.js'
import { listSalesOrderPrice } from '@/api/bus/salesOrderItem.js'
import { getCustomerFinanceStatus } from '@/api/bus/customer.js'
import { getCustomer } from '@/api/bus/customer.js'
import { uiUtil } from '@/utils/uiUtil.js'
import { flowRecord } from '@/api/flowable/finished'
import { passTask, rejectTask } from '@/api/bus/index.js'
import { listReceiveMaterials } from '@/api/bus/dayPricing.js'

export default {
  name: 'ApprovalDetail',
  data() {
    return {
      saleDatas: [],
      uiUtil,
      flowRecordList: [],
      dialogMessage: '您已选择审批同意，是否确认',
      detailData: {},
      headerInfo: {},
      financialSummary: {},
      id: '',
      projectId: '',
      circleUrl: 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png',
      dialogVisible: false,
      dialogRejectVisible: false,
      currentAction: 'approve',
      imageList: [],
      confirmData: {
        approvalComment: ''
      },
      financialRaw: {}, // 财务对象
      productList: [],
      rowData: this.$route.query.row || null,
      rowDataItem: {},
      infoData: {
        processInstanceId: '',
        id: null
      },
      flowRecordList: [],
      userId: JSON.parse(localStorage.getItem('userInfo'))?.userId || null,
      isFinish: false,
      isShow: false,
      itemData: {} // 当前审批项数据
    }
  },

  created() {
    console.log('1111')
    console.log('2222')
    if (this.$route.query.item) {
      this.initData()
      // this.itemData = JSON.parse(this.$route.query.item)
      // const { id } = this.itemData.variables
      // console.log('this.itemData :>> ', this.itemData)
      // console.log('id :>> ', id)
      // this.getOrderDetail(id)
      // this.$nextTick(() => {
      //   console.log('this.headerInfo12 :>> ', this.headerInfo)
      //   // const processInstanceId = this.headerInfo.processInstanceId
      //   const auditStatus = this.itemData.variables.saleOrder.auditStatus
      //   this.isShow = !!(auditStatus && auditStatus === 1)
      //   console.log('this.isShow :>> ', this.isShow)
      // })
    } else if (this.rowData) {
      this.rowDataItem = JSON.parse(this.rowData)
      const auditStatus = this.rowDataItem.auditStatus
      this.isShow = !!((this.rowDataItem && auditStatus === 1))
      this.infoData.processInstanceId = this.rowDataItem?.processInstanceId || ''
      this.infoData.id = this.rowDataItem?.id || null
      this.getFlowRecordList(this.infoData.processInstanceId)
    } else if (this.$route.query.id) {
      this.id = this.$route.query.id
      this.getOrderDetail(this.$route.query.id)
    }

    // this.getreceiveRegion()
  },
  methods: {
    async initData() {
      this.itemData = JSON.parse(this.$route.query.item)
      const { id } = this.itemData.variables
      console.log('this.itemData :>> ', this.itemData)
      console.log('id :>> ', id)

      // ✅ 等待异步完成
      await this.getOrderDetail(id)

      // ✅ 现在一定有数据了
      this.$nextTick(() => {
        console.log('this.headerInfo12 :>> ', this.headerInfo)
        const auditStatus = this.itemData.variables.saleOrder.auditStatus
        this.isShow = !!(auditStatus && auditStatus === 1)
        console.log('this.isShow :>> ', this.isShow)
      })
    },
    // 通过材质和收货区域查询每日销售定价信息
    getreceiveRegion() {
      const materialsDatas = this.productList.map(item => item.inventoryMaterial)
      const params = {
        materials: materialsDatas, // 材质
        customerId: this.headerInfo.customerId, // 客户id
        receiveRegion: this.headerInfo.receiveRegion // 收货区域
      }
      listReceiveMaterials(params).then(res => {
        if (res.code === 200) {
          this.saleDatas = [...this.saleDatas, ...res.data]
          console.log('this.saleDatas :>> ', this.saleDatas)
        }
      })
    },
    getFlowRecordList(id) {
      console.log(id, '=====id')
      const params = { procInsId: id }
      flowRecord(params).then(res => {
        console.log(res, '=====rex')
        if (res.code === 200) {
          this.flowRecordList = res.data.flowList || []
          if (this.flowRecordList.length > 0 && !this.flowRecordList[0].comment) { // 审批完成（comment有值）不让审批;comment==null，允许审批
            this.isFinish = true
          }
        }
      }).catch((res) => {
        this.$message.error(res.msg)
      })
    },
    onReview(type) {
      // 验证必要参数是否存在
      // if (!this.isRowData.processInstanceId || !this.flowRecordList.length || !this.flowRecordList[0].taskId) {
      //     this.$message.error('审批信息不完整，无法进行审批操作');
      //     return;
      // }
      const approvalType = type === 'approve' ? '通过' : '拒绝'
      const isApprove = type === 'approve'
      this.$prompt(`流程审批 - ${approvalType}`, {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputType: 'textarea',
        inputPlaceholder: isApprove ? '请输入审批意见（选填）' : '请输入审批意见（必填）',
        inputValue: '', // 确保每次都是空值
        inputValidator: (value) => {
          // 审批拒绝时意见必填，审批通过时意见可选
          if (!isApprove && (!value || value.trim() === '')) {
            return '审批意见不能为空'
          }
          return true
        }
      }).then(({ value }) => {
        // 构建审批参数
        const params = {
          comment: value.trim() || '同意',
          instanceId: this.infoData.processInstanceId,
          taskId: this.flowRecordList[0]?.taskId || '',
          variables: {
            id: this.infoData.id
          }
        }
        console.log(params, '-====-kkl')
        // 根据审批类型调用不同的处理方法
        if (type === 'approve') {
          this.taskComplete(params)
        } else if (type === 'reject') {
          this.taskReject(params)
        }
      }).catch(() => {
        console.log('======取消')
        // 用户取消审批
        this.$message({
          type: 'info',
          message: '已取消审批操作'
        })
      })
    },
    taskComplete(params) {
      // 处理审批通过
      passTask(params)
        .then(res => {
          if (res.code === 200) {
            this.$message.success('审批通过!')
            this.$router.push({ path: '/salesManagement/orderList', query: { refresh: '1' }})
          } else {
            this.$message.error(res.msg || '审批操作失败')
          }
        })
        .catch(error => {
          console.error('审批通过失败:', error)
          this.$message.error('网络错误，请稍后重试')
        })
    },
    taskReject(params) {
      // 处理审批拒绝
      rejectTask(params)
        .then(res => {
          if (res.code === 200) {
            this.$message.success('审批驳回!')
            this.$router.push({ path: '/salesManagement/orderList', query: { refresh: '1' }})
          } else {
            this.$message.error(res.msg || '驳回操作失败')
          }
        })
        .catch(error => {
          console.error('审批驳回失败:', error)
          this.$message.error('网络错误，请稍后重试')
        })
    },
    handlePictureSuccess(row) {
      if (row.auditStatus !== 0 && row.processInstanceId) {
        this.getFlowRecordList(row.processInstanceId)
      }
    },

    // 获取客户财务信息
    getCustomerFinance(customerId) {
      return getCustomerFinanceStatus(customerId).then(res => {
        if (res.code === 200) {
          return res.data
        }
      })
    },
    // 获取客户账期财务信息
    getCustomerTerms(customerId) {
      return getCustomer(customerId).then(res => {
        if (res.code === 200) {
          return res.data
        }
      })
    },
    // 获取销售订单子表明细
    getOrderItems(params) {
      // 处理返回的数据
      return listSalesOrderPrice(params).then(res => {
        if (res.code === 200) {
          return res.rows
        }
      })
    },
    // getOwnSummaries(param) {
    //   const { columns, data } = param
    //   const sums = []

    //   columns.forEach((column, index) => {
    //     // 类型、品种、库存材质、规格不参与合计
    //     if (column.property === 'specification' ||
    //         column.property === 'length' ||
    //         column.property === 'unitPriceAfter' ||
    //         column.property === 'costUnitPrice' ||
    //         column.property === 'logisticsFee' ||
    //         column.property === 'pieceWeight') {
    //       sums[index] = ''
    //       return
    //     }
    //     // 数值类型的列进行求和
    //     if (column.property === 'weight' ||
    //         column.property === 'quantity' ||
    //         column.property === 'excessWeight' ||
    //         column.property === 'deliveryedWeight' ||
    //         column.property === 'unDeliveredWeight' ||
    //         column.property === 'settledWeight' ||
    //         column.property === 'settledAmount' ||
    //         column.property === 'invoicedWeight' ||
    //         column.property === 'invoicedAmount' ||
    //         column.property === 'remainingInvoicedWeight' ||
    //         column.property === 'remainingInvoicedAmount' ||
    //         column.property === 'amount' ||
    //         column.property === 'unitPriceAfterAmount' ||
    //         column.property === 'purchaseAmount' ||
    //         column.property === 'logisticsTotalAmount' ||
    //         column.property === 'salesRefProfit') {
    //       const values = data.map(item => Number(item[column.property] || 0))
    //       if (!values.every(value => isNaN(value))) {
    //         sums[index] = values.reduce((prev, curr) => {
    //           const value = Number(curr)
    //           if (!isNaN(value)) {
    //             return prev + curr
    //           } else {
    //             return prev
    //           }
    //         }, 0)
    //         // 保留两位小数
    //         sums[index] = sums[index].toFixed(2)
    //       } else {
    //         sums[index] = ''
    //       }
    //     } else {
    //       sums[index] = ''
    //     }
    //   })

    //   // 设置合计行的标题
    //   sums[0] = '合计'
    //   return sums
    // },
    // 获取销售订单明细
    async getOrderDetail(salesOrderId) {
      const params = { id: salesOrderId }
      const res = await listSalesOrder(params)

      // 处理返回的数据
      const data = res.rows[0]
      this.projectId = data.id
      // this.handlePictureSuccess(data)
      // 获取客户财务信息
      const finance = await this.getCustomerFinance(data.customerId)
      const financeTerm = await this.getCustomerTerms(data.customerId)

      const paramsOrder = {
        orderId: data.id, // id
        customerId: data.customerId, // 客户id
        receiveRegion: data.receiveRegion// 收货区域
      }
      const datas = await this.getOrderItems(paramsOrder)
      console.log(datas, '=====datas')
      // 订单主表
      this.headerInfo = {
        ...data
        // deptName: data.deptName, // 本方公司
        // customerName: data.customerName, // 客户名称
        // projectName: data.projectName, // 项目名称
        // orderSerialNo: data.orderSerialNo

      }
      console.log('565656 :>> ', this.headerInfo)
      this.financialSummary = {
        orderNoDeliveryAmount: finance.orderNoDeliveryAmount || 0, // 已下单未发货
        deliveryNoSettledAmount: finance.deliveryNoSettledAmount || 0, // 已发货未结算
        settledAmount: finance.settledAmount || 0, // 已结算
        invoicedAmount: finance.invoicedAmount || 0, // 已开发票
        unInvoicedAmount: finance.unInvoicedAmount || 0, // 未开票
        receivedAmount: finance.receivedAmount || 0, // 已收款
        shouldReceiveAmount: finance.shouldReceiveAmount || 0, // 应收款
        accountPeriod: financeTerm.accountPeriod || 0, // 账期
        financingLimit: financeTerm.financingLimit || 0// 额度
      }
      this.detailData = {
        orderSerialNo: data.orderSerialNo, // 销售流水号
        empName: data.empName, // 业务员
        departmentName: data.departmentName, // 部门
        orderCreatorName: data.orderCreatorName, // 开单人
        orderDate: data.orderDate, // 开单日期
        freightSettlementRoute: data.freightSettlementRoute, // 运费结算路线
        isFrameworkContract: data.isFrameworkContract === 1 ? '是' : '否', // 是否有框架合同
        contractNo: data.contractNo, // 框架合同
        receiveRegion: data.receiveRegion, // 收货区域
        shippingAddress: data.shippingAddress, // 收货地址
        deliveryRequirements: data.deliveryRequirements, // 发货要求
        orderNotes: data.orderNotes, // 备注
        needInvoice: data.needInvoice === 1 ? '是' : '否', // 是否需要开票
        guarantorName: data.guarantorName, // 担保人
        filePath: (data.files && data.files.length > 0) ? data.files.map(item => item.filePath) : [] // 附件

      }
      const result = []
      datas.forEach((item, index) => {
        const object = {
          // index: index + 1, // 序号
          // productType: item.productType, // 品种
          inventoryMaterial: item.inventoryMaterial, // 库存材质
          contractMaterial: item.contractMaterial, // 合同材质
          specification: item.specification, // 规格
          length: item.length, // 米数
          steelMill: item.steelMill, // 钢厂名称
          warehouse: item.warehouse, // 仓库
          pieceWeight: item.pieceWeight, // 件重
          quantity: item.quantity, // 件数
          weight: item.weight, // 重量
          salesReferencePrice: item.salesReferencePrice, // 销售参考单价(元)
          salesUnitPrice: item.salesUnitPrice, // 销售单价
          amount: item.amount, // 总价(元)
          purchaseUnitPrice: item.purchaseUnitPrice, // 采购成本单价
          purchaseAmount: (item.purchaseUnitPrice * item.weight).toFixed(3), // 采购成本(采购总价)
          freightPrice: item.freightPrice, // 物流结算运价1
          freightRate: (item.freightPrice * item.weight).toFixed(3), // 运价总金额1
          totalPrice: (item.salesUnitPrice - item.purchaseUnitPrice - item.freightPrice).toFixed(3), // 销售参考利润单价1
          totalPriceAll: ((item.salesUnitPrice - item.purchaseUnitPrice - item.freightPrice) * item.weight).toFixed(3), // 销售参考利润1
          referenceRegionMill: item.referenceRegionMill, // 参考区域+钢厂
          dailyFourEPrice: item.dailyFourEPrice, // 每日400E网价
          priceGap: item.priceGap, // 极差
          salesMarkup: item.salesMarkup, // 销售加价
          salesShippingFee: item.salesShippingFee// 销售发货运费
        }
        result.push(object)
      })
      this.productList = result 
      console.log(this.productList, '=====')
      this.applySaleRulesToItems()
    },
    applySaleRulesToItems() {
      this.saleDatas = []
      const ruleMap = new Map()
      const toKey = (rrm, m, fee) => `${rrm || ''}#${m || ''}#${fee || ''}`
      this.addedItems.map(item => {
        const key = toKey(item.referenceRegionMill, item.material, item.salesShippingFee)
        var rule = ruleMap.get(key)
        if (!rule) {
          rule = {
            referenceRegionMill: '',
            dailyFourEPrice: 0,
            material: '',
            salesMarkupAmount: 0,
            salesShippingFee: 0
          }
        }
        rule.referenceRegionMill = item.referenceRegionMill
        rule.dailyFourEPrice = item.dailyFourEPrice
        rule.material = item.material
        rule.salesMarkupAmount = item.salesMarkup
        rule.salesShippingFee = item.salesShippingFee || 0
        ruleMap.set(key, rule)
      })
      ruleMap.forEach((rule, key) => {
        this.saleDatas.push(rule)
      })
    },
    handleClose() {
      this.dialogVisible = false
      if (this.$refs.approvalFormRef) {
        this.$refs.approvalFormRef.resetFields()
      }
    },
    cancelEdit() {
      this.$router.push({ path: '/salesManagement/orderList' })
    },
    rejectOrder() {
      this.currentAction = 'reject'
      this.dialogMessage = '您已选择审批拒绝，是否确认'
      this.dialogVisible = true
      if (this.$refs.approvalFormRef) {
        this.$refs.approvalFormRef.resetFields()
      }
    },
    submitUpload() {
      // 这里可以添加图片上传的逻辑
      // 模拟上传成功
      this.$message.success('图片上传成功')
    },
    saveOrder() {
      this.dialogVisible = true
      this.dialogMessage = '您已选择审批同意，是否确认'
      this.currentAction = 'approve'
      if (this.$refs.approvalFormRef) {
        this.$refs.approvalFormRef.resetFields()
      }
    },
    submitForm() {
      // 提交审批意见
      this.dialogVisible = false
      let auditStatus, orderStatus

      if (this.currentAction === 'approve') {
        // 审批通过
        auditStatus = 2
        orderStatus = 2
      } else {
        // 审批拒绝
        orderStatus = 2
        auditStatus = 3
      }
      // 修改订单状态执行中
      const params = {
        id: this.projectId,
        auditStatus: auditStatus,
        orderStatus: orderStatus
      }
      updateSalesOrder(params).then(res => {
        if (res.code === 200) {
          const message = this.currentAction === 'approve' ? '订单已审批通过' : '订单已拒绝'
          this.$message.success(message)
          this.$router.push({ path: '/salesManagement/orderList', query: { refresh: '1' }})
        } else {
          this.$message.error('订单状态更新失败')
          console.error('API返回错误:', res)
        }
      }).catch(error => {
        console.error('请求错误:', error)
        this.$message.error('网络错误，请稍后重试')
      })
    }
  }
}
</script>

<style scoped>

::v-deep .el-tabs__nav-wrap::after {
  height: 1px;
}

.flex {
  display: flex;
  gap: 4px;
}

.flex-label {
  font-weight: 600;
  /* width: 100px; */
}

.flex-value {
  display: flex;
  flex-direction: column;
}

.mb-10 {
  margin-bottom: 10px;
}

.mb-20 {
  margin-bottom: 20px;
}

.mt-10 {
  margin-top: 10px;
}

.form-bold {
  font-weight: bold;
}

.p-title {
  margin: 0 0 10px;
}

.form-gray {
  color: #999;
}

.form-info {
  background-color: #F1F4F9;
  padding: 10px;
  border-radius: 5px;
}

.form-line {
  font-size: 14px;
  border-radius: 5px;
  background-color: #ECEEF6;
  padding: 10px 0 0 10px;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
}

.font-high {
  color: #4A6CE2;
}

.form-under-line {
  text-decoration: underline;
  cursor: pointer;
}

.mr-20 {
  margin-right: 20px;
}

.container {
  padding: 10px 10px 0;
  background-color: #f9f9f9;
}

.form-con {
  padding: 10px 20px;
  background-color: #fff;
  border-radius: 10px;
  margin-bottom: 10px;
}

.form-desc {
  padding: 0 10px;
  display: flex;
}

.form-shipment {
  padding: 10px 0 10px 15px;
  margin-right: 10px;
  background-color: #fff;
  border-radius: 10px;
}

.ship-title {
  display: flex;
  align-items: center;
  color: #4A6CE2;
}

.title-line {
  width: 3px;
  height: 20px;
  background-color: #4A6CE2;
  border-radius: 5px;
  margin-right: 10px;
}

.form-finance {
  padding: 10px 15px;
  background-color: #fff;
  border-radius: 10px;
}

.ship-content {
  padding: 0 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
}

.contratTop {
  display: flex;
  gap: 20px;
  width: 100%;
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
  display: flex;
}

.detail-item .label {
  color: #606266;
  margin-right: 8px;
}

.detail-item .value {
  color: #303133;
}

.ship-item {
  margin: 10px 0;
}

.ship-line {
  width: 1px;
  height: 45px;
  background-color: #DFDFDF;
}

.ship-line-write {
  width: 2px;
  height: 45px;
  background-color: #fff;
}

.ship-font {
  color: #828382;
  font-size: 13px;
}

.detail-form {
  display: flex;
}

.file-form .el-button {
  white-space: normal;
}

.upload-container {
  display: flex;
}

.file-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.file-item {
  margin-bottom: 5px;
}

.file-link {
  color: #409eff;
  text-decoration: none;
}

.color-li {
  color: #396cee;
}

.top-bar {
  padding: 7px 0;
  margin-bottom: 8px;
}

bars {
  padding: 7px 16px;
}

.top-bar2 {
  padding: 7px 0;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 10px
}

.rule-txt {
  font-size: 15px;
}

.rule-txt2 {
  font-size: 16px;
  margin: 10px 0;
  font-weight: 500;
}

.rule-desc {
  font-size: 14px;
  color: #666;
}

.amount-line {
  display: flex;
  align-items: center;
  gap: 12px;
}

.amount-label {
  font-size: 14px;
  color: #606266;
}

.amount-value {
  font-size: 24px;
  font-weight: bold;
  color: #f56c6c;
  padding: 5px 0;
}

.btn-group {
  margin-left: auto;
  /* color: #606266; */
}

.amount-line {
  display: flex;
  align-items: center;
  gap: 12px;
}

.amount-label {
  font-size: 14px;
  color: #606266;
}

.amount-value {
  font-size: 24px;
  font-weight: bold;
  color: #f56c6c;
  /* padding: 5px 0; */
}

.btn-group {
  margin-left: auto;
}

.action-buttons {
  /* margin-top: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  padding: 20px 0; */
}

.action-buttons .el-button {
  min-width: 100px;
  padding: 12px 24px;
}

.dialog-footer {
  text-align: center;
}

.picAll {
  display: grid;
  grid-template-columns: repeat(auto-fill, 120px);
  gap: 20px;
  justify-content: space-between;
  margin: 20px 15px 0 15px;
}

.tem-pic {
  /* width: 128px;
  height: 163px; */
  max-width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  /* margin-bottom: 10px; */
  /* border-radius: 4px; */
}

.tem-item {
  width: 120px;
  /* 固定宽度，不放大不缩小 */
  text-align: center;
  overflow: hidden;
}

.img-box {
  position: relative;
  width: 120px;
  aspect-ratio: 120 / 139;
  /* 固定宽度，不放大不缩小 */
  margin: 0 auto;
  overflow: hidden;
  line-height: 0;
}

.mask {
  position: absolute;
  inset: 0;
  /* 上下左右 0，铺满容器 */
  background: rgba(0, 0, 0, .45);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* 让两个按钮同宽，看起来绝对居中 */
.mask .el-button {
  width: 60px;
  /* 统一宽度，可按需调 */
  margin: 0;
  /* 去掉按钮默认外边距 */
}

.title {
  margin-top: 8px;
  /* 与图片留点间距 */
  font-size: 12px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.form-detail-title {
  display: flex;
  justify-content: space-between;

}

.form-detail-left {
  /* width: 40%; */
}

.form-detail-right {
  width: 60%;
  text-align: right;
}

.form-process {
  padding: 2px 5px;
  font-size: 13px;
  color: #4D84F7;
  border-radius: 5px;
  border: 1px solid #4D84F7;
  background-color: #EAF1FE;
}

.form-done {
  padding: 2px 5px;
  font-size: 13px;
  color: #4B9836;
  border-radius: 5px;
  border: 1px solid #4B9836;
  background-color: #E7F2E4;
}

.form-cancel {
  padding: 2px 5px;
  font-size: 13px;
  color: #D52E1F;
  border-radius: 5px;
  border: 1px solid #D52E1F;
  background-color: #FAE5E3;
}

.form-audit {
  padding: 2px 5px;
  font-size: 13px;
  color: #DBA647;
  border-radius: 5px;
  border: 1px solid #DBA647;
  background-color: #FEF8EC;
}

.form-font-fray {
  color: #666;
  font-size: 13px;
  text-align: left;
}

.font-desc-title {
  color: #666;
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
  justify-content: center;
  /* 水平居中 */
  align-items: center;
  /* 垂直居中 */
  gap: 15px;
  /* 按钮间距 */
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

.file-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.file-item {
  margin-bottom: 5px;
}

.form-con {
  padding: 10px 20px;
  background-color: #fff;
  border-radius: 10px;
  margin-bottom: 10px;
}

.form-desc {
  padding: 0 10px;
  display: flex;
}

.form-info {
  background-color: #F1F4F9;
  padding: 10px;
  border-radius: 5px;
}

.form-gray {
  color: #999;
}

.form-info {
  background-color: #F1F4F9;
  padding: 10px;
  border-radius: 5px;
}

.form-line {
  border-radius: 5px;
  background-color: #f9f9f9;
  padding: 10px;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
}

.font-high {
  color: #4A6CE2;
}

.form-under-line {
  text-decoration: underline;
  cursor: pointer;
}

.form-bold {
  font-weight: bold;
}

.p-title {
  margin: 0 0 10px;
}

.ship-title {
  display: flex;
  align-items: center;
  color: #4A6CE2;
}

.title-line {
  width: 3px;
  height: 20px;
  background-color: #4A6CE2;
  border-radius: 5px;
  margin-right: 10px;
}

.detail-label {
  display: flex;
  margin-bottom: 10px;
}

.label-number {
  min-width: 130px;
  color: #606266;
  text-align: left;
  margin: 0 10px;
}

.value-number {
  color: #303133;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
