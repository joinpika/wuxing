<template>
  <div class="app-container">
    <!-- 基本信息区域 -->
    <el-card header="基本信息" style="margin-bottom: 20px">
      <el-form ref="form" :model="form" :rules="rules" label-width="180px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="采购付款申请单号" prop="paymentNo">
              <el-input
                v-model="form.paymentNo"
                placeholder="请输入采购付款申请单号"
                disabled
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="本方公司" prop="ourCompany">
              <el-select
                v-model="form.ourCompany"
                placeholder="请选择本方公司"
                style="width: 100%"
              >
                <el-option
                  v-for="item in ourCompanyOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="供应商名称" prop="supplierName">
              <el-select
                v-model="form.supplierName"
                placeholder="请选择供应商"
                style="width: 100%"
                @change="handleSupplierChange"
              >
                <el-option
                  v-for="item in supplierOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <div class="form-line mt-10 margin-form">
          <div class="mb-10 mr-10">账户余额： {{ finaData.accountBalance }}元</div>
          <div class="mb-10 mr-10">已收票： {{ finaData.receivedInvoiceAmount }}元</div>
          <div class="mb-10 mr-10">未收票： {{ finaData.unReceivedInvoiceAmount }}元</div>
        </div>

        <el-row>
          <el-col :span="8">
            <el-form-item label="是否选择产品" prop="selectProduct">
              <el-radio-group v-model="form.selectProduct">
                <el-radio label="yes">是</el-radio>
                <el-radio label="no">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="本次付款申请金额" prop="actualPaymentAmount">
              <el-input-number
                v-model="form.actualPaymentAmount"
                :min="0"
                :precision="2"
                controls-position="right"
                style="width: 100%"
                placeholder="请输入付款金额"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="form.remark" placeholder="请输入备注信息" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 产品明细表格 -->
    <el-card v-if="form.selectProduct === 'yes'" header="产品明细">
      <div style="margin-bottom: 15px">
        <el-button type="primary" size="small" @click="addProductItem">
          <i class="el-icon-plus" /> 新增一项
        </el-button>
      </div>

      <el-table :data="productList" border stripe>
        <el-table-column type="index" label="序号" align="center" />
        <el-table-column label="品种" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.variety"
              placeholder="请选择品种"
              size="small"
              @change="fetchMarkupForRow(scope.row)"
            >
              <el-option
                v-for="item in productDataList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="材质" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.material"
              placeholder="请选择材质"
              size="small"
              @change="fetchMarkupForRow(scope.row)"
            >
              <el-option
                v-for="item in materialOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="规格" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.specification"
              placeholder="请选择规格"
              size="small"
              @change="fetchMarkupForRow(scope.row)"
            >
              <el-option
                v-for="item in specificationOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="米数" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.meterLength"
              placeholder="请选择米数"
              size="small"
              @change="fetchMarkupForRow(scope.row)"
            >
              <el-option
                v-for="item in meterLengthOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="供应商" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.warehouse"
              placeholder="请选择供应商"
              size="small"
              @change="fetchMarkupForRow(scope.row)"
            >
              <el-option
                v-for="item in steelMillOptions"
                :key="item.id"
                :label="item.supplierName"
                :value="item.id"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="件重" align="center">
          <template #default="scope">
            <el-input-number
              v-model="scope.row.pieceWeight"
              :min="0"
              :precision="2"
              controls-position="right"
              size="small"
              @change="calculatePrice(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="采购件数" align="center">
          <template #default="scope">
            <el-input-number
              v-model="scope.row.purchasePieces"
              :min="0"
              :precision="0"
              controls-position="right"
              size="small"
              @change="calculatePrice(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="采购重量" align="center">
          <template #default="scope">
            <el-input v-model="scope.row.purchaseWeight" size="small" />
          </template>
        </el-table-column>
        <el-table-column label="采购单价" align="center">
          <template #default="scope">
            <el-input v-model="scope.row.purchasePrice" readonly size="small" />
          </template>
        </el-table-column>
        <el-table-column prop="totalMarkup" label="采购成本单价" align="center" />
        <el-table-column prop="referenceRegionMill" label="区域+钢厂" align="center" />
        <el-table-column prop="dailyFourEPrice" label="钢铁网400E基价" align="center" />
        <el-table-column prop="priceGap" label="极差" align="center" />
        <el-table-column prop="purchaseMarkupAmount" label="采购加价" align="center" />
        <el-table-column prop="tenDaySubsidy" label="旬补差" align="center" />
        <el-table-column prop="monthlyRebate" label="月返" align="center" />
        <el-table-column prop="quarterlyRebate" label="季度返" align="center" />
        <el-table-column prop="yearlyRebate" label="年返" align="center" />
        <el-table-column prop="shippingSubsidy" label="运补" align="center" />
        <el-table-column prop="otherAllowance1" label="其他" align="center" />
        <el-table-column label="操作" align="center" fixed="right">
          <template #default="scope">
            <el-button
              type="danger"
              size="mini"
              icon="el-icon-delete"
              @click="deleteProductItem(scope.$index)"
            >删除</el-button>
          </template>
        </el-table-column>
      </el-table></el-card>

    <!-- 操作按钮 -->
    <div style="text-align: center; margin-top: 20px">
      <el-button type="primary" @click="submitForm">提交</el-button>
      <el-button @click="cancel">取消</el-button>
    </div>
  </div>
</template>

<script>
import { getMarkup } from '@/api/bus/steelMillMarkup.js'
import { addPurchasePaymentAdd } from '@/api/bus/purchasePayment.js'
import { listSteelMill, getSteelMillFinance } from '@/api/bus/steelMill.js'
import { listProduct, listProductMaterial, listProductType, listProductSpec, listProductLength } from '@/api/bus/product.js'

export default {
  name: 'AddPaymentInfo',
  props: {
    // 接收父组件传递的本方公司选项
    ourCompanyOptions: {
      type: Array,
      default: () => []
    },
    // 接收父组件传递的供应商选项
    supplierOptions: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      finaData: {
        accountBalance: '0.00',
        receivedInvoiceAmount: '0.00',
        unReceivedInvoiceAmount: '0.00'
      },
      currentTime: this.$moment().format('YYYYMMDDHHmmss'), // 当前时间
      // 表单数据
      form: {
        paymentNo: '',
        ourCompany: '',
        supplierName: '',
        accountBalance: 0,
        receivedInvoice: 0,
        unreceivedInvoice: 0,
        selectProduct: 'no',
        actualPaymentAmount: 0,
        remark: ''
      },
      // 表单验证规则
      rules: {
        paymentNo: [
          {
            required: true,
            message: '请输入采购付款申请单号',
            trigger: 'blur'
          }
        ],
        ourCompany: [
          { required: true, message: '请选择本方公司', trigger: 'change' }
        ],
        supplierName: [
          { required: true, message: '请选择供应商', trigger: 'change' }
        ],
        selectProduct: [
          { required: true, message: '请选择是否选择产品', trigger: 'change' }
        ],
        actualPaymentAmount: [
          { required: true, message: '请输入付款金额', trigger: 'blur' },
          {
            type: 'number',
            min: 0,
            message: '付款金额必须大于0',
            trigger: 'blur'
          }
        ]
      },
      // 产品明细列表
      productList: [],
      // 产品数据列表（从API获取）
      productDataList: [],
      // 下拉选项数据（从父组件传递）
      // ourCompanyOptions 和 supplierOptions 现在通过props接收
      varietyOptions: [],
      steelMillOptions: [],
      materialOptions: [],
      specificationOptions: [],
      meterLengthOptions: [
        { label: '6米', value: '6' },
        { label: '9米', value: '9' },
        { label: '12米', value: '12' }
      ],
      warehouseOptions: [],
      weightOptions: [
        { label: '1吨', value: '1' },
        { label: '2吨', value: '2' },
        { label: '5吨', value: '5' },
        { label: '10吨', value: '10' }
      ]
    }
  },
  created() {
    // 组件创建时获取产品数据
    // this.getProductData()
    this.getMaterial()
    this.getProductType()
    this.getSpecification()
    this.getSteel()
    this.getProductLength()
    this.getSerialNo()
  },
  methods: {
    async fetchMarkupForRow(row) {
      // 1. 直接取出页面字段（保持原名）
      const { variety, material, specification, meterLength, warehouse } = row

      // 2. 映射成接口字段
      const productType = variety
      const length = meterLength
      const steelMillId = warehouse

      // 3. 五要素齐全再查
      if (!productType || !material || !specification || !length || !steelMillId) return
      // 4. 调接口
      try {
        const res = await getMarkup({
          material,
          specification,
          steelMillId
        })
        console.log('res :>> ', res)
        const m = res.data || {}
        // 1. 加价字段
        Object.assign(row, {
          purchasePrice: m.totalMarkup ?? '', // 采购单价
          totalMarkup: m.totalMarkup ?? '', // 采购成本单价
          referenceRegionMill: m.referenceRegionMill ?? '', // 区域+钢厂
          dailyFourEPrice: m.dailyFourEPrice ?? '', // 每日400E网价
          discountRate: m.discountRate ?? '', // 下浮(%)
          purchaseMarkupAmount: m.purchaseMarkupAmount ?? '', // 采购加价
          priceGap: m.priceGap ?? '', // 极差
          shippingSubsidy: m.shippingSubsidy ?? '', // 运补
          tenDaySubsidy: m.tenDaySubsidy ?? '', // 旬补差
          monthlyRebate: m.monthlyRebate ?? '', // 月返
          quarterlyRebate: m.quarterlyRebate ?? '', // 季度返
          yearlyRebate: m.yearlyRebate ?? '', // 年返
          otherAllowance1: m.otherAllowance1 ?? '' // 其他
        })
        // 2. 自动算重量、总价（根据你们规则来）
        // this.calcWeightAndTotal(row)
      } catch (e) {
        console.error('查询加价失败:', e)
      }
    },
    // // 计算重量 & 总价
    // calcWeightAndTotal(row) {
    //   // 例：重量 = 件重 * 件数
    //   const weight = (row.pieceWeight || 0) * (row.purchasePieces || 0)
    //   row.purchaseWeight = weight.toFixed(2)
    //   // 总价 = 重量 * 单价（单价可从加价接口返回，也可自己维护）
    //   const price = row.purchasePrice || 0
    //   row.purchaseTotalAmount = (weight * price).toFixed(2)
    // },
    // 获取新增流水号
    getSerialNo() {
      this.form.paymentNo = 'FK' + this.currentTime + this.generateRandomString5()
    },
    // 供应商改变
    handleSupplierChange(value) {
      console.log('供应商id :>> ', value)
      this.getSupplierFinance(value)
    },
    // 查询供应商财务信息
    getSupplierFinance(id) {
      getSteelMillFinance(id).then(res => {
        if (res.code === 200) {
          console.log('供应商财务res :>> ', res)
          this.finaData = res.data.total
        }
      })
    },
    // 添加产品项
    // addProductItem
    // 查询钢厂全部信息
    getSteel() {
      listSteelMill().then(res => {
        if (res.code === 200) {
          this.steelMillOptions = res.rows
        }
      })
    },
    // 查询产品规格
    getSpecification() {
      listProductSpec().then(res => {
        if (res.code === 200) {
          this.specificationOptions = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 查询产品材质
    getMaterial() {
      listProductMaterial().then(res => {
        if (res.code === 200) {
          this.materialOptions = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 查询产品品种
    getProductType() {
      listProductType().then(res => {
        if (res.code === 200) {
          this.productDataList = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 查询产品米数
    getProductLength() {
      listProductLength().then(res => {
        if (res.code === 200) {
          this.meterLengthOptions = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 获取产品数据
    getProductData() {
      listProduct()
        .then((response) => {
          if (response.code === 200) {
            this.productDataList = response.rows || response.data || []
            // 根据产品数据生成品种选项
            this.generateVarietyOptions()
          }
        })
        .catch((error) => {
          console.error('获取产品数据失败:', error)
          this.$modal.msgError('获取产品数据失败')
        })
    },
    // 根据产品数据生成品种选项
    generateVarietyOptions() {
      const varietySet = new Set()
      this.productDataList.forEach((product) => {
        if (product.productType) {
          varietySet.add(product.productType)
        }
      })

      this.varietyOptions = Array.from(varietySet).map((variety) => ({
        label: variety,
        value: variety
      }))
    },
    addProductItem() {
      // 新增产品项
      this.productList.push({
        variety: '',
        material: '',
        specification: '',
        meterLength: '',
        warehouse: '',
        pieceWeight: 0,
        purchasePieces: 0,
        purchaseWeight: 0,
        purchasePrice: 0,
        // 加价相关
        referenceRegionMill: '',
        dailyFourEPrice: '',
        discountRate: '',
        purchaseMarkupAmount: '',
        priceGap: '',
        shippingSubsidy: '',
        tenDaySubsidy: '',
        monthlyRebate: '',
        quarterlyRebate: '',
        yearlyRebate: '',
        otherAllowance1: ''
      })
    },
    // 删除产品项
    deleteProductItem(index) {
      this.productList.splice(index, 1)
    },
    // 处理品种选择变化
    handleVarietyChange(row) {
      if (!row.variety) return

      // 根据品种筛选产品数据
      const filteredProducts = this.productDataList.filter(
        (product) => product.productType === row.variety
      )

      if (filteredProducts.length > 0) {
        // 取第一个匹配的产品作为默认值
        const product = filteredProducts[0]

        // 自动填充相关字段
        row.material = product.material || ''
        row.specification = product.specification || ''
        row.meterLength = product.length ? product.length.toString() : ''
        row.pieceWeight = product.pieceWeight || 0

        // 重新计算价格
        this.calculatePrice(row)
      }
    },
    // 计算采购价
    calculatePrice(row) {
      // 简单的计算逻辑：采购价 = 件重 × 采购件数 × 重量系数
      const weightFactor = row.purchaseWeight
        ? parseFloat(row.purchaseWeight)
        : 0
      row.purchasePrice = (
        row.pieceWeight *
        row.purchasePieces *
        weightFactor
      ).toFixed(2)
    },
    // 提交表单
    submitForm() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          // 验证产品明细（如果选择了产品）
          if (
            this.form.selectProduct === 'yes' &&
            this.productList.length === 0
          ) {
            this.$modal.msgError('请至少添加一条产品明细')
            return
          }

          // 提交逻辑
          this.$modal
            .confirm('确认提交付款申请？')
            .then(() => {
              // 准备提交数据
              const submitData = {
                paymentApplicationNo: this.form.paymentNo, // 采购申请单变化
                deptId: this.form.ourCompany, // 本方公司
                steelMillId: this.form.supplierName, // 供应商id
                // actualPaymentAmount: this.form.actualPaymentAmount,
                // remark: this.form.remark,
                items:
                  this.form.selectProduct === 'yes' ? this.productList : []
              }

              // 调用API提交数据
              addPurchasePaymentAdd(submitData)
                .then((response) => {
                  this.$modal.msgSuccess('提交成功')
                  // 成功后关闭抽屉并刷新父组件列表
                  this.$emit('submit-success')
                })
                .catch((error) => {
                  console.error('提交付款申请失败:', error)
                  this.$modal.msgError('提交失败，请重试')
                })
            })
            .catch(() => {})
        }
      })
    },
    // 取消
    cancel() {
      this.$modal
        .confirm('确定要取消吗？')
        .then(() => {
          this.$emit('close')
        })
        .catch(() => {})
    }
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  padding: 20px;
}

.el-card {
  margin-bottom: 20px;
}

.el-table {
  margin-top: 10px;
}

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
</style>
