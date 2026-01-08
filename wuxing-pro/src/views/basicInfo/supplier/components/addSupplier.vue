<template>
  <div>
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="50%" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" :label-width="labelWidth" :rules="formRules" style="padding:0 20px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="供应商编码：" prop="supplierCode">
              <!-- :disabled="currentProduct !== null" -->
              <el-input v-model="formData.supplierCode" disabled placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="供应商名称：" prop="supplierName">
              <el-input v-model="formData.supplierName" placeholder="请输入" />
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
        <el-button type="primary" @click="submitForm">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { addSteelMill, updateSteelMill } from '@/api/bus/steelMill.js'
export default {
  data() {
    return {
      labelWidth: '120px',
      dialogVisible: false,
      dialogTitle: '',
      currentProduct: {},
      formData: {
        supplierCode: '',
        supplierName: '',
        detailedAddress: '',
        contactPerson: '',
        contactPhone: '',
        bankName: '',
        accountName: '',
        publicAccount: '',
        bankAddress: ''
      },
      formRules: {
        supplierCode: [
          { required: false, message: '请输入供应商编码', trigger: 'blur' }
        ],
        supplierName: [
          { required: true, message: '请输入供应商名称', trigger: 'blur' }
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
        ],
        // bankAddress: [
        //   { required: true, message: '请输入开户地址', trigger: 'blur' }
        // ]
      }
    }
  },
  methods: {
    openDialog(type, row) {
      this.dialogVisible = true
      this.dialogTitle = type === 'edit' ? '编辑供应商' : '新增供应商'

      // 1. 先给一份“空数据”让表单把空值缓存为初始值
      this.currentProduct = null
      this.formData = this.$options.data().formData // 全部是 ''

      // 2. 等 DOM 更新完，Element 已把空值缓存为初始值
      this.$nextTick(() => {
        // 3. 如果是新增，生成默认的供应商编码
        if (type === 'add') {
          this.formData.supplierCode = 'GYS' + this.generateRandomNumber() + '0001'
        }
        // 4. 如果是编辑，再把真实数据写进去（此时不会覆盖初始值缓存）
        else if (type === 'edit') {
          this.currentProduct = row
          this.formData = { ...row }
        }
        // 5. 清掉可能残留的校验红字
        this.$refs.formRef && this.$refs.formRef.clearValidate()
      })
    },
    // 关闭对话框
    handleClose() {
      this.dialogVisible = false
      this.formData = {
        supplierCode: '',
        supplierName: '',
        detailedAddress: '',
        contactPerson: '',
        contactPhone: '',
        bankName: '',
        accountName: '',
        publicAccount: '',
        bankAddress: ''
      }
    },
    // 生成随机4位数字字符串
    generateRandomNumber() {
      return Math.floor(1000 + Math.random() * 9000).toString()
    },

    submitForm() {
      this.$refs.formRef.validate((valid) => {
        if (valid) {
          const params = {
            supplierCode: this.formData.supplierCode,
            supplierName: this.formData.supplierName,
            detailedAddress: this.formData.detailedAddress,
            contactPerson: this.formData.contactPerson,
            contactPhone: this.formData.contactPhone,
            bankName: this.formData.bankName,
            accountName: this.formData.accountName,
            publicAccount: this.formData.publicAccount,
            bankAddress: this.formData.bankAddress
          }
          if (this.currentProduct) {
            params.id = this.currentProduct.id
            updateSteelMill(params).then((res) => {
              console.log(res, '=======编辑')
              if (res.code === 200) {
                this.$message.success('编辑成功')
                this.$emit('success')
              }
            })
          } else {
            addSteelMill(params).then((res) => {
              console.log(res, '=======新增')
              if (res.code === 200) {
                this.$message.success('新增成功')
                this.$emit('success')
              }
            })
          }
          this.dialogVisible = false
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
