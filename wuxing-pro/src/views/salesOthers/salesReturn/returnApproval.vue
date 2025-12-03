<template>
    <div class="container" style="padding-bottom:60px;">
        <div class="form-function">
            <h4>基础信息</h4>
            <div class="ml-20">
                <el-row class="mb-10">
                    <el-col :span="6">
                        客户名称：{{ basicInfo.customerName || '--' }}
                    </el-col>
                    <el-col :span="6">
                        项目名称：{{ basicInfo.projectName || '--' }}
                    </el-col>
                    <el-col :span="6">
                        选择订单：{{ basicInfo.returnNo || '--' }}
                    </el-col>
                    <el-col :span="6">
                        选择结算单：{{ basicInfo.settleNo || '--' }}
                    </el-col>
                </el-row>
                <el-row class="mb-10">
                    <el-col :span="6">
                        退货总重量：{{ basicInfo.totalWeight || '--' }}
                    </el-col>
                    <el-col :span="6">
                        退货总金额：{{ basicInfo.totalReturnAmount || '--' }}
                    </el-col>
                    <el-col :span="6">
                        退货运费总金额：{{ basicInfo.totalFreightAmount || '--' }}
                    </el-col>
                </el-row>
                <el-row class="mb-10">
                    <el-col :span="6">
                        结算金额：{{ basicInfo.settleAmount || '--' }}
                    </el-col>
                    <el-col :span="6">
                        收款金额：{{ basicInfo.receiveAmount || '--' }}
                    </el-col>
                    <el-col :span="6">
                        应收款：{{ basicInfo.receivableAmount || '--' }}
                    </el-col>
                    <el-col :span="6">
                        未开票：200000
                    </el-col>
                </el-row>
                <el-row class="mb-10">
                    <el-col :span="6">
                        账期：30天
                    </el-col>
                </el-row>
            </div>

        </div>
        <div class="form-function">
            <h4>退货明细</h4>
            <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column label="序号" width="60" align="center" type="index" />
                <el-table-column label="品种" align="center" prop="productType" />
                <el-table-column label="库存材质" align="center" prop="material" />
                <el-table-column label="合同材质" align="center" prop="contractMaterial" />
                <el-table-column label="规格" align="center" prop="specification" />
                <el-table-column label="米数" align="center" prop="length" />
                <el-table-column label="钢厂" align="center" prop="steelMill" />
                <el-table-column label="仓库" align="center" prop="warehouse" />
                <el-table-column label="结算件数" align="center" prop="settleQuantity" />
                <el-table-column label="结算重量/T" align="center" prop="settleWeight" width="150" />
                <el-table-column label="退货件数" align="center" prop="returnQuantity" width="150" />
                <el-table-column label="退货重量" align="center" prop="returnWeight" width="150" />
                <el-table-column label="退货仓库" align="center" prop="returnWarehouseName" width="150" />
                <el-table-column label="销售单价" align="center" prop="saleUnitPrice" width="150" />
                <el-table-column label="结算总金额" align="center" prop="settlementAmount" width="150" />
                <el-table-column label="退货运费单价" align="center" prop="freightUnitPrice" width="150" />
                <el-table-column label="运费结算单价" align="center" prop="deliveryFreightUnitPrice" width="150" />
                <el-table-column label="运费结算总价" align="center" prop="deliveryFreightTotal" width="150" fixed="right" />
            </el-table>
        </div>
        <div class="form-function" v-if="basicInfo.auditStatus !== 0 && flowRecordList.length > 0">
            <!-- auditStatus 审核状态!==0（未审核）时， 展示审核记录-->
            <h4>审核记录</h4>
            <el-timeline>
                <el-timeline-item v-for="(item, index) in flowRecordList" :key="index" :icon="setIcon(item.finishTime)"
                    :color="setColor(item.finishTime)">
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
        <div class="form-submit" v-if="basicInfo.auditStatus === 1">
            <el-button class="mb-10 mr-10 form-btn" type="danger" @click="onReview('reject')">拒绝</el-button>
            <el-button class="mb-10 mr-10 form-btn" type="primary" @click="onReview('approve')">通过</el-button>
            <el-button class="mb-10 form-btn" @click="onBack">返回</el-button>
        </div>
    </div>
</template>
<script>
import { listSalesReturnDetail } from '@/api/bus/salesReturnDetail.js'
import { getSalesReturn } from '@/api/bus/salesReturn.js'
import { flowRecord } from "@/api/flowable/finished";
import { passTask, rejectTask, processVariables } from '@/api/bus/index.js'
export default {
    data() {
        return {
            queryId: Number(this.$route.query.id) || null,
            tableData: [],
            basicInfo: {},
            flowRecordList: [],
            variables: {},
        }
    },
    created() {
        this.getBasic()
        this.getDetailTable()
    },
    methods: {
        setIcon(val) {
            if (val) {
                return "el-icon-check";
            } else {
                return "el-icon-time";
            }
        },
        setColor(val) {
            if (val) {
                return "#2bc418";
            } else {
                return "#b3bdbb";
            }
        },
        onReview(type) {
            // 验证必要参数是否存在
            // if (!this.basicInfo.processInstanceId || !this.flowRecordList.length || !this.flowRecordList[0].taskId) {
            //     this.$message.error('审批信息不完整，无法进行审批操作');
            //     return;
            // }
            const approvalType = type === 'approve' ? '通过' : '拒绝';
            this.$prompt(`流程审批 - ${approvalType}`, {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                inputType: 'textarea',
                inputPlaceholder: '请输入审批意见',
                inputValidator: (value) => {
                    if (!value || value.trim() === '') {
                        return '审批意见不能为空';
                    }
                    return true;
                }
            }).then(({ value }) => {
                // 构建审批参数
                const params = {
                    comment: value.trim(),
                    instanceId: this.basicInfo.processInstanceId,
                    taskId: this.flowRecordList[0]?.taskId || '',
                    variables: {
                        id: this.queryId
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
        onBack() {
            this.$router.push({
                path: '/salesManagement/salesReturn',
            })
        },
        getBasic() {
            getSalesReturn(this.queryId).then(res => {
                console.log(res, '========退货基本信息')
                if (res.code === 200) {
                    this.basicInfo = res.data || {}
                    if (res.data.processInstanceId) {
                        this.getFlowRecordList(res.data.processInstanceId)
                    }
                }
            })
        },
        getDetailTable() {
            listSalesReturnDetail({ salesReturnId: this.queryId }).then(res => {
                console.log(res, '========退货明细')
                if (res.code === 200) {
                    this.tableData = res.rows || []
                }
            })
        },
        getFlowRecordList(id) {
            const params = { procInsId: id, }
            flowRecord(params).then(res => {
                console.log(res, '=====rex')
                this.flowRecordList = res.data.flowList;
                // this.getVariables(res.data.flowList[0].taskId)
            }).catch((res) => {
                this.$message.error(res.msg)
            })
        },
        // getVariables(id) {
        //     processVariables(id).then(res => {
        //         console.log(res, '=====res流程变量')
        //         if (res.code == 200) {
        //             this.variables = res.data
        //         }
        //     })
        // },
    }
}
</script>
<style scoped></style>