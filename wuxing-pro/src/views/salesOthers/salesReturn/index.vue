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
                            <div>{{ 243242 }}</div>
                        </el-card>
                    </el-col>
                    <el-col :span="8">
                        <el-card shadow="hover" class="text-center pointer">
                            <div class="mb-10">退货金额合计（元）</div>
                            <div>{{ 243242 }}</div>
                        </el-card>
                    </el-col>
                    <el-col :span="8">
                        <el-card shadow="hover" class="text-center pointer">
                            <div class="mb-10">退货运费合计（元）</div>
                            <div>{{ 243242 }}</div>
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
                        <el-input v-model="searchForm.settlementNo" placeholder="请输入" class="form-input" />
                    </el-form-item>
                    <el-form-item label=" ">
                        <el-button type="primary" @click="getList">查询</el-button>
                        <el-button @click="handleReset">重置</el-button>
                    </el-form-item>
                </el-form>

                <div class="mb-10">
                    <el-button type="primary" @click="handleReturn" class="form-btn-function">发起退货</el-button>
                </div>
                <div>
                    <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                        <el-table-column prop="returnNo" label="退货申请单号" width="150" />
                        <el-table-column prop="settlementNo" label="关联结算单号" width="150" />
                        <el-table-column prop="companyName" label="本方公司" width="120" />
                        <el-table-column prop="customerName" label="客户名称" width="120" />
                        <el-table-column prop="projectName" label="项目名称" width="120" />
                        <el-table-column prop="status" label="状态" width="100" />
                        <el-table-column prop="returnAmount" label="退货总金额" width="120" />
                        <el-table-column prop="freightAmount" label="运费金额" width="120" />
                        <el-table-column prop="remark" label="原因备注" width="140" />
                        <el-table-column prop="createUserName" label="发起人" width="120" />
                        <el-table-column prop="createTime" label="发起时间" width="140" />
                        <el-table-column label="操作" width="130" fixed="right">
                            <template slot-scope="scope">
                                <el-button type="text" size="mini" @click="handleView(scope.row)">查看</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { listCustomerAll } from '@/api/bus/index.js'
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
                settlementNo: '',
                pageNum: 1,
                pageSize: 10,
            },
            tableData: [
                {
                    returnNo: '123456',
                    settlementNo: '123456',
                    companyName: '公司A',
                    customerName: '客户A',
                    projectName: '项目A',
                    status: '待审批',
                    returnAmount: 1000,
                    freightAmount: 100,
                    remark: '测试备注',
                    createUserName: '张三',
                    createTime: '2023-08-01 10:00:00',
                }
            ],
        };
    },
    created() {
        this.getCustomerList()
    },
    methods: {
        handleClick(tab, event) {
            // console.log(tab, '=======', event);
            console.log(tab.label, '=======', this.activeName);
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
            console.log(this.searchForm, '=======查询条件')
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
        // 查看详情
        handleView(row) {
            console.log(row, '=======查看详情')
            this.$router.push({
                path: '/salesOthers/returnApproval',
                // query: {
                //     returnNo: row.returnNo
                // }
            })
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