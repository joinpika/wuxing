<template>
    <div class="container-review">
        <el-card class="box-card">
            <div slot="header" class="clearfix">
                <span>审核记录 {{ flowRecordList.length > 0  }} -- {{ flowRecordList[0].assigneeId === userId }} -- {{ Object.keys(itemData).length !== 0 || (flowRecordList.length > 0 && flowRecordList[0].assigneeId === userId) }}</span>
                <div v-if="isFinish">
                    <div style="float: right;"
                        v-if="Object.keys(itemData).length !== 0 || (flowRecordList.length > 0 && flowRecordList[0].assigneeId === userId)">
                        <el-button type="primary" icon="el-icon-document-checked" class="form-btn" mini
                            @click="onReview('approve')">通过</el-button>
                        <el-button type="danger" icon="el-icon-document-delete" class="form-btn" mini
                            @click="onReview('reject')">拒绝</el-button>
                    </div>
                </div>
            </div>
            <div class="form-function" v-if="flowRecordList.length > 0">
                <el-timeline>
                    <el-timeline-item v-for="(item, index) in flowRecordList" :key="index"
                        :icon="uiUtil.setIcon(item.finishTime)" :color="uiUtil.setColor(item.finishTime)">
                        <p style="font-weight: 700">{{ item.taskName }}</p>
                        <el-card :body-style="{ padding: '10px' }">
                            <el-descriptions class="margin-top" :column="1" size="small" border>
                                <el-descriptions-item v-if="item.assigneeName" label-class-name="my-label">
                                    <template slot="label"><i class="el-icon-user"></i>办理人</template>
                                    {{ item.assigneeName }}
                                    <el-tag type="info" size="mini">{{ item.deptName }}</el-tag>
                                </el-descriptions-item>
                                <el-descriptions-item v-if="item.candidate" label-class-name="my-label">
                                    <template slot="label"><i class="el-icon-user"></i>候选办理</template>
                                    {{ item.candidate }}
                                </el-descriptions-item>
                                <el-descriptions-item label-class-name="my-label">
                                    <template slot="label"><i class="el-icon-date"></i>接收时间</template>
                                    {{ item.createTime }}
                                </el-descriptions-item>
                                <el-descriptions-item v-if="item.finishTime" label-class-name="my-label">
                                    <template slot="label"><i class="el-icon-date"></i>处理时间</template>
                                    {{ item.finishTime }}
                                </el-descriptions-item>
                                <el-descriptions-item v-if="item.duration" label-class-name="my-label">
                                    <template slot="label"><i class="el-icon-time"></i>耗时</template>
                                    {{ item.duration }}
                                </el-descriptions-item>
                                <el-descriptions-item v-if="item.comment" label-class-name="my-label">
                                    <template slot="label"><i class="el-icon-tickets"></i>
                                        处理意见
                                        <span v-if="item.comment.type === '1'">(正常意见)</span>
                                        <span v-if="item.comment.type === '2'">(退回意见)</span>
                                        <span v-if="item.comment.type === '3'">(驳回意见)</span>
                                        <span v-if="item.comment.type === '4'">(委派意见)</span>
                                        <span v-if="item.comment.type === '5'">(转办意见)</span>
                                        <span v-if="item.comment.type === '6'">(终止流程)</span>
                                        <!-- NORMAL("1", "正常意见"),
                                        REBACK("2", "退回意见"),
                                        REJECT("3", "驳回意见"),
                                        DELEGATE("4", "委派意见"),
                                        ASSIGN("5", "转办意见"),
                                        STOP("6", "终止流程"); -->
                                    </template>
                                    {{ item.comment.comment }}
                                </el-descriptions-item>
                            </el-descriptions>
                        </el-card>
                    </el-timeline-item>
                </el-timeline>
            </div>
            <div v-else>
                <el-empty description="暂无审核记录" />
            </div>
        </el-card>
    </div>
</template>
<script>
import { uiUtil } from '@/utils/uiUtil.js'
import { flowRecord } from "@/api/flowable/finished";
import { passTask, rejectTask, processVariables } from '@/api/bus/index.js'
export default {
    data() {
        return {
            itemData: this.$route.query.item || {},
            rowData: this.$route.query.row || {},
            flowRecordList: [],
            infoData: {
                processInstanceId: '',
                id: null,
            },
            uiUtil,
            userId: JSON.parse(localStorage.getItem('userInfo'))?.userId || null,
            isFinish: false,
        }
    },
    created() {
        console.log(JSON.parse(localStorage.getItem('userInfo')), '=====888888')
        if (Object.keys(this.itemData).length !== 0) {
            console.log('======11111')
            console.log(JSON.parse(this.itemData) || {}, '=====接收的item')
            this.infoData.processInstanceId = JSON.parse(this.itemData)?.procInsId || ''
            this.infoData.id = JSON.parse(this.itemData)?.variables?.id || null
            this.getFlowRecordList(this.infoData.processInstanceId)
        } else if (Object.keys(this.rowData).length !== 0) {
            console.log('======22222')
            console.log(JSON.parse(this.rowData) || {}, '=====接收的row')
            this.infoData.processInstanceId = JSON.parse(this.rowData)?.processInstanceId || ''
            this.infoData.id = JSON.parse(this.rowData)?.id || null
            this.getFlowRecordList(this.infoData.processInstanceId)
        }
    },
    methods: {
        getFlowRecordList(id) {
            console.log(id, '=====id')
            const params = { procInsId: id, }
            flowRecord(params).then(res => {
                console.log(res, '=====rex')
                if (res.code == 200) {
                    this.flowRecordList = res.data.flowList || [];
                    if (this.flowRecordList.length > 0) {
                        this.onFinishTask(this.flowRecordList[0].taskId)
                    }
                }
            }).catch((res) => {
                this.$message.error(res.msg)
            })
        },
        // 查询当前数据是否审核完结
        onFinishTask(taskId) {
            processVariables(taskId).then(res => {
                console.log(res, '=====res8888',res.data.PROCESSRESULT,'======lll=',!res.data.PROCESSRESULT)
                if (res.code === 200) {
                    if (!res.data.PROCESSRESULT) {
                        this.isFinish = true;    // 数据审核完结
                    }
                } else {
                    this.$message.error(res.msg);
                }
            })
        },
        onReview(type) {
            // 验证必要参数是否存在
            // if (!this.infoData.processInstanceId || !this.flowRecordList.length || !this.flowRecordList[0].taskId) {
            //     this.$message.error('审批信息不完整，无法进行审批操作');
            //     return;
            // }
            const approvalType = type === 'approve' ? '通过' : '拒绝';
            const isApprove = type === 'approve';
            this.$prompt(`流程审批 - ${approvalType}`, {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                inputType: 'textarea',
                inputPlaceholder: isApprove ? '请输入审批意见（选填）' : '请输入审批意见（必填）',
                inputValue: '', // 确保每次都是空值
                inputValidator: (value) => {
                    // 审批拒绝时意见必填，审批通过时意见可选
                    if (!isApprove && (!value || value.trim() === '')) {
                        return '审批意见不能为空';
                    }
                    return true;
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
                };
                // 根据审批类型调用不同的处理方法
                if (type === 'approve') {
                    this.taskComplete(params);
                } else if (type === 'reject') {
                    this.taskReject(params);
                }
            }).catch(() => {
                // 用户取消审批
                this.$message({
                    type: 'info',
                    message: '已取消审批操作'
                });
            });
        },
        taskComplete(params) {
            // 处理审批通过
            passTask(params)
                .then(res => {
                    if (res.code === 200) {
                        this.$message.success('审批通过!');
                        this.$router.push('/index');
                    } else {
                        this.$message.error(res.msg || '审批操作失败');
                    }
                })
                .catch(error => {
                    console.error('审批通过失败:', error);
                    this.$message.error('网络错误，请稍后重试');
                });
        },
        taskReject(params) {
            // 处理审批拒绝
            rejectTask(params)
                .then(res => {
                    if (res.code === 200) {
                        this.$message.success('审批驳回!');
                        this.$router.push('/index');
                    } else {
                        this.$message.error(res.msg || '驳回操作失败');
                    }
                })
                .catch(error => {
                    console.error('审批驳回失败:', error);
                    this.$message.error('网络错误，请稍后重试');
                });
        },
    }
}
</script>
<style lang="scss" scoped>
.container-review {
    padding: 20px;
}
</style>