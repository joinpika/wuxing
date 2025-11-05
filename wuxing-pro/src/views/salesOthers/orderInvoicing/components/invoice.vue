<!-- 订单开票-开票记录 -->
<template>
    <div class="container">
        <div class="form-function">
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="开票记录" name="first">
                    <records />
                </el-tab-pane>
                <el-tab-pane label="开票产品明细" name="second">
                    <records-detail />
                </el-tab-pane>
                <el-tab-pane label="其他票据的明细记录" name="third">其他票据的明细记录</el-tab-pane>
            </el-tabs>
        </div>
    </div>
</template>

<script>
import records from './records.vue'
import recordsDetail from './recordsDetail.vue'
export default {
    components: {
        records,
        recordsDetail
    },
    data() {
        return {
            activeName: 'first'
        };
    },
    methods: {
        handleClick(tab, event) {
            console.log(tab, event);
        }
    },
}

</script>