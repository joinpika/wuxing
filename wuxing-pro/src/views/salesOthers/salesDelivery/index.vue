<!-- 销售发货-列表 -->
<template>
    <div class="container">
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" label-width="120px">
                <el-form-item label="销售单号：">
                    <el-input v-model="searchForm.salesOrderNo" class="form-input" placeholder="请输入" />
                </el-form-item>
                <el-form-item label="客户名称：">
                    <el-input v-model="searchForm.customerName" class="form-input" placeholder="请输入" />
                </el-form-item>
                <el-form-item label="本方单位：">
                    <el-select v-model="searchForm.ourCompany" placeholder="请选择" class="form-input" clearable>
                        <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId" />
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：">
                    <el-select v-model="searchForm.projectName" placeholder="请输入查询" class="form-input" clearable
                        filterable :remote="true" :remote-method="remoteMethod" :loading="loading">
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="发货日期：">
                    <!-- :default-time="['00:00:00', '23:59:59']" -->
                    <el-date-picker v-model="searchForm.deliveryDate" type="daterange" value-format="yyyy-MM-dd"
                        range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" class="form-input" />
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary" icon="el-icon-search" @click="getList">查询</el-button>
                    <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div class="form-function">
            <el-button type="primary" icon="el-icon-plus" @click="handleSubmit"
                class="form-btn-function">新增发货</el-button>
            <el-button type="primary" icon="el-icon-download" @click="handleExport" class="form-btn">导出</el-button>
        </div>
        <div class="form-table">
            <el-table :data="tableData" style="width: 100%">
                <el-table-column prop="deliveryDate" align="center" label="发货日期" width="180" />
                <el-table-column prop="deliveryNo" align="center" label="发货单号" width="200" />
                <el-table-column prop="totalQuantity" align="center" label="发货件数" />
                <el-table-column prop="totalWeight" align="center" label="发货重量/T" width="100" />
                <el-table-column prop="customerName" align="center" label="客户名称" width="150" />
                <el-table-column prop="departmentName" align="center" label="本方单位" width="150" />
                <el-table-column prop="projectName" align="center" label="项目名称" width="220" :show-overflow-tooltip="true" />
                <el-table-column prop="totalOrderQuantity" align="center" label="订单件数" width="100" />
                <el-table-column prop="totalOrderWeight" align="center" label="销售订单重量" width="100" />
                <el-table-column prop="totalOrderAmount" align="center" label="订单销售总金额" width="120" />
                <el-table-column prop="salesOrderNo" align="center" label="销售单号" width="100" />
                <el-table-column prop="departmentName" align="center" label="业务部门" width="100" />
                <el-table-column prop="salesman" align="center" label="业务员" width="100" />
                <el-table-column prop="createByName" align="center" label="操作人" width="100" />
                <el-table-column label="操作" fixed="right" align="center" width="250">
                    <template slot-scope="scope">
                        <el-button type="text" @click="handleDetail(scope.row)">发货详情</el-button>
                        <el-button type="text" @click="handleEdit(scope.row)">编辑</el-button>
                        <el-button type="text">订单详情</el-button>
                        <el-button type="text">打印</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="mt-10">
                <el-pagination background layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size="searchForm.pageSize" :current-page="searchForm.pageNum" :page-sizes="[5, 10, 20, 50]"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange"
                    style="margin-top: 20px; text-align: right;" />
            </div>
        </div>
    </div>
</template>
<script>
import { listSalesDelivery } from "@/api/bus/salesDelivery";
import { listOurCompanyAll } from "@/api/bus/index";
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
export default {
    data() {
        return {
            searchForm: {
                salesOrderNo: "",
                customerName: "",
                ourCompany: null,
                projectName: null,
                deliveryDate: [],
                pageSize: 10,
                pageNum: 1,
            },
            loading: false,
            total: 0,
            companyOptions: [],
            projectOptions: [],
            tableData: []
        };
    },
    created() {
        this.getCompanyList()   // 本方单位
        this.getList()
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
        getList() {
            listSalesDelivery(this.searchForm).then(res => {
                console.log(res, '========销售发货主列表')
                if (res.code == 200) {
                    this.tableData = res.rows
                    this.total = res.total
                }
            })
        },
        handleDetail(row) {
            console.log(row, '========发货详情')
            this.$router.push({
                path: '/salesOthers/shipped',
                query: {
                    id: row.id,
                    deliveryNo: row.deliveryNo,
                    customerId: row.customerId,
                }
            })
        },
        handleReset() {
            this.searchForm = {
                salesOrderNo: "",
                customerName: "",
                ourCompany: null,
                projectName: null,
                deliveryDate: [],
                pageSize: 10,
                pageNum: 1,
            }
            this.getList()
        },
        handleSizeChange(val) {
            this.searchForm.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.searchForm.pageNum = Number(val);
            this.getList()
        },
        handleSelectionChange(val) {
            this.multipleSelection = val;
        },
        handleExport() {
            this.download('bus/salesDelivery/export', {
                ...this.searchForm
            }, `salesDelivery_${new Date().getTime()}.xlsx`)
        },
        remoteMethod(query) {
            // 如果查询条件为空，清空选项
            if (!query) {
                this.projectOptions = [];
                return;
            }
            // 设置加载状态
            this.loading = true;
            // 调用项目库接口查询数据
            listProjectLibrary({
                pageNum: 1,
                pageSize: 100,
                projectName: query
            }).then(res => {
                console.log(res, '========查询项目结果')
                if (res.code == 200) {
                    this.projectOptions = res.rows || [];
                } else {
                    this.projectOptions = [];
                }
            }).catch(error => {
                this.projectOptions = [];
            }).finally(() => {
                this.loading = false;
            });
        },
        handleSubmit() {
            // if (this.multipleSelection.length == 0) {
            //     this.$message({
            //         message: '请选择要发货的订单',
            //         type: 'warning'
            //     })
            //     return
            // }
            this.$router.push({
                path: '/salesOthers/shippingDetails',
                // query: {
                //     salesOrderNo: this.searchForm.salesOrderNo,
                //     customerName: this.searchForm.customerName,
                //     ourCompany: this.searchForm.ourCompany,
                //     projectName: this.searchForm.projectName,
                //     deliveryDate: this.searchForm.deliveryDate,
                // }
            })
        },
        handleEdit(row) {
            this.$router.push({
                path: '/salesOthers/shipped',
                query: {
                    id: row.id,
                    deliveryNo: row.deliveryNo,
                    customerId: row.customerId,
                }
            })
        }
    }
}
</script>
<style scoped>
.form-input {
    width: 220px;
}
</style>