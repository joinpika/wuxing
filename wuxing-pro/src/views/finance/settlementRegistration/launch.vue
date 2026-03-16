<template>
  <div class="container">
    <div class="form-function">
      <!-- 基础信息 -->
      <el-form ref="basicForm" :model="basicForm" size="small" :rules="rules" :inline="true" label-width="120px">
        <div class="basic-info-section">
          <h3 class="section-title">基础信息</h3>
          <el-form-item label="物流主体公司:" prop="logisticsCompanyId">
            <el-select v-model="basicForm.logisticsCompanyId" placeholder="请选择" class="form-input" filterable clearable>
              <el-option v-for="item in logisticsOptions" :key="item.id" :label="item.companyName" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="发货时间:">
            <el-date-picker
              v-model="dateRangeTime"
              class="form-input"
              value-format="yyyy-MM-dd HH:mm:ss"
              type="datetimerange"
              range-separator="-"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              :default-time="['00:00:00', '23:59:59']"
            />
          </el-form-item>
          <el-form-item label=" ">
            <el-button type="primary" size="mini" icon="el-icon-search" @click="getList">查询</el-button>
            <el-button size="mini" icon="el-icon-refresh" @click="handleReset">重置</el-button>
          </el-form-item>
          <h3 class="section-title">本次物流结算明细</h3>
          <el-form-item label="上传附件:" prop="attachmentIds">
            <single-upload v-model="basicForm.attachmentIds" />
          </el-form-item>
          <el-form-item label="备注:" class="remark-item">
            <el-input v-model="basicForm.remark" placeholder="请输入" size="small" style="width: 200%" />
          </el-form-item>
        </div>
      </el-form>
    </div>

    <!-- 本次物流费结算明细 -->
    <div class="form-table">
      <el-table
        ref="mainTable"
        v-loading="loading"
        :data="tableData"
        style="width: 100%"
        class="settlement-detail-table"
        show-summary
        :summary-method="getTableSummaries"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        border
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="客户名称" align="center" prop="companyName" />
        <el-table-column label="本方公司" align="center" prop="deptName" />
        <el-table-column label="项目名称" align="center" prop="projectName" />
        <el-table-column label="物流结算状态" align="center" prop="settleStatus">
          <template slot-scope="scope">
            <!-- 1-待结算 2-已结算 3 结算中 -->
            <el-tag v-if="scope.row.settleStatus === 1" type="warning">待结算</el-tag>
            <el-tag v-else-if="scope.row.settleStatus === 2" type="success">已结算</el-tag>
            <el-tag v-else-if="scope.row.settleStatus === 3" type="info">结算中</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="结算件数" align="center" prop="settleQuantity">
          <template slot-scope="scope">
            <el-input v-model="scope.row.settleQuantity" placeholder="请输入" size="small" />
          </template>
        </el-table-column>
        <el-table-column label="结算重量/T" align="center" prop="settleWeight">
          <template slot-scope="scope">
            <el-input v-model="scope.row.settleWeight" placeholder="请输入" size="small" />
          </template>
        </el-table-column>
        <el-table-column label="运费单价" align="center" prop="freightUnitPrice">
          <template slot-scope="scope">
            <el-input v-model="scope.row.freightUnitPrice" placeholder="请输入" size="small" />
          </template>
        </el-table-column>
        <el-table-column label="运费总金额" align="center" prop="totalFreightAmount" />
        <el-table-column label="发货时间" align="center" prop="deliveryDate" />
        <el-table-column label="发货单编号" align="center" prop="deliveryNo" />
        <el-table-column label="销售订单编号" align="center" prop="salesOrderNo" />
        <el-table-column label="结算单号" align="center" prop="settleNo" />
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button size="mini" type="text" class="detail-link" @click="handleViewDetail(scope.row)">查看明细</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <!-- 底部操作区域 -->
    <div class="form-submit">
      <el-button class="form-btn" @click="handleBack">返回</el-button>
      <el-button type="primary" class="form-btn" @click="handleSubmit">提交</el-button>
    </div>
  </div>
</template>
<script>
import SingleUpload from '@/components/upload/index.vue'
import { listBusLogisticsCompany, approvalFeeSettle } from '@/api/bus/busLogisticsCompany.js'
import { addFinanceLogisticsFeeSettle, unregisteredList } from '@/api/bus/financeLogisticsFeeSettle.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  name: 'SettlementLaunch',
  mixins: [useColumnAutoWidth],
  components: {
    SingleUpload
  },
  data() {
    return {
      // 遮罩层
      // loading: true,
      loading: false,
      // 基础表单
      basicForm: {
        logisticsCompanyId: null,
        beginTime: '',
        endTime: ''
      },
      // 时间范围选择器
      dateRangeTime: [],
      // 备注文本
      remarkText: '',
      // 结算明细表格数据
      tableData: [],
      // 选中的数据
      selectList: [],
      // 详情数据
      // detailData: {},
      // 上传表单
      uploadForm: {
        remark: ''
      },
      logisticsOptions: [],
      rules: {
        logisticsCompanyId: [
          { required: true, message: '请选择物流公司', trigger: 'change' }
        ]
      }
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
  created() {
    this.getLogistics()
    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    handleRowClick(row, column, cell, event) {
      this.$refs.ownTable.toggleRowSelection(row)
    },
    getList() {
      const params = {
        logisticsCompanyId: this.basicForm.logisticsCompanyId,
        beginTime: this.dateRangeTime[0] ? this.dateRangeTime[0] : '',
        endTime: this.dateRangeTime[1] ? this.dateRangeTime[1] : ''
      }
      unregisteredList(params).then(res => {
        console.log(res, '======res未结算列表')
        if (res.code == 200) {
          this.tableData = res.data || []
          this.autoFitColumns('mainTable')
        }
      })
    },
    getLogistics() {
      listBusLogisticsCompany().then(res => {
        console.log(res, '======res物流公司')
        if (res.code == 200) {
          this.logisticsOptions = res.rows
        }
      })
    },
    handleReset() {
      this.$refs.basicForm.resetFields()
      this.dateRangeTime = []
      this.getList()
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.selectList = selection
    },
    // 提交按钮操作
    handleSubmit() {
      this.$refs.basicForm.validate((valid) => {
        if (valid) {
          if (this.selectList.length == 0) {
            this.$message.warning('请至少选择一条本次物流结算明细数据！')
            return
          }
          const params = {
            main: {
              logisticsCompanyId: this.basicForm.logisticsCompanyId,
              // startTime: this.dateRangeTime[0] ? this.dateRangeTime[0] : '',
              // endTime: this.dateRangeTime[1] ? this.dateRangeTime[1] : '',
              attachmentIds: this.basicForm.attachmentIds,
              remark: this.basicForm.remark
            }
          }
          params.details = this.selectList.map(item => ({
            logisticsFeeId: item.id,
            salesSettleDetailId: item.settleDetailId,
            quantity: item.settleQuantity,
            weight: item.settleWeight,
            freightUnitPrice: item.freightUnitPrice,
            freightAmount: item.totalFreightAmount,
            logisticsFeeSettleId: item.settleId
          }))
          addFinanceLogisticsFeeSettle(params).then(res => {
            console.log(res, '======res提交物流结算明细')
            if (res.code == 200) {
              this.$message.success('提交成功')
              if (res.data) {
                this.getReview(res.data)
              }
              this.$router.push({
                path: '/finance/finance/settlementRegistration/index'
              })
            }
          })
        }
      })
    },
    getReview(id) {
      approvalFeeSettle({}, id).then(res => {
        if (res.code == 200) {
          this.$message.success('已进入审批流程!')
        }
      })
    },
    /** 查看明细按钮操作 */
    handleViewDetail(row) {
      // this.detailData = { ...row };
      // this.detailVisible = true;
      this.$router.push({ path: '/finance/finance/LSDetails/details' })
    },
    handleBack() {
      this.$router.go(-1)
    },
    /** 自定义合计行 */
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = ''
          return
        }
        if (index === 1) {
          sums[index] = ''
          return
        }
        if (index === 2) {
          sums[index] = ''
          return
        }
        if (index === 3) {
          sums[index] = ''
          return
        }
        if (index === 5) {
          // 结算件数列
          const values = data.map(item => Number(item.settlementQuantity) || 0)
          sums[index] = values.reduce((prev, curr) => prev + curr, 0)
          return
        }
        if (index === 6) {
          // 结算重量列
          const values = data.map(item => Number(item.settlementWeight) || 0)
          sums[index] = values.reduce((prev, curr) => prev + curr, 0).toFixed(2)
          return
        }
        if (index === 8) {
          // 运费总金额列
          const values = data.map(item => Number(item.totalFreightAmount) || 0)
          sums[index] = values.reduce((prev, curr) => prev + curr, 0).toFixed(2)
          return
        }
        sums[index] = ''
      })
      return sums
    }
  }
}
</script>

<style scoped>
.basic-info-section,
.settlement-detail-section {
  margin-bottom: 30px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 15px;
  padding-bottom: 8px;
}

.operation-row {
  margin-bottom: 15px;
  padding: 10px;
  /* background-color: #f8f9fa; */
  border-radius: 4px;
}

.operation-label {
  font-weight: bold;
  margin-right: 10px;
}

.settlement-detail-table {
  font-size: 12px;
}

.settlement-detail-table .el-table__cell {
  padding: 6px 0;
}

.summary-row {
  margin-top: 10px;
  padding: 10px;
  background-color: #f0f9ff;
  border: 1px solid #b3d8ff;
  border-radius: 4px;
}

.summary-label {
  font-weight: bold;
  color: #333;
}

.summary-value.blue {
  color: #409eff;
  font-weight: bold;
}

.summary-action.red {
  color: #f56c6c;
  font-weight: bold;
  cursor: pointer;
}

.summary-action.red:hover {
  color: #f78989;
}

.detail-link {
  color: #409eff;
  text-decoration: none;
}

.detail-link:hover {
  color: #66b1ff;
}

.el-form-item {
  margin-bottom: 15px;
}

.dialog-footer {
  text-align: center;
  margin-top: 30px;
}

.el-descriptions {
  margin-top: 20px;
}

.el-upload__tip {
  color: #999;
  font-size: 12px;
  margin-top: 5px;
}

.form-input {
  width: 220px;
}
</style>
