<template>
    <el-table :data="orderTableData" style="width: 100%">
        <el-table-column prop="name" label="销售单号" align="center" width="150" />
        <el-table-column prop="fzdy" label="本方单位" align="center" width="150" />
        <el-table-column prop="xmmc" label="项目名称" align="center" width="150" />
        <el-table-column prop="dztz" label="订单总重量/T" align="center" width="150" />
        <el-table-column prop="je" label="销售订单总金额" align="center" width="150" />
        <el-table-column prop="fzsl" label="发货重量/T" align="center" width="150" />
        <el-table-column prop="ztsl" label="结算总重量/T" align="center" width="150" />
        <el-table-column prop="je" label="结算总金额" align="center" width="150" />
        <el-table-column prop="kje" label="已开票金额" align="center" width="150" />
        <el-table-column prop="weikje" label="未开票金额" align="center" width="150" />
        <el-table-column prop="ywbm" label="业务部门" align="center" width="150" />
        <el-table-column prop="ywy" label="业务员" align="center" width="150" />
        <el-table-column prop="kdrq" label="开单日期" align="center" width="150" />
        <el-table-column prop="fzjh" label="是否关联框架合同" align="center" width="150" />
        <el-table-column prop="zt" label="订单状态" align="center" width="150" fixed="right" />
    </el-table>
</template>
<script>
export default {
    data() {
        return {
            orderTableData: [
                { name: '销售单号1', khmc: '客户名称1', fzdy: '本方单位1', xmmc: '项目名称1', djsl: '10', dztz: '100', je: '1000', fzsl: '50', ztsl: '50', je: '500', kje: '500', weikje: '0', ywbm: '业务部门1', ywy: '业务员1', kdrq: '2023-01-01', fzjh: '是', zt: '已完成' },
                { name: '销售单号2', khmc: '客户名称2', fzdy: '本方单位2', xmmc: '项目名称2', djsl: '20', dztz: '200', je: '2000', fzsl: '100', ztsl: '100', je: '1000', kje: '1000', weikje: '0', ywbm: '业务部门2', ywy: '业务员2', kdrq: '2023-02-01', fzjh: '是', zt: '已完成' },
            ],
        }
    },
    methods: {

    },
}
</script>
<style scoped></style>