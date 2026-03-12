<template>
  <div class="app-container">
    <!-- 当前订单状态：{{ auditStatusTest }} 未完成审核:{{ isFinish }} 权限：{{ checkPermission() }}
    {{ flowRecordList.length > 0 ? flowRecordList[0].candidateIds : '' }} -- {{ userId }} -->
    <!-- 明细详情展示 -->
    <el-descriptions title="明细详情" :column="3" border>
      <el-descriptions-item label="采购付款申请单编号">{{ detailData.paymentApplicationNo || '-' }}</el-descriptions-item>
      <el-descriptions-item label="本方公司">{{ detailData.deptName || '-' }}</el-descriptions-item>
      <el-descriptions-item label="供应商名称">{{ detailData.steelMillName || '-' }}</el-descriptions-item>
      <el-descriptions-item label="账户余额">{{ finaData.accountBalance || 0 }}元</el-descriptions-item>
      <el-descriptions-item label="已收票">{{ finaData.receivedInvoiceAmount || 0 }}元</el-descriptions-item>
      <el-descriptions-item label="未收票">{{ finaData.unReceivedInvoiceAmount || 0 }}元</el-descriptions-item>
      <el-descriptions-item label="供应商账户名称">{{ detailData.accountName || '-' }}</el-descriptions-item>
      <el-descriptions-item label="供应商对公账户">{{ detailData.publicAccount || '-' }}</el-descriptions-item>
      <el-descriptions-item label="供应商开户行">{{ detailData.bankName || '-' }}</el-descriptions-item>
      <el-descriptions-item label="需要付款总数">{{ detailData.purchaseTotalAmount || 0 }}元</el-descriptions-item>
    </el-descriptions>

    <!-- 付款产品明细表格 -->
    <div class="table-container" style="margin-top: 20px;">
      <div class="table-title">付款产品明细</div>
      <el-table show-summary :summary-method="getTableSummaries" :data="tableData" border stripe>
        <el-table-column type="index" label="序号" width="60" align="center" />
        <!-- <el-table-column prop="productType" label="品种" min-width="100" align="center" /> -->
        <el-table-column prop="specification" label="规格" min-width="100" align="center" />
        <el-table-column prop="length" label="米数" min-width="80" align="center" />
        <el-table-column prop="steelMillName" label="钢厂" min-width="100" align="center" />
        <el-table-column prop="purchasePieces" label="需采购件数" min-width="100" align="center" />
        <el-table-column prop="purchaseWeight" label="需采购重量" min-width="100" align="center" />
        <el-table-column prop="purchaseUnitPrice" label="采购单价" min-width="100" align="center">
          <template #default="scope">
            {{ scope.row.purchaseUnitPrice ? scope.row.purchaseUnitPrice + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="purchaseAmount" label="采购总价" min-width="100" align="center">
          <template #default="scope">
            {{ scope.row.purchaseAmount ? scope.row.purchaseAmount + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="purchaseAmount" label="采购成本单价" min-width="120" align="center">
          <template #default="scope">
            {{ scope.row.purchaseAmount ? scope.row.purchaseAmount + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="referenceRegionMill" label="区域+钢厂" min-width="120" align="center" />
        <el-table-column prop="dailyFourEPrice" label="钢铁网400E基价" min-width="120" align="center">
          <template #default="scope">
            {{ scope.row.dailyFourEPrice ? scope.row.dailyFourEPrice + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="priceGap" label="极差" min-width="80" align="center">
          <template #default="scope">
            {{ scope.row.priceGap ? scope.row.priceGap + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="purchaseMarkupAmount" label="采购加价" min-width="100" align="center">
          <template #default="scope">
            {{ scope.row.purchaseMarkupAmount ? scope.row.purchaseMarkupAmount + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="tenDaySubsidy" label="旬补差" min-width="100" align="center">
          <template #default="scope">
            {{ scope.row.tenDaySubsidy ? scope.row.tenDaySubsidy + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="monthlyRebate" label="月返" min-width="120" align="center" />
        <el-table-column prop="quarterlyRebate" label="季度返" min-width="120" align="center" />
        <el-table-column prop="yearlyRebate" label="年返" min-width="120" align="center" />
        <el-table-column prop="shippingSubsidy" label="运补" min-width="120" align="center" />
        <el-table-column prop="otherAllowance1" label="其他" min-width="120" align="center" fixed="right" />
      </el-table>
    </div>

    <!-- 操作按钮 -->
    <!-- <div v-if="detailData.auditStatus === 1" class="action-buttons">
      <el-button type="error" style="background-color: #eb5304; color: #ffffff;" @click="rejectOrder">拒绝</el-button>
      <el-button type="primary" @click="saveOrder">通过</el-button>
      <el-button @click="cancelEdit">返回</el-button>
    </div> -->

    <div class="form-submit">
      <div v-if="auditStatusTest === 1 && isFinish && checkPermission()">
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
      <!-- <el-button v-if="rowData.auditStatus === 1" @click="cancelEdit">返回</el-button> -->
    </div>
  </div>
</template>

<script>
import { getSteelMillFinance } from '@/api/bus/steelMill.js'
import { getPurchasePaymentDetail } from '@/api/bus/busPurchasePaymentDetail.js'
import { getPurchasePayment } from '@/api/bus/purchasePayment.js'
import { flowRecord } from '@/api/flowable/finished'
import { passTask, rejectTask } from '@/api/bus/index.js'

export default {
  data() {
    return {
      rowData: this.$route.query.row ? JSON.parse(this.$route.query.row) : {},
      id: this.$route.query.id || null,
      itemData: this.$route.query.item ? JSON.parse(this.$route.query.item) : {},
      auditStatusTest: null,
      infoData: {
        processInstanceId: '',
        id: null
      },
      detailData: {},
      flowRecordList: [],
      userId: JSON.parse(localStorage.getItem('userInfo'))?.userId || null,
      isFinish: false,
      finaData: {
        accountBalance: '0.00',
        receivedInvoiceAmount: '0.00',
        unReceivedInvoiceAmount: '0.00'
      },
      tableData: [],
      // 表单数据
      form: {
        paymentNo: '',
        ourCompany: '',
        supplierName: '',
        accountBalance: 0,
        receivedInvoice: 0,
        unreceivedInvoice: 0,
        supplierAccountName: '',
        supplierPublicAccount: '',
        supplierBank: '',
        totalPayment: 0
      },
      // 产品明细列表
      productList: []
    }
  },
  async created() {
    console.log(this.userId, '=====this.iuuu98')
    if (Object.keys(this.itemData).length > 0) { // 首页跳转
      console.log('this.$route.query.item :>> ', this.itemData)
      this.detailData = this.itemData.variables.saleOrder
      this.auditStatusTest = this.itemData.variables.saleOrder.auditStatus
      this.infoData.processInstanceId = this.itemData?.procInsId || ''
      this.infoData.id = this.itemData?.variables?.id || null
      this.getDetailTable(this.infoData.id)
      this.getSupplierFinance(this.detailData.steelMillId)
      this.getFlowRecordList(this.infoData.processInstanceId)
    } else { // 列表跳转
      console.log('this.id :>> ', this.id)
      if (!this.id) {
        this.$message.error('付款详情ID不存在')
        return
      }
      // 根据id 查询付款详情
      try {
        const res = await getPurchasePayment(this.id)
        if (res.code === 200) {
          this.detailData = res.data || {}
        } else {
          this.$message.error(res.msg || '获取采购付款详情失败')
          this.detailData = {}
        }
      } catch (e) {
        this.$message.error(e?.msg || '获取采购付款详情失败')
        this.detailData = {}
      }

      this.auditStatusTest = this.detailData.auditStatus
      this.infoData.processInstanceId = this.detailData?.processInstanceId || ''
      this.infoData.id = this.detailData?.id || this.id
      this.getDetailTable(this.infoData.id)
      this.getSupplierFinance(this.detailData.steelMillId)
      this.getFlowRecordList(this.infoData.processInstanceId)
    }
  },
  methods: {
    checkPermission() {
      console.log(this.flowRecordList, '====shksdhfkshdf', this.flowRecordList && this.flowRecordList.length > 0)
      if (this.flowRecordList && this.flowRecordList.length > 0) {
        const candidateIds = this.flowRecordList[0].candidateIds
        if (candidateIds) {
          const ids = candidateIds.split(',')
          return ids.includes(String(this.userId))
        }
      }
      return false
    },
    getDetailTable(id) {
      getPurchasePaymentDetail(id).then(res => {
        if (res.code === 200) {
          this.tableData = res.rows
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
            this.$store.dispatch('tagsView/delView', this.$route)
            this.$router.push({
              path: '/procurement/payment',
              query: {
                refresh: '1'
              }
            })
          } else {
            this.$message.error(res.msg || '审批操作失败')
          }
        })
        .catch(error => {
          console.error('审批通过失败:', error)
        })
    },
    taskReject(params) {
      // 处理审批拒绝
      rejectTask(params)
        .then(res => {
          if (res.code === 200) {
            this.$message.success('审批驳回!')
            this.$store.dispatch('tagsView/delView', this.$route)
            this.$router.push({
              path: '/procurement/payment',
              query: {
                refresh: '1'
              }
            })
          } else {
            this.$message.error(res.msg || '驳回操作失败')
          }
        })
        .catch(error => {
          console.error('审批驳回失败:', error)
        })
    },
    // 返回
    cancelEdit() {
      this.$router.push({ path: '/procurement/payment' })
    },
    saveOrder() {
      this.$emit('aggree', this.detailData.id)
    },
    rejectOrder() {
      this.$emit('reject', this.detailData.id)
    },
    // 查询供应商财务信息
    getSupplierFinance(id) {
      getSteelMillFinance(id).then(res => {
        if (res.code === 200) {
          this.finaData = res.data.total
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  padding: 20px;
}

.table-container {
  background: #fff;
  padding: 20px;
  border-radius: 4px;
}

.table-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 15px;
  color: #303133;
}

:deep(.el-descriptions__label) {
  width: 160px;
  text-align: right;
  font-weight: bold;
}

:deep(.el-descriptions__content) {
  width: 120px;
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
</style>
