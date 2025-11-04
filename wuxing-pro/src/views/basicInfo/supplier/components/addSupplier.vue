<template>
    <div>
        <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="60%" :before-close="handleClose">
            <el-form :model="formData" :label-width="labelWidth" :rules="formRules" ref="formRef">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="供应商编码：" prop="supplierCode">
                            <el-input v-model="formData.supplierCode" placeholder="请输入"
                                :disabled="Object.keys(currentProduct).length > 0" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="供应商名称：" prop="supplierName">
                            <el-input v-model="formData.supplierName" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="详细地址：" prop="detailedAddress">
                            <el-input v-model="formData.detailedAddress" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                </el-row>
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
                    <el-col :span="12">
                        <el-form-item label="账户名称：" prop="accountName">
                            <el-input v-model="formData.accountName" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="对公账户：" prop="publicAccount">
                            <el-input v-model="formData.publicAccount" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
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
                bankAddress: '',
            },
            formRules: {
            },
        }
    },
    methods: {
        openDialog(type, row) {
            this.currentProduct = row
            this.dialogVisible = true
            this.dialogTitle = type === 'edit' ? '编辑供应商' : '新增供应商'
            this.formData = { ...row }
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
                bankAddress: '',
            }
        },
        submitForm() {
            this.$refs.formRef.validate((valid) => {
                if (valid) {
                    let params = {
                        supplierCode: this.formData.supplierCode,
                        supplierName: this.formData.supplierName,
                        detailedAddress: this.formData.detailedAddress,
                        contactPerson: this.formData.contactPerson,
                        contactPhone: this.formData.contactPhone,
                        bankName: this.formData.bankName,
                        accountName: this.formData.accountName,
                        publicAccount: this.formData.publicAccount,
                        bankAddress: this.formData.bankAddress,
                    }
                    if (this.currentProduct) {
                        params.id = this.currentProduct.id
                        updateSteelMill(params).then((res) => {
                            console.log(res, '=======编辑')
                            if (res.code === 200) {
                                this.$message.success('编辑成功')
                            }
                        })
                    } else {
                        addSteelMill(params).then((res) => {
                            console.log(res, '=======新增')
                            if (res.code === 200) {
                                this.$message.success('新增成功')
                            }
                        })
                    }
                    this.dialogVisible = false
                } else {
                    console.log('表单验证失败')
                    return
                }
            })
        },
    },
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
