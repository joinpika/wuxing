<!-- 销售退货 -->
<template>
    <div class="container">
        <div class="form-function">
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="全部" name="first"></el-tab-pane>
                <el-tab-pane label="待审核" name="second"></el-tab-pane>
                <el-tab-pane label="审核通过" name="third"></el-tab-pane>
                <el-tab-pane label="审核驳回" name="fourth"></el-tab-pane>
            </el-tabs>
            <div class="mt-10 mb-20" v-if="activeName == 'first' || activeName == 'third'">
                <el-row :gutter="12">
                    <el-col :span="8">
                        <el-card shadow="hover" class="text-center pointer">
                            <div class="mb-10">退货重量合计（吨）</div>
                            <div>{{ sumData.totalWeight }}</div>
                        </el-card>
                    </el-col>
                    <el-col :span="8">
                        <el-card shadow="hover" class="text-center pointer">
                            <div class="mb-10">退货金额合计（元）</div>
                            <div>{{ sumData.totalReturnAmount }}</div>
                        </el-card>
                    </el-col>
                    <el-col :span="8">
                        <el-card shadow="hover" class="text-center pointer">
                            <div class="mb-10">退货运费合计（元）</div>
                            <div>{{ sumData.totalFreightAmount }}</div>
                        </el-card>
                    </el-col>
                </el-row>
            </div>
            <div class="mt-10 mb-10">
                <el-form :inline="true" :model="searchForm" :label-width="labelWith">
                    <el-form-item label="客户名称：">
                        <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input">
                            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                                :value="item.id">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="项目名称：">
                        <el-select v-model="searchForm.projectId" placeholder="请输入查询" class="form-input" clearable
                            filterable :remote="true" :remote-method="remoteMethod" :loading="loading">
                            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                                :value="item.id" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="退货单号：">
                        <el-input v-model="searchForm.returnNo" placeholder="请输入" class="form-input" />
                    </el-form-item>
                    <el-form-item label="结算单号：">
                        <el-input v-model="searchForm.settleNo" placeholder="请输入" class="form-input" />
                    </el-form-item>
                    <el-form-item label=" ">
                        <el-button type="primary" icon="el-icon-search" @click="getList">查询</el-button>
                        <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
                    </el-form-item>
                </el-form>

                <div class="mb-10">
                    <el-button type="primary" icon="el-icon-plus" @click="handleReturn"
                        class="form-btn-function">发起退货</el-button>
                    <!-- <el-button type="primary" icon="el-icon-plus" @click="handleApproval"
                        class="form-btn-function">发起审批</el-button> -->
                </div>
                <div>
                    <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }"
                        @selection-change="handleSelectionChange">
                        <el-table-column type="selection" width="55" align="center" />
                        <el-table-column prop="returnNo" label="退货申请单号" width="200" align="center"
                            :show-overflow-tooltip="true" />
                        <el-table-column prop="settleNo" label="关联结算单号" width="200" align="center"
                            :show-overflow-tooltip="true" />
                        <el-table-column prop="deptName" label="本方公司" width="180" :show-overflow-tooltip="true"
                            align="center" />
                        <el-table-column prop="customerName" label="客户名称" width="120" align="center" />
                        <el-table-column prop="projectName" label="项目名称" width="180" :show-overflow-tooltip="true"
                            align="center" />
                        <el-table-column prop="auditStatus" label="状态" width="100" align="center">
                            <template slot-scope="scope">
                                <span v-if="scope.row.auditStatus == 0">未审核</span>
                                <span v-if="scope.row.auditStatus == 1">审核中</span>
                                <span v-if="scope.row.auditStatus == 2">审核通过</span>
                                <span v-if="scope.row.auditStatus == 3">审核驳回</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="totalReturnAmount" label="退货总金额" width="120" align="center" />
                        <el-table-column prop="totalFreightAmount" label="运费金额" width="120" align="center" />
                        <el-table-column prop="returnReason" label="原因备注" width="140" align="center" />
                        <el-table-column prop="createdBy" label="发起人" width="120" align="center" />
                        <el-table-column prop="createdTime" label="发起时间" width="140" align="center" />
                        <el-table-column label="操作" width="300" fixed="right" align="center">
                            <template slot-scope="scope">
                                <el-button type="text" size="mini"
                                    @click="handleView('check', scope.row)">查看</el-button>
                                <el-button v-if="scope.row.auditStatus == 0" type="text"
                                    @click="handleApproval(scope.row)" v-preventReClick>发起审核</el-button>
                                <el-button v-if="scope.row.auditStatus == 1" type="text"
                                    @click="handleView('review', scope.row)" v-preventReClick>审核中</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                    <div class="mt-10">
                        <el-pagination background layout="total, sizes, prev, pager, next, jumper" :total="total"
                            :page-size="searchForm.pageSize" :current-page="searchForm.pageNum"
                            :page-sizes="[5, 10, 20, 50]" @size-change="handleSizeChange"
                            @current-change="handleCurrentChange" style="margin-top: 20px; text-align: right;" />
                    </div>

                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { listCustomerAll } from '@/api/bus/index.js'
import { listSalesReturn, getSalesReturnSum, approvalSalesReturn } from '@/api/bus/salesReturn.js'
export default {
    data() {
        return {
            activeName: 'first',
            labelWith: '120px',
            loading: false,
            customerOptions: [],
            projectOptions: [],
            searchForm: {
                customerId: null,
                projectId: null,
                returnNo: '',
                settleNo: '',
                pageNum: 1,
                pageSize: 10,
            },
            sumData: {},
            total: 0,
            tableData: [],
            selectList: [],
        };
    },
    created() {
        this.getCustomerList()
        this.getList()
        this.getSum()
    },
    methods: {
        handleClick(tab, event) {
            // console.log(tab, '=======', event);
            console.log(tab.label, '=======', this.activeName);
            this.getList(tab.label)
        },
        getCustomerList() {
            listCustomerAll().then(res => {
                console.log(res, '========所有客户')
                if (res.code == 200) {
                    this.customerOptions = res.rows
                }
            })
        },
        getList(val) {
            if (val == '全部') {
                this.searchForm.auditStatus = ''
            } else if (val == '待审核') {
                this.searchForm.auditStatus = 1
            } else if (val == '审核通过') {
                this.searchForm.auditStatus = 2
            } else if (val == '审核驳回') {
                this.searchForm.auditStatus = 3
            }
            listSalesReturn(this.searchForm).then(res => {
                console.log(res, '=======查询退货列表')
                if (res.code == 200) {
                    this.tableData = res.rows || []
                    this.total = res.total || 0
                }
            })
        },
        getSum() {
            getSalesReturnSum(this.searchForm).then(res => {
                console.log(res, '=======退货统计')
                if (res.code == 200) {
                    this.sumData = res.data || 0
                }
            })
        },
        handleReset() {
            this.searchForm = {
                customerId: null,
                projectId: null,
                returnNo: '',
                settlementNo: '',
                pageNum: 1,
                pageSize: 10,
            }
            this.getList()
        },
        // 发起退货
        handleReturn() {
            this.$router.push({
                path: '/salesOthers/initiateReturn',
            })
        },
        handleSelectionChange(val) {
            this.selectList = val
            console.log(this.selectList, '=======选择的行')
        },
        // 发起审批
        handleApproval(row) {
            this.$confirm('确认对该条数据发起审批吗?', '审批', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                approvalSalesReturn(row.id).then(res => {
                    console.log(res, '=======发起审批')
                    if (res.code == 200) {
                        this.$message.success('发起审批成功!')
                        this.getList()
                    }
                })
            }).catch(() => {
                this.$message('已取消审批操作')
            });
        },
        // 查看详情
        handleView(type, row) {
            console.log(type, row, '=======查看详情')
            this.$router.push({
                path: '/salesOthers/returnApproval',
                query: {
                    id: row.id,
                    type: type
                }
            })
        },
        handleSizeChange(val) {
            this.searchForm.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.searchForm.pageNum = val
            this.getList()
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
    },
};
</script>

<style scoped>
.form-input {
    width: 220px;
}
</style>