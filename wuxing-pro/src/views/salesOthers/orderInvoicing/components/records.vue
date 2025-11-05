<template>
    <div>
        <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="customerName" label="客户名称" />
            <el-table-column prop="registrationTime" label="登记时间" />
            <el-table-column prop="invoiceAmount" label="开票金额" />
            <el-table-column prop="registrant" label="登记人" />
            <el-table-column label="操作" width="180">
                <template slot-scope="scope">
                    <el-button @click="handleEdit(scope.row)" type="text">查看</el-button>
                </template>
            </el-table-column>
        </el-table>
    </div>
</template>
<script>
export default {
    data() {
        return {
            tableData: [
                {
                    customerName: '客户1',
                    registrationTime: '2023-01-01',
                    invoiceAmount: 1000,
                    registrant: '张三'
                },
                {
                    customerName: '客户2',
                    registrationTime: '2023-02-01',
                    invoiceAmount: 2000,
                    registrant: '李四'
                },
                {
                    customerName: '客户3',
                    registrationTime: '2023-03-01',
                    invoiceAmount: 3000,
                    registrant: '王五'
                }
            ]
        };
    },
    methods: {
        //
    },
};
</script>
<style scoped></style>