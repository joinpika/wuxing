<!-- 订单开票-开票登记 -->
<template>
  <div class="container">
    <div class="form-table">
      <h4 class="mb-10">本次开票信息</h4>
      <el-form ref="billsFormRef" :inline="true" :rules="rules" :model="billsForm" :label-width="labelWidth">
        <el-row>
         <el-col :span="6"> <el-form-item label="本方公司：">
          <el-select v-model="billsForm.deptId" placeholder="请选择" disabled class="form-input" clearable>
            <el-option
              v-for="item in companyOptions"
              :key="item.deptId"
              :label="item.deptName"
              :value="item.deptId"
            />
          </el-select>
        </el-form-item></el-col>
        <el-col :span="6">
        <el-form-item label="客户名称：">
          <el-select v-model="billsForm.companyId" placeholder="请选择" disabled class="form-input">
            <el-option
              v-for="item in customerOptions"
              :key="item.id"
              :label="item.customerName"
              :value="item.id"
            />
          </el-select>
        </el-form-item></el-col>
        <el-col :span="6">
        <el-form-item label="发票抬头：" prop="invoiceTitle">
          <el-input v-model="billsForm.invoiceTitle" :disabled="financeOperation" placeholder="请输入" class="form-input" />
        </el-form-item></el-col>
        <el-col :span="6">
        <el-form-item label="税号：" prop="taxNumber">
          <el-input v-model="billsForm.taxNumber" :disabled="financeOperation" placeholder="请输入" class="form-input" />
        </el-form-item></el-col>
        </el-row>
       <el-row>
         <el-col :span="6">
          <el-form-item label="开户行：" prop="bankName">
          <el-input v-model="billsForm.bankName" :disabled="financeOperation" placeholder="请输入" class="form-input" />
        </el-form-item></el-col>
        <el-col :span="6">
        <el-form-item label="银行账户：" prop="bankAccount">
          <el-input v-model="billsForm.bankAccount" :disabled="financeOperation" placeholder="请输入" class="form-input" />
        </el-form-item>
         </el-col>
          <el-col :span="12">
        <el-form-item label="开票备注：">
          <el-input
            v-model="billsForm.remark"
            :disabled="financeOperation"
            type="textarea"
            :autosize="{ minRows: 1, maxRows: 3 }"
            placeholder="请输入"
          />
        </el-form-item> </el-col>
       </el-row>
      </el-form>
      <div class="form-desc">
        <el-row class="mb-10">
          <el-col :span="6">
            结算金额：{{ infoStatic.settledAmount || 0 }}元
          </el-col>
          <el-col :span="6">
            收款金额：{{ infoStatic.receivedAmount || 0 }}元
          </el-col>
          <el-col :span="6">
            应收款：<span class="num-color">{{ infoStatic.shouldReceiveAmount || 0 }}元</span>
          </el-col>
          <el-col :span="6">
            已开票：<span class="num-color">{{ infoStatic.invoicedAmount || 0 }}元</span>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            未开票：<span class="num-color">{{ infoStatic.unInvoicedAmount || 0 }}元</span>
          </el-col>
          <el-col :span="6">
            账期：{{ info.accountPeriod || 0 }}天
          </el-col>
          <el-col :span="6">
            额度：{{ info.financingLimit || 0 }}元
          </el-col>
        </el-row>
      </div>
      <h5>其他单据情况</h5>
      <div class="form-desc">
        <el-row>
          <el-col :span="6">
            未开票返利金额：<span class="num-color">{{ infoOthers.unInvoicedRebateAmount || 0 }}元</span>
          </el-col>
          <el-col :span="6">
            未开票承兑贴息金额：<span class="num-color">{{ infoOthers.unInvoicedAcceptanceDiscountAmount || 0 }}元</span>
          </el-col>
          <el-col :span="6">
            未开票滞纳金金额：<span class="num-color">{{ infoOthers.unInvoicedLateFeeAmount || 0 }}元</span>
          </el-col>
        </el-row>
      </div>
    </div>
    <div class="form-table">
      <h4>发票票据</h4>
      <div class="mt-10 mb-10">
        <el-button type="primary" icon="el-icon-plus" @click="onAdd">新增一项</el-button>
      </div>
      <el-table ref="billsTable" border :data="billsData" :header-cell-style="{ background: '#f5f7fa' }">
        <el-table-column label="发票号" align="center" prop="">
          <template slot-scope="scope">
            <el-input v-model="scope.row.invoiceNumber" placeholder="请输入" class="form-input" />
          </template>
        </el-table-column>
        <el-table-column label="发票金额" align="center" prop="">
          <template slot-scope="scope">
            <el-input v-model="scope.row.invoiceAmount" placeholder="请输入" class="form-input" />
          </template>
        </el-table-column>
        <el-table-column label="附件" align="center" prop="">
          <template slot-scope="scope">
            <single-upload v-model="scope.row.attachmentId" accept=".jpg,.jpeg,.png,.pdf" />
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" icon="el-icon-view" :disabled="!scope.row.attachmentId" @click="handlePreviewBill(scope.row)">预览</el-button>
            <el-button type="text" style="color: #f56c6c;" icon="el-icon-delete" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-dialog title="附件预览" :visible.sync="previewVisible" width="60%">
        <div v-if="previewIsImage" style="text-align: center;">
          <img :src="previewUrl" style="max-width: 100%;" />
        </div>
        <div v-else style="text-align: center;">
          <el-link :href="previewUrl" target="_blank" type="primary">打开附件</el-link>
        </div>
      </el-dialog>
    </div>
    <div class="form-function" style="margin-bottom: 100px;">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="产品明细" name="first">
          <el-form v-if="!financeOperation" :inline="true" :model="productsForm" class="demo-form-inline" :label-width="labelWidth">
            <!-- <el-form-item label="销售订单：">
                            <el-input v-model="productsForm.orderNo" placeholder="请输入" class="form-input" />
                        </el-form-item> -->
            <el-form-item label="销售订单编号：" prop="salesOrderId">
              <!-- :disabled="isDisabled" -->
              <el-select
                v-model="productsForm.salesOrderId"
                placeholder="请选择"
                class="form-input"
                filterable
                clearable
              >
                <el-option
                  v-for="item in salesOrderOptions"
                  :key="item.id"
                  :label="item.orderSerialNo"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="结算时间：">
              <el-date-picker
                v-model="productsForm.settleDate"
                type="daterange"
                range-separator="-"
                clearable
                value-format="yyyy-MM-dd"
                placeholder="请选择"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                class="form-input"
              />
            </el-form-item>
            <el-form-item label="结算单号：">
              <!-- <el-input v-model="productsForm.settleNo" placeholder="请输入" class="form-input" clearable @keyup.enter.native="getList" /> -->
              <el-input v-model="productsForm.settleNo" placeholder="请输入" class="form-input" clearable @keyup.enter.native="getBillsDataList" />
            </el-form-item>
            <!-- <el-form-item label="品种：">
              <el-select
                v-model="productsForm.productCategory"
                placeholder="请选择"
                class="form-input"
                filterable
                clearable
              >
                <el-option v-for="item in productTypeList" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item> -->
            <el-form-item label="材质：">
              <el-select
                v-model="productsForm.inventoryMaterial"
                placeholder="请选择"
                class="form-input"
                filterable
                clearable
              >
                <el-option v-for="item in materialList" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
            <el-form-item label="钢厂：">
              <el-select
                v-model="productsForm.steelMillId"
                placeholder="请选择"
                class="form-input"
                filterable
                clearable
              >
                <el-option
                  v-for="item in steelMillList"
                  :key="item.id"
                  :label="item.supplierName"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
            <!-- <el-form-item label="规格：">
              <el-select
                v-model="productsForm.specification"
                placeholder="请选择"
                class="form-input"
                filterable
                clearable
              >
                <el-option v-for="item in guigeList" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item> -->
          </el-form>
          <div v-if="!financeOperation" class="mt-10 mb-10">
            <el-button type="primary"  plain @click="getBillsDataList">搜索</el-button>
            <!-- <el-button type="primary" icon="el-icon-download" plain @click="handleExport">导出</el-button>
            <el-button type="primary" icon="el-icon-upload" plain @click="handleImport">导入开票</el-button> -->
          </div>
          <div class="form-table">
            <!-- 不开票状态不让选择，不让编辑 -->
            <el-table
              ref="productsTable"
              border
              :data="productsData"
              show-summary
              :summary-method="getTableSummaries"
              style="margin:10px 0 80px;"
              :header-cell-style="{ background: '#f5f7fa' }"
              @selection-change="handleSelectionChange"
              @row-click="handleRowClickProducts"
            >
              <el-table-column :selectable="judgeSelectable" width="60" align="center" type="selection" />
              <!-- <el-table-column label="品种" align="center" prop="productType" /> -->
              <el-table-column label="库存材质" align="center" prop="material" />
              <el-table-column label="合同材质" align="center" prop="contractMaterial" />
              <el-table-column label="规格" align="center" prop="specification" />
              <el-table-column label="米数" align="center" prop="length" />
              <el-table-column label="钢厂" align="center" prop="steelMill" />
              <el-table-column label="仓库" align="center" prop="warehouse" />
              <el-table-column label="结算件数" align="center" prop="settleQuantity" />
              <el-table-column label="结算重量/T" align="center" prop="settleWeight" />
              <el-table-column label="本次开票单价" align="center" prop="settleUnitPrice">
                <template slot-scope="scope">
                  <el-input
                    v-model="scope.row.settleUnitPrice"
                    :disabled="financeOperation || scope.row.needInvoice != 1"
                    placeholder="请输入"
                    @input="handleInvoiceUnitPriceChange(scope.row)"
                  />
                </template>
              </el-table-column>
              <el-table-column label="开票总金额" align="center" prop="invoiceAmount">
                <template slot-scope="scope">
                  {{ scope.row.invoiceAmount || 0 }}
                </template>
              </el-table-column>
              <el-table-column label="销售单价" align="center" prop="saleUnitPrice" />
              <el-table-column label="结算总金额" align="center" prop="settlementAmount" />
              <el-table-column label="运价单价" align="center" prop="freightUnitPrice" />
              <el-table-column label="运价总价" align="center" prop="freightTotal">
                <template slot-scope="scope">
                  {{ ((parseFloat(scope.row.freightUnitPrice) || 0) * (parseFloat(scope.row.settleWeight) || 0)).toFixed(2) }}
                </template>
              </el-table-column>
              <el-table-column label="结算备注" align="center" prop="remark" />
              <el-table-column label="结算类型" align="center" prop="abnormalSettleType" fixed="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.abnormalSettleType == 1 ? '正常结算' : '损耗结算' }}</span>
                </template>
              </el-table-column>
              <el-table-column label="结算时间" align="center" prop="settleDate" fixed="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.settleDate}}</span>
                </template>
              </el-table-column> 
            </el-table>
            <div class="text-right mt-10">
              <el-pagination
                layout="total, sizes, prev, pager, next, jumper"
                :total="total"
                :page-size.sync="unshippedForm.pageSize"
                :current-page.sync="unshippedForm.pageNum"
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
              />
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="其他单据" name="second">
          <h4>返利单据</h4>
          <el-table
            ref="rebateTable"
            border
            :data="rebateData"
            style="margin:10px 0 80px;"
            :header-cell-style="{ background: '#f5f7fa' }"
            @selection-change="handleFlChange"
            @row-click="handleRowClickRebate"
          >
            <el-table-column :selectable="judgeSelectableOther" width="60" align="center" type="selection" />
            <el-table-column label="返利单据编号" align="center" prop="rebateNo" />
            <el-table-column label="客户名称" align="center" prop="companyName" />
            <el-table-column label="开票状态" align="center" prop="invoiceStatus">
              <template slot-scope="scope">
                {{ scope.row.invoiceStatus == 1 ? '已开票' : '未开票' }}
              </template>
            </el-table-column>
            <el-table-column label="返利总金额" align="center" prop="rebateAmount" />
            <el-table-column label="已开票金额" align="center" prop="invoicedAmount" />
            <el-table-column label="未开票金额" align="center" prop="uninvoicedAmount">
              <template slot-scope="scope">
                {{ scope.row.rebateAmount - scope.row.invoicedAmount }}
              </template>
            </el-table-column>
            <el-table-column label="本次开票金额" align="center" prop="invoiceNowAmount">
              <template slot-scope="scope">
                <el-input v-model="scope.row.invoiceNowAmount" :disabled="financeOperation" placeholder="请输入" />
              </template>
            </el-table-column>
          </el-table>
          <h4>承兑贴息单据</h4>
          <el-table
            ref="acceptTable"
            border
            :data="acceptData"
            style="margin:10px 0 80px;"
            :header-cell-style="{ background: '#f5f7fa' }"
            @selection-change="handleCtxChange"
            @row-click="handleRowClickAccept"
          >
            <el-table-column :selectable="judgeSelectableOther" width="60" align="center" type="selection" />
            <el-table-column label="承兑贴息单据编号" align="center" prop="discountNo" />
            <el-table-column label="客户名称" align="center" prop="companyName" />
            <el-table-column label="开票状态" align="center" prop="invoiceStatus">
              <template slot-scope="scope">
                {{ scope.row.invoiceStatus == 1 ? '已开票' : '未开票' }}
              </template>
            </el-table-column>
            <el-table-column label="承兑贴息总金额" align="center" prop="discountAmount" />
            <el-table-column label="已开票金额" align="center" prop="invoicedAmount" />
            <el-table-column label="未开票金额" align="center" prop="uninvoicedAmount">
              <template slot-scope="scope">
                {{ scope.row.discountAmount - scope.row.invoicedAmount }}
              </template>
            </el-table-column>
            <el-table-column label="本次开票金额" align="center" prop="invoiceNowAmount">
              <template slot-scope="scope">
                <el-input v-model="scope.row.invoiceNowAmount" :disabled="financeOperation" placeholder="请输入" />
              </template>
            </el-table-column>
          </el-table>
          <h4>违约金单据</h4>
          <el-table
            ref="breakTable"
            border
            :data="breakData"
            style="margin:10px 0 80px;"
            :header-cell-style="{ background: '#f5f7fa' }"
            @selection-change="handleBreakChange"
            @row-click="handleRowClickBreak"
          >
            <el-table-column :selectable="judgeSelectableOther" width="60" align="center" type="selection" />
            <el-table-column label="违约金单据编号" align="center" prop="lateFeeNo" />
            <el-table-column label="客户名称" align="center" prop="companyName" />
            <el-table-column label="开票状态" align="center" prop="invoiceStatus">
              <template slot-scope="scope">
                {{ scope.row.invoiceStatus == 1 ? '已开票' : '未开票' }}
              </template>
            </el-table-column>
            <el-table-column label="违约金总金额" align="center" prop="totalAmount" />
            <el-table-column label="已开票金额" align="center" prop="invoicedAmount" />
            <el-table-column label="未开票金额" align="center" prop="uninvoicedAmount">
              <template slot-scope="scope">
                {{ scope.row.totalAmount - scope.row.invoicedAmount }}
              </template>
            </el-table-column>
            <el-table-column label="本次开票金额" align="center" prop="invoiceNowAmount">
              <template slot-scope="scope">
                <el-input v-model="scope.row.invoiceNowAmount" :disabled="financeOperation" placeholder="请输入" />
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
    <div class="form-submit">
      <el-button class="mb-10 mr-10 form-btn" @click="goBack">返回</el-button>
      <el-button type="primary" class="mb-10" v-if="!financeOperation" @click="handleSubmit">确认开票</el-button>
      <el-button type="primary" class="mb-10" v-if="financeOperation" @click="handleUpdate">确认上传</el-button>
    </div>
  </div>
</template>
<script>
import { listSteelMillAll, listCustomerAll, listOurCompanyAll, listOrderNoAll } from '@/api/bus/index.js'
import { listBusLogisticsCompany } from '@/api/bus/busLogisticsCompany.js'
import SingleUpload from '@/components/upload/index.vue'
import { listProductType, listProductSpec, listProductMaterial } from '@/api/bus/product.js'
import { unInvoiceList, addSalesInvoice, batchSalesInvoiceBill, listSalesInvoiceBill, uninvoicedList, discountUninvoicedList, penaltyUninvoicedList, uninvoicedSummary } from '@/api/bus/salesInvoiceBill.js'
import { getCustomerFinanceStatus, getCustomer } from '@/api/bus/customer.js'
import { listSalesOrder, updateSalesOrder, updateSalesOrderProject } from '@/api/bus/salesOrder.js'
import { getSalesInvoice, listSalesInvoiceDetail } from '@/api/bus/salesInvoice.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  mixins: [useColumnAutoWidth],
  components: {
    SingleUpload
  },
  data() {
    return {
      labelWidth: '120px',
      billsForm: {
        deptId: null,
        companyId: null,
        invoiceTitle: '',
        taxNumber: '',
        bankName: '',
        bankAccount: '',
        remark: ''
      },
      productsForm: {
        salesOrderId: null,
        settleDate: [],
        settleNo: '',
        inventoryMaterial: null,
        steelMillId: null
      },
      unshippedForm: {
        pageNum: 1,
        pageSize: 100
      },
      rules: {
        invoiceTitle: [{ required: true, message: '请输入发票抬头', trigger: 'blur' }],
        taxNumber: [{ required: true, message: '请输入税号', trigger: 'blur' }],
        bankName: [{ required: true, message: '请输入开户行', trigger: 'blur' }],
        bankAccount: [{ required: true, message: '请输入银行账户', trigger: 'blur' }]
      },
      activeName: 'first',
      total: 0,
      customerOptions: [],
      companyOptions: [],
      logisticsOptions: [],
      steelMillList: [],
      billsData: [],
      productsData: [],
      rebateData: [],
      acceptData: [],
      breakData: [],
      selectingList: [],
      selectFlList: [],
      selectCtxList: [],
      selectBreakList: [],
      guigeList: [],
      materialList: [],
      productTypeList: [],
      // queryData: JSON.parse(this.$route.query.row) || {},
      queryData: JSON.parse(this.$route.query.row || '{}'),
      invoiceId: 0,
      settleDetailIds: '',
      financeOperation: false,
      previewVisible: false,
      previewUrl: '',
      previewIsImage: false,
      salesOrderOptions: [],
      infoStatic: {},
      info: {},
      infoOthers: {},
      idOnly: ''
    }
  },
  watch: {
    billsData() {
      this.autoFitColumns('billsTable')
    },
    productsData() {
      this.autoFitColumns('productsTable')
    },
    rebateData() {
      this.autoFitColumns('rebateTable')
    },
    acceptData() {
      this.autoFitColumns('acceptTable')
    },
    breakData() {
      this.autoFitColumns('breakTable')
    }
  },
  async created() {
    this.getMill()
    await this.getCustomerList()
    this.getLogistics()
    this.getCompanyList()
    this.getlistProductSpec()
    this.getlistProductType()
    this.getlistProductMaterial()
    //订单页面跳转
    if (this.$route.query.id) {
      this.idOnly = this.$route.query.id
      this.getOpenData(this.idOnly)
      return
    }
    // 页面跳转
    if (this.$route.query.row) {
      this.queryData = JSON.parse(this.$route.query.row || '{}')
      this.billsForm.deptId = this.queryData.deptId
      this.billsForm.companyId = this.queryData.customerId
      console.log('this.billsForm.companyId11', this.billsForm.companyId)
      this.setInvoiceTitle()
      this.continueFetch() // 用 row 里的客户 id
      return
    }
    //财务消息跳转
    if (this.$route.query.invoiceId && this.$route.query.settleDetailIds) {
      this.invoiceId = this.$route.query.invoiceId
      this.settleDetailIds = this.$route.query.settleDetailIds
      //财务操作，只能上传
      this.financeOperation = true
      
      //根据invoiceId 查询对应详情 和 开票产品列表详情
      await this.initFinanceInvoiceData()
      return
    }
    //
    // this.getSalenum()
    // this.getBillsDataList()
    // this.getUninvoicedList()
    // this.getCustomerFinance()
    // this.getDetail()
    // this.getOtherSituation()
  },
  mounted() {
    this.autoFitColumns(['billsTable', 'productsTable', 'rebateTable', 'acceptTable', 'breakTable'])
  },
  methods: {
    async initFinanceInvoiceData() {
      const invoiceId = this.invoiceId
      if (!invoiceId) return

      const [invoiceRes, productRes, billRes] = await Promise.all([
        getSalesInvoice(invoiceId),
        listSalesInvoiceDetail({ invoiceId }),
        listSalesInvoiceBill({ invoiceId, pageNum: 1, pageSize: 20 })
      ])

      if (invoiceRes && invoiceRes.code === 200 && invoiceRes.data) {
        const data = invoiceRes.data
        this.billsForm.deptId = data.deptId || this.billsForm.deptId
        this.billsForm.companyId = data.companyId || this.billsForm.companyId
        this.billsForm.invoiceTitle = data.invoiceTitle || this.billsForm.invoiceTitle
        this.billsForm.taxNumber = data.taxNumber || this.billsForm.taxNumber
        this.billsForm.bankName = data.bankName || this.billsForm.bankName
        this.billsForm.bankAccount = data.bankAccount || this.billsForm.bankAccount
        this.billsForm.remark = data.remark || this.billsForm.remark
      }

      if (productRes && productRes.code === 200) {
        const rows = productRes.rows || productRes.data || []
        this.productsData = rows.map(item => {
          const settleWeight = item.invoiceWeight != null ? item.invoiceWeight : item.settleWeight
          const settleQuantity = item.invoiceQuantity != null ? item.invoiceQuantity : item.settleQuantity
          const settleUnitPrice = item.invoiceUnitPrice != null ? item.invoiceUnitPrice : item.settleUnitPrice
          const invoiceAmount = item.invoiceTotalAmount != null ? item.invoiceTotalAmount : item.invoiceAmount
          return {
            ...item,
            material: item.inventoryMaterial != null ? item.inventoryMaterial : item.material,
            steelMill: item.steelMill != null ? item.steelMill : item.steelMillName,
            warehouse: item.warehouseName != null ? item.warehouseName : item.warehouse,
            settleWeight,
            settleQuantity,
            settleUnitPrice,
            invoiceAmount
          }
        })
        this.autoFitColumns('productsTable')
      }

      if (billRes && billRes.code === 200) {
        const rows = billRes.rows || billRes.data || []
        this.billsData = rows.map(item => ({
          ...item,
          invoiceNumber: item.invoiceNumber,
          invoiceAmount: item.invoiceAmount,
          attachmentId: item.attachmentId
        }))
        this.autoFitColumns('billsTable')
      }
    },
    handleRowClickProducts(row, column, event) {
      if (this.financeOperation) return
      // 通过ref获取表格实例，切换当前行的选中状态
      this.$refs.productsTable.toggleRowSelection(row)
    },
    handleRowClickRebate(row, column, event) {
      if (this.financeOperation) return
      // 通过ref获取表格实例，切换当前行的选中状态
      this.$refs.rebateTable.toggleRowSelection(row)
    },
    handleRowClickAccept(row, column, event) {
      if (this.financeOperation) return
      // 通过ref获取表格实例，切换当前行的选中状态
      this.$refs.acceptTable.toggleRowSelection(row)
    },
    handleRowClickBreak(row, column, event) {
      if (this.financeOperation) return
      // 通过ref获取表格实例，切换当前行的选中状态
      this.$refs.breakTable.toggleRowSelection(row)
    },
    continueFetch() {
      this.getSalenum()
      this.getBillsDataList()
      this.getUninvoicedList()
      this.getCustomerFinance()
      this.getDetail()
      this.getOtherSituation()
    },
    setInvoiceTitle() {
      const row = this.customerOptions.find(c => c.id === this.billsForm.companyId)

      if (!row) return
      this.billsForm.invoiceTitle = row.invoiceTitle
      this.billsForm.taxNumber = row.taxNumber
      this.billsForm.bankName = row.openingBank
      this.billsForm.bankAccount = row.bankAccount
    },
    async getOpenData(id) {
      const params = { id: id }
      const res = await listSalesOrder(params)
      // 处理返回的数据
      const data = res.rows[0]
      // this.initSearchForm(data)
      this.setDefaultOptions(data)
      // 2. 赋值
      this.billsForm.deptId = data.deptId
      this.billsForm.companyId = data.customerId
      // 3. 继续后续接口
      this.setInvoiceTitle()
      this.continueFetch()
    },
    // initSearchForm(data) {
    //   this.billsForm = {
    //     deptId: data.deptId || '',
    //     projectId: data.projectId || '',
    //     companyId: data.customerId || '',
    //     salesOrderId: data.id || ''
    //   }
    // 设置下拉选项的默认值

    // },
    // 设置下拉选项的默认值
    setDefaultOptions(data) {
      // 本方公司 - 如果当前选项中没有，就添加进去
      if (data.deptId && data.deptName) {
        const exists = this.companyOptions.some(item => item.deptId === data.deptId)
        if (!exists) {
          this.companyOptions.unshift({
            deptId: data.deptId,
            deptName: data.deptName
          })
        }
      }

      // 项目
      // if (data.projectId && data.projectName) {
      //   const exists = this.projectOptions.some(item => item.id === data.projectId)
      //   if (!exists) {
      //     this.projectOptions.unshift({
      //       id: data.projectId,
      //       projectName: data.projectName
      //     })
      //   }
      // }

      // 客户
      if (data.customerId && data.customerName) {
        const exists = this.customerOptions.some(item => item.value === data.customerId)
        if (!exists) {
          this.customerOptions.unshift({
            label: data.customerName,
            value: data.customerId
          })
        }
      }

      // 销售订单编号
      // if (data.id && data.orderSerialNo) {
      //   const exists = this.salesOrderOptions.some(item => item.value === data.id)
      //   if (!exists) {
      //     this.salesOrderOptions.unshift({
      //       orderSerialNo: data.orderSerialNo,
      //       id: data.id
      //     })
      //   }
      //   this.changeOrder(data.id)
      // }
    },
    goBack() {
      this.$router.go(-1)
    },
    getMill() {
      listSteelMillAll().then(res => {
        if (res.code === 200) {
          this.steelMillList = (res.rows && res.rows.items) ? res.rows.items : (res.rows || [])
        }
      })
    },
    // 本次开票信息
    getCustomerList() {
      return listCustomerAll().then(res => {
        if (res.code === 200) {
          this.customerOptions = res.rows
          // if (this.$route.query.row) {
          //   this.geCustomerDetails(this.customerOptions)
          // }
          // if (this.idOnly) {
          //   this.geCustomerDetails2(this.customerOptions)
          // }
        }
      })
    },
    geCustomerDetails2(customerOptions) {
      this.billsForm.invoiceTitle = customerOptions.find(item => item.id === this.billsForm.companyId).invoiceTitle
      this.billsForm.taxNumber = customerOptions.find(item => item.id === this.billsForm.companyId).taxNumber
      this.billsForm.bankName = customerOptions.find(item => item.id === this.billsForm.companyId).openingBank
      this.billsForm.bankAccount = customerOptions.find(item => item.id === this.billsForm.companyId).bankAccount
    },
    geCustomerDetails(customerOptions) {
      this.billsForm.invoiceTitle = customerOptions.find(item => item.id === this.queryData.customerId).invoiceTitle
      this.billsForm.taxNumber = customerOptions.find(item => item.id === this.queryData.customerId).taxNumber
      this.billsForm.bankName = customerOptions.find(item => item.id === this.queryData.customerId).openingBank
      this.billsForm.bankAccount = customerOptions.find(item => item.id === this.queryData.customerId).bankAccount
    },
    getOtherSituation() {
      uninvoicedSummary({}, this.billsForm.companyId).then(res => {
        if (res.code === 200) {
          this.infoOthers = res.data || {}
        }
      })
    },
    getDetail() {
      getCustomer(this.billsForm.companyId).then(res => {
        if (res.code === 200) {
          this.info = res.data
        }
      })
    },
    getCompanyList() {
      listOurCompanyAll().then(res => {
        if (res.code === 200) {
          this.companyOptions = res.data
        }
      })
    },
    // 本次开票信息
    getCustomerFinance() {
      getCustomerFinanceStatus(this.billsForm.companyId).then(res => {
        if (res.code === 200) {
          this.infoStatic = res.data || {}
        }
      })
    },
    getLogistics() {
      listBusLogisticsCompany().then(res => {
        if (res.code === 200) {
          this.logisticsOptions = res.rows
        }
      })
    },
    getlistProductType() {
      listProductType().then(res => {
        if (res.code === 200) {
          this.productTypeList = res.rows || []
        }
      })
    },
    getlistProductMaterial() {
      listProductMaterial().then(res => {
        if (res.code === 200) {
          this.materialList = res.rows || []
        }
      })
    },
    // 获取产品规格
    getlistProductSpec() {
      listProductSpec().then(res => {
        if (res.code === 200) {
          this.guigeList = res.rows || []
        }
      })
    },
    // 产品明细
    getBillsDataList() {
      const settleDate = this.productsForm.settleDate || []
      const beginTime = settleDate[0] || ''
      const endTime = settleDate[1] || ''
      const params = {
        deptId: this.billsForm.deptId,
        customerId: this.billsForm.companyId,
        salesOrderId: this.productsForm.salesOrderId,
        beginTime,
        endTime,
        settleNo: this.productsForm.settleNo,
        steelMillId: this.productsForm.steelMillId,
        material: this.productsForm.inventoryMaterial
      }
      unInvoiceList(params).then(res => {
        if (res.code === 200) {
          this.productsData = res.data
          this.autoFitColumns('productsTable')
          // 初始化计算所有行的开票总金额
          this.productsData.forEach(row => {
            this.handleInvoiceUnitPriceChange(row)
          })
        }
      })
    },
    getSalenum() {
      const params = {
        deptId: this.billsForm.deptId,
        customerId: this.billsForm.companyId
      }
      listOrderNoAll(params).then(res => {
        if (res.code === 200) {
          this.salesOrderOptions = res.data
        }
      })
    },
    getUninvoicedList() {
      const params = {
        companyId: this.queryData.customerId,
        deptId: this.queryData.deptId
      }
      uninvoicedList(params).then(res => {
        if (res.code === 200) {
          this.rebateData = res.data
        }
      })
      discountUninvoicedList(params).then(res => {
        if (res.code === 200) {
          this.acceptData = res.data
        }
      })
      penaltyUninvoicedList(params).then(res => {
        if (res.code === 200) {
          this.breakData = res.data
          this.autoFitColumns(['rebateTable', 'acceptTable', 'breakTable'])
        }
      })
    },
    handleExport() {

    },
    handleImport() {

    },
    handleClick(tab, event) {
      console.log(tab, event)
    },
    handlePreviewBill(row) {
      const value = row ? row.attachmentId : ''
      const url = typeof value === 'object' && value && value.fileUrl ? value.fileUrl : value
      if (!url) {
        this.$message({
          type: 'warning',
          message: '暂无可预览的附件'
        })
        return
      }

      const extension = String(url).split('?')[0].split('.').pop().toLowerCase()
      const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp']
      this.previewUrl = url
      this.previewIsImage = imageExtensions.includes(extension)
      this.previewVisible = true
    },
    handleDelete(row) {
      this.$confirm('确定删除该条发票信息吗?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const index = this.billsData.findIndex(item => item === row)
        if (index > -1) {
          this.billsData.splice(index, 1)
          this.autoFitColumns('billsTable')
          this.$message({
            type: 'success',
            message: '删除成功!'
          })
        }
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    onAdd() {
      // 添加新的发票行
      const newBill = {
        invoiceNumber: '', // 发票号
        invoiceAmount: '', // 发票金额
        attachmentId: '' // 附件ID
      }
      this.billsData.push(newBill)
      this.autoFitColumns('billsTable')
    },
    // handleReset() {
    //     this.unshippedForm = {
    //         productType: null,
    //         inventoryMaterial: null,
    //         specifications: null,
    //         steelMillId: null,
    //         warehouseId: null,
    //         deliveryStatus: 0,  // 默认查询未发货
    //         pageNum: 1,
    //         pageSize: 10,
    //     }
    //     this.getUnshippedList()
    // },
    handleSelectionChange(val) {
      this.selectingList = val
    },
    handleFlChange(val) {
      this.selectFlList = val
    },
    // 贴息
    handleCtxChange(val) {
      this.selectCtxList = val
    },
    // 违约金
    handleBreakChange(val) {
      this.selectBreakList = val
    },
    // 实时计算开票总金额
    handleInvoiceUnitPriceChange(row) {
      // 转换为数字进行计算
      row.invoiceUnitPrice = row.settleUnitPrice
      const unitPrice = parseFloat(row.invoiceUnitPrice) || 0
      const weight = parseFloat(row.settleWeight) || 0
      // 计算开票总金额：开票单价 * 结算重量
      row.invoiceAmount = (unitPrice * weight).toFixed(2)
    },
    // 确认发货
    handleSubmit() {
      const params = {
        invoice: {
          deptId: this.billsForm.deptId,
          companyId: this.billsForm.companyId,
          invoiceTitle: this.billsForm.invoiceTitle,
          taxNumber: this.billsForm.taxNumber,
          bankName: this.billsForm.bankName,
          bankAccount: this.billsForm.bankAccount,
          remark: this.billsForm.remark
        },
        bills: this.billsData,
        products: this.productsData
      }
      params.products.forEach(item => {
        item.settleDetailId = item.id
        item.invoiceQuantity = item.settleQuantity || 0
        item.invoiceWeight = item.settleWeight || 0
        // item.productType = item.productType
        // item.material = item.material
        // item.contractMaterial = item.contractMaterial
        // item.specification = item.specification
        // item.length = item.length
        // item.steelMill = item.steelMill
        // item.warehouse = item.warehouse
        // item.settleQuantity = item.settleQuantity
        // item.settleWeight = item.settleWeight
        // item.invoiceUnitPrice = item.invoiceUnitPrice
        // item.invoiceAmount = item.invoiceAmount
        // item.saleUnitPrice = item.saleUnitPrice
        // item.settlementAmount = item.settlementAmount
        // item.freightUnitPrice = item.freightUnitPrice
        // item.freightTotal = item.freightTotal
        // item.needInvoice = item.needInvoice
        item.orderId = item.salesOrderId
        item.orderItemId = item.salesOrderItemId 
      })
      params.rebates = this.selectFlList.map(item => {
        return {
          documentId: item.id,
          documentNo: item.rebateNo,
          companyId: item.companyId,
          companyName: item.companyName,
          invoiceAmount: item.invoiceNowAmount
        }
      })
      // 贴息
      params.discounts = this.selectCtxList.map(item => {
        return {
          documentId: item.id,
          documentNo: item.discountNo,
          companyId: item.companyId,
          companyName: item.companyName,
          invoiceAmount: item.invoiceNowAmount
        }
      })
      // 违约金
      params.lateFees = this.selectBreakList.map(item => {
        return {
          documentId: item.id,
          documentNo: item.lateFeeNo,
          companyId: item.companyId,
          companyName: item.companyName,
          invoiceAmount: item.invoiceNowAmount
        }
      })
      addSalesInvoice(params).then(res => {
        if (res.code === 200) {
          this.$message({
            type: 'success',
            message: '开票成功！'
          })
          this.$router.push('/salesManagement/orderInvoicing')
        }
      })
    },
    handleUpdate() {
      const invoiceId = this.invoiceId
      if (!invoiceId) {
        this.$message({
          type: 'warning',
          message: '缺少开票号，无法确认上传'
        })
        return
      }

      const bills = (this.billsData || [])
        .map(item => ({ ...item, invoiceId }))
        .filter(item => item.invoiceNumber || item.invoiceAmount || item.attachmentId)

      if (!bills.length) {
        this.$message({
          type: 'warning',
          message: '请先新增并填写发票票据信息'
        })
        return
      }

      const hasInvalid = bills.some(item => !item.invoiceNumber || !item.invoiceAmount || !item.attachmentId)
      if (hasInvalid) {
        this.$message({
          type: 'warning',
          message: '请完善发票号、发票金额、附件后再提交'
        })
        return
      }

      batchSalesInvoiceBill(bills).then(res => {
        if (res.code === 200) {
          this.$message({
            type: 'success',
            message: '上传成功！'
          })
          this.$router.push('/salesManagement/orderInvoicing')
        }
      })
    },
    handleSizeChange(val) {
      this.unshippedForm.pageSize = val
      this.getUnshippedList()
    },
    handleCurrentChange(val) {
      this.unshippedForm.pageNum = val
      this.getUnshippedList()
    },
    // 判断是否可选
    judgeSelectable(row) {
      return !this.financeOperation && row.needInvoice === 1
    },
    judgeSelectableOther() {
      return !this.financeOperation
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '总价'
          return
        }
        // 只合计结算件数(7)、结算重量(8)、开票总金额(10)、结算总金额(12)、运价总价(14)
        if (![7, 8, 10, 12, 14].includes(index)) {
          sums[index] = ''
          return
        }
        const values = data.map(item => {
          // 针对运价总价，如果数据中没有值，则手动计算
          if (index === 14) {
            const val = Number(item[column.property])
            if (!isNaN(val)) return val
            const p = parseFloat(item.freightUnitPrice) || 0
            const w = parseFloat(item.settleWeight) || 0
            return p * w
          }
          return Number(item[column.property])
        })
        if (!values.every(value => isNaN(value))) {
          sums[index] = values.reduce((prev, curr) => {
            const value = Number(curr)
            if (!isNaN(value)) {
              // 解决精度丢失
              return Number((prev + curr).toFixed(3))
            } else {
              return prev
            }
          }, 0)
          // sums[index]++
        } else {
          sums[index] = ''
        }
      })

      return sums
    }
  }
}
</script>
<style scoped>

 

.num-color {
    color: #DC1716;
}

.form-submit {
    padding: 10px;
    background-color: #fff;
    text-align: center;
    position: fixed;
    bottom: 0;
    left: 5%;
    width: 100%;
    line-height: 50px;
    border-top: 1px solid #e4e7ed;
    z-index: 1000;
}

.form-desc {
    background-color: #f2f2f2;
    border-radius: 10px;
    padding: 10px 20px;
    font-size: 14px;
}
</style>
