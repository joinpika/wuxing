<template>
  <div class="app-container">
    <!-- 基础信息标题 -->
    <div class="page-header">
      <h3 class="page-title">基础信息</h3>
    </div>

    <!-- 基础信息区域 -->
    <div class="basic-info-section">
      <el-row :gutter="20">
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">物流主体公司:</span>
            <span class="info-value">{{ basicInfo.logisticsCompanyName || '--' }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">上传附件:</span>
            <span class="info-value file-link">{{ basicInfo.attachmentIds }}</span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <span class="info-label">备注:</span>
            <span class="info-value" style="display: inline-block; width: 60%; word-break: break-word">{{
              basicInfo.remark }}</span>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">总重量:</span>
            <span class="info-value">{{ basicInfo.weight }}</span>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="info-item">
            <span class="info-label">运费总金额:</span>
            <span class="info-value">{{ basicInfo.freightAmount }}</span>
          </div>
        </el-col>
      </el-row>
    </div>

    <!-- 标签页区域 -->
    <div class="tabs-section">
      <el-tabs v-model="activeTab" class="detail-tabs">
        <el-tab-pane label="物流结算明细" name="logistics">
          <el-button type="primary" size="small" class="form-btn" icon="el-icon-download" mini plain
            @click="handleExport" style="margin-bottom: 10px">导出</el-button>
          <!-- 数据表格 -->
          <el-table v-loading="loading" :data="detailList" style="width: 100%"
            :header-cell-style="{ backgroundColor: '#f5f7fa' }">
            <el-table-column label="序号" type="index" align="center" />
            <el-table-column label="本方公司" align="center" prop="deptName" width="180" :show-overflow-tooltip="true" />
            <el-table-column label="客户名称" align="center" prop="companyName" width="130" />
            <el-table-column label="项目名称" align="center" prop="projectName" width="180" :show-overflow-tooltip="true" />
            <el-table-column label="销售订单编号" align="center" prop="salesOrderNo" width="180"
              :show-overflow-tooltip="true" />
            <el-table-column label="发货单" align="center" prop="deliveryNo" width="180" :show-overflow-tooltip="true" />
            <el-table-column label="结算单号" align="center" prop="settleNo" width="180" :show-overflow-tooltip="true" />
            <el-table-column label="结算件数" align="center" prop="settleQuantity" />
            <el-table-column label="结算重量/T" align="center" prop="settleWeight" width="120" />
            <el-table-column label="运费单价" align="center" prop="freightUnitPrice" />
            <el-table-column label="运费总金额" align="center" prop="totalFreightAmount" width="120" />
            <el-table-column label="结算时间" align="center" prop="deliveryDate" fixed="right" width="170" />
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="产品明细" name="product">
          <el-button type="primary" size="small" class="form-btn" icon="el-icon-download" mini plain
            @click="handleExport" style="margin-bottom: 10px">导出</el-button>
          <!-- 数据表格 -->
          <el-table :data="productDetailList" style="width: 100%" class="detail-table" show-summary
            :summary-method="getDetailSummaries" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
            <el-table-column type="index" label="序号" width="50" align="center" />
            <el-table-column label="发货单号" align="center" prop="salesOrderNumber" width="100" />
            <el-table-column label="品种" align="center" prop="brand" width="80" />
            <el-table-column label="库存材质" align="center" prop="vehicleNumber" width="100" />
            <el-table-column label="合同材质" align="center" prop="plateNumber" width="100" />
            <el-table-column label="钢厂" align="center" prop="material" width="80" />
            <el-table-column label="仓库" align="center" prop="color" width="80" />
            <el-table-column label="规格" align="center" prop="model" width="80" />
            <el-table-column label="米数" align="center" prop="specification" width="80" />
            <el-table-column label="结算件数" align="center" prop="businessWeight" width="100" />
            <el-table-column label="结算重量/T" align="center" prop="businessQuantity" width="100" />
            <el-table-column label="运费单价" align="center" prop="businessAmount" width="100" />
            <el-table-column label="运费总金额" align="center" prop="freightAmount" width="100" />
            <el-table-column label="结算时间" align="center" prop="deliveryTime" width="140" />
            <el-table-column label="本方公司" align="center" prop="ourCompany" width="100" />
            <el-table-column label="客户名称" align="center" prop="customerName" width="120" />
            <el-table-column label="项目名称" align="center" prop="projectName" width="100" />
            <el-table-column label="销售订单编号" align="center" prop="salesOrderNumber2" width="120" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
    <div class="form-function" v-if="basicInfo.registrationStatus !== 0 && flowRecordList.length > 0">
      <!-- registrationStatus 审核状态!==0（未审核）时， 展示审核记录-->
      <h4>审核记录</h4>
      <el-timeline>
        <el-timeline-item v-for="(item, index) in flowRecordList" :key="index" :icon="uiUtil.setIcon(item.finishTime)"
          :color="uiUtil.setColor(item.finishTime)">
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
    <div class="form-submit" v-if="basicInfo.registrationStatus === 1">
      <el-button class="mb-10 mr-10 form-btn" type="danger" @click="onReview('reject')">拒绝</el-button>
      <el-button class="mb-10 mr-10 form-btn" type="primary" @click="onReview('approve')">通过</el-button>
      <el-button class="mb-10 form-btn" @click="onBack">返回</el-button>
    </div>
  </div>
</template>

<script>
import { listFinanceLogisticsFeeDetail } from '@/api/bus/financeLogisticsFeeDetail.js'
import { getFinanceLogisticsFeeSettle } from '@/api/bus/financeLogisticsFeeSettle.js'
import { flowRecord } from "@/api/flowable/finished";
import { passTask, rejectTask } from '@/api/bus/index.js'
import { uiUtil } from '@/utils/uiUtil.js'
export default {
  name: 'SettlementDetails',
  data() {
    return {
      // 遮罩层
      loading: true,
      // 当前激活的标签页
      activeTab: 'logistics',
      // 基础信息
      basicInfo: {},
      productDetailList: [],
      // 详情列表数据
      detailList: [],
      queryId: Number(this.$route.query.id) || null,
      flowRecordList: [],
      uiUtil
    };
  },
  created() {
    this.getMainData()
    this.getDetailData();
  },
  methods: {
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
          taskId: this.flowRecordList[0]?.taskId,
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
    getMainData() {
      this.loading = true;
      getFinanceLogisticsFeeSettle(this.queryId).then((res) => {
        console.log(res, '=======res22')
        if (res.code == 200) {
          this.basicInfo = res.data;
          this.loading = false;
          if (res.data.processInstanceId) {
            this.getFlowRecordList(res.data.processInstanceId)
          }
        }
      })
    },
    getFlowRecordList(id) {
      const params = { procInsId: id, }
      flowRecord(params).then(res => {
        console.log(res, '=====rex')
        if (res.code == 200) {
          this.flowRecordList = res.data.flowList || [];
        }
        // this.getVariables(res.data.flowList[0].taskId)
      }).catch((res) => {
        this.$message.error(res.msg)
      })
    },
    onBack(){
      this.$router.push({
        path:'/finance/finance/settlementRegistration/index'
      })
    },
    getDetailData() {
      this.loading = true;
      listFinanceLogisticsFeeDetail({ id: this.queryId }).then((res) => {
        this.detailList = res.rows;
        this.loading = false;
      })
    },
    /** 打印按钮操作 */
    handlePrint() {
      this.$message.info('打印功能待开发');
    },
    /** 导出按钮操作 */
    handleExport() {
      this.$message.info('导出功能待开发');
    },
    /** 详情表格合计方法 */
    getDetailSummaries(param) {
      const { columns, data } = param;
      const sums = [];
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '';
          return;
        }
        if (index === 1) {
          sums[index] = '';
          return;
        }
        if (index === 2) {
          sums[index] = '';
          return;
        }
        if (index === 3) {
          sums[index] = '';
          return;
        }
        if (index === 4) {
          sums[index] = '';
          return;
        }
        if (index === 5) {
          sums[index] = '';
          return;
        }
        if (index === 6) {
          sums[index] = '';
          return;
        }
        if (index === 7) {
          sums[index] = '';
          return;
        }
        if (index === 8) {
          sums[index] = '';
          return;
        }
        if (index === 9) {
          // 经营重量
          // const values = data.map(item => Number(item.businessWeight) || 0);
          // sums[index] = values.reduce((prev, curr) => prev + curr, 0);
          // return;
          sums[index] = '';
          return;
        }
        if (index === 10) {
          //结算重量;
          const values = data.map(item => Number(item.businessQuantity) || 0);
          sums[index] = values.reduce((prev, curr) => prev + curr, 0).toFixed(2);
          return;
        }
        if (index === 11) {
          // 经营金额
          // const values = data.map(item => Number(item.businessAmount) || 0);
          // sums[index] = values.reduce((prev, curr) => prev + curr, 0).toFixed(2);
          // return;
          sums[index] = '';
          return;
        }
        if (index === 12) {
          // 运费金额
          const values = data.map(item => Number(item.freightAmount) || 0);
          sums[index] = values.reduce((prev, curr) => prev + curr, 0).toFixed(2);
          return;
        }
        sums[index] = '';
      });
      return sums;
    },
  },
};
</script>

<style scoped>
.app-container {
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.page-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin: 0;
}

/* .basic-info-section {
  margin-bottom: 30px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 4px;
  border: 1px solid #e9ecef;
} */

.info-item {
  /* margin-bottom: 10px; */
  display: flex;
  /* align-items: center; */
}

.info-label {
  font-weight: bold;
  color: #333;
  font-size: 14px;
  /* margin-right: 8px;
  min-width: 100px; */
}

.info-value {
  color: #606266;
  font-size: 14px;
}

.file-link {
  color: #409eff;
  cursor: pointer;
}

.file-link:hover {
  color: #66b1ff;
}

.tabs-section {
  position: relative;
  margin-bottom: 20px;
}

.detail-tabs {
  margin-bottom: 0;
}

.detail-tabs .el-tabs__item {
  font-size: 14px;
  padding: 0 20px;
}

.detail-tabs .el-tabs__item.is-active {
  color: #409eff;
  font-weight: bold;
}

.detail-table {
  font-size: 12px;
}

.detail-table .el-table__cell {
  padding: 8px 0;
}

.detail-table .el-table__header-wrapper {
  background-color: #f5f7fa;
}

.detail-table .el-table__header th {
  background-color: #f5f7fa;
  color: #333;
  font-weight: bold;
}

/* 表格边框样式 */
.detail-table.el-table--border .el-table__cell {
  border-right: 1px solid #ebeef5;
}

.detail-table.el-table--border .el-table__header th:first-child .cell,
.detail-table.el-table--border .el-table__body td:first-child .cell {
  padding-left: 10px;
}
</style>
