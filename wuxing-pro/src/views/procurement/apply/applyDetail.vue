<template>
    <div class="apply-info">
        <!-- 当前订单状态：{{ auditStatusTest }} 未完成审核:{{ isFinish }} 权限：{{ checkPermission() }}
        {{ (flowRecordList && flowRecordList.length > 0) ? flowRecordList[0].candidateIds : '' }} -- {{ userId }} -->
        <!-- 第一部分：详情信息 -->
        <div class="detail-section">
            <h3>基本信息</h3>
            <el-descriptions :column="2" border>
                <el-descriptions-item label="本方公司">{{
                    detailData.deptName
                }}</el-descriptions-item>
                <el-descriptions-item label="客户名称">{{
                    detailData.customerName
                }}</el-descriptions-item>
                <el-descriptions-item label="销售订单编号">{{
                    detailData.salesOrderNo
                }}</el-descriptions-item>
                <el-descriptions-item label="销售订单地址">{{
                    detailData.orderAddress
                }}</el-descriptions-item>
                <el-descriptions-item label="创建人">{{
                    detailData.createBy
                }}</el-descriptions-item>
                <el-descriptions-item label="项目名称">{{
                    detailData.projectName
                }}</el-descriptions-item>
                <el-descriptions-item label="创建时间">{{
                    parseTime(detailData.createTime)
                }}</el-descriptions-item>
                <el-descriptions-item label="项目别称">{{
                    detailData.projectAlias
                }}</el-descriptions-item>
            </el-descriptions>
        </div>

        <!-- 第二部分：待采明细 -->
        <div class="pending-section" style="margin-top: 30px">
            <h3>待采明细</h3>
            <div class="section-header">
                <div class="header-actions">
                    <el-button size="small" type="primary" mini plain @click="exportPurchaseDetail"
                        icon="el-icon-download">导出</el-button>
                </div>
            </div>
            <el-table ref="pendingTable" :data="detailData.items" border show-summary
                :summary-method="getTableSummaries" style="width: 100%; margin-top: 15px">
                <el-table-column type="index" label="序号" align="center" />
                <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
                <el-table-column prop="material" label="材质" align="center" />
                <el-table-column prop="specification" label="规格" align="center" />
                <el-table-column prop="length" label="米数" align="center" />
                <el-table-column prop="requiredPurchasePieces" label="需采购件数" align="center" />
                <el-table-column prop="requiredPurchaseWeight" label="需采购重量" align="center" />
            </el-table>
        </div>

        <div class="form-submit">
            <div v-if="auditStatusTest === 1 && isFinish && checkPermission()">
                <el-button type="primary" icon="el-icon-document-checked" class="form-btn" mini
                    @click="onReview('approve')">通过</el-button>
                <el-button type="danger" icon="el-icon-document-delete" class="form-btn" mini
                    @click="onReview('reject')">拒绝</el-button>
            </div>
            <!-- <el-button v-if="rowData.auditStatus === 1" @click="cancelEdit">返回</el-button> -->
        </div>
    </div>
</template>

<script>
import { parseTime } from '@/utils/ruoyi'
import { getPurchaseDetailExport } from '@/api/bus/purchaseDetail.js'
import { flowRecord } from '@/api/flowable/finished'
import { passTask, rejectTask } from '@/api/bus/index.js'
import { getPurchaseDetailEcho } from '@/api/bus/purchaseDetail.js'
import { getPurchase } from '@/api/bus/purchase.js'
import { getProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listSalesOrderProjectAlias } from '@/api/bus/customer.js'


export default {
    name: 'ApplyInfoDetail',
    data() {
        return {
            rowData: this.$route.query.row ? JSON.parse(this.$route.query.row) : {},
            itemData: this.$route.query.item ? JSON.parse(this.$route.query.item) : {},
            auditStatusTest: null,
            infoData: {
                processInstanceId: '',
                id: null
            },
            id: this.$route.query.id || null,
            detailData: {},
            flowRecordList: [],
            userId: JSON.parse(localStorage.getItem('userInfo'))?.userId || null,
            isFinish: false,
        }
    },
    async created() {
        console.log(this.userId, '=====this.iuuu98')
        if (Object.keys(this.itemData).length > 0) {   // 首页跳转
            console.log('this.$route.query.item :>> ', this.itemData)
            this.detailData = this.itemData.variables.saleOrder
            this.auditStatusTest = this.itemData.variables.saleOrder.auditStatus
            this.infoData.processInstanceId = this.itemData?.procInsId || ''
            this.infoData.id = this.itemData?.variables?.id || null
            await this.loadProjectAlias()
            this.getIndexData(this.infoData.id)
            this.getFlowRecordList(this.infoData.processInstanceId)
        } else{    // 列表跳转
            console.log('this.id :>> ', this.id)
            try {
                const res = await getPurchase(this.id)
                if (res.code === 200) {
                    this.detailData = res.data || {}
                } else {
                    this.$message.error(res.msg || '获取采购申请详情失败')
                    this.detailData = {}
                }
            } catch (e) {
                this.$message.error(e?.msg || '获取采购申请详情失败')
                this.detailData = {}
            }
            this.auditStatusTest = this.detailData.auditStatus
            this.infoData.processInstanceId = this.detailData?.processInstanceId || ''
            this.infoData.id = this.detailData?.id || this.id
            await this.loadProjectAlias()
            this.getIndexData(this.infoData.id)
            this.getFlowRecordList(this.infoData.processInstanceId)
        }
    },
    methods: {
        async loadProjectAlias() {
            let alias = ''

            const projectLibraryId = this.detailData?.projectLibraryId || this.detailData?.projectId
            if (projectLibraryId) {
                try {
                    const res = await getProjectLibrary(projectLibraryId)
                    if (res.code === 200) {
                        alias = res.data?.projectAlias || ''
                    }
                } catch (e) {
                    alias = ''
                }
            }

            if (!alias) {
                const orderId = this.detailData?.salesOrderId || this.detailData?.orderId
                if (orderId) {
                    try {
                        const res = await listSalesOrderProjectAlias(orderId)
                        if (res.code === 200) {
                            alias = res.rows?.[0]?.projectAlias || ''
                        }
                    } catch (e) {
                        alias = ''
                    }
                }
            }

            this.$set(this.detailData, 'projectAlias', alias || '无')
        },
        checkPermission() {
            if (this.flowRecordList && this.flowRecordList.length > 0) {
                const candidateIds = this.flowRecordList[0].candidateIds
                if (candidateIds) {
                    const ids = candidateIds.split(',')
                    return ids.includes(String(this.userId))
                }
            }
            return false
        },
        getIndexData(id) {
            getPurchaseDetailEcho(id).then(res => {
                console.log(res, '=====采购明细详情999')
                if (res.code === 200) {
                    this.$set(this.detailData, 'items', res.data)
                }
            }).catch((res) => {
                this.$message.error(res.msg)
            })
        },
        parseTime(time) {
            if (!time) return ''
            return parseTime(time, '{y}-{m}-{d} {h}:{i}:{s}')
        },
        getFlowRecordList(id) {
            console.log(id, '=====id')
            const params = { procInsId: id }
            flowRecord(params).then(res => {
                console.log(res, '=====rex')
                if (res.code === 200) {
                    this.flowRecordList = res.data?.flowList || []
                    if (this.flowRecordList.length > 0 && !this.flowRecordList[0].comment) { // 审批完成（comment有值）不让审批;comment==null，允许审批
                        this.isFinish = true
                    }
                }
            }).catch((res) => {
                this.$message.error(res.msg)
            })
        },
        onReview(type) {
            // 验证必要参数是否存在
            // if (!this.isRowData.processInstanceId || !this.flowRecordList.length || !this.flowRecordList[0].taskId) {
            //     this.$message.error('审批信息不完整，无法进行审批操作');
            //     return;
            // }
            const approvalType = type === 'approve' ? '通过' : '拒绝'
            const isApprove = type === 'approve'
            this.$prompt(`流程审批 - ${approvalType}`, {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                inputType: 'textarea',
                inputPlaceholder: isApprove ? '请输入审批意见（选填）' : '请输入审批意见（必填）',
                inputValue: '', // 确保每次都是空值
                inputValidator: (value) => {
                    // 审批拒绝时意见必填，审批通过时意见可选
                    if (!isApprove && (!value || value.trim() === '')) {
                        return '审批意见不能为空'
                    }
                    return true
                }
            }).then(({ value }) => {
                // 构建审批参数
                const params = {
                    comment: value.trim() || '同意',
                    instanceId: this.infoData.processInstanceId,
                    taskId: this.flowRecordList[0]?.taskId || '',
                    variables: {
                        id: this.infoData.id
                    }
                }
                console.log(params, '-====-kkl')
                // 根据审批类型调用不同的处理方法
                if (type === 'approve') {
                    this.taskComplete(params)
                } else if (type === 'reject') {
                    this.taskReject(params)
                }
            }).catch(() => {
                console.log('======取消')
                // 用户取消审批
                this.$message({
                    type: 'info',
                    message: '已取消审批操作'
                })
            })
        },
        taskComplete(params) {
            // 处理审批通过
            passTask(params)
                .then(res => {
                    if (res.code === 200) {
                        this.$message.success('审批通过!')
                        this.$store.dispatch('tagsView/delView', this.$route)
                        this.$router.push({ path: '/procurement/apply', query: { refresh: '1' } })
                    } else {
                        this.$message.error(res.msg || '审批操作失败')
                    }
                })
                .catch(error => {
                    console.error('审批通过失败:', error)
                })
        },
        taskReject(params) {
            // 处理审批拒绝
            rejectTask(params)
                .then(res => {
                    if (res.code === 200) {
                        this.$message.success('审批驳回!')
                        this.$store.dispatch('tagsView/delView', this.$route)
                        this.$router.push({ path: '/procurement/apply', query: { refresh: '1' } })
                    } else {
                        this.$message.error(res.msg || '驳回操作失败')
                    }
                })
                .catch(error => {
                    console.error('审批驳回失败:', error)
                })
        },
        // 返回
        cancelEdit() {
            this.$router.push({ path: '/procurement/apply' })
        },
        // 导出待采明细
        async exportPurchaseDetail() {
            try {
                const res = await getPurchaseDetailExport(this.rowData.id)
                this.downloadFile(res) // 复用上面的通用下载方法
            } catch (e) {
                console.error(e)
                this.$message.error('导出失败')
            }
        },
        downloadFile(axiosRes) {
            const blob = axiosRes.data || axiosRes // 兼容只传 Blob
            const fileName = `待采明细_${new Date().getTime()}.xlsx` // 后端没给文件名时默认
            if (window.navigator && window.navigator.msSaveOrOpenBlob) {
                // IE/Edge
                window.navigator.msSaveOrOpenBlob(blob, fileName)
            } else {
                const url = window.URL.createObjectURL(blob)
                const link = document.createElement('a')
                link.style.display = 'none'
                link.href = url
                link.download = fileName
                document.body.appendChild(link)
                link.click()
                document.body.removeChild(link)
                window.URL.revokeObjectURL(url)
            }
            this.$message.success('导出成功')
        },
    }
}
</script>

<style lang="scss" scoped>
.apply-info {
    padding: 20px;
}

.detail-section,
.contract-section,
.pending-section,
.completed-section {
    h3 {
        margin-bottom: 15px;
        color: #303133;
        font-size: 16px;
        font-weight: 600;
    }
}

.section-header {
    display: flex;
    justify-content: left;
    align-items: center;
}

.header-actions {
    display: flex;
    align-items: center;
    margin-left: 10px;
}

.upload-demo {
    margin-top: 10px;
}

.el-upload__tip {
    margin-top: 10px;
    color: #909399;
    font-size: 12px;
}

.action-buttons {
    margin-top: 30px;
    display: flex;
    justify-content: center;
    /* 水平居中 */
    align-items: center;
    /* 垂直居中 */
    gap: 15px;
    /* 按钮间距 */
    padding: 20px 0;
}
</style>
