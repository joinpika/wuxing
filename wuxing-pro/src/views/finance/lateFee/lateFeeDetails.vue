<template>
  <div class="container" style="padding-bottom:60px;">
    <div class="form-function">
      <el-form ref="form" :model="form" label-width="100px">
        <el-form-item label="本方公司" prop="deptId">
          <el-select
            v-model="form.deptId"
            placeholder="请选择"
            disabled
            clearable
            style="width: 90%"
          >
            <el-option
              v-for="item in ourCompanyOptions"
              :key="item.deptId"
              :label="item.deptName"
              :value="item.deptId"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="客户" prop="companyId">
          <el-select
            v-model="form.companyId"
            placeholder="请选择"
            disabled
            clearable
            style="width: 90%"
            @change="onChange($event)"
          >
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>

        <!-- 客户信息提示区域 -->
        <!-- v-if="form.companyId" -->
        <div style="display: flex; justify-content: right; width: 90%">
          <div class="customer-info-panel">
            <div class="info-row">
              <span class="info-label">已下单未发货：</span>
              <span class="info-value">{{ infoStatic.orderNoDeliveryAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">已发货未结算：</span>
              <span class="info-value">{{ infoStatic.deliveryNoSettledAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">已结算：</span>
              <span class="info-value">{{ infoStatic.settledAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">账期：</span>
              <span class="info-value">{{ infoStatic.accountPeriod || "0" }}天</span>
            </div>
            <div class="info-row">
              <span class="info-label">已开票：</span>
              <span class="info-value">{{ infoStatic.invoicedAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">未开票：</span>
              <span class="info-value">{{ infoStatic.unInvoicedAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">已收款：</span>
              <span class="info-value">{{ infoStatic.receivedAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">应收款：</span>
              <span class="info-value">{{ infoStatic.shouldReceiveAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">额度：</span>
              <span class="info-value">{{ infoStatic.financingLimit || "0.00" }} 万元</span>
            </div>
          </div>
        </div>
        <el-form-item label="违约金总额" prop="totalPenaltyAmount">
          <el-input
            v-model="form.totalPenaltyAmount"
            disabled
            placeholder="请输入"
            style="width: 90%"
          />
        </el-form-item>
        <el-form-item label="备注" prop="remarks">
          <el-input
            v-model="form.remarks"
            type="textarea"
            disabled
            placeholder="请输入"
            :rows="3"
            style="width: 90%"
          />
        </el-form-item>
        <el-form-item label="其他扣款" prop="otherDeductionAmount">
          <el-input
            v-model="form.otherDeductionAmount"
            disabled
            placeholder="请输入"
            style="width: 90%"
          />
        </el-form-item>
        <el-form-item label="附件" prop="attachmentIds">
          <div :class="{ 'disabled-upload': true }">
            <multiple-upload v-model="form.attachmentIds" />
          </div>
        </el-form-item>
        <!-- 滞纳金明细表格 -->
        <h4 class="ml-20">滞纳金明细</h4>
        <div class="form-table">
          <el-table
            ref="mainTable"
            :data="lateFeeDetails"
            size="small"
            show-summary :summary-method="getTableSummaries"
            :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            border
          >
            <el-table-column label="序号" type="index" width="60" align="center" />
            <el-table-column label="项目名称" prop="projectName" align="center" />
            <el-table-column label="销售订单编号" prop="salesOrderNo" align="center" />
            <el-table-column label="下单日期" prop="salesOrderTime" align="center" />
            <el-table-column label="计息规则" prop="interestRuleType" align="center">
              <template slot-scope="scope">
                <!-- 1-按年 2-按月 3-按日(利率) 4-按日(单价) -->
                <span v-if="scope.row.interestRuleType === '1'">按利率</span>
                <span v-if="scope.row.interestRuleType === '2'">按日（单价）</span>
              </template>
            </el-table-column>
            <el-table-column label="利率" prop="interestRate" align="center" />
            <el-table-column label="违约金金额" prop="deductionAmount" align="center">
              <template slot-scope="scope">
                <el-input v-model="scope.row.deductionAmount" placeholder="请输入金额" size="small" />
              </template>
            </el-table-column>
            <el-table-column label="操作" align="center" fixed="right">
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-delete"
                  style="color: #f56c6c;"
                  @click="handleDeleteDetail(scope.$index)"
                >删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        <!-- 添加明细按钮 -->
        <!-- <div style="margin-top: 10px; text-align: center">
              <el-button type="primary" size="small" icon="el-icon-plus" @click="handleAddDetail">添加明细</el-button>
            </div> -->
        </div>
      </el-form>
    </div>
  </div>
</template>
<script>
import { listCustomerFeeDetail } from '@/api/bus/customerLateFee.js'
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import { getCustomerLateFee } from '@/api/bus/customerLateFee.js'
import { listCustomerAll, listOurCompanyAll } from '@/api/bus/index.js'
import { getCustomerFinanceStatus, getCustomer } from '@/api/bus/customer.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  mixins: [useColumnAutoWidth],
  components: {
    MultipleUpload
  },
  data() {
    return {
      basicInfo: {},
      queryId: Number(this.$route.query.id) || null,
      customerId: Number(this.$route.query.customerId) || null,
      // 表单参数
      form: {},
      // 滞纳金明细数据
      lateFeeDetails: [],
      // 选中的明细ID
      // 客户选项
      customerOptions: [],
      // 本方公司选项
      ourCompanyOptions: [],
      detailIds: [],
      isType: '',
      isRowData: {},
      direction: 'rtl',
      infoStatic: {}
    }
  },
  watch: {
    lateFeeDetails: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getBasic()
    this.getDetailInfo(this.customerId)
    this.getCustomerList()
    this.getOurCompanyOptions()
    this.getLatefeeDetail()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    // 查询客户滞纳金明细
    getLatefeeDetail() {
      const params = {
        deptId: this.deptId,
        companyId: this.customerId
      }
      listCustomerFeeDetail(params).then(res => {
        console.log(res, '========客户滞纳金明细')
        if (res.code === 200) {
          this.lateFeeDetails = res.data
          this.autoFitColumns('mainTable')
        }
      })
    },
    // 滞纳金基础信息
    getBasic() {
      getCustomerLateFee(this.queryId).then(res => {
        console.log(res, '========滞纳金基本信息')
        if (res.code === 200) {
          this.basicInfo = res.data || {}
          if (res.data.attachmentIds) {
            this.form.attachmentIds = res.data.attachmentIds.split(',')
          }
          this.form.deptId = res.data.deptId
          this.form.companyId = res.data.companyId
          this.form.totalPenaltyAmount = res.data.totalPenaltyAmount
          this.form.remarks = res.data.remarks
          this.form.otherDeductionAmount = res.data.otherDeductionAmount
          this.autoFitColumns('mainTable')
        }
      })
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code === 200) {
          this.customerOptions = res.rows
        }
      })
    },
    getOurCompanyOptions() {
      listOurCompanyAll()
        .then((res) => {
          if (res.code === 200) {
            this.ourCompanyOptions = res.data
          }
        })
        .catch((error) => {
          console.error('获取本方公司列表失败:', error)
          this.$message.error('获取本方公司列表失败')
        })
    },
    getDetailInfo(id) {
      getCustomerFinanceStatus(id).then(res => {
        console.log(res, '========查看信息')
        if (res.code === 200) {
          this.infoStatic = res.data || {}
        }
      })
    }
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
.disabled-upload {
  pointer-events: none;
  opacity: 0.6;
}
.customer-info-panel {
  background-color: #f0f0f0;
  border-radius: 4px;
  padding: 15px;
  margin-bottom: 20px;
  border: 1px solid #e0e0e0;
  width: 90%;
  box-sizing: border-box;

  .info-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
    font-size: 14px;

    &:last-child {
      margin-bottom: 0;
    }

    .info-label {
      color: #333;
      font-weight: 500;
    }

    .info-value {
      color: #666;
    }
  }
}
</style>
