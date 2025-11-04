<template>
    <div>
        <!-- 编辑/新增对话框 -->
        <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="60%" :before-close="handleClose">
            <el-form :model="formData" label-width="100px" :rules="formRules" ref="formRef">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="客户编码：" prop="customerCode">
                            <el-input v-model="formData.customerCode" placeholder="请输入" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="客户名称：" prop="customerName">
                            <el-select v-model="formData.customerName" placeholder="请选择" class="form-input">
                                <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                                    :value="item.id">
                                </el-option>
                            </el-select>
                            <!-- <el-input v-model="formData.customerName" placeholder="请输入" class="form-input"></el-input> -->
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="详细地址：" prop="detailedAddress">
                            <el-input v-model="formData.detailedAddress" placeholder="请输入"
                                style="width:700px"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="发票抬头：" prop="invoiceTitle">
                            <el-input v-model="formData.invoiceTitle" placeholder="请输入" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="税号" prop="taxNumber">
                            <el-input v-model="formData.taxNumber" placeholder="请输入" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="开户行：" prop="openingBank">
                            <el-input v-model="formData.openingBank" placeholder="请输入" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="开户账号：" prop="bankAccount">
                            <el-input v-model="formData.bankAccount" placeholder="请输入" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="开户地址：" prop="bankAddress">
                            <el-input v-model="formData.bankAddress" placeholder="请输入" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="账期：" prop="accountPeriod">
                            <el-input v-model="formData.accountPeriod" placeholder="请输入" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="垫资额度：" prop="financingLimit">
                            <el-input v-model="formData.financingLimit" placeholder="请输入" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="开票备注：" prop="invoiceNotes">
                            <el-input v-model="formData.invoiceNotes" placeholder="请输入" class="form-input"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <div class="form-font">客户计息规则</div>
                        <el-form-item label="利率规则：" prop="interestRuleType">
                            <el-select v-model="formData.interestRuleType" clearable placeholder="请选择"
                                class="form-input">
                                <el-option v-for="item in optionsInterest" :key="item.value" :label="item.label"
                                    :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <div class="form-font">业务员计息规则</div>
                        <el-form-item label="计息：" prop="empInterestRuleType">
                            <el-select v-model="formData.empInterestRuleType" clearable placeholder="请选择"
                                class="form-input">
                                <el-option v-for="item in optionsSalesperson" :key="item.value" :label="item.label"
                                    :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="利率：" prop="interestRule">
                            <el-input placeholder="请输入" v-model="formData.interestRate" disabled class="form-input">
                                <template slot="append">%</template>
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="每日扣费：" prop="empInterestRate">
                            <el-input placeholder="请输入" v-model="formData.empInterestRate" disabled class="form-input">
                                <template slot="append">元</template>
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <div class="form-font">发货要求</div>
                        <el-button type="primary" size="small" @click="onAdd">新增一项</el-button>
                    </el-col>
                </el-row>
                <el-table :data="formData.shipData" style="width: 100%;margin-top:10px;">
                    <el-table-column prop="shippingAddress" label="地址">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.shippingAddress" placeholder="请输入"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column prop="projectId" label="项目名称">
                        <template slot-scope="scope">
                            <el-select v-model="scope.row.projectId" clearable placeholder="请选择" class="form-input">
                                <el-option v-for="item in projectList" :key="item.id" :label="item.projectName"
                                    :value="item.id">
                                </el-option>
                            </el-select>
                        </template>
                    </el-table-column>
                    <el-table-column prop="shipRequirements" label="发货要求">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.shipRequirements" placeholder="请输入"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="100" fixed="right">
                        <template slot-scope="scope">
                            <el-button size="mini" type="text" @click="handleDeleteForm(scope.row)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-form>
            <div slot="footer" class="dialog-footer" style="text-align: center;">
                <el-button @click="handleClose">取消</el-button>
                <el-button type="primary" @click="submitForm">确定</el-button>
            </div>
        </el-dialog>
    </div>
</template>
<script>
import { addCustomer, updateCustomer, } from '@/api/bus/customer.js'
import { listProjectAll } from '@/api/bus/index.js'
export default {
    data() {
        return {
            dialogVisible: false,
            formData: {
                customerCode: '',
                customerName: '',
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
                        shippingAddress: '2023-01-01',
                        // projectName: '',
                        shipRequirements: '发货要求1',
                        projectId: null,
                    }
                ],
            },
            optionsInterest: [
                { value: 1, label: '按年' },
                { value: 2, label: '按月' },
                { value: 3, label: '按日（利率）' },
                { value: 4, label: '按日（单价）' }
            ],
            optionsSalesperson: [
                { value: 1, label: '按利率' },
                { value: 2, label: '按日（单价）' },
            ],
            currentProduct: {},
            dialogTitle: '',
            customerOptions: [],

            formRules: {
                //     productCode: [
                //         { required: true, message: '请输入仓库名称', trigger: 'blur' }
                //     ],
                //     brand: [
                //         { required: true, message: '请输入仓库地址', trigger: 'blur' }
                //     ],
                //     material: [
                //         { required: true, message: '请输入仓库类型', trigger: 'blur' }
                //     ],
                //     spec: [
                //         { required: true, message: '请输入种类', trigger: 'blur' }
                //     ],
                //     meters: [
                //         { required: true, message: '请输入仓库编码', trigger: 'blur' },
                //     ],
                //     steelMill: [
                //         { required: true, message: '请选择联系人', trigger: 'change' }
                //     ],
                //     unitWeight: [
                //         { required: true, message: '请输入电话', trigger: 'blur' },
                //     ]
            },
        }
    },
    created() {
        this.getCustomerList()
        this.getProject()
    },
    methods: {
        getProject() {
            listProjectAll().then(res => {
                if (res.code === 200) {
                    this.projectList = res.rows
                }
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
        open(type, row) {
            console.log(type, row, '======客户新增编辑')
            if (type === 'add') {
                this.dialogTitle = '新增客户'
            } else if (type === 'edit') {
                this.dialogTitle = '编辑客户'
                this.formData = row
            }
            this.dialogVisible = true
        },
        onAdd() {
            this.formData.shipData.push({
                shippingAddress: '',
                projectId: null,
                shipRequirements: ''
            })
        },
        handleDeleteForm(row) {
            const index = this.formData.shipData.indexOf(row)
            if (index > -1) {
                this.formData.shipData.splice(index, 1)
            }
        },
        // 关闭对话框
        handleClose() {
            this.dialogVisible = false
            this.formData = {
                customerCode: '',
                customerName: '',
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
                        shipRequirements: ''
                    }
                ],
            }
        },
        // 提交表单
        submitForm() {
            this.$refs.formRef.validate((valid) => {
                if (valid) {
                    let params = {
                        customerCode: this.formData.customerCode,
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
                        interestRate: this.formData.interestRate,
                        empInterestRate: this.formData.empInterestRate,
                        shipData: this.formData.shipData,
                    }
                    if (Object.keys(this.currentProduct).length !== 0) {
                        params.id = this.currentProduct.id;
                        console.log(params, '========客户编辑')
                        updateCustomer(params).then(res => {
                            if (res.code == 200) {
                                this.$message.success('编辑成功')
                                this.$parent.getList()
                            }
                        })
                    } else {
                        console.log(params, '========客户新增')
                        addCustomer(params).then(res => {
                            if (res.code == 200) {
                                this.$message.success('新增成功')
                                this.$parent.getList()
                            }
                        })
                    }
                    this.handleClose()
                } else {
                    console.log('表单验证失败')
                    return false
                }
            })
        },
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