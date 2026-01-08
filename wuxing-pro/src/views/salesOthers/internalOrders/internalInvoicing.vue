<!-- 内部销售订单-详情审核 -->
<template>
  <div class="container">
    <div class="padding-form">
      <h4 style="font-weight: bold;">本次开票信息</h4>
      <div class="mb-10 mt-10">
        <el-form
          ref="invoiceForm"
          :inline="true"
          :model="searchForm"
          :rules="rules"
          label-width="110px"
          class="demo-form-inline"
        >
          <div>
            <el-form-item label="购买方：">
              <el-input v-model="searchForm.buyerDeptName" disabled placeholder="请输入" class="form-input" />
            </el-form-item>
            <div class="form-line font-gray margin-form">
              <div class="mr-20 mb-10">结算金额 ：{{ financialSummary.orderNoDeliveryAmount }}元</div>
              <div class="mr-20 mb-10">收款金额 ：{{ financialSummary.deliveryNoSettledAmount }}元</div>
              <div class="mr-20 mb-10">应收款 ：<span style="color: #f30000;">{{ financialSummary.shouldReceiveAmount
              }}元</span></div>
              <div class="mr-20 mb-10">已开票 ：{{ financialSummary.invoicedAmount }}元</div>
              <div class="mr-20 mb-10">未开票 ：<span style="color: #f30000;">{{ financialSummary.unInvoicedAmount
              }}元</span></div>
              <div class="mr-20 mb-10">账期 ：{{ financialSummary.accountPeriod }}元</div>
              <div class="mr-20 mb-10">额度 ：{{ financialSummary.financingLimit }}元</div>
            </div>

            <div>
              <el-form-item label="发票抬头：" prop="invoiceTitle">
                <el-input v-model="searchForm.invoiceTitle" placeholder="请输入" class="form-input" />
              </el-form-item>
              <el-form-item label="税号：" prop="taxNumber">
                <el-input v-model="searchForm.taxNumber" placeholder="请输入" class="form-input" />
              </el-form-item>
              <el-form-item label="开户行：" prop="bankName">
                <el-input v-model="searchForm.bankName" placeholder="请输入" class="form-input" />
              </el-form-item>
              <el-form-item label="银行账户：" prop="bankAccount">
                <el-input v-model="searchForm.bankAccount" placeholder="请输入" class="form-input" />
              </el-form-item>
            </div>
          </div>
        </el-form>
      </div>
      <h4 style="font-weight: bold; margin-top:30px">发票票据</h4>
      <el-button type="primary" class="mt-10 mb-10 mr-30" @click="addItem">新增一项</el-button>
      <span style="color:#396cee">本次开票金额：{{ totalInvoiceAmount }}</span>
      <div class="form-table">
        <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
          <el-table-column prop="invoiceNo" label="发票号" align="center">
            <template slot-scope="scope">
              <el-input v-model="scope.row.invoiceNo" placeholder="请输入" />
            </template>
          </el-table-column>
          <el-table-column prop="invoiceAmount" label="发票金额" align="center">
            <template slot-scope="scope">
              <el-input v-model.number="scope.row.invoiceAmount" type="number" placeholder="请输入" />
            </template>
          </el-table-column>
          <el-table-column prop="invoiceAttachment" label="附件" align="center">
            <template slot-scope="scope">
              <div style="display: flex;">
                <div style="width: 38%;" />
                <single-upload v-model="scope.row.invoiceAttachment" style="text-align:center" />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="150" fixed="right">
            <template slot-scope="scope">
              <el-button type="danger" size="mini" style="color:#f56c6c" @click="handleDelete(scope.$index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="action-buttons">
        <el-button type="primary" @click="submitForm">确认开票</el-button>
        <el-button @click="cancel">取消</el-button>
      </div>
    </div>
  </div>
</template>
<script>
import { addInternalSalesInvoice } from '@/api/bus/salesInvoice'
import SingleUpload from '@/components/upload/index.vue'
export default {
  components: {
    SingleUpload
  },
  props: {
    info: {
      type: Object,
      default: () => { }
    },
    infoOther: {
      type: Object,
      default: () => { }
    }
  },
  data() {
    return {
      rules: {
        invoiceTitle: [
          { required: true, message: '请输入发票抬头', trigger: 'blur' }
          //  { min: 2, max: 100, message: '发票抬头长度在 2 到 100 个字符', trigger: 'blur' }
        ],
        taxNumber: [
          { required: true, message: '请输入税号', trigger: 'blur' }
          //  { pattern: /^[A-Z0-9]{15,20}$/, message: '请输入正确的税号格式', trigger: 'blur' }
        ],
        bankName: [
          { required: true, message: '请输入开户行', trigger: 'blur' }
          //  { min: 2, max: 50, message: '开户行长度在 2 到 50 个字符', trigger: 'blur' }
        ],
        bankAccount: [
          { required: true, message: '请输入银行账户', trigger: 'blur' }
          //  { pattern: /^[0-9]{16,19}$/, message: '银行账户应为16-19位数字', trigger: 'blur' }
        ]
      },
      financialSummary: {
        orderNoDeliveryAmount: 185000.00, // 结算金额
        deliveryNoSettledAmount: 152300.00, // 收款金额
        shouldReceiveAmount: 32700.00, // 应收款
        invoicedAmount: 120000.00, // 已开票
        unInvoicedAmount: 65000.00, // 未开票
        accountPeriod: 30, // 账期（天）
        financingLimit: 500000.00 // 额度
      },
      searchForm: {
        buyerDeptName: '', // 订单流水号/购买方
        invoiceTitle: '', // 发票抬头
        taxNumber: '', // 税号
        bankName: '', // 开户行
        bankAccount: '' // 银行账户
      },
      tableData: []
    }
  },
  computed: {
    totalInvoiceAmount() {
      return this.tableData.reduce((sum, row) => {
        const amount = Number(row.invoiceAmount) || 0
        return sum + amount
      }, 0).toFixed(2)
    }
  },
  created() {
    console.log(this.info, '=======基本信息333', this.infoOther)
    this.searchForm.buyerDeptName = this.info.buyerDeptName
    this.searchForm.invoiceTitle = this.infoOther.invoiceTitle
    this.searchForm.taxNumber = this.infoOther.taxNumber
    this.searchForm.bankName = this.infoOther.bankName
    this.searchForm.bankAccount = this.infoOther.bankAccount
  },
  methods: {
    submitForm() {
      this.$refs.invoiceForm.validate((valid) => {
        if (!valid) return

        if (this.tableData.length === 0) {
          this.$message.error('请添加发票信息')
          return
        }
        // 2. 再自己校验 tableData
        const validateTable = () => {
          for (let i = 0; i < this.tableData.length; i++) {
            const row = this.tableData[i]
            // 发票号
            if (!row.invoiceNo) {
              this.$message.error(`第 ${i + 1} 行发票号不能为空`)
              return false
            }
            // 发票金额
            if (!row.invoiceAmount || Number(row.invoiceAmount) <= 0) {
              this.$message.error(`第 ${i + 1} 行发票金额必须为大于 0 的数字`)
              return false
            }
            // 附件
            if (!row.invoiceAttachment) {
              this.$message.error(`第 ${i + 1} 行请上传附件`)
              return false
            }
          }
          return true
        }

        if (!validateTable()) return

        const params = {
          main: {
            invoiceTitle: this.searchForm.invoiceTitle, // 发票抬头
            taxNumber: this.searchForm.taxNumber, // 税号
            bankName: this.searchForm.bankName, // 开户行
            bankAccount: this.searchForm.bankAccount, // 银行账户
            mainId: this.info.id,
            id: this.infoOther.id
          }
        }
        params.details = this.tableData.map(item => ({
          invoiceNo: item.invoiceNo, // 发票号
          invoiceAmount: Number(item.invoiceAmount), // 发票金额
          invoiceAttachment: item.invoiceAttachment // 发票附件
        }))
        addInternalSalesInvoice(params).then((res) => {
          if (res.code === 200) {
            this.$modal.msgSuccess('提交成功')
            this.$emit('success')
          }
        }).catch((error) => {
          console.error('提交付款申请失败:', error)
          this.$modal.msgError('提交失败，请重试')
        })
      })
    },
    // 取消
    cancel() {
      this.$modal
        .confirm('确定要取消吗？')
        .then(() => {
          this.$emit('close')
        })
        .catch(() => { })
    },
    addItem() {
      // 新增发票项
      this.tableData.push({
        invoiceNo: '',
        invoiceAmount: '',
        invoiceAttachment: ''
      })
    },
    handleDelete(index) {
      console.log('index', index)
      this.tableData.splice(index, 1)
      this.$message.success('删除成功')
    },
    returnBack() {
      this.$router.push({ path: '/salesManagement/internalOrders' })
    }
  }
}
</script>
<style scoped>
.form-line {
  border-radius: 5px;
  padding: 10px 10px 0;
  background-color: #F3F3F3;
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
}

.font-gray {
  color: #909399;
}

.margin-form {
  margin: 0 5% 20px 2%;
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

.action-buttons .el-button {
  min-width: 100px;
  padding: 12px 24px;
}

.mr-30 {
  margin-right: 30px;
}
</style>
