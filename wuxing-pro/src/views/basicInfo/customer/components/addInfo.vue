<template>
  <div>
    <!-- 编辑/新增对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="60%" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" label-width="100px" :rules="formRules">
        <el-row>
          <el-col :span="11">
            <el-form-item label="客户编码：" prop="customerCode">
              <!-- :disabled="isType === 'edit'" -->
              <el-input v-model="formData.customerCode" disabled placeholder="请输入" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="11">
            <el-form-item label="客户名称：" prop="customerName">
              <el-input v-model="formData.customerName" placeholder="请输入" style="width:100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="22">
            <el-form-item label="详细地址：" prop="detailedAddress">
              <el-input v-model="formData.detailedAddress" placeholder="请输入" style="width:100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="11">
            <el-form-item label="委托代表：" prop="clientPersion">
              <el-input v-model="formData.clientPersion" placeholder="请输入" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="11">
            <el-form-item label="委托代表电话：" prop="clientPhone">
              <el-input v-model="formData.clientPhone" placeholder="请输入" style="width:100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="11">
            <el-form-item label="发票抬头：" prop="invoiceTitle">
              <el-input v-model="formData.invoiceTitle" placeholder="请输入" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="11">
            <el-form-item label="税号：" prop="taxNumber">
              <el-input v-model="formData.taxNumber" placeholder="请输入" style="width:100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="11">
            <el-form-item label="开户行：" prop="openingBank">
              <el-input v-model="formData.openingBank" placeholder="请输入" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="11">
            <el-form-item label="开户账号：" prop="bankAccount">
              <el-input v-model="formData.bankAccount" placeholder="请输入" style="width:100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="22">
            <el-form-item label="行号" prop="lineNumber">
              <el-input v-model="formData.lineNumber" placeholder="请输入" style="width:100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="11">
            <el-form-item label="开户地址：" prop="bankAddress">
              <el-input v-model="formData.bankAddress" placeholder="请输入" style="width:100%" />
            </el-form-item>
</el-col>
          <el-col :span="11">
            <el-form-item label="账期：" prop="accountPeriod">
              <el-input v-model="formData.accountPeriod" placeholder="请输入" type="number" style="width:100%">
                <template slot="append">天</template>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="11">
            <el-form-item label="垫资额度：" prop="financingLimit">
              <el-input v-model="formData.financingLimit" placeholder="请输入" style="width:100%">
                <template slot="append">万</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="11">
            <el-form-item label="开票备注：" prop="invoiceNotes">
              <el-input v-model="formData.invoiceNotes" placeholder="请输入" style="width:100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <div class="form-font">客户计息规则</div>
          <el-col :span="11">
            <el-form-item label="计息规则：" prop="interestRuleType">
              <el-select v-model="formData.interestRuleType" filterable clearable placeholder="请选择" style="width:100%"
                @change="handleInterestRuleChange">
                <el-option v-for="item in optionsInterest" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="11">
            <el-form-item :label="formData.interestRuleType !== 4 ? '利率：' : '每日扣费：'" prop="interestRate">
              <el-input v-if="formData.interestRuleType !== 4" v-model="formData.interestRate" placeholder="请输入"
                style="width:100%">
                <template slot="append">%</template>
              </el-input>
              <el-input v-else v-model="formData.interestRate" placeholder="请输入" style="width:100%">
                <template slot="append">元/吨/天</template>
              </el-input>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="11">
            <div class="form-font">业务员计息规则</div>
            <el-form-item label="计息规则：" prop="empInterestRuleType">
              <el-select v-model="formData.empInterestRuleType" filterable clearable placeholder="请选择"
                style="width:100%" @change="handleEmpInterestRuleChange">
                <el-option v-for="item in optionsSalesperson" :key="item.value" :label="item.label"
                  :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col> -->
        </el-row>
        <!-- <el-col :span="11">
            <el-form-item :label="formData.empInterestRuleType === 1 ? '利率：' : '每日扣费：'" prop="empInterestRate">
              <el-input v-if="formData.empInterestRuleType === 1" v-model="formData.empInterestRate" placeholder="请输入"
                style="width:100%">
                <template slot="append">%</template>
              </el-input>
              <el-input v-else v-model="formData.empInterestRate" placeholder="请输入" style="width:100%">
                <template slot="append">元/吨/天</template>
              </el-input>
            </el-form-item>
          </el-col> -->
        <el-row>
          <el-col :span="24">
            <div class="form-font">发货要求</div>
            <el-button type="primary" size="small" icon="el-icon-plus" mini plain @click="onAdd">新增一项</el-button>
          </el-col>
        </el-row>
        <el-table v-loading="loading" :data="formData.shipData" style="width: 100%;margin-top:10px;"
          :header-cell-style="{ backgroundColor: '#f5f7fa' }">
          <el-table-column prop="shippingAddress" label="地址">
            <template slot-scope="scope">
              <el-input v-model="scope.row.shippingAddress" placeholder="请输入" />
            </template>
          </el-table-column>
          <el-table-column prop="projectId" label="项目名称">
            <template slot-scope="scope">
              <!-- <el-input v-model="scope.row.projectName" v-if="isType === 'edit' && !scope.row.editingProject" style="width: 100%"
                @click="scope.row.editingProject = true" @input="onEditInput(scope.row)"></el-input> -->
              <el-select v-model="scope.row.projectId" placeholder="请输入" style="width: 220px" clearable filterable>
                <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id"
                  style="width:220px" />
              </el-select>
              <!-- <el-select v-model="scope.row.projectId" placeholder="请输入查询" style="width: 100%" v-else clearable
                filterable :remote="true" :remote-method="remoteMethod" :loading="loading"
                @change="onProjectChange(scope.row)" @visible-change="onProjectVisibleChange(scope.row, $event)">
                <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
              </el-select> -->
            </template>
          </el-table-column>
          <el-table-column prop="shippingRequirements" label="发货要求">
            <template slot-scope="scope">
              <el-input v-model="scope.row.shippingRequirements" placeholder="请输入" />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100" fixed="right">
            <template slot-scope="scope">
              <el-button size="mini" type="text" style="color: #f56c6c;"
                @click="handleDeleteForm(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer" style="text-align: center;">
        <el-button class="form-btn" @click="handleClose">取消</el-button>
        <el-button type="primary" class="form-btn" @click="submitForm">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { addCustomer, updateCustomer } from '@/api/bus/customer.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listProjectAll } from '@/api/bus/index.js'
import { listCustomerShippingRequirement, delCustomerShippingRequirement } from '@/api/bus/customerShippingRequirement.js'
export default {
  data() {
    return {
      dialogVisible: false,
      formData: {
        customerCode: '',
        customerName: '',
        clientPersion: '',
        clientPhone: '',
        lineNumber: '',
        detailedAddress: '',
        invoiceTitle: '',
        taxNumber: '',
        openingBank: '',
        bankAccount: '',
        bankAddress: '',
        accountPeriod: null,
        financingLimit: null,
        invoiceNotes: '',
        interestRuleType: null,
        empInterestRuleType: null,
        interestRate: null,
        empInterestRate: null,
        shipData: []
      },
      optionsInterest: [
        { value: 0, label: '不计算利息' },
        { value: 1, label: '按年' },
        { value: 2, label: '按月' },
        { value: 3, label: '按日（利率）' },
        { value: 4, label: '按日（单价）' }
      ],
      optionsSalesperson: [
        { value: 0, label: '不计算利息' },
        { value: 1, label: '按利率' },
        { value: 2, label: '按日（单价）' }
      ],
      isType: '',
      dialogTitle: '',
      formRules: {
        // customerCode: [
        //   { required: true, message: '请输入客户编码', trigger: 'blur' }
        // ],
        customerName: [
          { required: true, message: '请输入客户名称', trigger: 'blur' }
        ],
        clientPhone: [
          { required: false, message: '请输入委托代表联系方式', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
        ],
        lineNumber: [
          { required: false, message: '请输入行号', trigger: 'blur' },
          { pattern: /^\d+$/, message: '行号必须为数字', trigger: 'blur' }
        ],
        // detailedAddress: [
        //   { required: true, message: '请输入详细地址', trigger: 'blur' }
        // ],
        // invoiceTitle: [
        //   { required: true, message: '请输入发票抬头', trigger: 'blur' }
        // ],
        // taxNumber: [
        //   { required: true, message: '请输入纳税人识别号', trigger: 'blur' }
        // ],
        // openingBank: [
        //   { required: true, message: '请输入开户行', trigger: 'blur' }
        // ],
        // bankAccount: [
        //   { required: true, message: '请输入银行账号', trigger: 'blur' }
        // ],
        // accountPeriod: [
        //   { required: true, message: '请输入账户周期', trigger: 'change' }
        // ],
        financingLimit: [
          { required: false, message: '请输入垫资额度', trigger: 'blur' },
          { pattern: /^-?\d+(\.\d)?$/, message: '请输入正确的金额(允许保留一位小数)', trigger: 'blur' }
        ],
        // interestRuleType: [
        //   { required: true, message: '请选择利率规则', trigger: 'change' }
        // ],
        // empInterestRuleType: [
        //   { required: true, message: '请选择计息规则', trigger: 'change' }
        // ],
        // interestRate: [
        //   { validator: this.validateInterestRate, trigger: 'change' },
        //   { validator: this.validateInterestRate, trigger: 'blur' }
        // ],
        // empInterestRate: [
        //   { required: true, message: '请输入每日扣费', trigger: 'blur' }
        // ],
      },
      projectOptions: [],
      loading: false
    }
  },
  created() {
    this.formRules.interestRate = [
      { validator: this.validateInterestRate, trigger: 'change' },
      { validator: this.validateInterestRate, trigger: 'blur' }
    ]
    // this.formRules.empInterestRate = [
    //   { validator: this.validateEmpInterestRate, trigger: 'change' },
    //   { validator: this.validateEmpInterestRate, trigger: 'blur' }
    // ]
  },
  methods: {
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loading = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        pageNum: 1,
        pageSize: 100,
        projectName: query
      }).then(res => {
        if (res.code === 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(error => {
        this.projectOptions = []
      }).finally(() => {
        this.loading = false
      })
    },
    handleInterestRuleChange() {
      this.formData.interestRate = 0
      this.$nextTick(() => {
        this.$refs.formRef && this.$refs.formRef.validateField('interestRate')
      })
    },
    handleEmpInterestRuleChange() {
      this.formData.empInterestRate = 0
      this.$nextTick(() => {
        this.$refs.formRef && this.$refs.formRef.validateField('empInterestRate')
      })
    },
    validateInterestRate(rule, value, callback) {
      const t = this.formData.interestRuleType
      if (t === 0 || t === null || t === undefined) {
        return callback()
      }
      const num = Number(value)
      if (value === '' || value === null || isNaN(num)) {
        return callback(new Error('请输入数值'))
      }
      if (num <= 0) {
        return callback(new Error('请输入大于0的数值'))
      }
      if (t !== 4 && num >= 100) {
        return callback(new Error('请输入小于100的数值'))
      }
      return callback()
    },
    validateEmpInterestRate(rule, value, callback) {
      const t = this.formData.empInterestRuleType
      if (t === 0 || t === null || t === undefined) {
        return callback()
      }
      const num = Number(value)
      if (value === '' || value === null || isNaN(num)) {
        return callback(new Error('请输入数值'))
      }
      if (num <= 0) {
        return callback(new Error('请输入大于0的数值'))
      }
      if (t !== 2 && num >= 100) {
        return callback(new Error('请输入小于100的数值'))
      }
      return callback()
    },
    open(type, row) {
      this.isType = type
      if (type === 'add') {
        this.formData.customerCode = 'KH' + this.generateRandomString3()
        console.log(this.formData.customerCode, '=====this.formData222')
        this.dialogTitle = '新增客户'
      } else if (type === 'edit') {
        this.getRequire(row.id)
        this.dialogTitle = '编辑客户'
        // 使用深拷贝，避免直接引用原始对象
        this.formData = JSON.parse(JSON.stringify(row))
      }
      this.getProjectOptions()
      this.dialogVisible = true
    },
    getProjectOptions() {
      listProjectAll()
        .then((res) => {
          this.projectOptions = res.rows
        })
    },
    onEditInput(row) {
      console.log('======点击了输入框', row.projectName)
      // 用户开始编辑，切换到下拉选择框
      row.editingProject = true
      // 调用远程搜索方法
      this.remoteMethod(row.projectName)
    },
    onProjectChange(row) {
      // 当下拉选择改变时，更新项目名称
      const selectedProject = this.projectOptions.find(item => item.id === row.projectId)
      if (selectedProject) {
        row.projectName = selectedProject.projectName
      }
    },
    onProjectVisibleChange(row, visible) {
      // 当下拉框关闭时，如果没有选择任何项目，保留原来的项目名称
      if (!visible && !row.projectId) {
        // 如果下拉框关闭且没有选择项目，恢复显示输入框
        row.editingProject = false
      }
    },
    getRequire(val) {
      const params = {
        customerId: val
      }
      this.loading = true
      listCustomerShippingRequirement(params).then(res => {
        if (res.code === 200) {
          this.formData.shipData = res.rows.map(item => ({
            shippingAddress: item.shippingAddress,
            // projectName: item.projectName,
            projectId: item.projectId ? Number(item.projectId) : null,
            shippingRequirements: item.shippingRequirements,
            id: item.id,
            editingProject: false // 添加编辑状态标记，初始为false
          }))
          this.loading = false
        } else {
          this.loading = false
          this.formData.shipData = []
        }
      }).catch(error => {
        this.loading = false
      })
    },
    onAdd() {
      this.formData.shipData.push({
        shippingAddress: '',
        projectId: null,
        shippingRequirements: '',
        editingProject: false // 添加编辑状态标记
      })
    },
    handleDeleteForm(row) {
      if (!row.id) {
        const index = this.formData.shipData.findIndex(item => item === row)
        if (index !== -1) {
          this.formData.shipData.splice(index, 1)
          this.$message.success('删除成功')
        }
        return
      }
      this.$confirm('确认删除该条数据吗?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        delCustomerShippingRequirement(row.id).then(res => {
          if (res.code === 200) {
            this.$message.success('删除成功')
            this.getRequire(this.formData.id)
          }
        })
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },
    // 关闭对话框
    handleClose() {
      this.formData = {
        customerCode: '',
        customerName: '',
        clientPhone: '',
        lineNumber: '',
        detailedAddress: '',
        invoiceTitle: '',
        taxNumber: '',
        openingBank: '',
        bankAccount: '',
        bankAddress: '',
        accountPeriod: null,
        financingLimit: null,
        invoiceNotes: '',
        interestRuleType: null,
        empInterestRuleType: null,
        interestRate: null,
        empInterestRate: null,
        shipData: [
          {
            shippingAddress: '',
            projectId: null,
            shippingRequirements: '',
            editingProject: false
          }
        ]
      }
      this.dialogVisible = false
      this.isChange = false
      this.$refs.formRef && this.$refs.formRef.resetFields()
      this.isType = ''
    },
    // 提交表单
    submitForm() {
      // 先进行表单基本验证
      this.$refs.formRef.validate((valid) => {
        // 验证shipData数组中的字段
        let shipDataValid = true
        let errorMessage = ''

        // // 检查是否有发货数据
        // if (this.formData.shipData.length === 0) {
        //   shipDataValid = false
        //   errorMessage = '请至少添加一条发货要求！'
        // } else {

        // // 检查每条发货信息的字段是否为空
        // for (let i = 0; i < this.formData.shipData.length; i++) {
        //   const item = this.formData.shipData[i]
        //   // 检查地址是否为空
        //   if (!item.shippingAddress || item.shippingAddress.trim() === '') {
        //     shipDataValid = false
        //     errorMessage = `发货要求表格第${i + 1}行的地址不能为空`
        //     break
        //   }
        //   // 检查项目名称是否为空
        //   if (!item.projectId) {
        //     shipDataValid = false
        //     errorMessage = `发货要求表格第${i + 1}行的项目名称不能为空`
        //     break
        //   }
        //   // 检查发货要求是否为空
        //   if (!item.shippingRequirements || item.shippingRequirements.trim() === '') {
        //     shipDataValid = false
        //     errorMessage = `发货要求表格第${i + 1}行的发货要求不能为空`
        //     break
        //   }
        // }
        // }

        // 如果表单验证和shipData验证都通过
        if (valid && shipDataValid) {
          const params = {
            customerCode: this.formData.customerCode,
            clientPersion: this.formData.clientPersion,
            clientPhone: this.formData.clientPhone,
            lineNumber: this.formData.lineNumber,
            customerName: this.formData.customerName,
            detailedAddress: this.formData.detailedAddress,
            invoiceTitle: this.formData.invoiceTitle,
            taxNumber: this.formData.taxNumber,
            openingBank: this.formData.openingBank,
            bankAccount: this.formData.bankAccount,
            bankAddress: this.formData.bankAddress,
            accountPeriod: this.formData.accountPeriod,
            financingLimit: this.formData.financingLimit,
            invoiceNotes: this.formData.invoiceNotes,
            interestRuleType: this.formData.interestRuleType,
            empInterestRuleType: this.formData.empInterestRuleType,
            interestRate: this.formData.interestRate ? Number(this.formData.interestRate) : null,
            empInterestRate: this.formData.empInterestRate ? Number(this.formData.empInterestRate) : null
          }
          params.shipData = this.formData.shipData.map(item => ({
            shippingAddress: item.shippingAddress,
            projectId: item.projectId,
            shippingRequirements: item.shippingRequirements,
            id: item.id,
            customerId: this.formData.id
          }))
          if (this.isType === 'edit') {
            params.id = this.formData.id
            updateCustomer(params).then(res => {
              if (res.code === 200) {
                this.$message.success('编辑成功')
                this.$parent.getList()
              }
            })
          } else {
            addCustomer(params).then(res => {
              if (res.code === 200) {
                this.$message.success('新增成功')
                this.$parent.getList()
              }
            })
          }
          this.handleClose()
        } else {
          // 显示错误信息
          if (!valid) {
            console.log('表单验证失败')
          } else if (!shipDataValid) {
            this.$message.error(errorMessage)
          }
          return false
        }
      })
    }
  }
}
</script>
<style scoped>
.form-input {
  width: 250px;
}

.form-font {
  font-weight: bold;
  color: #000;
  margin-bottom: 10px;
}
</style>