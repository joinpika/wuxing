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
            <el-form-item label="供应商名称" prop="supplierName">
              <el-select
                v-model="form.supplierName"
                placeholder="请选择供应商"
                style="width: 100%"
                filterable
                clearable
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
          <el-col :span="8">
            <el-form-item label="本方公司" prop="ourCompany">
              <el-select
                v-model="form.ourCompany"
                placeholder="请选择本方公司"
                style="width: 100%"
                filterable
                clearable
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
        </el-row>
        <div class="form-line mt-10 margin-form">
          <div class="mb-10 mr-10">账户余额： {{ finaData.accountBalance }}元</div>
          <div class="mb-10 mr-10">已收票： {{ finaData.receivedInvoiceAmount }}元</div>
          <div class="mb-10 mr-10">未收票： {{ finaData.unReceivedInvoiceAmount }}元</div>
        </div>

        <el-row>
          <el-col :span="8">
            <el-form-item label="是否选择产品" prop="selectProduct">
              <el-radio-group v-model="form.selectProduct" @change="handleProductChange">
                <el-radio label="yes">是</el-radio>
                <el-radio label="no">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="本次付款申请金额" prop="actualPaymentAmount">
              <el-input
                v-model.number="form.actualPaymentAmount"
                type="number"
                :disabled="form.selectProduct === 'yes'"
                step="0.01"
                style="width: 100%"
                placeholder="请输入付款金额"
                @focus="clearZero2"
                @blur="fillZero2"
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

      <el-table show-summary :summary-method="getTableSummaries" :data="productList" border stripe>
        <el-table-column type="index" label="序号" align="center" />
        <!-- <el-table-column label="品种" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.variety"
              placeholder="请选择品种"
              size="small"
              filterable
              clearable
              @change="handleVarietyList(scope.row)"
            >
              <el-option
                v-for="item in productDataList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column> -->
        <el-table-column label="材质" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.material"
              placeholder="请选择材质"
              size="small"
              filterable
              clearable
              @change="handleMaterialList(scope.row)"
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
              :disabled="!scope.row.material"
              size="small"
              filterable
              clearable
              @change="handleSpecList(scope.row)"
            >
              <el-option
                v-for="item in scope.row.specificationOptions"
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
              :disabled="!scope.row.specification"
              placeholder="请选择米数"
              size="small"
              filterable
              clearable
              @change="handleProductList(scope.row)"
            >
              <el-option
                v-for="item in scope.row.meterLengthOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <!-- <el-table-column label="供应商" align="center" width="120px">
          <template #default="scope">
            <el-select
              v-model="scope.row.steelMillId"
              :disabled="!scope.row.meterLength"
              placeholder="请选择供应商"
              size="small"
              filterable
              clearable
              @change="handleProductInfo(scope.row)"
            >
              <el-option
                v-for="item in scope.row.steelMillOptions"
                :key="item.id"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column> -->
        <el-table-column label="件重" align="center" width="100px">
          <template #default="scope">
            <el-input
              v-model="scope.row.pieceWeight"
              :disabled="!scope.row.meterLength"
              type="number"
              :min="0"
              :precision="0"
              controls-position="right"
              size="small"
              @input="calculatePurchaseWeight(scope.row)"
              @focus="clearZero(scope.row,'pieceWeight')"
              @blur="handlePieceWeightBlur(scope.row)"
            />
          </template>
          <!-- @change="calculatePrice(scope.row)" -->
        </el-table-column>
        <el-table-column label="采购件数" align="center" width="100px">
          <template #default="scope">
            <el-input
              v-model="scope.row.purchasePieces"
              :disabled="!scope.row.meterLength"
              type="number"
              :min="0"
              :precision="0"
              controls-position="right"
              size="small"
              @focus="clearZero(scope.row,'purchasePieces')"
              @blur="handlePiecesBlur(scope.row,'purchasePieces')"
              @input="calculatePurchaseWeight(scope.row)"
            />
            <!-- <div v-if="scope.row.steelMillId && scope.row.purchasePieces<=0" class="error-txt">必须大于0</div> -->
          </template>
        </el-table-column>
        <el-table-column label="采购重量" align="center" width="100px">
          <template #default="scope">
            <el-input
              v-model="scope.row.purchaseWeight"
              :disabled="!scope.row.meterLength"
              type="number"
              :min="0"
              :precision="0"
              controls-position="right"
              size="small"
              @focus="clearZero(scope.row,'purchaseWeight')"
              @blur="handleWeightBlur(scope.row)"
              @input="calculatePurchasePieces(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="采购单价" align="center" width="100px">
          <template #default="scope">
            <el-input
              v-model="scope.row.purchasePrice"
              :disabled="!scope.row.meterLength"
              type="number"
              :min="0"
              :precision="0"
              controls-position="right"
              size="small"
              @focus="clearZero(scope.row,'purchasePrice')"
              @blur="handlePriceBlur(scope.row)"
              @input="calculatePurchasePieces(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="purchaseAmount" label="采购总价" align="center" />
        <!-- <el-table-column v-if="true" prop="infoId" label="产品id" align="center" /> -->
        <!-- <el-table-column prop="totalMarkup" label="采购成本单价" align="center" /> -->
        <el-table-column prop="referenceRegionMill" label="区域+钢厂" align="center" width="150" :show-overflow-tooltip="true"/>
        <el-table-column prop="dailyFourEPrice" label="钢铁网400E基价" align="center" width="150" :show-overflow-tooltip="true"/>
        <el-table-column prop="priceGap" label="极差" align="center" />
        <el-table-column prop="purchaseMarkupAmount" label="采购加价" align="center" />
        <el-table-column prop="tenDaySubsidy" label="旬补差" align="center" />
        <el-table-column prop="monthlyRebate" label="月返" align="center" />
        <el-table-column prop="quarterlyRebate" label="季度返" align="center" />
        <el-table-column prop="yearlyRebate" label="年返" align="center" />
        <el-table-column prop="shippingSubsidy" label="运补" align="center" />
        <el-table-column prop="otherAllowance1" label="其他" align="center" />
        <el-table-column label="操作" align="center" width="140" fixed="right">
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
      <el-button type="primary" class="form-btn" @click="submitForm">提交</el-button>
      <el-button class="form-btn" @click="cancel">取消</el-button>
    </div>
  </div>
</template>

<script>
import { getMarkup } from '@/api/bus/steelMillMarkup.js'
import { addPurchasePaymentAdd } from '@/api/bus/purchasePayment.js'
import { listSteelMill, getSteelMillFinance } from '@/api/bus/steelMill.js'
import { listProduct, listProductMaterial, listProductType, listProductTypeCompany, listProductSpec, listProductLength, listProductMaterials, listSpecificationsBySupplierMaterial } from '@/api/bus/product.js'
import { listSupplierList, listLengthList, listProductMaterList, listProductSpecificationList, listLengthsBySupplierMaterialSpec } from '@/api/bus/product.js'
import { purchasePayAudit } from '@/api/bus/purchaseDetail.js'
import { listDeptByIds } from '@/api/system/dept.js'
import { listOurCompanyAll } from '@/api/bus/index.js'
export default {
  name: 'AddPaymentInfo',
  props: {
    // 接收父组件传递的供应商选项
    supplierOptions: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      ourCompanyOptions: [],
      curMaterialMap: {},
      curSpecMap: {},
      curLengthMap: {},
      curMillMap: {},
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
          // {
          //   type: 'number',
          //   min: 0.01,
          //   message: '付款金额必须大于0',
          //   trigger: 'blur'
          // }
          {
            validator: this.validatePaymentAmount,
            trigger: 'blur'
          }
        ]
      },
      // 产品明细列表
      productList: [],
      // 产品数据列表（从API获取）
      productDataList: [],
      // 下拉选项数据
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
      ],
      infoList: []
    }
  },
  computed: {
  // 付款金额：自动 or 手动
    actualPaymentAmount: {
      get() {
      // 如果选择了产品，自动计算
        if (this.form.selectProduct === 'yes') {
          return this.totalAmount
        }
        // 否则用用户输入的值
        return this.form.actualPaymentAmount
      },
      set(val) {
      // 只有没选择产品时才能手动修改
        // if (this.form.selectProduct !== 'yes') {
        //   const num = Number(val)
        //   this.form.actualPaymentAmount = isNaN(num) ? 0 : num
        // }
      // 如果选择了产品，这个setter不会生效
      }
    },

    totalAmount() {
      return this.productList.reduce((sum, row) => {
        const amount = Number(row.purchaseAmount) || 0
        return sum + amount
      }, 0).toFixed(2)
    }
  },
  watch: {
  // 自动模式时，合计一变就刷进去
    totalAmount(val) {
      if (this.form.selectProduct === 'yes') {
        this.form.actualPaymentAmount = val
      }
    }
  },
  created() {
    // this.getDeptOptions()
    // 组件创建时获取产品数据
    // this.getProductData()
    // this.getMaterial()
    // this.getProductType()
    // this.getProductMaterial()
    // this.getSpecification()
    // this.getSteel()
    this.getProductLength()
    this.getSerialNo()
    this.getInfo()
  },
  methods: {
    // 件数
    handlePiecesBlur(row) {
      this.fillZero(row, 'purchasePieces') // 先兜底
      if (Number(row.purchasePieces) <= 0) {
        row.purchaseWeight = 0 // 件数没了才清重量
      }
    },
    // 件重
    handlePieceWeightBlur(row) {
      this.fillZero(row, 'pieceWeight')
      if (Number(row.pieceWeight) <= 0) {
        row.purchaseWeight = 0 // 件重没了 → 重量归零
      }
      // this.calculatePurchaseWeight(row) // 重新算一遍
    },
    // 重量
    handleWeightBlur(row) {
      this.fillZero(row, 'purchaseWeight')
      if (Number(row.purchaseWeight) <= 0) {
        row.purchaseAmount = 0 // 重量没了 → 总价归零
      }
      this.calculatePurchasePieces(row) // 重新算总价
    },
    // 单价
    handlePriceBlur(row) {
      this.fillZero(row, 'purchasePrice')
      if (Number(row.purchasePrice) <= 0) {
        row.purchaseAmount = 0 // 单价没了 → 总价归零
      }
      this.calculatePurchasePieces(row) // 重新算总价
    },
    validatePaymentAmount(rule, value, callback) {
    // 使用 computed 的实际值进行验证
      const amount = this.actualPaymentAmount
      if (amount === '' || amount === null || amount === undefined) {
        callback(new Error('请输入付款金额'))
      } else if (Number(amount) <= 0) {
        callback(new Error('付款金额必须大于0'))
      } else {
        callback()
      }
    },
    calculatePurchasePieces(row) {
      // 采购总价 = 入库重量 * 采购单价
      this.$nextTick(() => {
        const weight = Number(row.purchaseWeight) || 0
        const price = Number(row.purchasePrice) || 0
        row.purchaseAmount = (weight * price).toFixed(2)
      })
    },
    // 计算入库重量
    calculatePurchaseWeight(row) {
      // 入库重量 = 入库件数 * 件重
      this.$nextTick(() => {
        const pieces = Number(row.purchasePieces) || 0
        const pieceWeight = Number(row.pieceWeight) || 0
        row.purchaseWeight = (pieces * pieceWeight).toFixed(2)

        this.calculatePurchasePieces(row)
      })
    },
    // 聚焦时清掉 0
    clearZero(row, key) {
      if (Number(row[key]) === 0) row[key] = ''
    },
    // 失焦时补回 0
    fillZero(row, key) {
      if (row[key] === '' || row[key] == null) row[key] = 0

      // 2. 负数/0 拦截
      const val = Number(row[key])
      if (val < 0) row[key] = 0 // 静默重置

      // if (row.purchasePieces <= 0) row.purchaseWeight = 0 // 件数
      // if (row.pieceWeight <= 0) row.purchaseWeight = 0 // 静默重置
      // if (row.purchasePrice <= 0) row.purchaseAmount = 0 // 静默重置
      // if (row.purchaseWeight <= 0) row.purchaseAmount = 0 // 静默重置
    },
    clearZero2() {
      if (this.form.actualPaymentAmount === 0) {
        this.form.actualPaymentAmount = '' // 触发 setter
      }
    },
    fillZero2() {
      if (this.form.actualPaymentAmount === '' || this.form.actualPaymentAmount == null || this.form.actualPaymentAmount < 0) {
        this.form.actualPaymentAmount = 0 // 触发 setter
      }
    },
    // 根据产品品种获取材质列表
    handleVarietyList(row) {
      // 清空后续字段
      row.material = ''
      row.specification = ''
      row.meterLength = ''
      row.steelMillId = ''
      row.infoId = ''
      row.pieceWeight = 0

      // 清空后续选项
      row.materialOptions = []
      row.specificationOptions = []
      row.meterLengthOptions = []
      row.steelMillOptions = []
      if (!row.variety) return
      // const params = {
      //   productType: row.variety
      // }
      listProductMaterList().then(res => {
        if (res.code === 200) {
          row.materialOptions = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 根据供应商材质获取规格列表
    handleMaterialList(row) {
      if (!row.material) return

      row.specification = ''
      row.meterLength = ''
      row.steelMillId = ''
      row.infoId = ''
      row.pieceWeight = 0

      row.specificationOptions = []
      row.meterLengthOptions = []
      row.steelMillOptions = []
      const params = {
        material: row.material,
        steelMillId: this.form.supplierName
      }
      console.log('params', params)
      listSpecificationsBySupplierMaterial(params).then(res => {
        console.log('材质', res)
        if (res.code === 200) {
          row.specificationOptions = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 根据品种材质规格获取米数列表
    handleSpecList(row) {
      if (!row.specification) return

      row.meterLength = ''
      row.steelMillId = ''
      row.infoId = ''
      row.pieceWeight = 0

      row.meterLengthOptions = []
      row.steelMillOptions = []
      const params = {
        material: row.material,
        specification: row.specification,
        steelMillId: this.form.supplierName
      }
      listLengthsBySupplierMaterialSpec(params).then(res => {
        if (res.code === 200) {
          row.meterLengthOptions = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 根据材质规格米数获取产品列表
    handleProductList(row) {
      row.infoId = ''
      row.pieceWeight = 0

      const params = {
        material: row.material,
        specification: row.specification,
        length: row.meterLength,
        steelMillId: this.form.supplierName
      }
      listProduct(params).then(res => {
        if (res.code === 200) {
          row.infoId = res.rows[0].id
          row.pieceWeight = res.rows[0].pieceWeight

          this.fetchMarkupForRow(row)
        }
      })
    },
    // 根据品种材质规格米数获取供应商列表
    handleSupplierList(row) {
      if (!row.meterLength) return

      row.steelMillId = ''
      row.infoId = ''
      row.pieceWeight = 0

      row.steelMillOptions = []
      const params = {
        material: row.material,
        specification: row.specification,
        length: row.meterLength
      }
      listSupplierList(params).then(res => {
        if (res.code === 200) {
          row.steelMillOptions = res.data.map(item => ({
            label: item.steelMillName,
            value: item.steelMillId
          }))
        }
      })
    },
    // 查询产品信息
    handleProductInfo(row) {
      if (!row.steelMillId) return
      row.infoId = ''
      row.pieceWeight = 0

      const params = {
        material: row.material,
        specification: row.specification,
        length: row.meterLength,
        steelMillId: row.steelMillId
      }
      listProduct(params).then(res => {
        if (res.code === 200) {
          row.infoId = res.rows[0].id
          row.pieceWeight = res.rows[0].pieceWeight

          this.fetchMarkupForRow(row)
        }
      })
    },

    handleProductChange(value) {
      // if (value) {
      //   this.form.actualPaymentAmount = 0.00
      // }
      this.form.actualPaymentAmount = 0
      if (value === 'yes') {
        // 清掉金额字段的校验痕迹
        this.$nextTick(() => this.$refs.form.clearValidate(['actualPaymentAmount']))
      } else {
        // 切回“否”时重新校验一次
        this.$nextTick(() => this.$refs.form.validateField('actualPaymentAmount'))
      }
    },
    // 查询产品信息
    getInfo() {
      listProduct().then(res => {
        this.infoList = res.rows
      })
    },
    async fetchMarkupForRow(row) {
      // 1. 直接取出页面字段（保持原名）
      const { material, specification, meterLength } = row

      // 2. 映射成接口字段
      const length = meterLength
      const steelMillId = this.form.supplierName

      // 3. 五要素齐全再查
      if (!material || !specification || !length || !steelMillId) return
      // 4. 调接口
      try {
        const res = await getMarkup({
          material,
          specification,
          steelMillId
        })
        const m = res.data || {}
        // 1. 加价字段
        Object.assign(row, {
          purchasePrice: m.totalMarkup ?? 0, // 采购单价
          totalMarkup: m.totalMarkup ?? 0, // 采购成本单价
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
      if (!value) {
        this.finaData = {
          accountBalance: '0.00',
          receivedInvoiceAmount: '0.00',
          unReceivedInvoiceAmount: '0.00'
        } 
        return
      }

      const selectedSupplier = this.supplierOptions.find(item => item.value === value)
      console.log(selectedSupplier, '=======selectedSupplier')
      if (selectedSupplier && selectedSupplier.companyIds) {
        listDeptByIds(selectedSupplier.companyIds).then(res => {
          if (res.code === 200) {
            this.ourCompanyOptions = res.data.map(item => ({
              label: item.deptName,
              value: item.deptId
            }))
          }
        })
      } else {
        this.form.ourCompany = null
        this.ourCompanyOptions =[]
        this.$message.error('该供应商未关联本方公司')
        return
      }

      this.getSupplierFinance(value)
      this.getProductMaterials()
    }, 
    // 查询供应商财务信息
    getSupplierFinance(id) {
      if (!id) {
        this.finaData = {
          accountBalance: '0.00',
          receivedInvoiceAmount: '0.00',
          unReceivedInvoiceAmount: '0.00'
        }
        return
      }
      getSteelMillFinance(id).then(res => {
        if (res.code === 200) {
          this.finaData = res.data.total
        }
      })
    },
    // 添加产品项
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
          this.specificationOptions = res.rows.map(item => ({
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
          this.materialOptions = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 根据供应商查询材质
    getProductMaterials() {
      if (!this.form.supplierName) {
        this.materialOptions = []
        return
      }
      const params = {
        steelMillId: this.form.supplierName
      }
      listProductMaterials(params).then(res => {
        if (res.code === 200) {
          this.materialOptions = res.data.map(item => ({
            label: item,
            value: item
          }))
          console.log('first', this.materialOptions)
        }
      })
    },
    // 查询产品品种
    getProductType() {
      const params = {
        supplier: this.form.supplierName
      }
      listProductTypeCompany(params).then(res => {
        if (res.code === 200) {
          this.productDataList = res.rows.map(item => ({
            label: item,
            value: item
          }))
          console.log('first', this.productDataList)
        }
      })
    },
    // 查询产品材质
    getProductMaterial() {
      listProductMaterList().then(res => {
        if (res.code === 200) {
          this.materialOptions = res.rows.map(item => ({
            label: item,
            value: item
          }))
          console.log('first', this.materialOptions)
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
    // getProductData() {
    //   listProduct()
    //     .then((response) => {
    //       if (response.code === 200) {
    //         this.productDataList = response.rows || response.data || []
    //         // 根据产品数据生成品种选项
    //         this.generateVarietyOptions()
    //       }
    //     })
    //     .catch((error) => {
    //       console.error('获取产品数据失败:', error)
    //       this.$modal.msgError('获取产品数据失败')
    //     })
    // },
    // 根据产品数据生成品种选项
    // generateVarietyOptions() {
    //   const varietySet = new Set()
    //   this.productDataList.forEach((product) => {
    //     if (product.productType) {
    //       varietySet.add(product.productType)
    //     }
    //   })

    //   this.varietyOptions = Array.from(varietySet).map((variety) => ({
    //     label: variety,
    //     value: variety
    //   }))
    // },
    addProductItem() {
      if(!this.form.supplierName){
        this.$modal.msgError('请先选择供应商')
        return
      }
      // 新增产品项
      this.productList.push({
        infoId: '',
        variety: '',
        material: '',
        specification: '',
        meterLength: '',
        steelMillId: '',
        pieceWeight: 0,
        purchasePieces: 0,
        purchaseWeight: 0,
        purchasePrice: 0,
        purchaseAmount: 0,
        materialOptions: [],
        specificationOptions: [],
        meterLengthOptions: [],
        steelMillOptions: [],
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
      // 自动模式时，把新增后的合计立即写回
      if (this.form.selectProduct === 'yes') {
        this.$nextTick(() => {
          this.form.actualPaymentAmount = this.totalAmount
        })
      }
    },
    // 删除产品项
    deleteProductItem(index) {
      this.productList.splice(index, 1)
      // 自动模式时，把新增后的合计立即写回
      if (this.form.selectProduct === 'yes') {
        this.$nextTick(() => {
          this.form.actualPaymentAmount = this.totalAmount
        })
      }
    },
    /* 品种变化 → 算材质选项 + 唯一即自动 */
    handleVarietyChange(row) {
      if (!row.variety) return
      /* ===== 新增：品种唯一即全部自动填充（含 infoId） ===== */
      const once = this.infoList.filter(p => p.productType === row.variety)
      if (once.length === 1) {
        const p = once[0]
        row.infoId = p.id || ''// 产品主键
        row.material = p.material || ''
        row.specification = p.specification || ''
        row.meterLength = p.length || ''
        row.steelMillId = p.steelMillId || ''
        row.pieceWeight = p.pieceWeight || 0

        // 把下拉选项也补全，防止空指针
        // row.materialOptions = [p.material]
        // row.specificationOptions = [p.specification]
        // row.meterLengthOptions = [p.length]
        // row.steelMillOptions = [p.steelMillId]

        this.fetchMarkupForRow(row) // 立即查加价
        return // 不再走后面级联
      }
      // 1. 材质
      const key = row.variety
      if (!this.curMaterialMap[key]) {
        this.curMaterialMap[key] = [...new Set(
          this.infoList.filter(p => p.productType === row.variety)
            .map(p => p.material)
        )]
      }
      row.materialOptions = this.curMaterialMap[key]
      row.infoId = '' // 先清空
      row.material = '' // 先清空
      row.specification = ''
      row.meterLength = ''
      row.steelMillId = ''
      row.pieceWeight = 0
      if (row.materialOptions.length === 1) {
        row.material = row.materialOptions[0]
        this.handleMaterialChange(row)
      }
    },

    /* 材质变化 → 算规格 */
    handleMaterialChange(row) {
      if (!row.material) return
      const key = `${row.variety}|${row.material}`
      if (!this.curSpecMap[key]) {
        this.curSpecMap[key] = [...new Set(
          this.infoList.filter(p =>
            p.productType === row.variety && p.material === row.material
          ).map(p => p.specification)
        )]
      }
      row.specificationOptions = this.curSpecMap[key]
      row.infoId = ''
      row.specification = ''
      row.meterLength = ''
      row.steelMillId = ''
      row.pieceWeight = 0
      if (row.specificationOptions.length === 1) {
        row.specification = row.specificationOptions[0]
        this.handleSpecChange(row)
      }
    },

    /* 规格变化 → 算米数 */
    handleSpecChange(row) {
      if (!row.specification) return
      const key = `${row.variety}|${row.material}|${row.specification}`
      if (!this.curLengthMap[key]) {
        this.curLengthMap[key] = [...new Set(
          this.infoList.filter(p =>
            p.productType === row.variety &&
        p.material === row.material &&
        p.specification === row.specification
          ).map(p => p.length)
        )]
      }
      row.meterLengthOptions = this.curLengthMap[key]
      row.infoId = ''
      row.meterLength = ''
      row.steelMillId = ''
      row.pieceWeight = 0
      if (row.meterLengthOptions.length === 1) {
        row.meterLength = row.meterLengthOptions[0]
        this.handleLengthChange(row)
      }
    },

    /* 米数变化 → 算供应商 */
    handleLengthChange(row) {
      if (!row.meterLength) return
      const key = `${row.variety}|${row.material}|${row.specification}|${row.meterLength}`
      if (!this.curMillMap[key]) {
        this.curMillMap[key] = [...new Set(
          this.infoList.filter(p =>
            p.productType === row.variety &&
        p.material === row.material &&
        p.specification === row.specification &&
        p.length === row.meterLength
          ).map(p => p.steelMillId)
        )]
      }
      row.steelMillOptions = this.curMillMap[key]
      row.infoId = ''
      row.steelMillId = ''
      row.pieceWeight = 0
      if (row.steelMillOptions.length === 1) {
        row.steelMillId = row.steelMillOptions[0]
        this.handleMillChange(row)
      }
    },

    /* 供应商变化 → 唯一产品 → 带 productId 并查加价 */
    handleMillChange(row) {
      if (!row.steelMillId) return
      // 找唯一产品
      const one = this.infoList.find(p =>
        p.productType === row.variety &&
    p.material === row.material &&
    p.specification === row.specification &&
    p.length === row.meterLength &&
    p.steelMillId === row.steelMillId
      )
      if (one) {
        row.infoId = one.id
        // row.productId = one.productId // ✅ 关键字段
        row.pieceWeight = one.pieceWeight || 0
        this.fetchMarkupForRow(row) // 查加价
      } else {
        row.infoId = ''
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
      // ✅ 强制同步金额
      this.form.actualPaymentAmount = Number(this.actualPaymentAmount)

      this.$refs.form.validate((valid) => {
        if (!valid) return
        // 验证产品明细（如果选择了产品）
        if (this.form.selectProduct === 'yes') {
          if (this.productList.length === 0) {
            this.$modal.msgError('请至少添加一条产品明细')
            return
          }
          // 2. 统一数值校验
          const errRows = this.productList.filter(
            row => (
              Number(row.pieceWeight) <= 0 ||
          Number(row.purchasePieces) <= 0 ||
          Number(row.purchaseWeight) <= 0 ||
          Number(row.purchasePrice) <= 0
            )
          )
          if (errRows.length) {
            this.$modal.msgError(
              `存在件重/件数/重量/单价为 0 的明细，请检查后再提交！`
            )
            return
          }
        }

        // 提交逻辑
        this.$modal
          .confirm('确认提交付款申请？')
          .then(() => {
            const itemsData = this.productList.map(item => {
              return {
                // paymentId: this.form.paymentNo, // 付款单id
                productId: item.infoId, // 产品id
                steelMillId: this.form.supplierName, // 供应商id
                purchasePieces: item.purchasePieces, // 采购件数
                purchaseWeight: item.purchaseWeight, // 采购重量
                pieceWeight: item.pieceWeight, // 件重
                purchaseUnitPrice: item.purchasePrice// 采购单价
              }
            })
            // 准备提交数据
            const submitData = {
              paymentApplicationNo: this.form.paymentNo, // 采购申请单变化
              deptId: this.form.ourCompany, // 本方公司
              steelMillId: this.form.supplierName, // 供应商id
              applyAmount: this.form.actualPaymentAmount,
              purchaseTotalAmount: this.form.actualPaymentAmount,
              remark: this.form.remark,
              details:
                  this.form.selectProduct === 'yes' ? itemsData : []
            }
            console.log('submitData', submitData)
            // 调用API提交数据
            addPurchasePaymentAdd(submitData)
              .then((res) => {
                if (res.code === 200) {
                  if (res.data) {
                    this.getReview(res.data)
                  }
                  this.$modal.msgSuccess('提交成功')
                  this.$emit('success')
                }
              })
              .catch((error) => {
                console.error('提交付款申请失败:', error)
                this.$modal.msgError('提交失败，请重试')
              })
          })
          .catch(() => {})
      })
    },
    getReview(id) {
      purchasePayAudit({}, id).then(res => {
        if (res.code === 200) {
          this.$message.success('已进入审批流程!')
          this.$parent.getList()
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
.error-txt {
color: #f56c6c;
font-size: 12px;
line-height: 1.2;
margin-top: 2px;
}
</style>
