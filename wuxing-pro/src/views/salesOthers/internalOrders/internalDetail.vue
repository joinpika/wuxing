<!-- 内部销售订单-详情审核 -->
<template>
  <div class="container">
    <div class="padding-form">
      <h3 style="font-weight: bold;">订单基础信息</h3>
      <div class="mb-10 mt-10">
        <el-row>
          <el-col :span="6">
            内部订单编号：{{ basicInfo.orderNo || '' }}
          </el-col>
          <el-col :span="6">
            创建时间：{{ basicInfo.createTime || '' }}
          </el-col>
          <el-col :span="6">
            创建人：{{ basicInfo.createByName || '' }}
          </el-col>
          <el-col :span="6">
            审核状态：{{ statusType(basicInfo.auditStatus) }}
          </el-col>
        </el-row>
      </div>
      <div class="mb-10 mt-10">
        <el-row>
          <el-col :span="6">
            销售方：{{ basicInfo.salesDeptName || '--' }}
          </el-col>
          <el-col :span="6">
            购买方：{{ basicInfo.buyerDeptName || '--' }}
          </el-col>
        </el-row>
      </div>
      <h3 style="font-weight: bold; margin-top:30px">产品基础信息</h3>
      <el-button type="primary" class="mt-10 mb-10 form-btn" @click="isEdit = !isEdit">编辑</el-button>
      <div class="form-table">
        <el-table :data="tableData" style="width: 100%" show-summary :summary-method="getTableSummaries"
          :header-cell-style="{ backgroundColor: '#f5f7fa' }">
          <el-table-column type="index" label="序号" align="center" width="50" />
          <!-- <el-table-column prop="productType" label="品种" align="center" width="100" /> -->
          <el-table-column prop="material" label="库存材质" align="center" width="100" />
          <el-table-column prop="specification" label="规格" align="center" width="100" />
          <el-table-column prop="length" label="米数" align="center" width="100" />
          <el-table-column prop="steelMillName" label="钢厂" align="center" width="100" />
          <el-table-column prop="warehouseName" label="仓库" align="center" width="140" />
          <el-table-column prop="pieceWeight" label="件重" align="center" width="100" />
          <el-table-column prop="pieceCount" label="结算件数" align="center" width="120" />
          <el-table-column prop="totalWeight" label="结算重量" align="center" width="120" />
          <el-table-column prop="salesPrice" label="销售单价/元" align="center" width="120">
            <template slot-scope="scope">
              <span v-if="!isEdit">{{ scope.row.salesPrice }}</span>
              <el-input v-else v-model="scope.row.salesPrice" placeholder="请输入"
                @input="calculateTotalPrice(scope.row)" />
            </template>
          </el-table-column>
          <el-table-column prop="totalPrice" label="总价/元" align="center" width="120" />
          <el-table-column prop="settleNo" label="结算单号" align="center" width="200" :show-overflow-tooltip="true" />
          <el-table-column prop="settleTime" label="结算时间" align="center" fixed="right" width="180" />
        </el-table>
      </div>
      <div class="action-buttons">
        <el-button type="primary" @click="onSubmit">保存</el-button>
        <el-button @click="returnBack">返回</el-button>
      </div>
    </div>

    <div class="form-submit"
      v-if="JSON.parse(rowData).auditStatus == 1 && isFinish && checkPermission()">
      <el-button type="primary" icon="el-icon-document-checked" class="form-btn" mini
        @click="onReview('approve')">通过</el-button>
      <el-button type="danger" icon="el-icon-document-delete" class="form-btn" mini
        @click="onReview('reject')">拒绝</el-button>
    </div>
  </div>
</template>
<script>
import { listInternalSalesOrderItem, updateInternalSalesOrderItem, getInternalSalesOrderInternal } from '@/api/bus/salesInvoice'
import { flowRecord } from '@/api/flowable/finished'
import { passTask, rejectTask } from '@/api/bus/index.js'
export default {
  data() {
    return {
      isEdit: false,
      basicInfo: {},
      tableData: [],
      queryId: Number(this.$route.query.id) || null,
      rowData: this.$route.query.row || {},
      infoData: {
        processInstanceId: '',
        id: null,
      },
      flowRecordList: [],
      userId: JSON.parse(localStorage.getItem('userInfo'))?.userId || null,
      isFinish: false,
    }
  },
  created() {
    this.infoData.processInstanceId = JSON.parse(this.rowData)?.processInstanceId || ''
    this.infoData.id = JSON.parse(this.rowData)?.id || null
    this.getFlowRecordList(this.infoData.processInstanceId)
    console.log(JSON.parse(this.$route.query.row), '=====1111',)
    this.getMainInfo()
    this.getList()
  },
  methods: {
    getMainInfo() {
      getInternalSalesOrderInternal({}, this.queryId).then(res => {
        console.log(res, '=======基础信息')
        if (res.code === 200) {
          this.basicInfo = res.data || {}
        }
      })
    },
    getList() {
      listInternalSalesOrderItem({
        mainOrderId: this.queryId
      }).then(res => {
        console.log(res, '=======主表')
        if (res.code === 200) {
          this.tableData = res.rows || []
          // 初始化时计算每行的总价
          this.tableData.forEach(row => {
            this.calculateTotalPrice(row)
          })
        }
      })
    },
    calculateTotalPrice(row) {
      // 计算总价 = 结算重量 * 销售单价
      if (row.totalWeight && row.salesPrice) {
        row.totalPrice = (parseFloat(row.totalWeight) * parseFloat(row.salesPrice)).toFixed(2)
      } else {
        row.totalPrice = 0
      }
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
      // if (!this.isRowData.processInstanceId || !this.flowRecordList.length || !this.flowRecordList[0].taskId) {
      //     this.$message.error('审批信息不完整，无法进行审批操作');
      //     return;
      // }
      const approvalType = type === 'approve' ? '通过' : '拒绝'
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
            this.$router.push('/index')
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
            this.$router.push('/index')
          } else {
            this.$message.error(res.msg || '驳回操作失败')
          }
        })
        .catch(error => {
          console.error('审批驳回失败:', error)
          this.$message.error('网络错误，请稍后重试')
        })
    },
    statusType(status) {
      switch (status) {
        case 0:
          return '待审核'
        case 1:
          return '审核通过'
        case 2:
          return '审核驳回'
        case 3:
          return '作废'
        default:
          return '--'
      }
    },
    // 编辑并进入审核
    onSubmit() {
      let params = []
      this.tableData.map(item => {
        params.push({
          id: item.id,
          salesPrice: Number(item.salesPrice),
          totalPrice: Number(item.totalPrice), // 提交时也包含更新后的总价
        })
      })
      updateInternalSalesOrderItem(params).then(res => {
        console.log(res, '=======修改')
        if (res.code === 200) {
          this.$message.success('修改成功!')
          this.$router.push({ path: '/salesManagement/internalOrders' })
        }
      })
    },
    returnBack() {
      this.$router.push({ path: '/salesManagement/internalOrders' })
    }
  }
}
</script>
<style scoped>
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
</style>
