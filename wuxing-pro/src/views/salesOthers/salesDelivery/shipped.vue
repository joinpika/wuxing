<!-- 销售发货-发货明细 -->
<template>
  <div class="container">
    <div class="con-form-detail">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="发货明细" name="first">
          <delivery-details :id="queryId" :delivery-no="queryPickNo"/>
        </el-tab-pane>
        <el-tab-pane label="提货记录" name="second">
          <delivery-records :id="queryId" :delivery-no="queryPickNo" :customer-id="queryCustomerId" :pickBy="queryPickBy" />
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>
<script>
import deliveryDetails from './components/deliveryDetails.vue'
import deliveryRecords from './components/deliveryRecords.vue'
export default {
  components: {
    deliveryDetails,
    deliveryRecords
  },
  data() {
    return {
      queryType: this.$route.query.type || 'first',
      activeName: 'first',
      queryId: this.$route.query.id ? Number(this.$route.query.id) : null,
      queryPickNo: this.$route.query.deliveryNo || '',
      queryCustomerId: this.$route.query.customerId ? Number(this.$route.query.customerId) : null,
      queryPickBy: this.$route.query.pickBy ? Number(this.$route.query.pickBy) : 0
    }
  },
  created() {
    this.activeName = this.queryType;
    console.log(this.queryPickBy, '========queryPickBy')
  },
  methods: {
    handleClick(tab, event) {
      console.log(tab, event)
    }
  }
}
</script>
<style scoped>
.con-form-detail {
  border-radius: 10px;
  background-color: #fff;
  padding: 10px 20px;
}
</style>
