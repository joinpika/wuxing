<!-- 订单开票-开票记录（Tab页） -->
<template>
  <invoice :row-data="rowData" />
</template>

<script>
import invoice from './components/invoice.vue'

export default {
  name: 'InvoiceRecord',
  components: { invoice },
  data() {
    return {
      rowData: {}
    }
  },
  created() {
    const { row, customerId, deptId } = this.$route.query || {}
    if (row) {
      try {
        this.rowData = JSON.parse(row)
        return
      } catch (e) {
        // ignore parse error, fallback to ids
      }
    }
    // 兼容只传 customerId/deptId 的方式
    if (customerId || deptId) {
      this.rowData = {
        customerId: customerId ? Number(customerId) : undefined,
        deptId: deptId ? Number(deptId) : undefined
      }
    }
  }
}
</script>
