<!-- 内部销售订单 -->
<template>
    <div class="container">
        <div class="padding-form">
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="全部" name="first" />
                <el-tab-pane label="待审核" name="second" />
                <el-tab-pane label="审核通过" name="third" />
                <el-tab-pane label="审核驳回" name="fourth" />
                <el-tab-pane label="作废" name="fourth" />
            </el-tabs>
            <div>
                <el-form :inline="true" :model="searchForm" :label-width="labelWith">
                    <el-form-item label="销售方：">
                        <el-input v-model="searchForm.contractNo" placeholder="请输入" class="form-input" />
                    </el-form-item>
                    <el-form-item label="购买方：">
                        <el-input v-model="searchForm.contractNo" placeholder="请输入" class="form-input" />
                    </el-form-item>
                    <el-form-item label="订单编号：">
                        <el-input v-model="searchForm.contractNo" placeholder="请输入" class="form-input" />
                    </el-form-item>
                    <el-form-item label="创建时间：">
                        <el-input v-model="searchForm.contractNo" placeholder="请输入" class="form-input" />
                    </el-form-item>
                    <el-form-item label=" ">
                        <el-button icon="el-icon-search" type="primary" @click="getList">查询</el-button>
                        <el-button icon="el-icon-refresh" @click="onReset">重置</el-button>
                    </el-form-item>
                </el-form>
            </div>
        </div>

        <!-- 操作按钮区域 -->
        <div class="form-function">
            <el-button type="primary" icon="el-icon-plus" class="form-btn" @click="handleEdit('add', '')">新增</el-button>
            <el-button type="primary" icon="el-icon-download" class="form-btn" @click="handleExport">导出</el-button>
            <el-button icon="el-icon-upload" class="form-btn" @click="handleCancel">作废</el-button>
        </div>

        <!-- 产品信息表格 -->
        <div class="form-table">
            <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column prop="contractNo" label="订单编号" align="center" width="180" />
                <el-table-column prop="deptName" label="状态" align="center" />
                <el-table-column prop="deptName" label="销售方" align="center" />
                <el-table-column prop="deptName" label="购买方" align="center" />
                <el-table-column prop="deptName" label="销售件数" align="center" />
                <el-table-column prop="deptName" label="销售重量" align="center" />
                <el-table-column prop="deptName" label="销售总金额" align="center" />
                <el-table-column prop="deptName" label="创建时间" align="center" />
                <el-table-column label="操作" align="center">
                    <template slot-scope="scope">
                        <el-button type="primary" size="mini" @click="handleChack">查看详情</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            activeName: 'first',
            labelWith: '120px',
            searchForm: {
                contractNo: '',
                customerName: '',
                orderNo: '',
                createTime: ''
            },
            tableData: [],
        }
    },
    created() {

    },
    methods: {
        getList() { },
        onReset() { },
        handleClick(tab, event) {
            console.log(tab, event);
        },
        handleEdit(type, row) {
            console.log(type, row);
            this.$router.push({
                path: '/salesOthers/internalAdd',
                query: {
                    type,
                    ...row
                }
            })
        },
        handleExport() {
            console.log('导出');
        },
        handleCancel() {
            console.log('作废');
        },
        handleChack(row) {
            console.log(row);
        }
    }
}
</script>
<style scoped>
.form-input {
    width: 220px;
}
</style>