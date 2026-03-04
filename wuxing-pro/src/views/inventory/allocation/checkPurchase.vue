<template>
  <div class="container">
    当前订单状态：{{ auditStatusTest }} 未完成审核:{{ isFinish }} 权限：{{ checkPermission() }} {{ flowRecordList.length > 0 ?
      flowRecordList[0].candidateIds : '' }} -- {{ userId }}
    <!-- <div class="form-function">
      <el-row>
        <el-col :span="3">
          <div class="status-tag">
            <span v-if="detailData.auditStatus === 1">待审核</span>
            <span v-if="detailData.auditStatus === 2">已完成</span>
            <span v-if="detailData.auditStatus === 3">审核驳回</span>
          </div>

        </el-col>
        <el-col :span="18">
          <div class="ml-10" style="padding-top: 6px">
            <el-row class="mb-10">
              <el-col :span="10" style="padding:4px 6px">
                <span class="font-gray">调出公司：</span>{{ this.detailData.outDeptName }}
              </el-col>
              <el-col :span="10" style="background-color: #edeff4;padding:4px 6px ">
                账户总余额：{{ outBalance }}
              </el-col>
            </el-row>
            <el-row class="mb-10">
              <el-col :span="10" style="padding:4px 6px">
                <span class="font-gray">调入公司：</span>{{ this.detailData.inDeptName }}
              </el-col>
              <el-col :span="10" style="background-color: #edeff4;padding:4px 6px ">
                账户总余额：{{ inBalance }}
              </el-col>
            </el-row>
          </div>
        </el-col>
      </el-row>

      <el-row class="mb-10" style="padding: 5px 10px;">
        <el-col :span="6">
          调拨单号：{{ this.detailData.transferOrderNo }}
        </el-col>
        <el-col :span="6">
          总件数：{{ this.detailData.totalQuantity }}
        </el-col>
        <el-col :span="6">
          总重量：{{ this.detailData.totalWeight }}
        </el-col>
      </el-row>
    </div> -->
    <!-- 表格区域 -->
    <div class="form-function">
      <h4 class="ml-10">产品明细</h4>
      <el-row class="mb-10">
        <!-- inventoryStatus 0 公司调拨 1 内部调拨 -->
        <el-col :span="8" style="padding:4px 6px" v-if="detailData.inventoryStatus == 0">
          <span class="font-gray">调出公司：</span>{{ detailData.outDeptName }}
        </el-col>
        <el-col :span="8" style="padding:4px 6px" v-if="detailData.inventoryStatus == 0">
          <span class="font-gray">调入公司：</span>{{ detailData.inDeptName }}
        </el-col>
        <el-col :span="8" style="padding:4px 6px">
          <!-- 内部调拨 只有调拨单号 -->
          <span class="font-gray">调拨单号：</span>{{ detailData.transferOrderNo }}
        </el-col>
      </el-row>
      <el-table show-summary :summary-method="getTableSummaries" :data="checkList" border style="width: 100%">
        <el-table-column prop="material" align="center" label="材质" />
        <el-table-column prop="specification" align="center" label="规格" />
        <el-table-column prop="length" align="center" label="米数" />
        <el-table-column prop="steelMillName" align="center" label="钢厂" />
        <el-table-column prop="outWarehouseName" align="center" label="仓库" />
        <el-table-column prop="inWarehouseName" align="center" label="入库仓库" />
        <el-table-column prop="deptName" align="center" label="本方公司" v-if="detailData.inventoryStatus == 1" />
        <el-table-column prop="quantity" align="center" label="件数" />
        <el-table-column prop="weight" align="center" label="重量/T" />
      </el-table>
    </div>

    <div v-if="auditStatusTest === 1 && isFinish && checkPermission()" class="form-submit">
      <el-button type="primary" icon="el-icon-document-checked" class="form-btn" mini
        @click="onReview('approve')">通过</el-button>
      <el-button type="danger" icon="el-icon-document-delete" class="form-btn" mini
        @click="onReview('reject')">拒绝</el-button>
    </div>
  </div>
</template>

<script>
import { listDetailList } from '@/api/bus/transferDetail.js'
import { listDeptBalance } from '@/api/system/dept.js'
import { flowRecord } from '@/api/flowable/finished'
import { passTask, rejectTask } from '@/api/bus/index.js'

export default {
  name: 'checkPurchase',
  data() {
    return {
      rowData: this.$route.query.rowData ? JSON.parse(this.$route.query.rowData) : {},
      itemData: this.$route.query.item ? JSON.parse(this.$route.query.item) : {},
      auditStatusTest: 0,
      infoData: {
        processInstanceId: '',
        id: null
      },
      flowRecordList: [],
      userId: JSON.parse(localStorage.getItem('userInfo'))?.userId || null,
      isFinish: false,
      detailData: {},
      inBalance: 0,
      outBalance: 0,
      checkList: []
    }
  },
  created() {
    console.log(this.userId, '=====this.iuuu98')
    if (Object.keys(this.itemData).length > 0) {   // 首页跳转
      console.log('this.$route.query.item :>> ', this.itemData)
      this.auditStatusTest = this.itemData.variables.saleOrder.auditStatus
      this.detailData = this.itemData
      this.infoData.processInstanceId = this.itemData?.procInsId || ''
      this.infoData.id = this.itemData?.variables?.id || null
      this.getFlowRecordList(this.infoData.processInstanceId)
      this.getProductDetail(this.itemData.variables.saleOrder.transferOrderNo)
    } else if (Object.keys(this.rowData).length > 0) {    // 列表跳转
      console.log('this.rowData :>> ', this.rowData)
      this.auditStatusTest = this.rowData.auditStatus
      this.detailData = this.rowData
      this.infoData.processInstanceId = this.rowData?.processInstanceId || ''
      this.infoData.id = this.rowData?.id || null
      this.getFlowRecordList(this.infoData.processInstanceId)
      this.getProductDetail(this.rowData.transferOrderNo)
    }
    console.log('this.flowRecordList :>> ', this.flowRecordList)
  },
  methods: {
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
      const params = { procInsId: id }
      flowRecord(params).then(res => {
        console.log(res, '=====rex111111111111')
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
            this.$router.push({ path: '/inventory/allocation', query: { refresh: '1' } })
          } else {
            this.$message.error(res.msg || '审批操作失败')
          }
        })
        .catch(error => {
          console.error('审批通过失败:', error)
          this.$message.error('网络错误，请稍后重试')
        })
    },
    taskReject(params) {
      // 处理审批拒绝
      rejectTask(params)
        .then(res => {
          if (res.code === 200) {
            this.$message.success('审批驳回!')
            this.$store.dispatch('tagsView/delView', this.$route)
            this.$router.push({ path: '/inventory/allocation', query: { refresh: '1' } })
          } else {
            this.$message.error(res.msg || '驳回操作失败')
          }
        })
        .catch(error => {
          console.error('审批驳回失败:', error)
          this.$message.error('网络错误，请稍后重试')
        })
    },
    // 根据本方公司id查询余额
    getBalance(deptId) {
      if (!deptId) return 0
      return listDeptBalance(deptId).then(response => {
        if (response.code === 200) {
          return response.data || 0
        } else {
          return 0
        }
      })
    },

    // 获取产品明细
    async getProductDetail(orderNo) {
      const params = {
        transferOrderNo: orderNo
      }
      const { rows } = await listDetailList(params)
      this.checkList = rows
      this.outBalance = await this.getBalance(this.detailData.outDeptId)
      this.inBalance = await this.getBalance(this.detailData.inDeptId)
    },
  }
}
</script>
<style scoped>
/* 更现代的居中方案 */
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

.action-buttons .el-button {
  min-width: 100px;
  padding: 12px 24px;
}

.header {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

.status-tag {
  margin: 0 auto;
  width: 70px;
  height: 70px;
  line-height: 70px;
  text-align: center;
  border-radius: 50%;
  background-color: #409EFF;
  color: #ffffff;
  font-size: 14px;
  font-weight: bold;
}
</style>
