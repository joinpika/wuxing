<template>
    <el-table :data="recordsableData" style="width: 100%">
        <el-table-column prop="collectionNo" label="收款单号" />
        <el-table-column prop="deptName" label="收款单位" />
        <el-table-column prop="collectionAmount" label="收款金额" />
    </el-table>
</template>
<script>
import { listSalesCollection } from '@/api/bus/salesCollection'
export default {
    props: {
        id: {
            type: Number,
            default: null
        }
    },
    data() {
        return {
            recordsableData: [],
        }
    },
    created() {
        this.getPay()
    },
    methods: {
        getPay() {
            listSalesCollection({ customerId: this.id }).then(res => {
                console.log(res, '========收款主列表')
                if (res.code == 200) {
                    this.recordsableData = res.rows
                }
            })
        },
    },
}
</script>
<style scoped>



</style>