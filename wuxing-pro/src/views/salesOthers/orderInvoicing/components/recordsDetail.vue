<template>
    <div>
        <div class="form-head mb-10">
            <el-form :model="searchForm" :inline="true" ref="searchFormRef" :label-width="labelWidth">
                <el-form-item label="项目名称：" prop="projectName">
                    <el-select v-model="searchForm.projectName" placeholder="请选择" class="form-input">
                        <el-option v-for="item in projectOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="结算单编号：" prop="salesOrderNo">
                    <el-input v-model="searchForm.salesOrderNo" placeholder="请输入" class="form-input" />
                </el-form-item>
                <el-form-item label="开票日期：" prop="invoiceDate">
                    <el-date-picker v-model="searchForm.invoiceDate" type="daterange" range-separator="-"
                        value-format="yyyy-MM-dd" placeholder="请选择" class="form-input" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="getList">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div class="form-function">
            <el-button type="primary" @click="exportRecords">导出</el-button>
        </div>
        <div class="form-table">
            <el-table :data="tableData" show-summary style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column label="序号" type="index" width="50" align="center" />
                <el-table-column prop="salesOrderNo" label="结算单编号" align="center" width="200" />
                <el-table-column prop="invoiceDate" label="结算时间" align="center" width="180" />
                <el-table-column prop="projectName" label="项目名称" align="center" />
                <el-table-column prop="orderNo" label="订单编号" align="center" width="200" />
                <el-table-column prop="variety" label="品种" align="center" />
                <el-table-column prop="stockMaterial" label="库存材质" align="center" width="120" />
                <el-table-column prop="contractMaterial" label="合同材质" align="center" width="120" />
                <el-table-column prop="specification" label="规格" align="center" />
                <el-table-column prop="meterage" label="米数" align="center" />
                <el-table-column prop="ownCompany" label="钢厂" align="center" />
                <el-table-column prop="warehouse" label="仓库" align="center" />
                <el-table-column prop="settlementCount" label="结算件数" align="center" width="120" />
                <el-table-column prop="settlementWeight" label="结算重量/T" align="center" width="120" />
                <el-table-column prop="settlementAmount" label="结算总金额" align="center" width="120" />
                <el-table-column prop="invoicePrice" label="本次开票单价" align="center" width="120" />
                <el-table-column prop="invoiceAmount" label="开票总金额" align="center" width="120" />
                <el-table-column prop="salesPrice" label="销售单价" align="center" />
                <el-table-column prop="freightPrice" label="运价单价" align="center" />
                <el-table-column prop="freightTotalPrice" label="运价总价" align="center" />
                <el-table-column prop="invoiceTime" label="开票时间" fixed="right" align="center" width="180" />
            </el-table>
        </div>
    </div>
</template>
<script>
import { listSalesInvoiceProduct } from '@/api/bus/salesInvoice.js'
export default {
    data() {
        return {
            searchForm: {
                ownCompany: '',
                customerName: '',
                projectName: '',
                salesOrderNo: ''
            },
            labelWidth: '120px',
            tableData: [
                {
                    salesOrderNo: '结算单A',
                    invoiceDate: '2023-08-01',
                    projectName: '项目A',
                    orderNo: '订单A',
                    variety: '品种A',
                    stockMaterial: '库存材质A',
                    contractMaterial: '合同材质A',
                    specification: '规格A',
                    meterage: 1000,
                    ownCompany: '钢厂A',
                    warehouse: '仓库A',
                    settlementCount: 80,
                    settlementWeight: 800,
                    settlementAmount: 80000,
                    invoicePrice: 1000,
                    invoiceAmount: 80000,
                    salesPrice: 1000,
                    freightPrice: 50,
                    freightTotalPrice: 4000,
                    invoiceTime: '2023-08-02',
                }, {
                    salesOrderNo: '结算单B',
                    invoiceDate: '2023-08-02',
                    projectName: '项目B',
                    orderNo: '订单B',
                    variety: '品种B',
                    stockMaterial: '库存材质B',
                    contractMaterial: '合同材质B',
                    specification: '规格B',
                    meterage: 2000,
                    ownCompany: '钢厂B',
                    warehouse: '仓库B',
                    settlementCount: 160,
                    settlementWeight: 1600,
                    settlementAmount: 160000,
                    invoicePrice: 1000,
                    invoiceAmount: 160000,
                    salesPrice: 1000,
                    freightPrice: 50,
                    freightTotalPrice: 8000,
                    invoiceTime: '2023-08-03',
                },
            ],
            projectOptions: [
                { label: '项目1', value: '1' },
                { label: '项目2', value: '2' },
                { label: '项目3', value: '3' },
            ],


        }
    },
    created(){
        // listSalesInvoiceProduct({ invoiceId: this.rowData.id }).then(res => {
        //     console.log(res, '========销售开票商品列表')
        //     if (res.code == 200) {
        //         this.tableData = res.rows
        //     }
        // })
    },
    methods: {
        getList() {
            // 查询逻辑
        },
        handleReset() {
            this.searchForm = {
                ownCompany: '',
                customerName: '',
                projectName: '',
                salesOrderNo: ''
            }
        },
        exportRecords() {
            // 导出逻辑
        }
    }
}
</script>
<style scoped></style>
