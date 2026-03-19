<template>
  <el-dialog title="业务员滞纳金和扣款" :visible.sync="dialogVisible" width="900px" :before-close="handleClose" append-to-body>
    <el-form ref="form" :model="form" :rules="rules" label-width="100px">
      <!-- 第一行：本方公司、客户 -->
      <el-row>
        <el-col :span="12">
          <el-form-item label="本方公司:" prop="deptId" required>
            <el-select v-model="form.deptId" placeholder="请选择" style="width: 100%" :disabled="isType === 'check'">
              <el-option v-for="item in ourCompanyOptions" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="客户:" prop="companyId" required>
            <el-select v-model="form.companyId" placeholder="请选择" style="width: 100%" :disabled="isType === 'check'">
              <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 第三行：金额信息 -->
      <el-row class="amount-info">
        <el-col :span="6">
          <span class="amount-label">应收款:</span>
          <span class="amount-value red">200,000.00</span>
        </el-col>
        <el-col :span="6">
          <span class="amount-label">已收款:</span>
          <span class="amount-value">49,000.00</span>
        </el-col>
        <el-col :span="6">
          <span class="amount-label">已开票:</span>
          <span class="amount-value">49,000.00</span>
        </el-col>
        <el-col :span="6">
          <span class="amount-label">未开票:</span>
          <span class="amount-value">49,000.00</span>
        </el-col>
      </el-row>

      <!-- 第四行：业务员和部门 -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="业务员:" prop="salesmanId">
            <el-input
              v-if="isType === 'check'"
              v-model="isRowData.salesmanName"
              disabled
              placeholder="请输入"
              style="width: 100%"
            />
            <el-select
              v-else
              v-model="form.salesmanId"
              placeholder="请输入查询"
              clearable
              style="width: 100%"
              filterable
              :remote="true"
              :remote-method="remoteUser"
              :loading="loadingUser"
              @change="onChange($event)"
            >
              <el-option
                v-for="item in salesmanOptions"
                :key="item.userId"
                :label="item.nickName"
                :value="item.userId"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="部门:" prop="deptName">
            <el-input v-model="form.deptName" disabled placeholder="请输入部门" style="width: 100%" />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第五行：滞纳金总额 -->
      <el-row>
        <el-col :span="24">
          <el-form-item label="滞纳金总额:" prop="lateFee">
            <el-input
              v-model="form.lateFee"
              :disabled="isType === 'check'"
              placeholder="请输入"
              style="width: 100%"
              disabled
            />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第六行：备注 -->
      <el-row>
        <el-col :span="24">
          <el-form-item label="备注:" prop="remarks">
            <el-input
              v-model="form.remarks"
              :disabled="isType === 'check'"
              type="textarea"
              placeholder="请输入"
              :rows="3"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第七行：其他扣款 -->
      <el-row>
        <el-col :span="24">
          <el-form-item label="其他扣款:" prop="otherFee">
            <el-input v-model="form.otherFee" :disabled="isType === 'check'" placeholder="请输入" style="width: 100%" />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第八行：附件 -->
      <el-row>
        <el-col :span="24">
          <el-form-item label="附件:" prop="fileUrls">
            <div :class="{ 'disabled-upload': isType === 'check' }">
              <multiple-upload v-model="form.fileUrls" />
            </div>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-form-item>
          <!-- 滞纳金明细表格 -->
          <div class="detail-section">
            <h4>滞纳金明细</h4>
            <el-table show-summary :summary-method="getTableSummaries" :data="detailList" border style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
              <el-table-column prop="projectName" label="项目名称" align="center" />
              <el-table-column prop="salesOrderNo" label="销售订单编号" align="center" />
              <el-table-column prop="salesOrderTime" label="下单日期" align="center" />
              <el-table-column prop="empInterestRuleType" label="计息规则" align="center">
                <template slot-scope="{ row }">
                  <span v-if="row.empInterestRuleType === 1">按利率</span>
                  <span v-if="row.empInterestRuleType === 2">按日（单价）</span>
                </template>
              </el-table-column>
              <el-table-column prop="empInterestRate" label="利率" align="center" />
              <el-table-column prop="deductionAmount" label="滞纳金金额" align="center">
                <template slot-scope="{ row }">
                  <el-input
                    v-model="row.deductionAmount"
                    placeholder="请输入"
                    style="width: 100%"
                    @input="calculateTotalLateFee"
                  />
                </template>
              </el-table-column>
              <el-table-column label="操作" align="center" fixed="right">
                <template slot-scope="scope">
                  <el-button
                    type="text"
                    size="small"
                    style="color: #f56c6c"
                    @click="handleDelete(scope.$index)"
                  >删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-form-item>
      </el-row>
    </el-form>

    <div v-if="isType === 'add'" slot="footer" class="dialog-footer">
      <el-button type="primary" class="form-btn" @click="handleSubmit">提交</el-button>
      <el-button class="form-btn" @click="handleClose">取消</el-button>
    </div>
  </el-dialog>
</template>

<script>
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import { listCustomerAll, listOurCompanyAll, listSalesmanByName } from '@/api/bus/index.js'
import { listLateFeeDetail, addSalesmanLateFee, approveSalesmanLateFee } from '@/api/bus/salesmanLateFee.js'
import { listSalesmanLateFeeDetail } from '@/api/bus/salesmanLateFeeDetail.js'
export default {
  name: 'AddLatefeeDialog',
  components: {
    MultipleUpload
  },
  data() {
    return {
      dialogVisible: false,
      ourCompanyOptions: [],
      customerOptions: [],
      userOptions: [],
      deptOptions: [],
      form: {
        deptId: null,
        companyId: null,
        salesmanId: null,
        deptName: '',
        lateFee: null,
        remarks: '',
        otherFee: null,
        fileUrls: []
      },
      page: {
        pageNum: 1,
        pageSize: 100
      },
      loadingUser: false,
      rules: {
        deptId: [
          { required: true, message: '请选择本方公司', trigger: 'change' }
        ],
        companyId: [
          { required: true, message: '请选择客户', trigger: 'change' }
        ],
        salesmanId: [
          { required: true, message: '请选择业务员', trigger: 'change' }
        ],
        lateFee: [
          { required: true, message: '请输入滞纳金总额', trigger: 'blur' }
        ],
        otherFee: [
          { required: true, message: '请输入其他扣款', trigger: 'blur' }
        ]
      },
      detailList: [],
      salesmanOptions: [],
      isType: '',
      isRowData: {}
    }
  },
  created() {
    this.getOurCompanyOptions()
    this.getCustomerList()
    console.log(this.isCheck, '========isCheck')
  },
  methods: {
    // 计算滞纳金总额
    calculateTotalLateFee() {
      // 遍历明细列表，计算所有滞纳金金额的总和
      const total = this.detailList.reduce((sum, item) => {
        // 确保deductionAmount是数字
        const amount = parseFloat(item.deductionAmount) || 0
        return sum + amount
      }, 0)

      // 更新滞纳金总额
      this.form.lateFee = total
    },

    getInit(type, row) {
      console.log(type, row, '========type,row')
      this.isType = type
      this.isRowData = row
      if (type === 'check') {
        this.form = row
        this.getLatefeeDetail()
      } else {
        this.resetForm()
        // 初始化时计算一次滞纳金总额
        this.calculateTotalLateFee()
      }
      this.dialogVisible = true
    },
    // 获取本方公司选项
    getOurCompanyOptions() {
      listOurCompanyAll()
        .then((res) => {
          if (res.code === 200) {
            this.ourCompanyOptions = res.data.map((item) => ({
              label: item.deptName,
              value: item.deptId
            }))
          }
        })
        .catch((error) => {
          console.error('获取本方公司列表失败:', error)
          this.$message.error('获取本方公司列表失败')
        })
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code == 200) {
          this.customerOptions = res.rows
        }
      })
    },
    getLatefeeDetail() {
      if (this.isType === 'check') {
        const params = {
          lateFeeId: this.isRowData.id,
          pageNum: this.page.pageNum,
          pageSize: this.page.pageSize
        }
        listSalesmanLateFeeDetail(params).then(res => {
          console.log(res, '========查看滞纳金明细')
          if (res.code == 200) {
            this.detailList = res.data
            // 获取明细后重新计算滞纳金总额
            this.calculateTotalLateFee()
          }
        })
      } else { // 新增
        const params = {
          salesmanId: this.form.salesmanId,
          deptId: this.form.deptId,
          customerId: this.form.companyId
        }
        listLateFeeDetail(params).then(res => {
          console.log(res, '========新增滞纳金明细')
          if (res.code == 200) {
            this.detailList = res.data
            // 获取明细后重新计算滞纳金总额
            this.calculateTotalLateFee()
          }
        })
      }
    },
    remoteUser(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.salesmanOptions = []
        return
      }
      // 设置加载状态
      this.loadingUser = true
      // 调用项目库接口查询数据
      listSalesmanByName({
        userName: query
      }).then(res => {
        console.log(res, '========查询业务员结果')
        if (res.code == 200) {
          this.salesmanOptions = res.rows || []
        } else {
          this.salesmanOptions = []
        }
      }).catch(error => {
        this.salesmanOptions = []
      }).finally(() => {
        this.loadingUser = false
      })
    },
    onChange($event) {
      this.form.deptName = this.salesmanOptions.find(item => item.userId == $event).dept.deptName
      this.form.salesmanId = $event
      this.getLatefeeDetail()
    },
    handleDelete(index) {
      this.detailList.splice(index, 1)
      // 删除明细后重新计算滞纳金总额
      this.calculateTotalLateFee()
    },
    handleClose() {
      this.dialogVisible = false
      this.isType = ''
      this.isRowData = {}
      this.resetForm()
      this.$refs.form.resetFields()
    },
    handleSubmit() {
      if (!this.detailList.length) {
        this.$message.error('请添加滞纳金明细')
        return
      }
      this.$refs.form.validate((valid) => {
        if (valid) {
          const params = {
            details: this.detailList,
            lateFee: {
              deptId: this.form.deptId,
              companyId: this.form.companyId,
              salesmanId: this.form.salesmanId,
              lateFee: this.form.lateFee, // 明细滞纳金金额总和
              remarks: this.form.remarks,
              otherFee: this.form.otherFee,
              fileUrls: this.form.fileUrls ? this.form.fileUrls.join(',') : ''
            }
          }
          console.log(params, '========提交参数')
          addSalesmanLateFee(params).then(res => {
            // console.log(res, '========滞纳金明细')
            if (res.code == 200) {
              this.$message.success('提交成功')
              if (res.data) {
                this.getReview(res.data)
              }
              this.$emit('success')
              this.handleClose()
            }
          })
        }
      })
    },
    getReview(id) {
      approveSalesmanLateFee({}, id).then(res => {
        if (res.code == 200) {
          this.$message.success('已进入审批流程!')
          this.getList()
        }
      })
    },
    resetForm() {
      // this.$refs.form.resetFields();
      this.form = {
        deptId: null,
        companyId: null,
        salesmanId: null,
        deptName: '',
        lateFee: null,
        remarks: '',
        otherFee: null,
        fileUrls: []
      }
    }
  }
}
</script>

<style scoped>
.amount-info {
  /* width: 90%; */
  margin: 0 auto;
  background-color: #f5f5f5;
  padding: 15px;
  margin: 15px 0;
  border-radius: 4px;
}

.disabled-upload {
  pointer-events: none;
  opacity: 0.6;
}

.amount-label {
  font-weight: bold;
  margin-right: 8px;
}

.amount-value {
  font-weight: bold;
  font-size: 16px;
}

.amount-value.red {
  color: #f56c6c;
}

.detail-section {
  margin-top: 20px;
}

.detail-section h4 {
  margin-bottom: 10px;
  font-weight: bold;
}

.dialog-footer {
  text-align: center;
}

.el-upload__tip {
  color: #999;
  font-size: 12px;
  margin-top: 5px;
}

.el-form-item {
  margin-bottom: 18px;
}

.el-dialog__body {
  padding: 20px 25px;
}
</style>
