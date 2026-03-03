<template>
    <div class="container">
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWidth">
                <el-form-item label="是否已读：">
                    <el-select v-model="searchForm.isRead" placeholder="请选择" filterable clearable class="form-input">
                        <el-option v-for="item in readList" :key="item.value" :label="item.label" :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
                    <el-button icon="el-icon-refresh" @click="onReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div class="form-function btn-group">
            <el-button type="primary" class="form-btn-plus" mini plain icon="el-icon-plus"
                @click="handleRead">标记未已读</el-button>
        </div>
        <div class="form-table">
            <el-table :data="tableData" style="width: 100%;" :header-cell-style="{ backgroundColor: '#f5f7fa' }"
                max-height="600">
                <el-table-column type="selection" width="50" align="center" />
                <el-table-column prop="productCode" label="消息名称" align="center" />
                <el-table-column prop="steelMillId" label="消息摘要" align="center" :show-overflow-tooltip="true">
                </el-table-column>
            </el-table>
            <div class="text-right mt-10">
                <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange" />
            </div>
        </div>
    </div>
</template>
<script>
export default {
    data() {
        return {
            labelWidth: '120px',
            searchForm: {
                isRead: 0,
                pageSize: 10,
                pageNum: 1,
            },
            total: 0,
            readList: [
                { label: '全部', value: 0 },
                { label: '已读', value: 1 },
                { label: '未读', value: 2 },
            ],
            tableData: [],
        }
    },
    created() {

    },
    methods: {
        getList() {

        },
        onReset() {

        },
        handleRead() {

        },
        handleSizeChange(val) {
            this.searchForm.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.searchForm.pageNum = val
            this.getList()
        },
    }
}
</script>
<style scoped></style>
