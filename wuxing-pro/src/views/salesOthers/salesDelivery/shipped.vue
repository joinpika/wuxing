<!-- 销售发货-发货明细 -->
<template>
  <div class="container">
    <div class="con-form-detail">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="发货明细" name="first">
          <delivery-details v-if="activeName === 'first'" ref="deliveryDetails" :id="queryId" :delivery-no="queryPickNo" :delivery-status="queryDeliveryStatus" />
        </el-tab-pane>
        <el-tab-pane label="提货记录" name="second">
          <delivery-records v-if="activeName === 'second'" ref="deliveryRecords" :id="queryId" :delivery-no="queryPickNo" :customer-id="queryCustomerId" :pick-by="queryPickBy" />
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
      queryDeliveryStatus: this.$route.query.deliveryStatus ? Number(this.$route.query.deliveryStatus) : 0,
      queryPickNo: this.$route.query.deliveryNo || '',
      queryCustomerId: this.$route.query.customerId ? Number(this.$route.query.customerId) : null,
      queryPickBy: this.$route.query.pickBy ? Number(this.$route.query.pickBy) : 0
    }
  },
  created() {
    this.activeName = this.queryType
  },
  watch: {
    $route: {
      handler(to) {
        if (to.path === '/salesManagement/shipped') {
          if (to.query.type) {
            this.activeName = to.query.type
            this.queryType = to.query.type
          }
          if (to.query.id) {
            this.queryId = Number(to.query.id)
            if (this.$refs.deliveryRecords) {
              this.$refs.deliveryRecords.id = this.queryId
            }
          }
          if (to.query.deliveryNo) {
            this.queryPickNo = to.query.deliveryNo
            if (this.$refs.deliveryRecords) {
              this.$refs.deliveryRecords.deliveryNo = this.queryPickNo
            }
          }
          if (to.query.customerId) {
            this.queryCustomerId = Number(to.query.customerId)
            if (this.$refs.deliveryRecords) {
              this.$refs.deliveryRecords.customerId = this.queryCustomerId
            }
          }
          if (to.query.pickBy !== undefined) {
             this.queryPickBy = Number(to.query.pickBy)
             if (this.$refs.deliveryRecords) {
               this.$refs.deliveryRecords.pickBy = this.queryPickBy
             }
          }
        }
      },
      deep: true,
      immediate: true
    }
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
