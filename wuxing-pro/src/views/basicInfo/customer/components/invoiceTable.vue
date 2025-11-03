<template>
    <el-table :data="invoiceTableData" style="width: 100%">
        <el-table-column type="index" label="序号" align="center" width="50" />
        <el-table-column prop="name" label="结算单编号" align="center" width="200" />
        <el-table-column prop="fzdy" label="结算时间" align="center" width="170" />
        <el-table-column prop="xmmc" label="项目名称" align="center" width="150" />
        <el-table-column prop="dztz" label="订单编号" align="center" width="150" />
        <el-table-column prop="pz" label="品种" align="center" width="150" />
        <el-table-column prop="kccz" label="库存材质" align="center" width="150" />
        <el-table-column prop="htcz" label="合同材质" align="center" width="150" />
        <el-table-column prop="fgbh" label="钢厂" align="center" width="150" />
        <el-table-column prop="ckbh" label="仓库" align="center" width="150" />
        <el-table-column prop="gg" label="规格" align="center" width="150" />
        <el-table-column prop="ms" label="米数" align="center" width="150" />
        <el-table-column prop="jsl" label="结算件数" align="center" width="150" />
        <el-table-column prop="ztsl" label="结算重量/T" align="center" width="150" />
        <el-table-column prop="" label="开票数量" align="center" width="150" />
        <el-table-column prop="jsdj" label="开票单价" align="center" width="150" />
        <el-table-column prop="jszje" label="开票总金额" align="center" width="150" />
        <el-table-column prop="jszje" label="开票时间" align="center" width="150" />
        <el-table-column prop="jszje" label="本方公司" align="center" width="150" />
    </el-table>
</template>
<script>
export default {
    data() {
        return {
            invoiceTableData: [],
        }
    },
    methods: {

    },
}
</script>
<style scoped>

</style>