<template>
  <div class="container" style="padding-bottom:60px;">
    <div class="form-function">
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="本方公司" prop="deptId">
          <el-select
            v-model="form.deptId"
            placeholder="请选择"
            :disabled="isType === 'check'"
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
            :disabled="isType === 'check'"
            clearable
            style="width: 90%"
            @change="onChange($event)"
          >
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>

        <!-- 客户信息提示区域 -->
        <!-- v-if="form.companyId" -->
        <div v-if="isType === 'check'" style="display: flex; justify-content: right; width: 90%">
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
              <span class="info-value">{{ infoStatic.financingLimit || "0.00" }}元</span>
            </div>
          </div>
        </div>
        <el-form-item label="违约金总额" prop="totalPenaltyAmount">
          <el-input
            v-model="form.totalPenaltyAmount"
            :disabled="isType === 'check'"
            placeholder="请输入"
            style="width: 90%"
          />
        </el-form-item>
        <el-form-item label="备注" prop="remarks">
          <el-input
            v-model="form.remarks"
            type="textarea"
            :disabled="isType === 'check'"
            placeholder="请输入"
            :rows="3"
            style="width: 90%"
          />
        </el-form-item>
        <el-form-item label="其他扣款" prop="otherDeductionAmount">
          <el-input
            v-model="form.otherDeductionAmount"
            :disabled="isType === 'check'"
            placeholder="请输入"
            style="width: 90%"
          />
        </el-form-item>
        <el-form-item label="附件" prop="attachmentIds">
          <div :class="{ 'disabled-upload': isType === 'check' }">
            <multiple-upload v-model="form.attachmentIds" />
          </div>
        </el-form-item>
        <!-- 滞纳金明细表格 -->
        <h4 class="ml-20">滞纳金明细</h4>
        <div class="form-table">
          <el-table
            :data="lateFeeDetails"
            size="small"
            :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            @selection-change="handleDetailSelectionChange"
          >
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column label="序号" type="index" width="60" align="center" />
            <el-table-column label="项目名称" prop="projectName" align="center" min-width="120" />
            <el-table-column label="销售订单编号" prop="salesOrderNo" align="center" min-width="140" />
            <el-table-column label="下单日期" prop="salesOrderTime" align="center" width="120" />
            <el-table-column label="计息规则" prop="interestRuleType" align="center" min-width="120">
              <template slot-scope="scope">
                <!-- 1-按年 2-按月 3-按日(利率) 4-按日(单价) -->
                <span v-if="scope.row.interestRuleType === '1'">按利率</span>
                <span v-if="scope.row.interestRuleType === '2'">按日（单价）</span>
              </template>
            </el-table-column>
            <el-table-column label="利率" prop="interestRate" align="center" width="100" />
            <el-table-column label="违约金金额" prop="deductionAmount" align="center" min-width="120">
              <template slot-scope="scope">
                <el-input v-model="scope.row.deductionAmount" placeholder="请输入金额" size="small" />
              </template>
            </el-table-column>
            <el-table-column label="操作" align="center" width="80" fixed="right">
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-delete"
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
import { getCustomerLateFee } from '@/api/bus/customerLateFee.js'
import { listCustomerAll, listOurCompanyAll } from '@/api/bus/index.js'
import { getCustomerFinanceStatus, getCustomer } from '@/api/bus/customer.js'
export default {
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
  created() {
    this.getBasic()
    this.getDetailInfo(this.customerId)
    this.getCustomerList()
    this.getOurCompanyOptions()
  },
  methods: {
    // 滞纳金基础信息
    getBasic() {
      getCustomerLateFee(this.queryId).then(res => {
        console.log(res, '========滞纳金基本信息')
        if (res.code === 200) {
          this.basicInfo = res.data || {}
        //    if (row.attachmentIds) {
        //   this.form.attachmentIds = row.attachmentIds.split(',')
        // }
        // this.form.deptId = row.deptId
        // this.form.companyId = row.companyId
        // this.form.totalPenaltyAmount = row.totalPenaltyAmount
        // this.form.remarks = row.remarks
        // this.form.otherDeductionAmount = row.otherDeductionAmount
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
</style>
