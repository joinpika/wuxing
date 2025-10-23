<template>
  <div class="app-container">
    <!-- 明细详情展示 -->
    <el-descriptions title="明细详情" :column="3" border>
      <el-descriptions-item label="采购付款申请单编号">{{ form.paymentNo || '-' }}</el-descriptions-item>
      <el-descriptions-item label="本方公司">{{ form.ourCompany || '-' }}</el-descriptions-item>
      <el-descriptions-item label="供应商名称">{{ form.supplierName || '-' }}</el-descriptions-item>
      <el-descriptions-item label="账户余额">{{ form.accountBalance || 0 }}元</el-descriptions-item>
      <el-descriptions-item label="已收票">{{ form.receivedInvoice || 0 }}元</el-descriptions-item>
      <el-descriptions-item label="未收票">{{ form.unreceivedInvoice || 0 }}元</el-descriptions-item>
      <el-descriptions-item label="供应商账户名称">{{ form.supplierAccountName || '-' }}</el-descriptions-item>
      <el-descriptions-item label="供应商对公账户">{{ form.supplierPublicAccount || '-' }}</el-descriptions-item>
      <el-descriptions-item label="供应商开户行">{{ form.supplierBank || '-' }}</el-descriptions-item>
      <el-descriptions-item label="需要付款总数">{{ form.totalPayment || 0 }}元</el-descriptions-item>
    </el-descriptions>

    <!-- 付款产品明细表格 -->
    <div class="table-container" style="margin-top: 20px;">
      <div class="table-title">付款产品明细</div>
      <el-table :data="productList" border stripe>
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="variety" label="品种" min-width="100" align="center" />
        <el-table-column prop="specification" label="规格" min-width="100" align="center" />
        <el-table-column prop="meterLength" label="米数" min-width="80" align="center" />
        <el-table-column prop="steelMill" label="钢厂" min-width="100" align="center" />
        <el-table-column prop="requiredPieces" label="需采购件数" min-width="100" align="center" />
        <el-table-column prop="requiredWeight" label="需采购重量" min-width="100" align="center" />
        <el-table-column prop="unitPrice" label="采购单价" min-width="100" align="center">
          <template #default="scope">
            {{ scope.row.unitPrice ? scope.row.unitPrice + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="totalPrice" label="采购总价" min-width="100" align="center">
          <template #default="scope">
            {{ scope.row.totalPrice ? scope.row.totalPrice + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="costUnitPrice" label="采购成本单价" min-width="120" align="center">
          <template #default="scope">
            {{ scope.row.costUnitPrice ? scope.row.costUnitPrice + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="regionSteelMill" label="区域+钢厂" min-width="120" align="center" />
        <el-table-column prop="steelNetPrice" label="钢铁网400E基价" min-width="120" align="center">
          <template #default="scope">
            {{ scope.row.steelNetPrice ? scope.row.steelNetPrice + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="difference" label="极差" min-width="80" align="center">
          <template #default="scope">
            {{ scope.row.difference ? scope.row.difference + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="purchaseMarkup" label="采购加价" min-width="100" align="center">
          <template #default="scope">
            {{ scope.row.purchaseMarkup ? scope.row.purchaseMarkup + '元' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="tenDayDifference" label="旬补差" min-width="100" align="center">
          <template #default="scope">
            {{ scope.row.tenDayDifference ? scope.row.tenDayDifference + '元' : '-' }}
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
export default {
  name: "PaymentInfo",
  data() {
    return {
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
    };
  },
  methods: {
    // 获取详情数据
    getDetail(paymentId) {
      // 这里调用API获取详情数据
      console.log('获取付款详情:', paymentId);
    }
  }
};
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
</style>
