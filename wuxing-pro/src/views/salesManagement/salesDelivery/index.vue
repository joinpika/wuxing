<template>
    <div class="container">
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" label-width="120px">
                <el-form-item label="销售单号：">
                    <el-input v-model="searchForm.salesNo" class="form-input" placeholder="请输入" />
                </el-form-item>
                <el-form-item label="客户名称：">
                    <el-input v-model="searchForm.customerName" class="form-input" placeholder="请输入" />
                </el-form-item>
                <el-form-item label="本方单位：">
                    <el-select v-model="searchForm.ownCompany" placeholder="请选择" class="form-input">
                        <el-option v-for="item in companyOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：">
                    <el-select v-model="searchForm.projectName" placeholder="请选择" class="form-input">
                        <el-option v-for="item in projectOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="发货日期：">
                    <el-date-picker v-model="searchForm.deliveryDate" type="daterange" range-separator="至"
                        start-placeholder="开始日期" end-placeholder="结束日期" class="form-input" />
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary">查询</el-button>
                    <el-button>重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div class="form-function">
            <el-button type="primary">提交发货</el-button>
            <el-button type="primary">导出</el-button>
        </div>
        <div class="form-table">
            <el-table :data="tableData" style="width: 100%">
                <el-table-column prop="deliveryDate" align="center" label="发货日期" width="180" />
                <el-table-column prop="salesOrderNo" align="center" label="发货单号" width="200" />
                <el-table-column prop="deliveryCount" align="center" label="发货件数" />
                <el-table-column prop="deliveryWeight" align="center" label="发货重量/T" width="100" />
                <el-table-column prop="customerName" align="center" label="客户名称" width="150" />
                <el-table-column prop="ownCompany" align="center" label="本方单位" width="150" />
                <el-table-column prop="projectName" align="center" label="项目名称" width="150" />
                <el-table-column prop="deliveryCount" align="center" label="订单件数" width="100" />
                <el-table-column prop="salesWeight" align="center" label="销售订单重量" width="100" />
                <el-table-column prop="salesAmount" align="center" label="订单销售总金额" width="120" />
                <el-table-column prop="salesNo" align="center" label="销售单号" width="100" />
                <el-table-column prop="departmentName" align="center" label="业务部门" width="100" />
                <el-table-column prop="salesman" align="center" label="业务员" width="100" />
                <el-table-column prop="operator" align="center" label="操作人" width="100" />
                <el-table-column label="操作" fixed="right" align="center" width="250">
                    <template slot-scope="scope">
                        <el-button type="text">发货详情</el-button>
                        <el-button type="text">编辑</el-button>
                        <el-button type="text">打印</el-button>
                        <el-button type="text">订单详情</el-button>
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
export default {
    name: "销售发货-列表",
    data() {
        return {
            searchForm: {
                salesNo: "",
                customerName: "",
                ownCompany: "",
                projectName: "",
                deliveryDate: "",
                pageSize: 10,
                pageNum: 1,
            },
            total: 0,

            companyOptions: [
                {
                    value: '1',
                    label: '单位1'
                },
                {
                    value: '2',
                    label: '单位2'
                }
            ],
            projectOptions: [
                {
                    value: '1',
                    label: '项目1'
                },
                {
                    value: '2',
                    label: '项目2'
                }
            ],
            tableData: [
                {
                    salesNo: '123456',
                    customerName: '客户1',
                    ownCompany: '单位1',
                    projectName: '项目1',
                    deliveryDate: '2023-01-01'
                },
                {
                    salesNo: '123457',
                    customerName: '客户2',
                    ownCompany: '单位2',
                    projectName: '项目2',
                    deliveryDate: '2023-01-02'
                }
            ]
        };
    },
    methods: {
        handleSizeChange(val) {
            this.searchForm.pageSize = val
        },
        handleCurrentChange(val) {
            this.searchForm.pageNum = Number(val);
        }
    }
}
</script>
<style scoped>
.form-input {
    width: 220px;
}

.container {
    padding: 10px 15px;
    background-color: #F3F3F3;
    height: 100vh;
}

.form-head {
    padding-top: 30px;
    border-radius: 10px;
    background-color: #fff;
}

.mb-10 {
    margin-bottom: 10px;
}

.mt-10 {
    margin-top: 10px;
}

.form-function {
    margin: 10px 0;
    border-radius: 10px;
    background-color: #fff;
    padding: 10px;
}

.form-table {
    margin: 10px 0;
    border-radius: 10px;
    background-color: #fff;
    padding: 10px;
}
</style>