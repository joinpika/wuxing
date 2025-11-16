<template>
    <div>
        <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="companyName" label="客户名称" />
            <el-table-column prop="invoiceDate" label="登记时间" width="180" />
            <el-table-column prop="invoiceAmount" label="开票金额" />
            <el-table-column prop="createByName" label="登记人" />
            <el-table-column label="操作" width="180">
                <template slot-scope="scope">
                    <el-button @click="handleEdit(scope.row)" type="text">查看</el-button>
                </template>
            </el-table-column>
        </el-table>
    </div>
</template>
<script>
import { listSalesInvoice } from '@/api/bus/salesInvoice.js'

export default {
    props: {
        rowData: {
            type: Object,
            default: () => { }
        }
    },
    data() {
        return {
            tableData: []
        };
    },
    created() {
        console.log(this.rowData, '========开票记录3333')
        listSalesInvoice({ companyId: this.rowData.companyId, deptId: this.rowData.deptId }).then(res => {
            console.log(res, '========开票记录')
            if (res.code === 200) {
                this.tableData = res.rows || []
            }
        })
    },
    methods: {
        handleEdit(row){
            // this.$router.push({
            //     path: '/salesOthers/orderInvoicing/recordsDetail',
            //     query: {
            //         id: row.id
            //     }
            // })
            console.log(this.$parent, '========99099099009')
            // this.$parent.paneName = "second"

        },
    },
};
</script>
<style scoped></style>