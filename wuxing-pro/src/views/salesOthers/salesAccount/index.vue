<!-- 销售-其他 订单结算-列表 -->
<template>
    <div class="container">
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWith">
                <el-form-item label="客户名称：">
                    <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                            :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：">
                    <el-select v-model="searchForm.projectName" placeholder="请输入查询" class="form-input" clearable
                        filterable :remote="true" :remote-method="remoteMethod" :loading="loading">
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="结算时间：">
                    <el-date-picker v-model="searchForm.settlementDate" type="date" value-format="yyyy-MM-dd"
                        placeholder="请选择" class="form-input" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="getList">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div class="form-function">
            <el-button type="primary" @click="handleSettlement">发起结算</el-button>
            <el-button type="primary" @click="handleRedSettlement">登记红字结算单</el-button>
            <el-button type="primary" @click="handleReturn">发起退货</el-button>
        </div>
        <div class="form-table">
            <el-table :data="tableData" style="width: 100%" @selection-change="handleSelectionChange"
                :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column type="selection" width="55" align="center" />
                <el-table-column prop="settlementNo" align="center" label="结算单编号" width="190" />
                <el-table-column prop="customerName" align="center" label="客户名称" width="100" />
                <el-table-column prop="projectName" align="center" label="项目名称" width="150" />
                <el-table-column prop="settlementDate" align="center" label="结算时间" width="170" />
                <el-table-column prop="settlementWeight" align="center" label="结算重量" width="120" />
                <el-table-column prop="settlementAmount" align="center" label="结算总金额" width="100" />
                <el-table-column prop="settlementType" align="center" label="类型" />
                <el-table-column prop="relatedDocument" align="center" label="关联单据" width="150" />
                <el-table-column prop="initiator" align="center" label="结算发起人" width="100" />
                <el-table-column prop="salesNo" align="center" label="订单编号" width="190" />
                <el-table-column label="操作" fixed="right" align="center" width="200">
                    <template slot-scope="scope">
                        <el-button @click="handleDetail(scope.row)" type="text">查看</el-button>
                        <el-button @click="handleChange(scope.row)" type="text">变更</el-button>
                        <el-button @click="handleRecord(scope.row)" type="text">修改记录</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="text-right mt-10">
                <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange" />
            </div>
        </div>

        <el-drawer title="结算明细" :visible.sync="drawer" :direction="direction" :before-close="handleClose" size="91%">
            <account-detail />
        </el-drawer>

        <el-drawer title="结算编辑" :visible.sync="drawerEdit" :direction="direction" :before-close="handleCloseEdit"
            size="91%">
            <account-edit />
        </el-drawer>

        <!-- 登记红字结算单 -->
        <red-sheet ref="redSheetRef" />
    </div>
</template>
<script>
import accountDetail from './component/accountDetail.vue';
import accountEdit from './component/accountEdit.vue';
import redSheet from './component/redSheet.vue';
import { listCustomerAll } from '@/api/bus/index.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
export default {
    components: {
        accountDetail,
        accountEdit,
        redSheet,
    },
    data() {
        return {
            labelWith: '100px',
            searchForm: {
                customerName: '',
                projectName: '',
                settlementDate: '',
                pageNum: 1,
                pageSize: 10,
            },
            customerOptions: [],
            projectOptions: [],
            loading: false,
            tableData: [
                { settlementNo: 'JS20230701001', customerName: '客户名称1', projectName: '项目名称1', settlementDate: '2023-07-01', settlementWeight: 1000, settlementAmount: 50000, settlementType: '正常结算', relatedDocument: '单据001', initiator: '张三', salesNo: 'SO20230630001' },
                { settlementNo: 'JS20230701002', customerName: '客户名称2', projectName: '项目名称2', settlementDate: '2023-07-02', settlementWeight: 2000, settlementAmount: 100000, settlementType: '红字结算', relatedDocument: '单据002', initiator: '李四', salesNo: 'SO20230630002' },
                { settlementNo: 'JS20230701002', customerName: '客户名称2', projectName: '项目名称2', settlementDate: '2023-07-02', settlementWeight: 2000, settlementAmount: 100000, settlementType: '红字结算', relatedDocument: '单据002', initiator: '李四', salesNo: 'SO20230630002' },
                { settlementNo: 'JS20230701002', customerName: '客户名称2', projectName: '项目名称2', settlementDate: '2023-07-02', settlementWeight: 2000, settlementAmount: 100000, settlementType: '红字结算', relatedDocument: '单据002', initiator: '李四', salesNo: 'SO20230630002' },
                { settlementNo: 'JS20230701002', customerName: '客户名称2', projectName: '项目名称2', settlementDate: '2023-07-02', settlementWeight: 2000, settlementAmount: 100000, settlementType: '红字结算', relatedDocument: '单据002', initiator: '李四', salesNo: 'SO20230630002' },
            ],
            total: 0,
            selectList: [],
            drawer: false,
            drawerEdit: false,
            direction: 'rtl',  // 从右往左开
        };
    },
    created() {
        // this.getList()
        this.getCustomerList()
    },
    methods: {
        getList() {

        },
        getCustomerList() {
            listCustomerAll().then(res => {
                console.log(res, '========所有客户')
                if (res.code == 200) {
                    this.customerOptions = res.rows
                }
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
        handleReset() {
            this.searchForm = {
                customerName: '',
                projectName: '',
                settlementDate: '',
                pageNum: 1,
                pageSize: 10
            };
            this.getList()
        },
        handleSizeChange(val) {
            this.searchForm.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.searchForm.pageNum = val
            this.getList()
        },
        handleSelectionChange(selection) {
            this.selectList = selection
        },
        // 发起结算逻辑
        handleSettlement() {
            this.$router.push({
                path: '/salesOthers/accountInfo',
                query: { type: 'add' }
            })
        },
        handleClose(done) {
            this.drawer = false
        },
        handleCloseEdit(done) {
            this.drawerEdit = false
        },
        // 登记红字结算单逻辑
        handleRedSettlement() {
            if (this.selectList.length == 0) {
                this.$message({
                    message: '请先选择结算单',
                    type: 'warning'
                })
                return
            }
            this.$refs.redSheetRef.openDialog()
        },
        // 发起退货逻辑
        handleReturn() {

        },
        // 查看详情逻辑 
        handleDetail(row) {
            console.log(row)
            this.drawer = true
        },
        // 变更逻辑
        handleChange(row) {
            console.log(row)
            this.drawerEdit = true
        },
        // 修改记录逻辑
        handleRecord(row) {
            console.log(row)
        }
    }
}
</script>
<style scoped></style>