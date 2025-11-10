<!-- 订单开票列表 -->
<template>
    <div class="container">
        <div class="form-head">
            <el-form :model="searchForm" :inline="true" ref="searchFormRef" :label-width="labelWidth">
                <el-form-item label="客户名称：" prop="customerId">
                    <el-select v-model="searchForm.customerId" :disabled="isDisabled" placeholder="请选择"
                        class="form-input">
                        <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                            :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="本方公司：" prop="deptId">
                    <el-select v-model="searchForm.deptId" :disabled="isDisabled" placeholder="请选择" class="form-input"
                        clearable>
                        <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId" />
                    </el-select>
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary" @click="getList">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div class="form-table">
            <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column type="selection" width="55" align="center" />
                <el-table-column prop="companyName" align="center" label="本方公司" />
                <el-table-column prop="customerName" align="center" label="客户名称" />
                <el-table-column prop="settlementAmount" align="center" label="已结算金额" />
                <el-table-column prop="invoiceAmount" align="center" label="已开票金额" />
                <el-table-column prop="unInvoiceAmount" align="center" label="未开票金额" />
                <el-table-column align="center" label="操作" width="190">
                    <template slot-scope="scope">
                        <el-button @click="handleDetail(scope.row)" type="text">开票登记</el-button>
                        <el-button @click="handleRecord(scope.row)" type="text">开票记录</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="text-right mt-10">
                <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange" />
            </div>
        </div>


        <el-drawer title="开票记录" :visible.sync="drawerRecord" :direction="direction" :before-close="handleClose"
            size="91%">
            <invoice ref="invoiceRef" />
        </el-drawer>
    </div>
</template>
<script>
import invoice from './components/invoice.vue'
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index.js'
export default {
    components: {
        invoice
    },
    data() {
        return {
            labelWidth: '100px',
            searchForm: {
                ownCompany: '',
                customerId: null,
                pageNum: 1,
                pageSize: 10
            },
            total: 0,
            customerOptions: [],
            companyOptions: [],
            tableData: [
                {
                    companyName: '公司A',
                    customerName: '客户A',
                    settlementAmount: '100000',
                    invoiceAmount: '60000',
                    unInvoiceAmount: '40000'
                },
                {
                    companyName: '公司B',
                    customerName: '客户B',
                    settlementAmount: '200000',
                    invoiceAmount: '150000',
                    unInvoiceAmount: '50000'
                },
                {
                    companyName: '公司B',
                    customerName: '客户B',
                    settlementAmount: '200000',
                    invoiceAmount: '150000',
                    unInvoiceAmount: '50000'
                },
                {
                    companyName: '公司B',
                    customerName: '客户B',
                    settlementAmount: '200000',
                    invoiceAmount: '150000',
                    unInvoiceAmount: '50000'
                },
                {
                    companyName: '公司B',
                    customerName: '客户B',
                    settlementAmount: '200000',
                    invoiceAmount: '150000',
                    unInvoiceAmount: '50000'
                },
            ],
            direction: 'rtl',
            drawerRecord: false,
            isDisabled: false,
        };
    },
    created() {
        this.getCompanyList()
        this.getCustomerList()
    },
    methods: {
        getCompanyList() {
            listOurCompanyAll().then(res => {
                console.log(res, '========所有本方公司')
                if (res.code == 200) {
                    this.companyOptions = res.data
                }
            })
        },
        getCustomerList() {
            listCustomerAll().then(res => {
                console.log(res, '========所有客户')
                if (res.code == 200) {
                    this.customerOptions = res.rows
                }
            })
        },
        getList() {
            console.log(this.searchForm);
        },
        handleReset() {
            this.searchForm = {
                ownCompany: '',
                customerId: null,
                pageNum: 1,
                pageSize: 10
            };
            this.getList();
        },
        handleSizeChange(val) {
            this.searchForm.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.searchForm.pageNum = val
            this.getList()
        },
        handleDetail(row) {
            this.$router.push({
                path: '/salesOthers/registration',
                query: {
                    // id: row.id
                }
            })
        },
        handleRecord(row) {
            this.drawerRecord = true
        },
        handleClose(done) {
            this.drawerRecord = false
        }
    }
}
</script>
<style scoped></style>
