<template>
  <div class="container" style="padding-bottom:60px;">
    <div class="form-function">
      <h4>基础信息</h4>
      <div class="ml-20">
        <el-row class="mb-10">
          <el-col :span="12" class="pr-10 basic-info">
            客户名称：{{ basicInfo.customerName || '--' }}
          </el-col>
          <el-col :span="12" class="basic-info">
            项目名称： {{ basicInfo.projectName || '--' }}
          </el-col>
        </el-row>
        <el-row class="mb-10">
          <el-col :span="12" class="pr-10 basic-info">
            退货单号：<span class="choose-order">{{ basicInfo.returnNo || '--' }}</span>
          </el-col>
          <el-col :span="12" class="basic-info">
            结算单号：<span class="choose-order">{{ basicInfo.settleNo || '--' }}</span>
          </el-col>
        </el-row>
        <el-row class="mb-10">
          <el-col :span="6">
            退货总重量：{{ basicInfo.totalWeight || 0 }}
          </el-col>
          <el-col :span="6">
            退货总金额：{{ basicInfo.totalReturnAmount || 0 }}
          </el-col>
          <el-col :span="6">
            退货运费总金额：{{ basicInfo.totalFreightAmount || 0 }}
          </el-col>
          <el-col :span="6">
            结算金额：{{ basicInfo.settleAmount || 0 }}
          </el-col>
        </el-row>
        <el-row class="mb-10">
          <el-col :span="12">
            退货原因：{{ basicInfo.returnReason || '--' }}
          </el-col>
        </el-row>
        <el-row class="mb-10">
          <el-col :span="6">
            收款金额：{{ basicInfo.receiveAmount || 0 }}
          </el-col>
          <el-col :span="6">
            应收款：{{ basicInfo.receivableAmount || 0 }}
          </el-col>
          <el-col :span="6">
            未开票：{{ infoStatic.unInvoicedAmount || 0 }}
          </el-col>
          <el-col :span="6">
            账期：{{ info.accountPeriod || 0 }}
          </el-col>
        </el-row>
      </div>
    </div>
    <div class="form-function">
      <h4>退货明细</h4>
      <el-table :data="tableData" style="width: 100%" show-summary :summary-method="getTableSummaries" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column label="序号" width="60" align="center" type="index" />
        <!-- <el-table-column label="品种" align="center" prop="productType" /> -->
        <el-table-column label="库存材质" align="center" prop="material" />
        <el-table-column label="合同材质" align="center" prop="contractMaterial" />
        <el-table-column label="规格" align="center" prop="specification" />
        <el-table-column label="米数" align="center" prop="length" />
        <el-table-column label="钢厂" align="center" prop="steelMill" />
        <el-table-column label="仓库" align="center" prop="warehouseName" width="150" />
        <el-table-column label="结算件数" align="center" prop="settleQuantity" />
        <el-table-column label="结算重量/T" align="center" prop="settleWeight" width="150" />
        <el-table-column label="退货件数" align="center" prop="returnQuantity" width="150" />
        <el-table-column label="退货重量" align="center" prop="returnWeight" width="150" />
        <el-table-column label="退货仓库" align="center" prop="returnWarehouseName" width="150" />
        <el-table-column label="销售单价" align="center" prop="salesUnitPrice" width="150" />
        <el-table-column label="结算总金额" align="center" prop="settlementAmount" width="150" />
        <el-table-column label="退货运费单价" align="center" prop="freightUnitPrice" width="150" />
        <el-table-column label="运费结算单价" align="center" prop="deliveryFreightUnitPrice" width="150" />
        <el-table-column label="运费结算总价" align="center" prop="deliveryFreightTotal" width="150" fixed="right" />
      </el-table>
    </div>
    <div class="form-submit"
      v-if="basicInfo.auditStatus == 1 && isFinish && checkPermission()">
      <el-button type="primary" icon="el-icon-document-checked" class="form-btn" mini
        @click="onReview('approve')">通过</el-button>
      <el-button type="danger" icon="el-icon-document-delete" class="form-btn" mini
        @click="onReview('reject')">拒绝</el-button>
    </div>
  </div>
</template>
<script>
import { listSalesReturnDetail } from '@/api/bus/salesReturnDetail.js'
import { getSalesReturn } from '@/api/bus/salesReturn.js'
import { getCustomerFinanceStatus, getCustomer } from '@/api/bus/customer.js'
import { passTask, rejectTask } from '@/api/bus/index.js'
import { flowRecord } from "@/api/flowable/finished";
export default {
  data() {
    return {
      queryId: this.$route.query.id,
      customerId:  null,
      tableData: [],
      basicInfo: {},
      infoStatic: {},
      info: {},
      infoData: {
        processInstanceId: '',
        id: null,
      },
      flowRecordList: [],
      userId: JSON.parse(localStorage.getItem('userInfo'))?.userId || null,
      isFinish: false,
    }
  },
  async created() {
    console.log(this.queryId, '=====queryId')
    await this.getBasic()
    this.infoData.processInstanceId = this.basicInfo.processInstanceId || ''
    this.infoData.id = this.basicInfo.id 
    this.customerId = this.basicInfo.customerId
    this.getFlowRecordList(this.infoData.processInstanceId)
    
    this.getDetailTable()
    this.getDetail()
    this.getCustomerFinance()
  },
  methods: {
    async getBasic() {
      const res = await getSalesReturn(this.queryId)
      console.log(res, '========退货基本信息')
      if (res.code === 200) {
        this.basicInfo = res.data || {}
      }
      return res
    },
    getDetailTable() {
      listSalesReturnDetail({ salesReturnId: this.queryId }).then(res => {
        console.log(res, '========退货明细')
        if (res.code === 200) {
          this.tableData = res.rows || []
        }
      })
    },
    // 合计
    getTableSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        const prop = column.property
        // 只统计结算件数 结算重量 退货件数 退货重量 结算总金额
        const targetProps = ['settleQuantity', 'settleWeight', 'returnQuantity', 'returnWeight', 'settlementAmount']

        if (targetProps.includes(prop)) {
          const values = data.map(item => Number(item[column.property]))
          if (!values.every(value => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr)
              if (!isNaN(value)) {
                return prev + curr
              } else {
                return prev
              }
            }, 0)
            // 处理精度问题
            if (['settleWeight', 'returnWeight'].includes(prop)) {
              sums[index] = parseFloat(sums[index].toFixed(3))
            } else if (['settlementAmount'].includes(prop)) {
              sums[index] = parseFloat(sums[index].toFixed(2))
            }
          } else {
            sums[index] = ''
          }
        } else {
          sums[index] = ''
        }
      })
      return sums
    },
    // 账期
    getDetail() {
      getCustomer(this.customerId).then(res => {
        console.log(res, '========客户信息')
        if (res.code === 200) {
          this.info = res.data
        }
      })
    },
    // 未开票金额
    getCustomerFinance() {
      getCustomerFinanceStatus(this.customerId).then(res => {
        console.log(res, '========客户财务信息')
        if (res.code === 200) {
          this.infoStatic = res.data || {}
        }
      })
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
    getFlowRecordList(id) {
      console.log(id, '=====id')
      const params = { procInsId: id, }
      flowRecord(params).then(res => {
        console.log(res, '=====rex')
        if (res.code == 200) {
          this.flowRecordList = res.data?.flowList || [];
          if (this.flowRecordList.length > 0 && !this.flowRecordList[0].comment) {  // 审批完成（comment有值）不让审批;comment==null，允许审批
            this.isFinish = true;
          }
        }
      }).catch((res) => {
        this.$message.error(res.msg)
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
            this.$store.dispatch('tagsView/delView', this.$route)
            this.$router.push({ path: '/salesManagement/salesReturn', query: { refresh: '1' } })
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
            this.$store.dispatch('tagsView/delView', this.$route)
            this.$router.push({ path: '/salesManagement/salesReturn', query: { refresh: '1' } })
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
<style scoped>
.choose-order {
  cursor: pointer;
  color: #409eff;
}

.basic-info {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
