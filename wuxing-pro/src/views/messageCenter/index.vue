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
                @click="handleRead">标记为已读</el-button>
        </div>
        <div class="form-table">
            <!-- ref="mainTable" -->
            <el-table :data="tableData" border :header-cell-style="{ backgroundColor: '#f5f7fa' }"
                max-height="600" @selection-change="handleSelectionChange" @row-click="handleRowClick">
                <el-table-column type="selection" width="50" align="center" />
                <el-table-column type="expand">
                    <template slot-scope="props">
                        <div class="expand-wrapper">
                            <div class="expand-item">
                                <span class="expand-label">消息标题：</span>
                                <span class="expand-value">{{ props.row.title }}</span>
                            </div>
                            <div class="expand-item">
                                <span class="expand-label">消息内容：</span>
                                <div class="expand-value" style="white-space: pre-wrap;">{{ props.row.content }}</div>
                            </div>
                            <div class="expand-item">
                                <span class="expand-label">创建时间：</span>
                                <span class="expand-value">{{ props.row.createTime }}</span>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="title" label="消息标题" align="center" />
                <el-table-column label="消息内容" align="center" >
                    <template slot-scope="scope">
                        {{ getFirstLine(scope.row.content) }}
                    </template>
                </el-table-column>
                <el-table-column prop="createTime" label="创建时间" align="center" />
                <el-table-column prop="status" label="状态" align="center">
                    <template slot-scope="scope">
                        <el-tag :type="scope.row.status === 0 ? 'warning' : 'success'">
                            {{ scope.row.status === 0 ? '未读' : '已读' }}
                        </el-tag>
                    </template>
                </el-table-column>
            </el-table>
            <div class="text-right mt-10">
                <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange" />
            </div>
        </div>
        <el-dialog :title="detailData.title || '消息详情'" :visible.sync="dialogVisible" width="40%">
            <div style="white-space: pre-wrap;">{{ detailData.content }}</div>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" :disabled="!detailData.routeUrl" @click="handleJump">跳转</el-button>
                <el-button @click="dialogVisible = false">关闭</el-button>
            </div>
        </el-dialog>
    </div>
</template>
<script>
import { listMyMessages, readMessage } from '@/api/system/userMessage.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
    mixins: [useColumnAutoWidth],
    data() {
        return {
            labelWidth: '120px',
            searchForm: {
                isRead: null,
                pageSize: 10,
                pageNum: 1,
            },
            total: 0,
            readList: [
                { label: '全部', value: null },
                { label: '已读', value: 1 },
                { label: '未读', value: 0 },
            ],
            tableData: [],
            selectedRows: [],
            dialogVisible: false,
            detailData: {}
        }
    },
    watch: {
        tableData: {
            handler() {
                this.autoFitColumns('mainTable')
            },
            deep: true
        }
    },
    activated() {
        this.getList()
    },
    created() {
        this.getList()
    },
    mounted() {
     this.autoFitColumns('mainTable')
    },
    methods: {
        getList() {
            const params = {
                pageNum: this.searchForm.pageNum,
                pageSize: this.searchForm.pageSize
            }
            if (this.searchForm.isRead !== null && this.searchForm.isRead !== undefined && this.searchForm.isRead !== '') {
                params.status = this.searchForm.isRead
            }
            listMyMessages(params).then(res => {
                const rows = Array.isArray(res?.rows) ? res.rows : (Array.isArray(res?.data) ? res.data : [])
                const total = Number.isFinite(res?.total) ? res.total : (Number.isFinite(res?.data?.total) ? res.data.total : rows.length)
                this.tableData = rows
                this.total = total
                this.autoFitColumns('mainTable')
            })
        },
        onReset() {
            this.searchForm = {
                isRead: null,
                pageSize: 10,
                pageNum: 1
            }
            this.getList()
        },
        handleRead() {
            if (!this.selectedRows.length) {
                this.$message.warning('请先勾选需要已读的数据！')
                return
            }
            const promises = []
            this.selectedRows.forEach(row => {
                if (row && row.messageId && row.status === 0) {
                    promises.push(readMessage(row.messageId))
                }
            })
            Promise.all(promises).then(() => {
                this.$message.success('操作成功')
                this.getList()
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
        handleSelectionChange(val) {
            this.selectedRows = val
        },
        // 点击行数据
        handleRowClick(row) {
            if (row && row.messageId) {
                readMessage(row.messageId).then(() => {
                    this.getList()
                    this.messageJump(row)
                }).catch(() => {
                    this.messageJump(row)
                })
            }
        },
        getFirstLine(content) {
            if (!content) return ''
            return content.split('\n')[0]
        },
        handleJump() {
            this.messageJump(this.detailData)
        },
        messageJump(item) {
            const routeUrl = item && item.routeUrl ? String(item.routeUrl).trim() : ''
            if (!routeUrl) return

            if (/^https?:\/\//i.test(routeUrl)) {
                window.open(routeUrl)
                this.dialogVisible = false
                return
            }

            let path = routeUrl
            const query = {}
            const queryIndex = routeUrl.indexOf('?')
            if (queryIndex > -1) {
                path = routeUrl.slice(0, queryIndex)
                const queryStr = routeUrl.slice(queryIndex + 1)
                try {
                    const sp = new URLSearchParams(queryStr)
                    sp.forEach((v, k) => { query[k] = v })
                } catch (e) {}
            }

            const msgParams = item && item.msgParams != null ? item.msgParams : null
            if (msgParams) {
                let extra = null
                if (typeof msgParams === 'object') {
                    extra = msgParams
                } else {
                    try {
                        extra = JSON.parse(String(msgParams))
                    } catch (e) {
                        try {
                            const sp = new URLSearchParams(String(msgParams))
                            extra = {}
                            sp.forEach((v, k) => { extra[k] = v })
                        } catch (e2) {}
                    }
                }
                if (extra && typeof extra === 'object') {
                    Object.keys(extra).forEach(k => {
                        if (extra[k] !== undefined) query[k] = extra[k]
                    })
                }
            }

            this.dialogVisible = false
            this.$router.push({ path, query }).catch(() => {})
        }
    }
}
</script>
<style scoped>
.expand-wrapper {
    padding: 10px 50px;
}
.expand-item {
    margin-bottom: 15px;
    display: flex;
    line-height: 20px;
}
.expand-label {
    width: 80px;
    color: #99a9bf;
    flex-shrink: 0;
}
.expand-value {
    color: #333;
    word-break: break-all;
}
</style>
