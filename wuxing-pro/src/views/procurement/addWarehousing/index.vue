<template>
  <div class="app-container">
    <!-- 基本信息区域 -->
    <el-card header="基本信息" style="margin-bottom: 20px">
      <el-form ref="form" :model="form" :rules="rules" label-width="150px">
        <el-row>
          <!-- <el-col :span="8">
            <el-form-item label="采购入库编号" prop="warehousingNo">
              <el-input v-model="form.warehousingNo" placeholder="请输入采购入库编号" disabled />
            </el-form-item>
          </el-col> -->
          <el-col :span="8">
            <el-form-item label="供应商名称" prop="supplierName">
              <el-select
                v-model="form.supplierName"
                placeholder="请选择供应商名称"
                style="width: 100%"
                filterable
                clearable
                @change="handleSupplierChange"
              >
                <el-option v-for="item in supplierOptions" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="本方公司" prop="deptId">
              <el-select v-model="form.deptId" placeholder="请选择本方公司" style="width: 100%" filterable clearable @change="handleOurCompanyChange">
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
        <el-row>
            <el-col :span="8">
              <el-form-item label="钢厂编号" prop="supplierNo">
                 <el-input v-model="form.supplierNo"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="订单收件地址" prop="orderAddress">
                 <el-input v-model="form.orderAddress"></el-input>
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
            <el-form-item label="是否关联框架合同" prop="relatedContract">
              <el-radio-group v-model="form.relatedContract" @change="handleContractChange">
                <el-radio label="yes">是</el-radio>
                <el-radio label="no">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col v-if="form.relatedContract === 'yes'" :span="8">
            <el-form-item label="请选择合同" prop="contractId" :required="form.relatedContract === 'yes'">
              <el-select v-model="form.contractId" placeholder="请选择合同" style="width: 100%">
                <el-option v-for="item in contractOptions" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col v-if="form.relatedContract === 'no'" :span="8">
            <el-form-item label="合同附件" prop="fileContract" :required="form.relatedContract === 'no'">
              <single-upload v-model="form.fileContract" @success="onUploadSuccess" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注信息" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 产品明细表格 -->
    <el-card header="产品明细">
      <div style="margin-bottom: 15px" >
        <el-button type="primary" size="small" @click="addProductItem">
          <i class="el-icon-plus" /> 新增产品
        </el-button>
        <el-button type="info" size="small" icon="el-icon-download" @click="handleDownloadTemplate" style="margin-left: 10px;">
          下载导入模板
        </el-button>
        <el-upload
          action="#"
          :http-request="uploadImport"
          :show-file-list="false"
          accept=".xlsx, .xls"
          style="display: inline-block; margin-left: 10px;"
        >
          <el-button type="warning" size="small" icon="el-icon-upload2" :loading="importLoading">导入</el-button>
        </el-upload>
        
      </div>

      <!-- 123 -->
      <el-table
        ref="productTable"
        v-loading="loading"
        :data="productList"
        style="margin-bottom: 30px;"
        border
        stripe
        show-summary
        :summary-method="getTableSummaries"
      >
        <el-table-column type="index" label="序号" align="center" />
        <!-- <el-table-column label="品种" align="center">
          <template #default="scope">
            <el-select v-model="scope.row.variety" placeholder="请选择品种" size="small" filterable clearable
              @change="handleVarietyList(scope.row)">
              <el-option v-for="item in productDataList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </template>
        </el-table-column> -->
        <el-table-column label="材质" align="center" width="140">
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
              :disabled="!scope.row.specification || !scope.row.material"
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
        <!-- <el-table-column label="钢厂" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.steelMillId"
              :disabled="!scope.row.meterLength"
              placeholder="请选择钢厂"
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
        <el-table-column label="仓库" align="center" width="130">
          <template #default="scope">
            <el-select v-model="scope.row.warehouse" placeholder="请选择仓库" size="small" filterable clearable>
              <el-option v-for="item in warehouseList" :key="item.id" :label="item.warehouseName" :value="item.id" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="仓库（钢厂库）" align="center">
          <template #default="scope">
            <el-select v-model="scope.row.warehouseSupplier" placeholder="请选择仓库" size="small" filterable clearable @change="handleWarehouseSupplierChange(scope.row)">
              <el-option v-for="item in scope.row.warehouseSupplierOptions || []" :key="item.warehouseId" :label="item.warehouseName" :value="item.warehouseId" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="总重量" align="center" prop="totalWeightSupplier" />
        <el-table-column label="件重" align="center" prop="pieceWeight" />
        <el-table-column label="入库件数" align="center" prop="warehousingPieces">
          <template #default="scope">
            <el-input
              v-model="scope.row.warehousingPieces"
              type="number"
              :min="0"
              :precision="0"
              controls-position="right"
              size="small"
              @input="limitDecimalPrecision(scope.row, 'warehousingPieces', 1); calculateWarehousingWeight(scope.row)"
              @focus="clearZero(scope.row, 'warehousingPieces')"
              @blur="handlePriceBlur(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="入库重量" align="center" prop="warehousingWeight">
          <template #default="scope">
            <el-input
              v-model="scope.row.warehousingWeight"
              type="number"
              :min="0"
              :precision="0"
              controls-position="right"
              size="small"
              @input="limitDecimalPrecision(scope.row, 'warehousingWeight', 3); calculateTotalAmount(scope.row)"
              @focus="clearZero(scope.row, 'warehousingWeight')"
              @blur="fillZero(scope.row, 'warehousingWeight')"
            />
          </template>
        </el-table-column>
        <el-table-column label="入库单价" align="center">
          <template #default="scope">
            <el-input
              v-model="scope.row.unitPrice"
              type="number"
              :min="0"
              :precision="0"
              controls-position="right"
              size="small"
              @input="limitDecimalPrecision(scope.row, 'unitPrice', 3); calculateTotalAmount(scope.row)"
              @focus="clearZero(scope.row, 'unitPrice')"
              @blur="fillZero(scope.row, 'unitPrice')"
            />
          </template>
        </el-table-column>
        <el-table-column label="入库总价" align="center" prop="totalAmount">
          <template #default="scope">
            <el-input
              v-model="scope.row.totalAmount"
              disabled
              size="small"
              @focus="clearZero(scope.row, 'totalAmount')"
              @blur="fillZero(scope.row, 'totalAmount')"
            />
          </template>
        </el-table-column>
        
        <el-table-column label="采购参考单价" align="center" prop="totalMarkup" />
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
      </el-table>
    </el-card>

    <!-- 操作按钮 -->
    <div class="form-submit">
      <el-button type="primary" v-if="!queryId" class="form-btn" @click="submitForm">提交</el-button>
      <el-button type="primary" v-if="queryId"  class="form-btn" @click="submitForm">入库</el-button>
      <el-button class="form-btn" @click="cancel">取消</el-button>
    </div>

    <el-dialog title="导入结果" :visible.sync="importResultVisible" width="50%" append-to-body>
      <div v-if="errorData.length > 0">
        <p>导入完成，存在 {{ errorData.length }} 条失败记录。</p>
        <div style="margin-bottom: 10px;">
          <download-excel
            :data="errorData"
            :fields="errorExcelFields"
            name="采购入库导入失败记录.xlsx"
          >
            <el-button type="danger" size="small" icon="el-icon-download">下载失败记录</el-button>
          </download-excel>
        </div>
        <el-table
          ref="errorTable"
          :data="errorData"
          border
          height="300px"
        >
          <el-table-column prop="material" label="材质" />
          <el-table-column prop="specification" label="规格" />
          <el-table-column prop="meterLength" label="米数" />
          <el-table-column prop="errorMsg" label="错误信息" show-overflow-tooltip />
        </el-table>
      </div>
      <div v-else>
        <p>导入成功！</p>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="importResultVisible = false">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { listUnboundContract } from '@/api/bus/busPurchaseContract.js'
import { getMarkup } from '@/api/bus/steelMillMarkup.js'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { addInbound } from '@/api/bus/warehouseTransaction.js'
import SingleUpload from '@/components/upload/index.vue'
import { listSteelMill, getSteelMillFinance } from '@/api/bus/steelMill.js'
import { listGetStock, listStockWarehouseList } from '@/api/bus/stock.js'
import { listProduct, listSupplierList, listProductMaterial, listProductType, listProductSpec, listProductLength, listProductMaterList, listProductMaterials, listSpecificationsBySupplierMaterial, listLengthsBySupplierMaterialSpec } from '@/api/bus/product.js'
import { listSpecificationList, listLengthList, listMaterialList } from '@/api/bus/stock.js'
import { listOurCompanyAll } from '@/api/bus/index.js'
import { listDeptByIds } from '@/api/system/dept.js'
import { importTemplate, importData, getInbound } from '@/api/system/inbound.js'
import { getPurchaseDetailEcho } from '@/api/bus/purchaseDetail.js'
import { saveAs } from 'file-saver'
import JsonExcel from 'vue-json-excel'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  name: 'AddWarehousing',
  mixins: [useColumnAutoWidth],
  components: {
    SingleUpload,
    'download-excel': JsonExcel
  },
  // props: {
  //   // 接收父组件传递的本方公司选项
  //   ourCompanyOptions: {
  //     type: Array,
  //     default: () => []
  //   },
  //   // 接收父组件传递的供应商选项
  //   supplierOptions: {
  //     type: Array,
  //     default: () => []
  //   }
  // },
  data() {
    return {
      // 导入相关
      importLoading: false,
      importResultVisible: false,
      errorData: [],
      errorExcelFields: {
        '材质': 'material',
        '规格': 'specification',
        '米数': 'meterLength',
        '仓库': 'warehouse',
        '钢厂仓库': 'steelMillWarehouseName',
        '入库件数': 'warehousingPieces',
        '入库单价': 'unitPrice',
        '错误信息': 'errorMsg'
      },
      materialOptions: [],
      contractOptions: [],
      curMaterialMap: {},
      curSpecMap: {},
      curLengthMap: {},
      curMillMap: {},
      finaData: {
        accountBalance: '0.00',
        receivedInvoiceAmount: '0.00',
        unReceivedInvoiceAmount: '0.00'
      },
      // 表单数据
      form: {
        fileContract: '',
        warehousingNo: '',
        deptId: '',
        supplierName: '',
        accountBalance: '0.00',
        receivedInvoice: '0.00',
        unreceivedInvoice: '0.00',
        relatedContract: 'no',
        contractId: '',
        remark: ''
      },
      // 表单验证规则
      // rules: {},
      warehouseList: [],
      warehouseListSupplier: [],
      // 产品明细列表
      productList: [],
      // 产品数据列表（从API获取）
      productDataList: [],
      ourCompanyOptions: [],
      // 下拉选项数据（从父组件传递）
      // ourCompanyOptions 和 supplierOptions 现在通过props接收
      varietyOptions: [
        { label: '螺纹钢', value: 'rebar' },
        { label: '线材', value: 'wire' },
        { label: '板材', value: 'plate' },
        { label: '型材', value: 'section' }
      ],
      specificationOptions: [
        { label: 'Φ12', value: '12' },
        { label: 'Φ14', value: '14' },
        { label: 'Φ16', value: '16' },
        { label: 'Φ18', value: '18' },
        { label: 'Φ20', value: '20' }
      ],
      meterLengthOptions: [
        { label: '6米', value: '6' },
        { label: '9米', value: '9' },
        { label: '12米', value: '12' }
      ],
      steelMillOptions: [
        { label: '宝钢', value: 'baosteel' },
        { label: '鞍钢', value: 'ansteel' },
        { label: '武钢', value: 'wusteel' },
        { label: '首钢', value: 'shougang' },
        { label: '沙钢', value: 'shagang' }
      ],
      currentTime: this.$moment().format('YYYYMMDDHHmmssSSS'), // 当前时间
      loading: false,
      // 本方公司选项
      deptOptions: [],
      // 供应商选项
      supplierOptions: [],
      // 缓存变量
      cachedFormData: null,
      cachedProductList: null,
      //采购入库单id
      queryId:this.$route.query.id
    }
  },
  watch: {
    productList: {
      handler() {
        this.autoFitColumns('productTable')
      },
      deep: true
    },
    errorData: {
      handler() {
        this.autoFitColumns('errorTable')
      },
      deep: true
    }
  },
  computed: {
    rules() {
      return {
        warehousingNo: [
          { required: true, message: '请输入采购入库编号', trigger: 'blur' }
        ],
        deptId: [
          { required: true, message: '请选择本方公司', trigger: 'change' }
        ],
        supplierName: [
          { required: true, message: '请选择供应商名称', trigger: 'change' }
        ],
        contractId: [
          { required: this.form.relatedContract === 'yes', message: '请选择合同', trigger: 'change' }
        ],
        fileContract: [
          { required: this.form.relatedContract === 'no', message: '请上传合同附件', trigger: 'change' }
        ]
      }
    },
    // 计算总件数
    totalPieces() {
      return this.productList.reduce(
        (sum, item) => sum + (Number(item.warehousingPieces) || 0),
        0
      )
    },
    // 计算总重量
    totalWeight() {
      return this.productList.reduce((sum, item) => sum + (Number(item.warehousingWeight) || 0), 0)
    },
    // 计算总金额
    totalAmount() {
      return this.productList.reduce((sum, item) => sum + (Number(item.totalAmount) || 0), 0)
    }
  },
  created() {
    // 组件创建时获取产品数据
    // this.getProductData()
    this.getSerialNo()
    // this.getDeptOptions()
    this.getSupplierOptions()
    // this.getMaterial()
    // this.getProductType()
    // this.getSpecification()
    // this.getSteel()
    // this.getInfo()
    this.getWarehouse()
    // this.getContractTemplate()
    if(this.queryId){
      this.loadInboundInfo()
      // 初始化 表格数据 productList 
      
    }
  },
  mounted() {
    this.autoFitColumns('productTable')
    this.autoFitColumns('errorTable')
  },
  activated() {
    // 页面被激活时的操作，恢复之前保存的数据
    if (this.cachedFormData) {
      this.form = { ...this.cachedFormData }
    }
    if (this.cachedProductList) {
      this.productList = [...this.cachedProductList]
    }
    // 重新获取选项数据
    // this.getDeptOptions()
    this.getSupplierOptions()
    this.getWarehouse()
  },
  deactivated() {
    // 页面被停用时的操作，保存当前数据
    this.cachedFormData = { ...this.form }
    this.cachedProductList = [...this.productList]
  },
  methods: {
    async loadInboundInfo() {
      try {
        const res = await getInbound(this.queryId)
        if (res.code !== 200) return

        const data = res.data || {}
        this.form.id=this.queryId
        this.form.warehousingNo = data.inboundNo || ''
        this.form.deptId = data.deptId || ''
        this.ourCompanyOptions=[{value:data.deptId,label:data.deptName}]
        this.form.supplierName = data.supplierId || ''

      
        this.$set(this.form, 'purchaseNo', data.purchaseNo || '')
        this.$set(this.form, 'orderAddress', data.orderAddress || '')
        this.$set(this.form, 'status', data.status)
        this.$set(this.form, 'totalQuantity', data.totalQuantity || '')
        this.$set(this.form, 'totalWeight', data.totalWeight || '')
        this.$set(this.form, 'totalAmount', data.totalAmount || '')
        this.$set(this.form, 'contractName', data.contractName || '')
        this.$set(this.form, 'isFrameworkContract', data.isFrameworkContract)
        this.$set(this.form, 'contractUrl', data.contractUrl || '')
        this.$set(this.form, 'deptName', data.deptName || '') 
        this.$set(this.form, 'purchaseId', data.purchaseId || '')

        if (data.purchaseId) {
          await this.loadPurchaseDetailList(data.purchaseId)
        }

        if (data.isFrameworkContract === 1) {
          this.form.relatedContract = 'yes'
          this.form.contractId = data.contractId || ''
          this.form.fileContract = ''
          this.getContractTemplate()
        } else {
          this.form.relatedContract = 'no'
          this.form.contractId = ''
          this.form.fileContract = data.contractUrl || ''
        }
      } catch (e) {

      }
    },
    async loadPurchaseDetailList(purchaseId) {
      try {
        const query = {
          steelMillId: this.form.supplierName,
          warehouseDeptId: this.form.deptId
        }
        const res = await getPurchaseDetailEcho(purchaseId,query)
        if (res.code !== 200) return

        const rows = res.data || []
        this.productList = rows.map((item) => {
          const warehousingPieces = Number(item.requiredPurchasePieces ?? item.purchasePieces ?? 0)
          const warehousingWeight = Number(item.requiredPurchaseWeight ?? item.purchaseWeight ?? 0)
          const unitPrice = Number(item.purchaseCostUnitPrice ?? item.purchaseUnitPrice ?? item.unitPrice ?? 0)
          const totalAmount = (warehousingWeight * unitPrice).toFixed(2)

          const material = item.material || ''
          const specification = item.specification || ''
          const meterLength = item.length != null ? String(item.length) : ''

          return { 
            infoId: item.productId || item.infoId || '',
            variety: item.productType || '',
            material,
            specification,
            meterLength,
            steelMill: item.steelMillName || '',
            pieceWeight: item.pieceWeight || 0,
            warehousingPieces,
            warehousingWeight,
            totalAmount,
            referenceCostPrice: item.purchaseCostUnitPrice ?? '',
            unitPrice,
            warehouse: item.warehouseId || '', 
            totalWeightSupplier: item.totalWeightSupplier || 0,
            // warehouseSupplierOptions: [],
            // specificationOptions: specification ? [{ label: specification, value: specification }] : [],
            // meterLengthOptions: meterLength ? [{ label: meterLength, value: meterLength }] : [],
            // steelMillOptions: []
          }
        })

        this.$nextTick(() => {
          this.productList.forEach((row) => {
            this.fetchMarkupForRow(row)
            if (row.infoId) this.getWarehouseSupplier(row)
          })
        })
      } catch (e) {}
    },
    // 合计方法
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        // 需要计算合计的字段
        const values = data.map(item => Number(item[column.property]))
        if (column.property === 'warehousingPieces' || column.property === 'warehousingWeight' || column.property === 'totalAmount' || column.property === 'totalWeightSupplier' || column.property === 'pieceWeight') {
          if (!values.every(value => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr)
              if (!isNaN(value)) {
                return prev + curr
              } else {
                return prev
              }
            }, 0)
            // 根据字段设置小数位数
            if (column.property === 'warehousingPieces') {
              sums[index] = sums[index]
            } else if (column.property === 'warehousingWeight') {
              sums[index] = Number(sums[index]).toFixed(3)
            } else if (column.property === 'totalAmount') {
              sums[index] = Number(sums[index]).toFixed(2)
            } else if (column.property === 'totalWeightSupplier') {
              sums[index] = Number(sums[index]).toFixed(3)
            } else if (column.property === 'pieceWeight') {
              sums[index] = Number(sums[index]).toFixed(3)
            }
          } else {
            sums[index] = '0'
          }
        } else {
          sums[index] = ''
        }
      })
      return sums
    },
    // 限制小数位数
    limitDecimalPrecision(row, fieldName, precision) {
      const value = row[fieldName]
      if (value !== undefined && value !== null && value !== '') {
        // 将值转换为数字
        const numericValue = Number(value)
        if (!isNaN(numericValue)) {
          // 根据指定精度进行四舍五入
          const multiplier = Math.pow(10, precision)
          const roundedValue = Math.round(numericValue * multiplier) / multiplier
          // 更新字段值
          row[fieldName] = roundedValue
        }
      }
    },
    /** 获取供应商选项 */
    getSupplierOptions() {
      listSteelMill({ pageNum: 1, pageSize: 1000 })
        .then((response) => {
          this.supplierOptions = response.rows.map((item) => ({
            label: item.supplierName,
            value: item.id,
            companyIds: item.companyIds
          }))
        })
        .catch((error) => {
          console.error('获取供应商列表失败:', error)
          // 备用模拟数据
          this.supplierOptions = [
            { label: '供应商A', value: 'supplierA' },
            { label: '供应商B', value: 'supplierB' },
            { label: '供应商C', value: 'supplierC' }
          ]
        })
    },
    /** 获取本方公司选项 */
    // getDeptOptions() {
    //   listOurCompanyAll()
    //     .then((response) => {
    //       this.ourCompanyOptions = response.data.map((item) => ({
    //         label: item.deptName,
    //         value: item.deptId
    //       }))
    //     })
    //     .catch((error) => {
    //       console.error('获取本方公司列表失败:', error)
    //       // 备用模拟数据
    //       this.ourCompanyOptions = [
    //         { label: '本公司A', value: '1' },
    //         { label: '本公司B', value: '2' },
    //         { label: '本公司C', value: '3' }
    //       ]
    //     })
    // },
    onUploadSuccess(res) {
    // 1. 赋值（v-model 已自动完成）
    // 2. 立即让表单重新校验该字段
      this.$nextTick(() => {
        this.$refs.form.validateField('fileContract')
      })
    },
    handleWarehouseSupplierChange(row) {
      this.getTotalWeight(row)
    },
    handleProductList(row) {
      row.infoId = ''
      row.pieceWeight = 0
      // if (!row.meterLength){ 
      //   row.warehousingWeight=0
      //   row.warehousingPieces=0
      //   row.totalAmount = 0 
      //   return
      // }
      const params = {
        material: row.material,
        specification: row.specification,
        length: row.meterLength,
        steelMillId: this.form.supplierName
      }
      listProduct(params).then(res => {
        if (res.code === 200 && res.rows && res.rows.length > 0) {
          row.infoId = res.rows[0].id
          row.pieceWeight = res.rows[0].pieceWeight
          // 在 infoId 设置完成后调用仓库查询
          this.getWarehouseSupplier(row)
        } else {
          this.$message.error('未找到对应的产品信息')
        }
      })
    },
    handlePriceBlur(row) {
      this.fillZero(row, 'warehousingPieces')
      if (Number(row.warehousingPieces) <= 0) {
        row.warehousingWeight = 0 // 单价没了 → 总价归零
      }
      this.calculateTotalAmount(row) // 重新算总价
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
    },
    // 查询合同模板列表
    getContractTemplate() {
      if (this.form.contractId === 'no') {
        this.contractOptions = []
        return
      }
      if (!this.form.supplierName || !this.form.deptId) {
        this.$message.warning('请先选择供应商和本方公司')
        this.contractOptions = []
        return
      }

      // listContractTemplate().then(res => {
      const param = {
        supplierId: this.form.supplierName,
        deptId: this.form.deptId,
        frameContract: 1,
        effectiveStatus: 1
      }
      listUnboundContract(param).then(res => {
        if (res.code === 200) {
          this.contractOptions = res.data.map(item => ({
            label: item.contractName,
            value: item.id
          }))
        }
      })
    },
    // 查询产品信息
    getProductData() {
      listProduct().then(res => {
        if (res.code === 200) {
          this.productDataList = res.rows.map(item => ({
            label: item.productName,
            value: item.id
          }))
        }
      })
    },
    // 查询仓库信息
    getWarehouse() {
      listWarehouseAll({ 'warehouseType': 1, categoryType: 1 }).then(res => {
        if (res.code === 200) {
          this.warehouseList = res.rows
        }
      })
    },
    // 获取总重量接口
    getTotalWeight(row) {
      const param = {
        steelMillId: this.form.supplierName,
        productId: row.infoId,
        warehouseId: row.warehouseSupplier
      }
      console.log('param :>> ', param)
      listGetStock(param).then(res => {
        console.log('仓库信息 :>> ', res)
        if (res.code === 200) {
          console.log('总重量 :>> ', res.data.weight)
          row.totalWeightSupplier = res.data.weight || 0
        }
      })
    },
    // 查询仓库信息
    getWarehouseSupplier(row) {
      // 确保 infoId 存在再进行请求
      if (!row.infoId) {
        console.log('产品ID不存在，无法查询仓库信息', row)
        return
      }
      const param = {
        steelMillId: this.form.supplierName,
        productId: row.infoId
      }
      console.log('仓库查询 :>> ', param)
      listStockWarehouseList(param).then(res => {
        console.log('仓库信息123 :>> ', res)
        if (res.code === 200) {
          // 为当前行单独存储钢厂仓库列表
          row.warehouseSupplierOptions = res.data
          // 默认选择第一个仓库（如果存在）
          if (res.data && res.data.length > 0) {
            row.warehouseSupplier = res.data[0].warehouseId

            this.getTotalWeight(row)
          }
        }
      })
    },
    // 查询产品信息
    getInfo() {
      listProduct().then(res => {
        this.infoList = res.rows
      })
    },
    // 查询钢厂全部信息
    getSteel() {
      listSteelMill().then(res => {
        if (res.code === 200) {
          // this.steelMillOptions = res.rows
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
          this.materialOptions = res.rows.map(item => ({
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
          this.productDataList = res.rows.map(item => ({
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
      const params = {
        productType: row.variety
      }
      listProductMaterList(params).then(res => {
        if (res.code === 200) {
          row.materialOptions = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 根据品种材质获取规格列表
    handleMaterialList(row) {
      if (!row.material) {
        row.specification = ''
        row.meterLength = ''
        row.warehouse = ''
        row.warehouseSupplier = ''
        row.unitPrice =  0
        row.totalMarkup = 0
        row.totalAmount = 0
        row.pieceWeight= 0 
        row.warehousingPieces = 0
        row.warehousingWeight = 0
        return
      }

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
      listSpecificationList(params).then(res => {
        if (res.code === 200) {
          row.specificationOptions = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
      this.fetchMarkupForRow(row) // 立即查加价
    },
    // 根据品种材质规格获取米数列表
    handleSpecList(row) {
      if (!row.specification){
        row.meterLength = ''
        row.unitPrice =  0
        row.totalMarkup = 0
        row.totalAmount = 0
        row.pieceWeight= 0 
        row.warehousingPieces = 0
        row.warehousingWeight = 0
        return
      } 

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
      listLengthList(params).then(res => {
        if (res.code === 200) {
          row.meterLengthOptions = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
      this.fetchMarkupForRow(row) // 立即查加价
    },

    // 根据品种材质规格米数获取供应商列表
    handleSupplierList(row) {
      if (!row.meterLength) return

      row.steelMillId = ''
      row.infoId = ''
      row.pieceWeight = 0

      row.steelMillOptions = []
      const params = {
        productType: row.variety,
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
        productType: row.variety,
        material: row.material,
        specification: row.specification,
        length: row.meterLength,
        steelMillId: row.steelMillId
      }
      listProduct(params).then(res => {
        if (res.code === 200) {
          row.infoId = res.rows[0].id
          row.pieceWeight = res.rows[0].pieceWeight
        }
      })
    },

    /* 品种变化 → 算材质选项 + 唯一即自动 */
    handleVarietyChange(row) {
      if (!row.variety) return
      /* ===== 新增：品种唯一即全部自动填充（含 infoId） ===== */
      const once = this.infoList.filter(p => p.productType === row.variety)
      if (once.length === 1) {
        const p = once[0]
        row.infoId = p.id // 产品主键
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
      }
    },

    async fetchMarkupForRow(row) {
      // 1. 直接取出页面字段（保持原名）
      const {  material, specification, meterLength} = row

      // 2. 映射成接口字段
      const steelMillId = this.form.supplierName
      const length = meterLength

      console.log( material, specification, length, steelMillId,"sssssssssssssss")
      // 3. 要素齐全再查
      if (!material || !specification || !steelMillId) return
      // 4. 调接口
      try {
        const res = await getMarkup({
          material,
          specification,
          steelMillId
        }) 
        const m = res && res.data ? res.data : null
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
        if(!this.queryId){
          row.unitPrice = m.totalMarkup ?? 0
        }
        // 2. 自动算重量、总价（根据你们规则来）
        // this.calcWeightAndTotal(row)
      } catch (e) {
        if(!this.queryId){
          row.totalMarkup= 0.00, 
          row.unitPrice = 0.00
        }
        console.error('查询加价失败:', e)
      }
    },
    handleOurCompanyChange(value) {
      if (!value) {
        this.form.contractId = ''
        this.contractOptions = []
        return
      }
      if (this.form.relatedContract === 'yes' && this.form.supplierName && this.form.deptId) {
        this.getContractTemplate()
      }
    },
    // 供应商改变
    handleSupplierChange(value) {
      this.productList = []

      if (!value) {
        this.form.contractId = ''
        this.contractOptions = []
        this.finaData = {
          accountBalance: '0.00',
          receivedInvoiceAmount: '0.00',
          unReceivedInvoiceAmount: '0.00'
        }
        return
      }
      this.ourCompanyOptions = []
      this.form.deptId = null
      const selectedSupplier = this.supplierOptions.find(item => item.value === value)
      console.log(selectedSupplier, selectedSupplier.companyIds,'=======value')
      if (selectedSupplier && selectedSupplier.companyIds) {
        listDeptByIds(selectedSupplier.companyIds).then(res => {
          if (res.code === 200) {
            this.ourCompanyOptions = res.data.map(item => ({
              label: item.deptName,
              value: item.deptId
            }))
          }
        })
      }else{
        this.form.deptId = null
        this.ourCompanyOptions =[]
        this.$message.error('该供应商未关联本方公司')
        return
      }  

      this.getSupplierFinance(value)
      this.getProductMaterials()
      if (this.form.relatedContract === 'yes' && this.form.supplierName && this.form.deptId) {
        this.getContractTemplate()
      }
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
      listMaterialList(params).then(res => {
        if (res.code === 200) {
          this.materialOptions = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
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
    // 获取新增流水号
    getSerialNo() {
      this.form.warehousingNo = 'RK' + this.currentTime + this.generateRandomString5()
    },

    // 新增产品项
    addProductItem() {
      if (!this.form.supplierName) {
        this.$modal.msgError('请先选择供应商')
        return
      }
      this.productList.push({
        infoId: '',
        variety: '',
        specification: '',
        meterLength: '',
        steelMill: '',
        pieceWeight: 0,
        warehousingPieces: 0,
        warehousingWeight: 0,
        totalAmount: 0,
        referenceCostPrice: '',
        unitPrice: 0,
        warehouseSupplier: '', // 仓库（钢厂库）默认值
        totalWeightSupplier: 0,
        warehouseSupplierOptions: [], // 仓库（钢厂库）选项
        materialOptions: [],
        specificationOptions: [],
        meterLengthOptions: [],
        steelMillOptions: []
      })
    },
    // 删除产品项
    deleteProductItem(index) {
      this.productList.splice(index, 1)
    },
    // 处理产品变化
    handleProductChange(row) {
      if (!row.variety) return

      // 根据品种筛选产品数据
      const filteredProducts = this.productDataList.filter(
        (product) => product.productType === row.variety
      )

      if (filteredProducts.length > 0) {
        // 取第一个匹配的产品作为默认值
        const product = filteredProducts[0]

        // 自动填充相关字段
        row.specification = product.specification || ''
        row.meterLength = product.length ? product.length.toString() : ''
        row.steelMill = product.steelMill || ''
        row.pieceWeight = product.pieceWeight || ''
        row.referenceCostPrice = product.referenceCostPrice || ''

        // 重新计算总金额
        this.calculateTotalAmount(row)
      }
    },
    // 计算入库重量
    calculateWarehousingWeight(row) {
      // 入库重量 = 入库件数 * 件重
      this.$nextTick(() => {
        const pieces = Number(row.warehousingPieces) || 0
        const pieceWeight = Number(row.pieceWeight) || 0
        row.warehousingWeight = (pieces * pieceWeight).toFixed(3)
        // 重量变化后自动计算总价
        this.calculateTotalAmount(row)
      })
    },
    // 计算入库总价
    calculateTotalAmount(row) {
      // 入库总价 = 入库重量 * 入库单价
      this.$nextTick(() => {
        const w = Number(row.warehousingWeight) || 0
        const p = Number(row.unitPrice) || 0
        row.totalAmount = (w * p).toFixed(2)
      })
    },
    // 提交表单
    submitForm() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          // 验证产品明细
          if (this.productList.length === 0) {
            this.$modal.msgError('请至少添加一条产品明细')
            return
          }

          // 2. 统一数值校验
          const errRows = this.productList.filter(
            row => (
              Number(row.warehousingPieces) <= 0 ||
              Number(row.warehousingWeight) <= 0 ||
              Number(row.unitPrice) <= 0 
            )
          )
          if (errRows.length) {
            this.$modal.msgError(
              `存在入库件数/重量/单价/总价为 0 的明细，请检查后再提交！`
            )
            return
          }

          // 123
          const items = this.productList.map(item => {
            return {
              'productId': item.infoId, // 产品id
              'material': item.material, // 物料id
              'specification': item.specification, // 规格
              'length': item.meterLength, // 长度
              'deptId': this.form.deptId, // 本方公司id
              'quantity': item.warehousingPieces, // 件数
              'weight': item.warehousingWeight, // 重量
              'unitPrice': item.unitPrice, // 单价
              'amount': item.totalAmount, // 金额
              'steelMillId': this.form.supplierName, // 钢厂id
              'warehouseId': item.warehouse, // 仓库id
              'steelMillWarehouseId': item.warehouseSupplier// 钢厂仓库id
            }
          })
          const params = {
            'details': items, 
            'id': this.queryId,
            'purchaseId': this.form.purchaseId, // 采购订单id
            'supplierNo': this.form.supplierNo, // 供应商编号
            'orderAddress': this.form.orderAddress, // 订单地址
            'inboundNo': this.form.warehousingNo, // 采购入库单号
            'deptId': this.form.deptId, // 本方公司id
            'supplierId': this.form.supplierName, // 供应商
            'contractUrl': this.form.fileContract, // 无框架时上传合同URL
            'isFrameworkContract': this.form.relatedContract === 'yes' ? 1 : 0, // 是否框架合同0否1是
            'contractId': this.form.contractId ? this.form.contractId : '', // 合同id
            'remark': this.form.remark// 备注
          }
          // 提交逻辑
          this.$confirm('确认提交入库申请', '入库申请', {
            confirmButtonText: '确定',
            cancelButtonText: '取消'
          }).then(() => {
            this.loading = true // 开始加载
            addInbound(params)
              .then((res) => {
                if (res.code === 200) {
                  this.loading = false // 加载结束
                  this.$modal.msgSuccess('提交成功')
                  // 成功后关闭抽屉并刷新父组件列表
                  // this.$emit('success')
                  this.$store.dispatch('tagsView/delView', this.$route)
                  this.$router.push({
                    path: '/procurement/warehousing',
                    query: { refresh: '1' }
                  })
                }
              }).catch((error) => {
                this.loading = false
                console.error('采购入库申请失败:', error)
                this.$modal.msgError('提交失败，请重试')
              })
          })
        }
      })
    },
    // 取消
    cancel() {
      // 直接关闭抽屉
      // this.$emit('close')
      // 询问用户是否确定离开，因为当前填写的数据可能会丢失
      this.$confirm('确定要离开当前页面吗？您填写的数据将不会被保存。', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$router.push({
          path: '/procurement/warehousing'
        })
      }).catch(() => {
        // 用户取消了操作
        console.log('用户取消了离开操作')
      })
    },
    // 下载导入模板
    handleDownloadTemplate() {
      importTemplate().then(res => {
        const blob = new Blob([res])
        saveAs(blob, '采购入库导入模板.xlsx')
      })
    },
    // 导入数据
    uploadImport(param) {
      if (!this.form.supplierName) {
        this.$message.warning('请先选择供应商')
        return
      }
      const formData = new FormData()
      formData.append('file', param.file)
      this.importLoading = true
      importData(this.form.supplierName, formData).then(res => {
        if (res.code === 200) {
          const successList = res.data.success || []
          const errorList = res.data.error || []
          
          if (successList.length > 0) {
            // 根据实际返回结构，可能需要字段映射，这里假设后端返回字段与前端一致 
            this.productList = [...this.productList, ...successList]
            this.$message.success(`成功导入 ${successList.length} 条数据`)
          }
          
          if (errorList.length > 0) {
            this.errorData = errorList
            this.importResultVisible = true
            this.$message.warning(`导入完成，有 ${errorList.length} 条数据失败，请下载失败记录`)
          } else if (successList.length === 0 && errorList.length === 0) {
            this.$message.warning('导入文件无数据')
          }
        } else {
          this.$message.error(res.msg || '导入失败')
        }
      }).catch(err => {
        console.error(err)
        this.$message.error('导入出错')
      }).finally(() => {
        this.importLoading = false
      })
    },
    // 处理合同选择变化
    handleContractChange(value) {
      if (value === 'no') {
        this.form.contractId = ''
      } else {
        this.getContractTemplate()
      }
      this.$nextTick(() => {
        this.$refs.form.clearValidate(['contractId', 'fileContract'])
      })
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
