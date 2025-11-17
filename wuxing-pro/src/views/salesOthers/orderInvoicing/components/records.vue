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
import { listSalesInvoice,listSalesInvoiceDetail } from '@/api/bus/salesInvoice.js'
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
        listSalesInvoice({ companyId: this.rowData.customerId, deptId: this.rowData.deptId }).then(res => {
            console.log(res, '========开票记录777')
            if (res.code === 200) {
                this.tableData = res.rows || []
            }
        })
    },
    methods: {
        handleEdit(row){
            // // 通过父组件切换到同级的recordsDetail组件
            // if (this.$parent) {
            //     // 存储当前选中行的数据，供详情页使用
            //     this.$parent.selectedInvoiceRecord = row;
            //     // 切换到"开票产品明细"标签页
            //     this.$parent.activeName = 'second';
            // }
            listSalesInvoiceDetail({ invoiceId: row.id }).then(res => {
                console.log(res, '========开票产品明细')
                if (res.code == 200) {
                    // this.$parent.selectedInvoiceRecord.products = res.rows || []
                }
            })
        },
    },
};
</script>
<style scoped></style>