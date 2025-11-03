<template>
    <el-table :data="infoTableData" style="width: 100%">
        <el-table-column type="selection" align="center" width="50" />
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
        <el-table-column prop="jsdj" label="结算单价" align="center" width="150" />
        <el-table-column prop="jszje" label="结算总金额" align="center" width="150" fixed="right" />
    </el-table>
</template>
<script>
export default {
    data() {
        return {
            infoTableData: [
                { name: '结算单编号1', fzdy: '2023-01-01', xmmc: '项目名称1', dztz: '订单编号1', pz: '品种1', kccz: '库存材质1', htcz: '合同材质1', fgbh: '钢厂1', ckbh: '仓库1', gg: '规格1', ms: '1000', jsl: '50', ztsl: '50', jsdj: '1000', jszje: '50000' },
            ],
        }
    },
    methods: {

    },
}
</script>
<style scoped></style>