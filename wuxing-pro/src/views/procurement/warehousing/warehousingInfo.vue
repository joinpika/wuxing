<template>
  <div class="warehousing-info">
    <el-card header="基本信息" style="margin-bottom: 20px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="采购入库单号">{{
          info.inboundNo || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="本方公司">{{
          info.deptName || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="供应商">{{
          info.supplierName || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="账户余额">{{ finaData.accountBalance || 0 }}元</el-descriptions-item>
        <el-descriptions-item label="已收票">{{ finaData.receivedInvoiceAmount || 0 }}元</el-descriptions-item>
        <el-descriptions-item label="未收票">{{ finaData.unReceivedInvoiceAmount || 0 }}元</el-descriptions-item>
        <el-descriptions-item label="是否是框架合同">{{
          info.quantity || "0"
        }}</el-descriptions-item>
        <el-descriptions-item label="请选择合同">{{
          info.quantity || "0"
        }}</el-descriptions-item>
        <el-descriptions-item
          label="备注"
        >{{ info.remark || "0" }} </el-descriptions-item>
        <el-descriptions-item label="入库创建人">{{
          info.createBy || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="入库时间">{{
          info.inboundDate || "-"
        }}</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card header="产品明细">
      <el-table :data="info.productList || []" border stripe>
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column label="品种" prop="productType" align="center" />
        <el-table-column label="规格" prop="specification" align="center" />
        <el-table-column label="米数" prop="length" align="center" />
        <el-table-column label="钢厂" prop="steelMillName" align="center" />
        <el-table-column label="件重" prop="pieceWeight" align="center" />
        <el-table-column
          label="入库件数"
          prop="quantity"
          align="center"
        />
        <el-table-column
          label="入库重量"
          prop="weight"
          align="center"
        />
        <el-table-column label="入库总价" prop="amount" align="center" />
        <el-table-column
          label="采购参考成本价"
          prop="unitPrice"
          align="center"
        />
      </el-table>

      <!-- 合计信息 -->
      <div style="margin-top: 20px; padding: 20px; border-radius: 4px">
        <el-descriptions :column="3">
          <el-descriptions-item
            label="总件数"
          >{{ totalPieces || 0 }} 件</el-descriptions-item>
          <el-descriptions-item
            label="总重量"
          >{{ totalWeight || 0 }} 吨</el-descriptions-item>
          <el-descriptions-item
            label="入库总金额"
          >{{ totalAmount || 0 }} 元</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-card>

    <div style="text-align: center; margin-top: 20px">
      <el-button @click="handleClose">关闭</el-button>
    </div>
  </div>
</template>

<script>
import { getSteelMillFinance } from '@/api/bus/steelMill.js'

export default {
  name: 'WarehousingInfo',
  props: {
    info: {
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
      }
    }
  },
  computed: {
    /** 计算总件数 */
    totalPieces() {
      if (!this.info.productList || this.info.productList.length === 0) {
        return 0
      }
      return this.info.productList.reduce((sum, item) => {
        return sum + (parseInt(item.quantity) || 0)
      }, 0)
    },
    /** 计算总重量 */
    totalWeight() {
      if (!this.info.productList || this.info.productList.length === 0) {
        return 0
      }
      return this.info.productList.reduce((sum, item) => {
        return sum + (parseFloat(item.weight) || 0)
      }, 0)
    },
    /** 计算入库总金额 */
    totalAmount() {
      if (!this.info.productList || this.info.productList.length === 0) {
        return 0
      }
      return this.info.productList.reduce((sum, item) => {
        return sum + (parseFloat(item.amount) || 0)
      }, 0)
    }
  },
  created() {
    console.log('info :>> ', this.info)
    this.getSupplierFinance(this.info.supplierId)
  },
  methods: {
    // 查询供应商财务信息
    getSupplierFinance(id) {
      console.log('id :>> ', id)
      getSteelMillFinance(id).then(res => {
        if (res.code === 200) {
          console.log('供应商财务res :>> ', res)
          this.finaData = res.data.list[0] || {}
          console.log('finaData :>> ', this.finaData)
        }
      })
    },
    handleClose() {
      this.$emit('close')
    }
  }
}
</script>

<style lang="scss" scoped>
.warehousing-info {
  padding: 20px;
}
</style>
