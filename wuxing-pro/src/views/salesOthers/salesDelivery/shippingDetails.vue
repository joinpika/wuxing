<!-- 销售发货-发货 -->
<template>
  <div class="container">
    <div class="form-table">
      <h4 class="mb-10">发货明细</h4>
      <el-form ref="searchFormRef" :inline="true" :rules="rules" :model="searchForm" label-width="150px"
        :validate-on-rule-change="false">
        <el-form-item label="客户名称：" prop="customerId">
          <!-- disabled -->
          <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input" filterable clearable
            @change="getProject($event)">
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称：" prop="projectId">
          <!-- disabled -->
          <el-select v-model="searchForm.projectId" placeholder="请输入查询" class="form-input" clearable filterable
            :remote="true" :remote-method="remoteMethod" :loading="loading" @change="getProject($event)">
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id"
              style="width:300px" />
          </el-select>
        </el-form-item>
        <el-form-item label="销售单号：" prop="salesOrderNo">
          <!-- disabled -->
          <el-select v-model="searchForm.salesOrderNo" :disabled="!searchForm.customerId || !searchForm.projectId"
            placeholder="请选择" class="form-input" clearable filterable @change="changeOrder($event)">
            <el-option v-for="item in salesOrderOptions" :key="item.id" :label="item.orderSerialNo" :value="item.id"
              style="width:220px" />
          </el-select>
        </el-form-item>
        <el-form-item label="发货时间：" prop="deliveryDate">
          <el-date-picker v-model="searchForm.deliveryDate" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
            placeholder="请选择" class="form-input" />
        </el-form-item>
        <el-form-item label="预计到货时间：" prop="estimatedArrivalDate">
          <el-date-picker v-model="searchForm.estimatedArrivalDate" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
            placeholder="请选择" class="form-input" />
        </el-form-item>
        <!-- <el-form-item label="是否合并发货：" prop="mergeDelivery">
          <el-radio-group v-model="searchForm.mergeDelivery" class="form-input" @change="handlePickByChange">
            <el-radio :label="0">分仓发货</el-radio>
            <el-radio :label="1">合并发货</el-radio>
          </el-radio-group>
        </el-form-item> -->
        <el-form-item label="省市区：" prop="receiverProvince">
          <el-cascader ref="cascader" v-model="areaData" class="form-input-plus" :options="options" filterable
            :props="{ multiple: false, checkStrictly: true }" :show-all-levels="true" placeholder="请选择省市区"
            @change="handleProvinceChange($event)" />
        </el-form-item>
        <el-form-item label="收货区域：" prop="settlementRoute">
          <el-select v-model="searchForm.settlementRoute" placeholder="请选择" clearable filterable
            class="form-input-plus">
            <el-option v-for="dict in dict.type.bus_receive_region" :key="dict.value" :label="dict.label"
              :value="dict.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="收货单位：" prop="receiverName">
          <el-input v-model="searchForm.receiverName" placeholder="请输入" class="form-input-plus" />
        </el-form-item>
        <el-form-item label="收货联系人：" prop="receiverContact">
          <el-autocomplete
            v-model="searchForm.receiverContact"
            :fetch-suggestions="querySearchContact"
            placeholder="请输入或从下拉列表中选择"
            class="form-input-plus"
            :trigger-on-focus="true"
            @select="handleContactSelect"
          />
        </el-form-item>
        <el-form-item label="收货联系人电话：" prop="receiverPhone">
          <el-input v-model="searchForm.receiverPhone" placeholder="请输入" class="form-input-plus" />
        </el-form-item>
        <div>
          <el-form-item label="收货地址：" prop="receiverAddress">
            <el-input type="textarea" style="width:500px" v-model="searchForm.receiverAddress" placeholder="请输入"
              class="form-input-plus" @change="handleAddressChange" />
          </el-form-item>
          <el-form-item label="发货要求：">
            <el-input v-model="searchForm.shippingRequirement" type="textarea" placeholder="请输入" style="width:500px" />
          </el-form-item>
        </div>
      </el-form>
    </div>
    <div class="form-table">
      <h4 class="mb-10">发货明细</h4>
      <div class="mb-10">
        <el-button type="danger" @click="onBatchDelete" icon="el-icon-delete" size="mini" plain>批量删除</el-button>
      </div>

      <el-empty v-if="shipData.length === 0" description="暂无发货明细数据" :image-size="100"></el-empty>

      <div v-else v-for="(group, groupIndex) in shipData" :key="groupIndex" class="mb-20"
        style="border: 1px solid #ebeef5; padding: 10px;">
        <div class="mb-10">
          <el-select v-model="group.logisticsCompanyId" placeholder="请选择物流公司" size="small" class="form-input" clearable
            filterable @change="updateLogisticsCompany(group, groupIndex)">
            <el-option v-for="item in logisticsOptions" :key="item.id" :label="item.companyName" :value="item.id"
              :disabled="selectedLogisticsIds.includes(item.id) && group.logisticsCompanyId !== item.id" />
          </el-select>
        </div>
        <el-table ref="shipTable" border :data="group.items" show-summary :summary-method="getTableSummaries"
          :header-cell-style="{ background: '#f5f7fa' }"
          @selection-change="(val) => handleGroupSelectionChange(val, groupIndex)">
          <el-table-column type="selection" width="55" align="center" />
          <el-table-column label="序号" width="60" align="center" type="index" />
          <el-table-column label="库存材质" align="center" prop="inventoryMaterial" />
          <el-table-column label="合同材质" align="center" prop="contractMaterial" />
          <el-table-column label="规格" align="center" prop="specification"  />
          <el-table-column label="米数" align="center" prop="length"  />
          <el-table-column label="钢厂" align="center" prop="steelMill" />
          <el-table-column label="仓库" align="center" prop="warehouse" />
          <el-table-column label="发货件数" align="center" prop="deliveryQuantity">
            <template slot-scope="scope">
              <el-input v-model="scope.row.deliveryQuantity" placeholder="请输入" type="number" :min="0"
                @input="onChangeQuantity($event, scope.row)" @focus="clearZero(scope.row, 'deliveryQuantity')"
                @blur="fillZero(scope.row, 'deliveryQuantity')" />
            </template>
          </el-table-column>
          <el-table-column label="发货重量" align="center" prop="deliveryWeight">
            <template slot-scope="scope">
              <el-input v-model="scope.row.deliveryWeight" placeholder="0" type="number" :min="0"
                @input="onChangeWeight($event, scope.row)" @focus="clearZero(scope.row, 'deliveryWeight')"
                @blur="fillZero(scope.row, 'deliveryWeight')" />
            </template>
          </el-table-column>
          <el-table-column label="运费单价" align="center" prop="freightUnitPrice" />
          <el-table-column label="运费总额" align="center" prop="freightTotal" />
          <el-table-column label="操作" align="center" fixed="right">
            <template slot-scope="scope">
              <el-button type="text" style="color: #f56c6c;" icon="el-icon-delete"
                @click="handleDelete(scope.row, groupIndex)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <div class="form-table">
      <h4 class="mb-10">未发货明细</h4>
      <el-form :inline="true" :model="unshippedForm" label-width="150px">
        <!-- <el-form-item label="品种：">
          <el-select v-model="unshippedForm.productType" placeholder="请选择" class="form-input" clearable filterable>
            <el-option v-for="item in productTypeList" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item> -->
        <el-form-item label="材质：">
          <el-select v-model="unshippedForm.inventoryMaterial" placeholder="请选择" class="form-input" clearable
            filterable>
            <el-option v-for="item in materialList" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="规格：">
          <el-select v-model="unshippedForm.specification" placeholder="请选择" class="form-input" clearable filterable>
            <el-option v-for="item in guigeList" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="钢厂：">
          <el-select v-model="unshippedForm.steelMillId" placeholder="请选择" class="form-input" clearable filterable
            @change="handleParamsChange">
            <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="仓库：">
          <el-select v-model="unshippedForm.warehouseId" placeholder="请选择" class="form-input" clearable filterable
            @change="handleParamsChange">
            <el-option v-for="item in warehouseIdList" :key="item.id" :label="item.warehouseName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="getUnshippedList">查询</el-button>
          <el-button type="primary" icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
      <el-button type="primary" icon="el-icon-plus" @click="handleAdd">加入发货</el-button>
      <el-button type="primary" icon="el-icon-plus" @click="handleMixed">混仓发货</el-button>
      <el-table ref="unshipTable" border :data="unshipData" style="width: 100%;margin:10px 0 80px;"
        :header-cell-style="{ background: '#f5f7fa' }" @selection-change="handleSelectionChange"
        @row-click="handleRowClick">
        <el-table-column width="60" align="center" type="selection" />
        <el-table-column label="库存材质" align="center" prop="inventoryMaterial" />
        <el-table-column label="合同材质" align="center" prop="contractMaterial" />
        <el-table-column label="规格" align="center" prop="specification">
          <template slot-scope="scope">
            {{ scope.row.specification }}
          </template>
        </el-table-column>
        <el-table-column label="米数" align="center" prop="length">
          <template slot-scope="scope">
            {{ scope.row.length }}
          </template>
        </el-table-column>
        <el-table-column label="钢厂" align="center" prop="steelMill" />
        <el-table-column label="仓库" align="center" prop="warehouse" />
        <!-- <el-table-column label="本次发货件数" align="center" prop="deliveryQuantityOnce" width="100">
          <template slot-scope="scope">
            {{ scope.row.deliveryQuantityOnce }}
          </template>
        </el-table-column>
        <el-table-column label="本次发货重量" align="center" prop="deliveryWeightOnce" width="120">
          <template slot-scope="scope">
            {{ scope.row.deliveryWeightOnce }}
          </template>
        </el-table-column> -->
        <el-table-column label="可发货件数" align="center" prop="couldDeliveryQuantity" />
        <el-table-column label="可发货重量/T" align="center" prop="couldDeliveryWeight" />
        <el-table-column label="订单件数" align="center" prop="quantity" />
        <el-table-column label="订单重量/T" align="center" prop="weight" />
        <el-table-column label="超重件数" align="center" prop="excessQuantity" />
        <el-table-column label="超量重量/T" align="center" prop="excessWeight">
          <template slot-scope="scope">
            <span style="color: red">{{ scope.row.excessWeight }}</span>
          </template>
        </el-table-column>
        <el-table-column label="已发货件数" align="center" prop="deliveryedQuantity" />
        <el-table-column label="已发货重量/T" align="center" prop="deliveryedWeight" />
        <el-table-column label="未发货件数" align="center" prop="unDeliveredQuantity" />
        <el-table-column label="未发货重量/T" align="center" prop="unDeliveredWeight" fixed="right"/>
      </el-table>
      <div class="text-right mt-10">
        <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
          :page-size.sync="unshippedForm.pageSize" :current-page.sync="unshippedForm.pageNum"
          @size-change="handleSizeChange" @current-change="handleCurrentChange" />
      </div>
    </div>
    <div class="form-submit">
      <el-button class="mb-10 mr-10 form-btn" @click="onBack">返回</el-button>
      <el-button type="primary" class="mb-10" @click="handleSubmit">确认发货</el-button>
    </div>

    <!-- 混仓发货 -->
    <el-dialog title="混仓发货" :visible.sync="dialogVisibleMixed" width="30%" :before-close="handleCloseMixed">
      <el-form ref="searchMixedFormRef" :model="searchMixedForm" :rules="rulesMixed" label-width="120px">
        <el-form-item label="物流公司：" prop="logisticsCompany">
          <el-select v-model="searchMixedForm.logisticsCompany" placeholder="请选择" class="form-input" clearable
            filterable>
            <!-- @change="handleParamsChange" -->
            <el-option v-for="item in mixedLogisticsOptions" :key="item.id" :label="item.companyName" :value="item.id" />
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleCloseMixed">取 消</el-button>
        <el-button type="primary" @click="onSubmitMixed">确 定</el-button>
      </span>
    </el-dialog>

  </div>
</template>
<script>
import { addSalesDelivery, listUnDeliveredSalesOrder, settleUnitPrice } from '@/api/bus/salesDelivery' // 未发货明细
import { listSteelMillAll, listCustomerAll, listOrderNoAll } from '@/api/bus/index.js'
import { listBusLogisticsCompany } from '@/api/bus/busLogisticsCompany.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listProductType, listProductSpec, listProductMaterial } from '@/api/bus/product.js'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { getSalesOrder } from '@/api/bus/salesOrder.js'
import { regionData } from 'element-china-area-data'
import { parseAddress } from '@/api/system/address.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  name: 'ShippingDetails',
  dicts: ['bus_receive_region'],
  mixins: [useColumnAutoWidth],
  data() {
    return {
      cascaderKey: 0,
      areaData: [], // 地区数据
      options: regionData,
      searchForm: {
        mergeDelivery: 0,
        customerId: '',
        projectId: '',
        salesOrderNo: '',
        deliveryDate: '',
        estimatedArrivalDate: '',
        // logisticsCompany: '',
        receiverProvince: '',
        receiverCity: '',
        receiverArea: '',
        receiverAddress: '',
        receiverName: '',
        receiverContact: '',
        receiverPhone: '', // 收货联系人电话
        shippingRequirement: '',
        settlementFreightAddress: '',
        settlementRoute: '' // 运费结算路线
      },
      contactOptions: [], // 联系人选项
      rules: {
        receiverProvince: [
          {
            trigger: 'change',
            validator: (rule, value, callback) => {
              if (this.needLogistics115 && !(value || (this.areaData && this.areaData.length))) {
                callback(new Error('请选择省市区'))
                return
              }
              callback()
            }
          }
        ],
        customerId: [
          { required: true, message: '请选择客户名称', trigger: 'blur' }
        ],
        // projectId: [
        //   { required: true, message: '请选择项目名称', trigger: 'blur' }
        // ],
        salesOrderNo: [
          { required: true, message: '请选择销售单号', trigger: 'blur' }
        ],
        deliveryDate: [
          { required: true, message: '请选择发货时间', trigger: 'blur' }
        ],
        estimatedArrivalDate: [
          {
            trigger: 'change',
            validator: (rule, value, callback) => {
              if (this.needLogistics115 && !value) {
                callback(new Error('请选择预计到货时间'))
                return
              }
              callback()
            }
          }
        ],
        // logisticsCompany: [
        //   { required: true, message: '请选择物流公司', trigger: 'blur' }
        // ],
        receiverAddress: [
          { required: true, message: '请输入收货地址', trigger: 'blur' }
        ],
        receiverName: [
          {
            trigger: 'blur',
            validator: (rule, value, callback) => {
              if (this.needLogistics115 && !String(value || '').trim()) {
                callback(new Error('请输入收货单位'))
                return
              }
              callback()
            }
          }
        ],
        receiverContact: [
          { required: true, message: '请输入收货联系人/电话', trigger: 'blur' }
        ],
        // shippingRequirement: [
        //   { required: true, message: '请输入发货要求', trigger: 'blur' }
        // ],
        // settlementFreightAddress: [
        //   { required: true, message: '请输入运费结算地址', trigger: 'blur' }
        // ],
        settlementRoute: [
          { required: true, message: '请输入运费结算路线', trigger: 'blur' }
        ]
      },
      rulesMixed:{
        logisticsCompany:[
          { required: true, message: '请选择物流公司', trigger: 'blur' }
        ]
      },
      loading: false,
      unshippedForm: {
        productType: null,
        inventoryMaterial: null,
        specifications: null,
        steelMillId: null,
        warehouseId: null,
        salesOrderId: null,
        pageNum: 1,
        pageSize: 100
      },
      total: 0,
      customerOptions: [],
      projectOptions: [],
      salesOrderOptions: [],
      logisticsOptions: [],
      productTypeList: [],
      materialList: [],
      guigeList: [],
      steelMillOptions: [],
      warehouseIdList: [],
      shipData: [
        { logisticsCompanyId: null, items: [], selection: [] }
      ],
      unshipData: [],
      selectingList: [],
      freightSettlementRoute: '',
      destinationFullAddress: '',
      idOnly: '', // 订单id
      // orderSerialNo: this.$route.query.orderSerialNo || '',
      dialogVisibleMixed: false,
      searchMixedForm: {
        logisticsCompany: null,
      },
      scrollTopMap: {},
      scrollRestoreTimers: []
    }
  },
  computed: {
    // 获取当前已经被选择的物流公司ID集合
    selectedLogisticsIds() {
      return this.shipData
        .map(group => group.logisticsCompanyId)
        .filter(id => id !== null && id !== undefined && id !== '')
    },
    // 当任意分组物流公司=115时，预计到货时间/省市区/收货单位必填
    needLogistics115() {
      return this.shipData.some(g => Number(g.logisticsCompanyId) === 115)
    },
    mixedLogisticsOptions() {
      return this.logisticsOptions.filter(item => !this.isPangmaoLogistics(item))
    }
  },
  created() {
    if (this.$route.query.id) {
      this.idOnly = this.$route.query.id
      this.getOpenData(this.idOnly)
    }

    this.getMill()
    this.getCustomerList()
    this.getLogistics()
    // this.getSalenum()
    this.getlistProductType()
    this.getlistProductMaterial()
    this.getlistProductSpec()
    this.getWarehouse()
    // if (this.orderSerialNo) {
    //   this.searchForm.customerId = Number(this.$route.query.customerId) || null
    //   this.searchForm.projectId = Number(this.$route.query.projectId) || null
    //   this.getSalenum()
    // }
    const now = new Date()
    const pad = n => (n < 10 ? '0' + n : '' + n)
    const y = now.getFullYear()
    const m = pad(now.getMonth() + 1)
    const d = pad(now.getDate())
    const hh = pad(now.getHours())
    const mm = pad(now.getMinutes())
    const ss = pad(now.getSeconds())
    this.searchForm.deliveryDate = `${y}-${m}-${d} ${hh}:${mm}:${ss}`
  },
  mounted() {
    this.autoFitColumns('shipTable')
    this.autoFitColumns('unshipTable', 'unshipData')
    this.$nextTick(() => {
      this.restorePageScrollPosition()
    })
  },
  activated() {
    this.$nextTick(() => {
      this.restorePageScrollPosition()
    })
  },
  deactivated() {
    this.savePageScrollPosition()
  },
  beforeRouteLeave(to, from, next) {
    this.savePageScrollPosition()
    next()
  },
  beforeDestroy() {
    this.savePageScrollPosition()
    this.clearScrollRestoreTimers()
  },
  watch: {
    shipData: {
      handler() {
        this.autoFitColumns('shipTable')
      },
      deep: true
    },
    unshipData: {
      handler() {
        this.autoFitColumns('unshipTable', 'unshipData')
      },
      deep: true
    }
  },
  methods: {
    getScrollMemoryKey() {
      return this.$route && this.$route.fullPath ? this.$route.fullPath : 'salesDelivery:shippingDetails'
    },
    clearScrollRestoreTimers() {
      this.scrollRestoreTimers.forEach(timer => clearTimeout(timer))
      this.scrollRestoreTimers = []
    },
    getScrollContainer() {
      let node = this.$el
      while (node && node !== document.body) {
        const style = window.getComputedStyle(node)
        const overflowY = style.overflowY || style.overflow
        const isScrollable = /(auto|scroll)/.test(overflowY)
        if (isScrollable && node.scrollHeight > node.clientHeight) {
          return node
        }
        node = node.parentElement
      }
      return window
    },
    getCurrentScrollTop() {
      const container = this.getScrollContainer()
      if (container === window) {
        return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0
      }
      return container.scrollTop || 0
    },
    setCurrentScrollTop(top) {
      const container = this.getScrollContainer()
      if (container === window) {
        window.scrollTo(0, top)
      } else {
        container.scrollTop = top
      }
    },
    savePageScrollPosition() {
      const key = this.getScrollMemoryKey()
      this.scrollTopMap[key] = this.getCurrentScrollTop()
    },
    restorePageScrollPosition() {
      const key = this.getScrollMemoryKey()
      const top = Number(this.scrollTopMap[key] || 0)
      if (!Number.isFinite(top) || top <= 0) return
      this.clearScrollRestoreTimers()
      const delays = [0, 40, 100, 220]
      delays.forEach(delay => {
        const timer = setTimeout(() => this.setCurrentScrollTop(top), delay)
        this.scrollRestoreTimers.push(timer)
      })
    },
    parseReceiveInfo(info) {
      if (!info) return
      const contacts = info.split('/').map(item => {
        // 尝试匹配 姓名+电话 格式，例如 "张三18911112222" 或 "张三-18911112222"
        const match = item.match(/([^0-9\s-]+)[-\s]?([0-9-]+)/)
        if (match) {
          return {
            value: match[1].trim(), // el-autocomplete 建议项必须包含 value 字段
            name: match[1].trim(),
            phone: match[2].trim()
          }
        }
        return null
      }).filter(Boolean)

      this.contactOptions = contacts
      // 如果只有一个联系人，自动填入；如果有多个，则不设置默认值，由用户自行选择或输入
      if (contacts.length === 1) {
        this.searchForm.receiverContact = contacts[0].name
        this.searchForm.receiverPhone = contacts[0].phone
      } else {
        this.searchForm.receiverContact = ''
        this.searchForm.receiverPhone = ''
      }
    },
    querySearchContact(queryString, cb) {
      const results = queryString
        ? this.contactOptions.filter(i => i.name.toLowerCase().includes(queryString.toLowerCase()))
        : this.contactOptions
      cb(results)
    },
    handleContactSelect(item) {
      if (item) {
        this.searchForm.receiverPhone = item.phone
      }
    },
    handleCloseMixed() {
      this.dialogVisibleMixed = false
    },
    // 聚焦时清掉 0
    clearZero(row, key) {
      if (Number(row[key]) === 0) row[key] = ''
    },
    // 失焦时补回 0
    fillZero(row, key) {
      if (row[key] === '' || row[key] == null) row[key] = 0
    },
    async getOpenData(id) {
      const res = await getSalesOrder(id)
      // 处理返回的数据
      const data = res.data
      this.initSearchForm(data)
    },
    initSearchForm(data) {
      this.searchForm = {
        ...this.searchForm,
        projectId: data.projectId || '',
        customerId: data.customerId || '',
        salesOrderNo: data.id || ''
      }
      if (data.receiveInfo) {
        this.parseReceiveInfo(data.receiveInfo)
      }
      // 设置下拉选项的默认值
      this.setDefaultOptions(data)
    },
    // 设置下拉选项的默认值
    setDefaultOptions(data) {
      // 项目
      if (data.projectId && data.projectName) {
        const exists = this.projectOptions.some(item => item.id === data.projectId)
        if (!exists) {
          this.projectOptions.unshift({
            id: data.projectId,
            projectName: data.projectName
          })
        }
      }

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
      if (data.id && data.orderSerialNo) {
        const exists = this.salesOrderOptions.some(item => item.value === data.id)
        if (!exists) {
          this.salesOrderOptions.unshift({
            orderSerialNo: data.orderSerialNo,
            deptId: data.deptId,
            id: data.id
          })
        }
        this.changeOrder(data.id)
      }
    },
    // 委托胖猫 change 事件
    handlePickByChange(val) {
      if (val === 1) {
        this.$set(this.rules, 'receiverProvince', [{ required: true, message: '请选择省市区', trigger: 'change' }])
        this.$set(this.rules, 'estimatedArrivalDate', [{ required: true, message: '请选择预计到货时间', trigger: 'change' }])
      } else {
        this.$set(this.rules, 'receiverProvince', [{ required: false, message: '请选择省市区', trigger: 'change' }])
        this.$set(this.rules, 'estimatedArrivalDate', [{ required: false, message: '请选择预计到货时间', trigger: 'change' }])
        this.$refs.searchFormRef && this.$refs.searchFormRef.clearValidate(['receiverProvince', 'estimatedArrivalDate'])
      }
    },
    handleProvinceChange(data) {
      this.$nextTick(() => {
        const checkedNodes = this.$refs['cascader'].getCheckedNodes()
        if (checkedNodes && checkedNodes.length > 0 && checkedNodes[0].pathLabels) {
          this.searchForm.receiverProvince = checkedNodes[0].pathLabels[0] || ''
          this.searchForm.receiverCity = checkedNodes[0].pathLabels[1] || ''
          if (this.searchForm.receiverCity === '市辖区') {
            this.searchForm.receiverCity = this.searchForm.receiverProvince
          }
          this.searchForm.receiverArea = checkedNodes[0].pathLabels[2] || ''
        }
      })
    },
    getMill() {
      listSteelMillAll().then(res => {
        console.log(res, '======res钢厂')
        if (res.code === 200) {
          this.steelMillOptions = res.rows
        }
      })
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code === 200) {
          this.customerOptions = res.rows
        }
      })
    },

    // 客户/项目名称change事件
    getProject($event) {
      console.log('=======项目名称的change事件', $event)
      // 只重置需要清空的字段，避免整体替换 searchForm（会导致 customerId/projectId 等丢失）
      this.searchForm.salesOrderNo = null
      this.searchForm.receiverAddress = ''
      this.searchForm.shippingRequirement = ''
      this.searchForm.settlementRoute = ''
      this.areaData = []
      this.unshipData = []
      console.log($event, '======$event', this.searchForm.customerId)
      this.getSalenum()
    },
    // 客户名称，项目名称查销售单号
    getSalenum() {
      const params = {
        customerId: this.searchForm.customerId,
        projectId: this.searchForm.projectId,
        orderStatus: 2
      }
      listOrderNoAll(params).then(res => {
        console.log(res, '======res销售单号')
        if (res.code === 200) {
          this.salesOrderOptions = res.data
        }
      })
    },
    // 获取产品品种
    getlistProductType() {
      listProductType().then(res => {
        console.log('res :>> =====品种', res)
        if (res.code === 200) {
          this.productTypeList = res.rows || []
        }
      })
    },
    // 获取产品材质
    getlistProductMaterial() {
      listProductMaterial().then(res => {
        console.log(res, '======res材质')
        if (res.code === 200) {
          this.materialList = res.rows || []
        }
      })
    },
    // 获取产品规格
    getlistProductSpec() {
      listProductSpec().then(res => {
        console.log(res, '======res规格')
        if (res.code === 200) {
          this.guigeList = res.rows || []
        }
      })
    },
    getWarehouse() {
      listWarehouseAll({ warehouseType: 1, categoryType: 1 }).then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.warehouseIdList = res.rows
        }
      })
    },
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
        console.log(res, '========查询项目结果')
        if (res.code === 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(error => {
        console.error('获取项目列表失败:', error)
        this.projectOptions = []
      }).finally(() => {
        this.loading = false
      })
    },
    // 获取物流公司
    getLogistics() {
      listBusLogisticsCompany().then(res => {
        console.log(res, '======res物流公司')
        if (res.code === 200) {
          this.logisticsOptions = res.rows
        }
      })
    },
    // 删除
    handleDelete(row, groupIndex) {
      this.$confirm('确定删除该条数据吗?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 从对应的分组中移除
        const index = this.shipData[groupIndex].items.indexOf(row)
        if (index !== -1) {
          this.shipData[groupIndex].items.splice(index, 1)
          // 如果组内没数据了，可选择性地保留或移除该组
          if (this.shipData[groupIndex].items.length === 0) {
            this.shipData.splice(groupIndex, 1)
          }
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

    // 物流公司切换
    updateLogisticsCompany(group, groupIndex) {
      this.updateShipDataFreightPrices(groupIndex)
      // 物流公司变更后，动态必填项需要及时刷新校验状态
      this.$nextTick(() => {
        this.$refs.searchFormRef?.validateField?.(['estimatedArrivalDate', 'receiverProvince', 'receiverName'])
      })
    },

    // 先选择销售单号再查询未发货明细
    changeOrder($event) {
      console.log($event, '======$event')
      if (!$event) {
        this.searchForm.salesOrderNo = null
        this.searchForm.receiverAddress = ''
        this.searchForm.shippingRequirement = ''
        this.searchForm.settlementRoute = ''
        this.areaData = []
        this.unshipData = []
        return
      }
      this.getMain($event)
      this.getUnshippedList() // 未发货明细
    },
    // 智能解析地址
    handleAddressChange(val) {
      if (!val) return
      parseAddress(val).then(res => {
        if (res.code === 200 && res.data) {
          const { province, city, district } = res.data
          this.searchForm.receiverProvince = province || ''
          this.searchForm.receiverCity = city || ''
          this.searchForm.receiverArea = district || ''
          // 同步级联选择器
          const pathStr = [province, city, district].filter(Boolean).join(',')
          if (pathStr) {
            const codes = this.pathToCodes(pathStr)
            if (codes && codes.length > 0) {
              this.areaData = codes
            }
          }
        }
      })
    },
    // 获取主表信息
    getMain(id) {
      getSalesOrder(id).then(res => {
        if (res.code === 200) {
          this.searchForm.receiverAddress = res.data.shippingAddress // 收货地址
          if (this.searchForm.receiverAddress) {
            this.handleAddressChange(this.searchForm.receiverAddress)
          }
          this.searchForm.shippingRequirement = res.data.deliveryRequirements || ''// 发货要求
          this.searchForm.settlementRoute = res.data.freightSettlementRoute // 运费结算路线
          this.getAreaData(this.searchForm.settlementRoute)
        }
        if (res.data.receiveInfo) {
        this.parseReceiveInfo(res.data.receiveInfo)
      }
        console.log('this.searchForm :>> ', this.searchForm)
      })
    },
    // 获取省市区
    getAreaData(data) {
      // 关键：清空 → 重建 → 赋值
      this.areaData = []
      this.cascaderKey += 1 // 强制重建
      this.$nextTick(() => {
        const codes = this.pathToCodes(data)
        console.log('codes :>> ', codes)
        this.areaData = codes
        this.searchForm.settlementFreightAddress = data
        console.log('【验证】路径:', data, '反解 codes:', codes)
        console.log('【验证】级联显示文字:', this.$refs.cascader?.inputValue)
      })
    },
    // 根据 element-china-area-data 生成 文字→code 映射
    pathToCodes(pathStr) {
      if (!pathStr) return []
      const names = pathStr.split(',').map(s => s.trim())
      const codes = []

      // 1. 省
      const pv = regionData.find(n => n.label === names[0])
      if (!pv) return []
      codes.push(pv.value)

      // 2. 市
      const cv = pv.children?.find(n => n.label === names[1])
      if (!cv) return codes
      codes.push(cv.value)

      // 3. 区
      const av = cv.children?.find(n => n.label === names[2])
      if (!av) return codes
      codes.push(av.value)

      return codes
    },
    // 未发货明细查询
    getUnshippedList() {
      if (!this.searchForm.salesOrderNo) {
        this.$message.error('请选择销售单号！')
        return
      }
      const params = {
        productType: this.unshippedForm.productType,
        inventoryMaterial: this.unshippedForm.inventoryMaterial,
        specifications: this.unshippedForm.specifications,
        steelMillId: this.unshippedForm.steelMillId,
        warehouseId: this.unshippedForm.warehouseId,
        pageNum: this.unshippedForm.pageNum,
        pageSize: this.unshippedForm.pageSize,
        salesOrderId: this.searchForm.salesOrderNo // 假设这是订单ID
      }
      listUnDeliveredSalesOrder(params).then(res => {
        console.log(res, '========未发货明细')
        if (res.code === 200) {
          this.unshipData = res.rows.map(item => {
            return {
              ...item,
              originalCouldDeliveryQuantity: item.couldDeliveryQuantity,
              originalCouldDeliveryWeight: item.couldDeliveryWeight,
              deliveryQuantityOnce: item.couldDeliveryQuantity,
              deliveryWeightOnce: item.couldDeliveryWeight
            }
          })
          this.total = res.total
        }
      })
    },
    handleReset() {
      this.unshippedForm = {
        productType: null,
        inventoryMaterial: null,
        specifications: null,
        steelMillId: null,
        warehouseId: null,
        salesOrderId: null, // 假设这是订单ID
        pageNum: 1,
        pageSize: 100
      }
      this.getUnshippedList()
    },
    handleSelectionChange(val) {
      this.selectingList = val
    },
    // 处理发货明细的分组选中
    handleGroupSelectionChange(val, groupIndex) {
      if (this.shipData[groupIndex]) {
        this.$set(this.shipData[groupIndex], 'selection', val)
      }
    },
    handleRowClick(row) {
      this.$refs.unshipTable.toggleRowSelection(row)
    },
     // 加入发货
    async handleAdd() {
      if (!this.selectingList.length) {
        this.$message({
          type: 'warning',
          message: '请选择未发货明细数据！'
        })
        return
      }
      console.log(this.selectingList, '======选中的未发货明细')

      if (!this.areaData) {
        this.$message({
          type: 'warning',
          message: '请输入结算运费地址！'
        })
        return
      }

      // 校验选中数据的发货重量是否超过未发货重量
      let hasWeightValidationError = false
      const weightErrorMessages = []

      this.selectingList.forEach((item, index) => {
        const deliveryWeight = Number(item.deliveryWeight) || 0
        const unDeliveredWeight = Number(item.unDeliveredWeight) || 0

        if (deliveryWeight > unDeliveredWeight) {
          hasWeightValidationError = true
          weightErrorMessages.push(`❌ 第${index + 1}行：发货重量超出限制\n   当前重量：${deliveryWeight}T\n   未发货重量：${unDeliveredWeight.toFixed(3)}T\n   超出：${(deliveryWeight - unDeliveredWeight).toFixed(3)}T`)
        }
      })

      // 如果有重量校验错误，显示错误信息并阻止加入
      if (hasWeightValidationError) {
        const errorMessage = '以下数据存在发货重量超限问题，请修改后重新加入：\n\n' + weightErrorMessages.join('\n')
        this.$alert(errorMessage, '发货重量校验失败', {
          confirmButtonText: '我知道了',
          type: 'error',
          dangerouslyUseHTMLString: false,
          closeOnClickModal: false,
          closeOnPressEscape: false,
          center: true
        })
        return
      }
 
      let existsCount = 0
      let nullCount = 0

      const newItems = []
      let newGroups = false;
      // 遍历所有选中的未发货明细，加入 newItems（深拷贝，避免引用问题）
      this.selectingList.forEach((item,index) => {
        if(item.deliveryQuantityOnce<=0||item.deliveryWeightOnce<=0){
          nullCount++
          return
        }

        // 判断是否已存在（遍历所有分组）
        const exists = this.shipData.some(group => group.items.some(row => row.id === item.id))
        if (exists) {
          existsCount++
        }

        const newRow = JSON.parse(JSON.stringify(item))
        // 记录基础数据，初始单价与运费为0，等待选择物流公司后计算
        newRow.freightUnitPrice = 0
        newRow.freightTotal = 0
        
        // 使用在未发货明细中输入的本次发货件数和重量
        newRow.deliveryQuantity = Number(item.deliveryQuantityOnce)
        newRow.deliveryWeight = Number(item.deliveryWeightOnce)
        newItems.push(newRow) 
      })

      if(nullCount>0){
        this.$message({
          type: 'warning',
          message: `存在${nullCount}条数据件数和重量为0，请检查后重新加入！`
        })
        return
      }
      //询问是否开启新分组
      if(existsCount>0){
        try {
          await this.$confirm('存在已存在的发货明细，是否开启新分组？', '确认', {
            confirmButtonText: '开启新分组',
            cancelButtonText: '合并到已存在分组',
            type: 'warning',
            closeOnClickModal: false,
            closeOnPressEscape: false,
            center: true
          })
          newGroups = true
        } catch (e) {
          newGroups = false
        }
      }
      console.log(newGroups, '======是否开启新分组')
      if (newItems.length > 0 && !newGroups) {
        // 分别处理每一个新项，按仓库 ID 进行智能归类
        newItems.forEach(item => {
          // 1. 优先查找是否已有相同仓库的分组
          const sameWarehouseGroupIndex = this.shipData.findIndex(g => 
            g.items.some(existingRow => existingRow.warehouseId === item.warehouseId)
          )

          if (sameWarehouseGroupIndex !== -1) {
            const targetGroup = this.shipData[sameWarehouseGroupIndex]
            targetGroup.items.push(item)
            // 如果该分组已经选择了物流公司，刷新该组的价格
            if (targetGroup.logisticsCompanyId) {
              this.updateShipDataFreightPrices(sameWarehouseGroupIndex)
            }
          } else {
            // 2. 如果没有相同仓库的分组，尝试填充现有的空分组
            const emptyGroupIndex = this.shipData.findIndex(g => g.items.length === 0)
            if (emptyGroupIndex !== -1) {
              const targetGroup = this.shipData[emptyGroupIndex]
              targetGroup.items.push(item)
              if (targetGroup.logisticsCompanyId) {
                this.updateShipDataFreightPrices(emptyGroupIndex)
              }
            } else {
              // 3. 既没有相同仓库的，也没有空分组，则新建一个
              this.shipData.push({
                logisticsCompanyId: null,
                items: [item],
                selection: []
              })
            }
          }
        })
      }else{
        // 4. 合并到已存在分组
        console.log(newItems, '======开启新分支')
        this.shipData.push({
                  logisticsCompanyId: null,
                  items: newItems,
                  selection: []
        })
      }

      console.log(this.shipData, '======加入发货', this.unshipData)
      // 清空未发货列表的选择（视觉上取消选中）并清空 selectingList
      if (this.$refs.unshipTable && typeof this.$refs.unshipTable.clearSelection === 'function') {
        this.$refs.unshipTable.clearSelection()
      }
      this.selectingList = []
    },

    // 混仓发货
    handleMixed() {
       if (!this.selectingList.length) {
        this.$message({
          type: 'warning',
          message: '请选择未发货明细数据！'
        })
        return
      }
      const selectedLogistics = this.logisticsOptions.find(item => item.id === this.searchMixedForm.logisticsCompany) || { id: this.searchMixedForm.logisticsCompany }
      if (this.isPangmaoLogistics(selectedLogistics)) {
        this.searchMixedForm.logisticsCompany = null
      }
      this.dialogVisibleMixed = true
    },

    isPangmaoLogistics(item) {
      return Number(item?.id) === 115 || String(item?.companyName || '').includes('胖猫')
    },
    onSubmitMixed() {
      this.$refs.searchMixedFormRef.validate((valid) => {
        if (valid) {
          if (!this.areaData) {
            this.$message.warning('请输入结算运费地址！')
            return
          }

          // 1. 校验选中数据的发货重量是否超过未发货重量
          let hasWeightValidationError = false
          const weightErrorMessages = []

          this.selectingList.forEach((item, index) => {
            const deliveryWeight = Number(item.deliveryWeight) || 0
            const unDeliveredWeight = Number(item.unDeliveredWeight) || 0

            if (deliveryWeight > unDeliveredWeight) {
              hasWeightValidationError = true
              weightErrorMessages.push(`❌ 第${index + 1}行：发货重量超出限制\n   当前重量：${deliveryWeight}T\n   未发货重量：${unDeliveredWeight.toFixed(3)}T\n   超出：${(deliveryWeight - unDeliveredWeight).toFixed(3)}T`)
            }
          })

          if (hasWeightValidationError) {
            const errorMessage = '以下数据存在发货重量超限问题，请修改后重新加入：\n\n' + weightErrorMessages.join('\n')
            this.$alert(errorMessage, '发货重量校验失败', {
              confirmButtonText: '我知道了',
              type: 'error',
              center: true
            })
            return
          }

          let addedCount = 0
          let existsCount = 0
          const logisticsId = this.searchMixedForm.logisticsCompany
          let targetGroupIndex = -1

          // 2. 查找是否已存在该物流公司的分组
          targetGroupIndex = this.shipData.findIndex(g => g.logisticsCompanyId === logisticsId)

          // 3. 如果没找到完全匹配的，尝试找一个空分组
          if (targetGroupIndex === -1) {
            targetGroupIndex = this.shipData.findIndex(g => g.items.length === 0 && g.logisticsCompanyId === null)
          }

          // 4. 重建目标分组引用或创建新分组
          let targetGroup
          if (targetGroupIndex !== -1) {
            targetGroup = this.shipData[targetGroupIndex]
            targetGroup.logisticsCompanyId = logisticsId // 确保空分组被赋上ID
          } else {
            targetGroup = { logisticsCompanyId: logisticsId, items: [], selection: [] }
            this.shipData.push(targetGroup)
            targetGroupIndex = this.shipData.length - 1
          }

          // 5. 遍历添加数据
          this.selectingList.forEach(item => {
            // 查重：在所有分组中查找
            const exists = this.shipData.some(group => group.items.some(row => row.id === item.id))
            if (exists) {
              existsCount++
              return
            }

            const newRow = JSON.parse(JSON.stringify(item))
            newRow.freightUnitPrice = 0
            newRow.freightTotal = 0
            newRow.deliveryQuantity = Number(item.deliveryQuantityOnce)
            newRow.deliveryWeight = Number(item.deliveryWeightOnce)
            newRow.mergeDelivery = 1

            targetGroup.items.push(newRow)
            addedCount++
          })

          // 6. 统一提示并刷新价格
          if (addedCount > 0) {
            this.$message.success(`混仓发货成功！添加 ${addedCount} 条明细。${existsCount > 0 ? `含有 ${existsCount} 条重复数据。` : ''}`)
            this.updateShipDataFreightPrices(targetGroupIndex) // 刷新该组运费
          } else if (existsCount > 0) {
            this.$message.warning('所有选中的数据已存在于发货明细中！')
          }

          // 7. 清理状态
          if (this.$refs.unshipTable && typeof this.$refs.unshipTable.clearSelection === 'function') {
            this.$refs.unshipTable.clearSelection()
          }
          this.selectingList = []
          this.dialogVisibleMixed = false
          this.$refs.searchMixedFormRef.resetFields()
        }
      })
    },
    // 当物流公司 / 结算路线 / 钢厂 / 仓库 任一字段变更时调用
    handleParamsChange() {
      // 需要四个条件都有值才触发更新
      // const hasLogistics = !!this.searchForm.logisticsCompany
      const hasRoute = !!this.searchForm.settlementRoute
      const hasSteel = !!this.unshippedForm.steelMillId
      const hasWarehouse = !!this.unshippedForm.warehouseId
      // hasLogistics &&
      if ( hasRoute && hasSteel && hasWarehouse) {
        // 更新 shipData 中每条的结算运费单价与总价
        this.updateShipDataFreightPrices()
      }
    },

    // 为 shipData 中的不同 (logisticsCompanyId, steelMillId, warehouseId) 组合并行请求结算单价
    async updateShipDataFreightPrices(targetGroupIndex) {
      if (!this.shipData || !this.shipData.length) return

      const combos = new Map()
      
      // 如果传入了 targetGroupIndex，只处理该组；否则处理所有组（如结算路线变更时）
      const groupsToProcess = (typeof targetGroupIndex === 'number') 
        ? [this.shipData[targetGroupIndex]] 
        : this.shipData

      groupsToProcess.forEach(group => {
        const logisticsId = group.logisticsCompanyId 
          // 如果没有选择物流公司，重置该组的价格为0
          group.items.forEach(r => {
            this.$set(r, 'freightUnitPrice', 0)
            this.$set(r, 'freightTotal', 0)
          }) 

        group.items.forEach(row => {
          const steelId = row.steelMillId || this.unshippedForm.steelMillId
          const warehouseId = row.warehouseId || this.unshippedForm.warehouseId
          const key = `${logisticsId}||${steelId}||${warehouseId}`
          if (!combos.has(key)) combos.set(key, { logisticsId, steelId, warehouseId, rows: [] })
          combos.get(key).rows.push(row)
        })
      })

      const promises = []
      combos.forEach((info, key) => {
        const params = {
          logisticsCompanyId: info.logisticsId,
          steelMillId: info.steelId,
          warehouseId: info.warehouseId,
          destinationFullAddress: this.searchForm.settlementRoute
        }
        const p = settleUnitPrice(params).then(res => {
          if (res && res.code === 200) {
            const unit = Number(res.data || 0)
            info.rows.forEach(r => {
              this.$set(r, 'freightUnitPrice', unit)
              const weight = Number(r.deliveryWeight || 0)
              const total = Number((unit * weight).toFixed(3))
              this.$set(r, 'freightTotal', total)
            })
          }
        }).catch(err => {
          //
        })
        promises.push(p)
      })

      await Promise.all(promises)
    },
    onChangeQuantity(value, row) {
      let quantity = Number(value || 0)
      this.$set(row, 'deliveryQuantity', value)
      
      // 联动计算本次发货重量
      const pieceWeight = Number(row.pieceWeight || 0)
      const calculatedWeight = Number((quantity * pieceWeight).toFixed(3))
      
      this.$set(row, 'deliveryWeight', calculatedWeight)

      // 实时计算结算运费总价 = 结算运费单价 * 发货重量（保持现有规则）
      const unitPrice = Number(row.freightUnitPrice || 0)
      this.$set(row, 'freightTotal', Number((unitPrice * calculatedWeight).toFixed(3)))
    },
    // 编辑发货重量（实时）
    onChangeWeight(value, row) {
      let weight = Number(value || 0)
      this.$set(row, 'deliveryWeight', value)

      // 实时计算结算运费总价 = 结算运费单价 * 发货重量（保持现有规则）
      const unitPrice = Number(row.freightUnitPrice || 0)
      this.$set(row, 'freightTotal', Number((unitPrice * weight).toFixed(3)))
    },
    // 处理未发货明细：本次发货件数变更
    onChangeQuantityOnce(value, row) {
      const quantity = Number(value || 0)
      if (quantity > Number(row.couldDeliveryQuantity || 0)) {
        this.$message.error('本次发货件数不能超过可发货件数')
        this.$set(row, 'deliveryQuantityOnce', row.couldDeliveryQuantity)
        return
      }
      this.$set(row, 'deliveryQuantityOnce', value)
      
      // 联动计算本次发货重量
      const pieceWeight = Number(row.pieceWeight || 0)
      const calculatedWeight = Number((quantity * pieceWeight).toFixed(3))
      
      // 如果计算出的重量超过了可发货重量，则取可发货重量
      if (calculatedWeight > Number(row.couldDeliveryWeight || 0)) {
        this.$set(row, 'deliveryWeightOnce', row.couldDeliveryWeight)
      } else {
        this.$set(row, 'deliveryWeightOnce', calculatedWeight)
      }
    },
    // 处理未发货明细：本次发货重量变更
    onChangeWeightOnce(value, row) {
      const weight = Number(value || 0)
      if (weight > Number(row.couldDeliveryWeight || 0)) {
        this.$message.error('本次发货重量不能超过可发货重量')
        this.$set(row, 'deliveryWeightOnce', row.couldDeliveryWeight)
        return
      }
      this.$set(row, 'deliveryWeightOnce', value)
    },

    // 批量删除
    onBatchDelete() {
      // 检查是否有选中的项
      const hasSelection = this.shipData.some(group => group.selection && group.selection.length > 0)
      if (!hasSelection) {
        this.$message.warning('请选择要删除的数据！')
        return
      }

      this.$confirm('确定批量删除选中的数据吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.shipData.forEach(group => {
          if (group.selection && group.selection.length) {
            group.items = group.items.filter(item => !group.selection.includes(item))
            group.selection = []
          }
        })
        // 过滤掉没有任何 items 的分组
        this.shipData = this.shipData.filter(group => group.items.length > 0)
        this.$message.success('批量删除成功')
      })
    },

    // 确认发货
    handleSubmit() {
      // 校验发货明细
      let hasValidationErrors = false
      if (this.shipData.length === 0) {
        this.$message.error('请先加入要发货的明细！')
        return
      }

      this.shipData.forEach(group => {
        if (!group.logisticsCompanyId) {
          hasValidationErrors = true
        }
        group.items.forEach(item => {
          const deliveryQuantity = Number(item.deliveryQuantity) || 0
          const deliveryWeight = Number(item.deliveryWeight) || 0
          // 校验件数和重量大于0
          if (deliveryQuantity <= 0 || deliveryWeight <= 0) {
            hasValidationErrors = true
          }
        })
      })

      if (hasValidationErrors) {
        this.$message.error('请完善发货明细（物流公司、件数和重量必须大于0）！')
        return
      }

      this.$refs.searchFormRef.validate(valid => {
        if (valid) {
          let totalWeight = 0
          let totalQuantity = 0

          const details = this.shipData.map(group => {
            const groupDetails = {
              logisticsCompany: group.logisticsCompanyId,
              details: []
            }
            group.items.forEach(item => {
              totalWeight += Number(item.deliveryWeight || 0)
              totalQuantity += Number(item.deliveryQuantity || 0)
              groupDetails.details.push({
                salesOrderId: this.searchForm.salesOrderNo,
                salesUnitPrice: item.salesUnitPrice,
                salesOrderItemId: item.id,
                productId: item.productId,
                contractMaterial: item.contractMaterial,
                material: item.inventoryMaterial,
                steelMillId: item.steelMillId,
                warehouseId: item.warehouseId,
                warehouseDeptId: item.warehouseDeptId,
                warehouse: item.warehouse,
                orderQuantity: item.quantity,
                orderWeight: item.weight,
                deliveryQuantity: item.deliveryQuantity,
                deliveryWeight: item.deliveryWeight,
                freightUnitPrice: item.freightUnitPrice,
                freightTotal: item.freightTotal
              })
            })
            return groupDetails
          })

          const params = {
            delivery: {
              salesOrderId: this.searchForm.salesOrderNo,
              salesOrderNo: this.searchForm.salesOrderNo,
              deptId: this.salesOrderOptions.find(item => item.id === this.searchForm.salesOrderNo).deptId,
              customerId: this.searchForm.customerId,
              projectId: this.searchForm.projectId,
              mergeDelivery: details[0].mergeDelivery,
              deliveryDate: this.searchForm.deliveryDate,
              estimatedArrivalDate: this.searchForm.estimatedArrivalDate,
              receiverName: this.searchForm.receiverName,
              receiverContact: this.searchForm.receiverContact,
              receiverPhone: this.searchForm.receiverPhone,
              receiverProvince: this.searchForm.receiverProvince,
              receiverCity: this.searchForm.receiverCity,
              receiverArea: this.searchForm.receiverArea,
              receiverAddress: this.searchForm.receiverAddress,
              shippingRequirement: this.searchForm.shippingRequirement,
              settlementFreightAddress: this.searchForm.settlementFreightAddress,
              totalWeight: Number(totalWeight.toFixed(3)),
              totalQuantity: totalQuantity
            },
            details: details
          }

          console.log(params, '======确认发货参数')
          addSalesDelivery(params).then(res => {
            if (res.code === 200) {
              this.$message.success('发货成功！')
              this.$store.dispatch('tagsView/delView', this.$route)
              this.$router.push('/salesManagement/salesDelivery')
            }
          })
        }
      })
    },
    // 返回
    onBack() {
      this.$router.push('/salesManagement/salesDelivery')
    },
    handleSizeChange(val) {
      this.unshippedForm.pageSize = val
      this.getUnshippedList()
    },
    handleCurrentChange(val) {
      this.unshippedForm.pageNum = val
      this.getUnshippedList()
    },

    getTableSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 1) {
          sums[index] = '合计'
          return
        }
        // 剔除无需合计的字段: 结算运费单价等 (根据新表格列索引调整)
        // 序号在 index=1, selection 在 index=0
        if (index === 0 || index === 2 || index === 3 || index === 4 || index === 5 || index === 6 || index === 7) {
          sums[index] = ''
          return
        }
        const values = data.map(item => Number(item[column.property]))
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
.form-input-plus {
  width: 220px;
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

.my-popper .el-select-dropdown {
  width: 400px !important;
}

/* 直接针对下拉框容器设置宽度 */
.el-select-popper.my-popper-project {
  width: 300px !important;
}

/* 确保下拉菜单内容也适应宽度 */
.el-select-popper.my-popper-project .el-select-dropdown__wrap {
  width: 300px !important;
}

/* 确保选项也适应宽度 */
.el-select-popper.my-popper-project .el-select-dropdown__item {
  width: 100% !important;
  box-sizing: border-box;
}
</style>
