<!-- 销售发货-发货明细 -->
<template>
    <div class="container">
        <div class="con-form-detail">
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="发货明细" name="first">
                    <delivery-details />
                </el-tab-pane>
                <el-tab-pane label="提货记录" name="second">
                    <delivery-records />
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
        deliveryRecords,
    },
    data() {
        return {
            activeName: 'first',
        }
    },
    methods: {
        handleExport() {

        },
        handleClick(tab, event) {
            console.log(tab, event);
        },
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