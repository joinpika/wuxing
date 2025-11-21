<template>
  <div class="app-container">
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
      <el-table :data="detailData.item" border stripe>
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="productType" label="品种" min-width="100" align="center" />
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
        <el-table-column prop="otherAllowance1" label="其他" min-width="120" align="center" />

      </el-table>

    </div>

    <!-- 操作按钮 -->
    <div v-if="detailData.auditStatus=== 1" class="action-buttons">
      <el-button type="error" style="background-color: #eb5304; color: #ffffff;" @click="rejectOrder">拒绝</el-button>
      <el-button type="primary" @click="saveOrder">通过</el-button>
      <el-button @click="cancelEdit">返回</el-button>
    </div>
  </div>
</template>

<script>
import { getSteelMillFinance } from '@/api/bus/steelMill.js'

export default {
  name: 'PaymentInfo',
  props: {
    detailData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      finaData: {
        accountBalance: '0.00',
        receivedInvoiceAmount: '0.00',
        unReceivedInvoiceAmount: '0.00'
      },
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
  created() {
    // this.getSupplierOptions()
    console.log('detailData :>> ', this.detailData)
    this.getSupplierFinance(this.detailData.steelMillId)
  },
  methods: {
    // 返回
    cancelEdit() {
      console.log('点击返回 :>> ')
      this.$emit('close')
    },
    saveOrder() {
      console.log('保存 :>> ')
      console.log('this.detailData.id :>> ', this.detailData.id)
      this.$emit('aggree', this.detailData.id)
    },
    rejectOrder() {
      console.log('拒绝 :>> ')
      this.$emit('reject', this.detailData.id)
    },
    // 查询供应商财务信息
    getSupplierFinance(id) {
      getSteelMillFinance(id).then(res => {
        if (res.code === 200) {
          console.log('供应商财务res :>> ', res)
          this.finaData = res.data.total
          console.log('finaData :>> ', this.finaData)
        }
      })
    },
    // 获取详情数据
    getDetail(paymentId) {
      // 这里调用API获取详情数据
      console.log('获取付款详情:', paymentId)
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

// 让label和value的表格宽度保持一致
:deep(.el-descriptions__label) {
  width: 150px;
  text-align: right;
  font-weight: bold;
}

:deep(.el-descriptions__content) {
  width: 150px;
}
.action-buttons {
  margin-top: 30px;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  gap: 15px; /* 按钮间距 */
  padding: 20px 0;
}
</style>
