<template>
  <div>
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="50%" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" :label-width="labelWidth" :rules="formRules" style="padding:0 20px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="供应商名称：" prop="supplierName">
              <el-input v-model="formData.supplierName" placeholder="请输入" maxlength="50" show-word-limit />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="本方公司：" prop="companyIds">
              <el-select v-model="formData.companyIds" multiple placeholder="请选择" style="width: 100%;">
                <el-option
                  v-for="item in companyList"
                  :key="item.deptId"
                  :label="item.deptName"
                  :value="item.deptId"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="供应商全称：" prop="supplierFullName">
              <el-input v-model="formData.supplierFullName" placeholder="请输入" maxlength="100" show-word-limit />
            </el-form-item>
          </el-col>
        </el-row>
        <!-- <el-row>
          <el-col :span="24">
            <el-form-item label="详细地址：" prop="detailedAddress">
              <el-input v-model="formData.detailedAddress" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row> -->
        <el-row>
          <el-col :span="12">
            <el-form-item label="联系人：" prop="contactPerson">
              <el-input v-model="formData.contactPerson" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系电话：" prop="contactPhone">
              <el-input v-model="formData.contactPhone" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="开户行：" prop="bankName">
              <el-input v-model="formData.bankName" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="账户名称：" prop="accountName">
              <el-input v-model="formData.accountName" placeholder="请输入" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="对公账户：" prop="publicAccount">
              <el-input v-model="formData.publicAccount" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="开户地址：" prop="bankAddress">
              <el-input v-model="formData.bankAddress" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer" style="text-align: center;">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" :loading="loading" @click="submitForm" v-preventReClick>确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { addSteelMill, updateSteelMill } from '@/api/bus/steelMill.js'
import { listOurCompanyAll } from '@/api/bus/index.js'
export default {
  data() {
    return {
      loading: false,
      labelWidth: '120px',
      dialogVisible: false,
      dialogTitle: '',
      currentProduct: {},
      companyList: [],
      formData: {
        supplierName: '',
        supplierFullName: '',
        detailedAddress: '',
        contactPerson: '',
        contactPhone: '',
        bankName: '',
        accountName: '',
        publicAccount: '',
        bankAddress: '',
        companyIds: []
      },
      formRules: {
        supplierName: [
          { required: true, message: '请输入供应商名称', trigger: 'blur' },
          { max: 50, message: '供应商名称不能超过50个字符', trigger: 'blur' }
        ],
        supplierFullName: [
          { required: true, message: '请输入供应商全称', trigger: 'blur' },
          { max: 100, message: '供应商全称不能超过100个字符', trigger: 'blur' }
        ],
        companyIds: [
          { required: true, message: '请选择本方公司', trigger: 'change' }
        ],
        // detailedAddress: [
        //   { required: true, message: '请输入详细地址', trigger: 'blur' }
        // ],
        // contactPerson: [
        //   { required: true, message: '请输入联系人', trigger: 'blur' }
        // ],
        contactPhone: [
          { required: false, message: '请输入联系电话', trigger: 'blur' },
          { pattern: /^1[3456789]\d{9}$/, message: '请输入正确的联系电话', trigger: 'blur' }
        ],
        // bankName: [
        //   { required: true, message: '请输入开户行', trigger: 'blur' }
        // ],
        // accountName: [
        //   { required: true, message: '请输入账户名称', trigger: 'blur' }
        // ],
        publicAccount: [
          { required: false, message: '请输入对公账户', trigger: 'blur' },
          { pattern: /^[0-9]+$/, message: '对公账户只能输入数字', trigger: 'blur' }
        ]
        // bankAddress: [
        //   { required: true, message: '请输入开户地址', trigger: 'blur' }
        // ]
      }
    }
  },
  methods: {
    getCompanyList() {
      listOurCompanyAll().then(res => {
        if (res.code === 200) {
          this.companyList = res.data
        }
      })
    },
    openDialog(type, row) {
      this.dialogVisible = true
      this.dialogTitle = type === 'edit' ? '编辑供应商' : '新增供应商'

      // 1. 先给一份“空数据”让表单把空值缓存为初始值
      this.currentProduct = null
      this.formData = this.$options.data().formData // 全部是 ''

      // 2. 等 DOM 更新完，Element 已把空值缓存为初始值
      this.$nextTick(() => {
        this.getCompanyList()
        if (type === 'edit') {
          this.currentProduct = row
          this.formData = { ...row }
          if (this.formData.companyIds) {
            this.formData.companyIds = this.formData.companyIds.split(',').map(Number)
          } else {
            this.formData.companyIds = []
          }
        }
        // 5. 清掉可能残留的校验红字
        this.$refs.formRef && this.$refs.formRef.clearValidate()
      })
    },
    // 关闭对话框
    handleClose() {
      this.dialogVisible = false
      this.formData = {
        supplierName: '',
        supplierFullName: '',
        detailedAddress: '',
        contactPerson: '',
        contactPhone: '',
        bankName: '',
        accountName: '',
        publicAccount: '',
        bankAddress: '',
        companyIds: []
      }
    },
    // 生成随机4位数字字符串
    generateRandomNumber() {
      return Math.floor(1000 + Math.random() * 9000).toString()
    },

    submitForm() {
      this.$refs.formRef.validate((valid) => {
        if (valid) {
          this.loading = true
          const params = {
            supplierName: this.formData.supplierName,
            supplierFullName: this.formData.supplierFullName,
            detailedAddress: this.formData.detailedAddress,
            contactPerson: this.formData.contactPerson,
            contactPhone: this.formData.contactPhone,
            bankName: this.formData.bankName,
            accountName: this.formData.accountName,
            publicAccount: this.formData.publicAccount,
            bankAddress: this.formData.bankAddress,
            companyIds: this.formData.companyIds.join(','),
            companyNames: this.companyList.filter(item => this.formData.companyIds.includes(item.deptId)).map(item => item.deptName).join(',')
          }
          if (this.currentProduct) {
            params.id = this.currentProduct.id
            updateSteelMill(params).then((res) => {
              console.log(res, '=======编辑')
              if (res.code === 200) {
                this.$message.success('编辑成功')
                this.$emit('success')
                this.dialogVisible = false
              }
            }).finally(() => {
              this.loading = false
            })
          } else {
            addSteelMill(params).then((res) => {
              console.log(res, '=======新增')
              if (res.code === 200) {
                this.$message.success('新增成功')
                this.$emit('success')
                this.dialogVisible = false
              }
            }).finally(() => {
              this.loading = false
            })
          }
        } else {
          console.log('表单验证失败')
          return
        }
      })
    }
  }
}

</script>
<style scoped>
.log-input {
  width: 300px;
}

.log-input-full {
  width: 97%;
}
</style>
