<!-- 客户信息 -->
<template>
    <div class="container">
        <!-- 搜索区域 -->
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWidth">
                <el-form-item label="客户名称：">
                    <el-input v-model="searchForm.customerName" placeholder="请输入" />
                </el-form-item>
                <el-form-item label="应收款金额：">
                    <el-select v-model="searchForm.receiveAmount" placeholder="请选择">
                        <el-option v-for="item in receiveAmountType" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary" @click="getList">搜索</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <el-card shadow="hover" style="width:200px;text-align: center;">
            <div style="font-weight: bold;font-size: 18px;margin-bottom: 10px;"> {{ 1000 }} </div>
            <div style="font-size: 14px;">应收款</div>
        </el-card>

        <!-- 操作按钮区域 -->
        <div class="form-function">
            <el-button type="primary" @click="handleAdd('add', '')">新增</el-button>
            <el-button type="primary" @click="handleExport">导出</el-button>
            <el-button type="primary" @click="handleImport">导入</el-button>
        </div>

        <!-- 产品信息表格 -->
        <div class="form-table">
            <el-table :data="pagedProductData" style="width: 100%">
                <el-table-column prop="customerName" label="客户名称" align="center">
                    <template slot-scope="scope">
                        <el-link type="primary" @click="handleDetail(scope.row)">{{ scope.row.customerName }}</el-link>
                    </template>
                </el-table-column>
                <el-table-column prop="ourCompany" label="本方公司" width="170" align="center" />
                <el-table-column prop="detailedAddress" label="地址" width="150" align="center" />
                <el-table-column prop="receiveAmount" label="应收款金额" width="150" align="center">
                    <template slot-scope="scope">
                        <span v-if="scope.row.receiveAmount === 1">大于0</span>
                        <span v-else-if="scope.row.receiveAmount === 2">小于0</span>
                        <span v-else-if="scope.row.receiveAmount === 3">等于0</span>
                    </template>
                </el-table-column>
                <el-table-column prop="overdueReceiveAmount" label="逾期应收款金额" width="150" align="center" />
                <el-table-column prop="accountAge" label="账龄" align="center" width="200" />
                <el-table-column prop="totalLatFee" label="违约金总额" align="center" width="200" />
                <el-table-column prop="settledLatFee" label="客户违约金已结算" width="200" align="center" />
                <el-table-column prop="unsettledLatFee" label="客户违约金未结算" width="200" align="center" />
                <el-table-column prop="createdBy" label="创建人" width="200" align="center" />
                <el-table-column prop="createdTime" label="创建时间" width="200" align="center" />
                <el-table-column label="操作" width="350" fixed="right" align="center">
                    <template slot-scope="scope">
                        <el-button size="small" type="text" @click="handleCheck(scope.row)">查看</el-button>
                        <el-button size="small" type="text" @click="handleAdd('edit', scope.row)">编辑</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="text-right mt-10">
                <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange" />
            </div>
        </div>

        <!-- 新增客户 -->
        <add-info ref="addInfoRef" />
    </div>
</template>

<script>
import { listCustomer, } from '@/api/bus/customer.js'
import AddInfo from './components/addInfo.vue'
export default {
    components: {
        AddInfo
    },
    data() {
        return {
            labelWidth: '120px',
            searchForm: {
                customerName: '',
                receiveAmount: null,
                pageNum: 1,
                pageSize: 10,
            },
            total: 0,
            receiveAmountType: [
                { value: 1, label: '大于0' },
                { value: 2, label: '小于0' },
                { value: 3, label: '等于0' },
            ],
            pagedProductData: [
                {
                    customerName: '客户1',
                    ourCompany: '无锡',
                    detailedAddress: '无锡',
                    receiveAmount: 1,
                    overdueReceiveAmount: 1,
                    accountAge: '1年',
                    totalLatFee: 1,
                    settledLatFee: 1,
                    unsettledLatFee: 1,
                    createdBy: 'admin',
                    createdTime: '2023-01-01',
                    id: 10
                },
            ],
            dialogVisible: false,
        }
    },
    created() {
        // this.getList()
    },
    methods: {
        // 搜索功能
        getList() {
            listCustomer(this.searchForm).then(res => {
                console.log(res, '=======resssss')
                // this.pagedProductData = res.data
            })
        },
        // 重置搜索条件
        handleReset() {
            this.searchForm = {
                productName: '',
                mubanType: '',
                brand: '',
                spec: '',
                steelMill: ''
            }
        },
        // 新增客户
        handleAdd(type, row) {
            this.$refs.addInfoRef.open(type, row)
        },
        handleCheck(row) {
            this.$message.info('查看功能待实现')
        },
        handlePreview(row) {
            this.$message.info('预览功能待实现')
        },
        handleDownload(row) {
            this.$message.info('下载模板功能待实现')
        },
        // 导出
        handleExport() {
            this.download('bus/customer/export', {
                ...this.queryParams
            }, `customer_${new Date().getTime()}.xlsx`)
        },
        // 导入功能
        handleImport() {
            this.$message.info('导入功能待实现')
        },

        handleUpload() {
            this.$message.info('上传功能待实现')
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
                path: '/basicInfo/customerDetail',
                query: {
                    id: row.id
                }
            })
        }
    }
}
</script>

<style scoped>
.form-input {
    width: 300px;
}

.form-input-full {
    width: 96%;
}

.product-info-container {
    padding: 20px;
    background-color: #fff;
}

.search-section {
    padding: 25px 15px 0 15px;
    margin-bottom: 20px;
    border-radius: 10px;
    background-color: #f8f8f9;
}



.el-button {
    margin-right: 10px;
}

.upload-button {
    width: 100px;
}
</style>