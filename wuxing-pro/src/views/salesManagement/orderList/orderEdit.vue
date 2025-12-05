<!-- 销售下单-订单编辑 -->
<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <div class="font-bold mb-20">单位信息</div>
      <el-form :inline="true" :model="searchForm" :label-width="labelWith">
        <el-form-item label="本方公司：" disabled>
          <el-select v-model="searchForm.deptId" disabled placeholder="请选择" class="form-input" clearable>
            <el-option
              v-for="item in companyOptions"
              :key="item.id"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称：">
          <el-select v-model="searchForm.projectId" disabled clearable placeholder="请选择" class="form-input">
            <el-option
              v-for="item in projectOptions"
              :key="item.id"
              :label="item.projectName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="业务员：">
          <el-select v-model="searchForm.salesman" disabled placeholder="请选择" class="form-input">
            <el-option
              v-for="item in salesmanOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="部门：">
          <el-select v-model="searchForm.departmentId" disabled placeholder="请选择" class="form-input">
            <el-option
              v-for="item in departmentOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="客户名称：">
          <el-select v-model="searchForm.customerId" disabled placeholder="请选择" class="form-input">
            <el-option
              v-for="item in customerOptions"
              :key="item.id"
              :label="item.customerName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="开单人：">
          <el-select v-model="searchForm.orderCreatorId" disabled placeholder="请选择" class="form-input">
            <el-option
              v-for="item in orderCreatorOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="开单日期：">
          <el-date-picker
            v-model="searchForm.orderDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="选择日期"
            class="form-input"
            disabled
          />
        </el-form-item>
        <el-form-item label="运费地址：">
          <el-select v-model="searchForm.freightSettlementRoute" disabled placeholder="请选择" class="form-input">
            <el-option
              v-for="item in freightAddressOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="选择担保人：">
          <el-select v-model="searchForm.guarantorId" disabled placeholder="请选择" class="form-input">
            <el-option v-for="item in guarantorOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="收货地址：">
          <el-input v-model="searchForm.shippingAddress" disabled placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="收货区域：">
          <el-select v-model="searchForm.receiveRegion" disabled placeholder="请选择" class="form-input">
            <el-option v-for="item in areaPlace" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="发货要求：">
          <el-input
            v-model="searchForm.deliveryRequirements"
            type="textarea"
            disabled
            :rows="2"
            placeholder="请输入"
            class="form-input"
          />
        </el-form-item>
        <el-form-item label="备注：">
          <el-input v-model="searchForm.remark" disabled placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="流水号：">
          <el-input v-model="searchForm.orderSerialNo" disabled placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="是否框架合同：">
          <el-radio-group v-model="searchForm.isFrameContract" disabled class="demo-radio-group">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="选择合同：">
          <el-select v-model="searchForm.contractId" disabled placeholder="请选择" class="form-input">
            <el-option
              v-for="item in contractOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="是否需要开票：">
          <el-radio-group v-model="searchForm.isInvoice" disabled>
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="附件上传：">
          <multiple-upload v-model="searchForm.filePath" disabled />
          <!-- <single-upload v-model="searchForm.filePath" disabled accept=".jpg,.jpeg,.png,.pdf" /> -->
        </el-form-item>
      </el-form>
    </div>
    <!-- 产品明细表格 -->
    <el-card class="table-card">
      <div class="table-header">
        <h3>产品明细</h3>
      </div>
      <el-table :data="tableData">
        <el-table-column type="index" label="序号" align="center" width="60" />
        <el-table-column prop="productType" align="center" label="品种" />
        <el-table-column prop="inventoryMaterial" align="center" label="库存材质" />
        <el-table-column prop="contractMaterial" align="center" label="合同材质" />
        <el-table-column prop="specification" align="center" label="规格" />
        <el-table-column prop="length" align="center" label="米数" />
        <el-table-column prop="steelMill" align="center" label="钢厂" />
        <el-table-column prop="warehouse" align="center" label="仓库" />
        <el-table-column prop="pieceWeight" align="center" label="件重" />
        <el-table-column prop="quantity" align="center" label="件数" width="120px">
          <template slot-scope="scope">
            <el-input
              v-model.number="scope.row.quantity"
              size="small"
              style="width: 80px;"
              @input="calculateWarehousingWeight(scope.row)"
              @focus="clearZero(scope.row,'quantity')"
              @blur="fillZero(scope.row,'quantity')"
            />
          </template>
        </el-table-column>
        <el-table-column prop="weight" align="center" label="重量" width="120px">
          <template slot-scope="scope">
            <el-input
              v-model.number="scope.row.weight"
              size="small"
              style="width: 80px;"
              @focus="clearZero(scope.row,'weight')"
              @blur="fillZero(scope.row,'weight')"
            />
          </template>
        </el-table-column>
        <el-table-column prop="deliveryWeight" align="center" label="已发货重量" width="150" />
        <el-table-column prop="unDeliveryWeight" align="center" label="剩余发货重量" width="150" />
        <el-table-column prop="settledTotalWeight" align="center" label="结算总重量" width="150" />
        <el-table-column prop="settledTotalAmount" align="center" label="结算总金额" width="150" />
        <el-table-column prop="invoicedWeight" align="center" label="已开票重量" width="150" />
        <el-table-column prop="invoicedTotalAmount" align="center" label="已开票总金额" width="150" />
        <el-table-column prop="remainingInvoicedWeight" align="center" label="剩余开票重量" width="150" />
        <el-table-column prop="remainingInvoicedAmount" align="center" label="剩余开票总金额" width="150" />
        <el-table-column prop="salesReferencePrice" align="center" label="销售参考单价/元" width="150" />
        <el-table-column prop="salesUnitPrice" align="center" label="销售单价/元" width="150" />
        <el-table-column prop="amount" align="center" label="总价/元" width="150" />
        <el-table-column prop="purchaseUnitPrice" align="center" label="采购成本单价" width="150" />
        <el-table-column prop="purchaseCost" align="center" label="采购成本总价" width="150" />
        <el-table-column prop="logisticsUnitPrice" align="center" label="物流结算运价" width="150" />
        <el-table-column prop="logisticsTotalAmount" align="center" label="运价总金额" width="150" />
        <el-table-column prop="salesRefProfitUnit" align="center" label="销售参考利润单价" width="150" />
        <el-table-column prop="salesRefProfit" align="center" label="销售参考利润" width="150" />
        <el-table-column prop="referenceRegionMill" align="center" label="参考区域+钢厂" width="150" />
        <el-table-column prop="dailyFourEPrice" align="center" label="每日400E网价" width="150" />
        <el-table-column prop="priceGap" align="center" label="极差" />
        <el-table-column prop="salesMarkup" align="center" label="销售加价" />
        <el-table-column prop="salesShippingFee" align="center" label="销售发货运费" fixed="right" width="150" />
        <el-table-column label="操作" width="80" fixed="right">
          <template slot-scope="scope">
            <el-button
              type="danger"
              size="small"
              :disabled="scope.row.deliveryWeight > 0"
              @click="deleteProduct(scope.row.id)"
            >删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 操作按钮 -->
    <div class="action-buttons">
      <el-button type="primary" @click="saveOrder">保存并提交审核</el-button>
      <el-button @click="cancelEdit">取消</el-button>
    </div>
  </div>
</template>

<script>
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import { listReceiveRegion } from '@/api/bus/dayPricing.js'
import { listOurCompanyAll, listProjectAll, listCustomerAll } from '@/api/bus/index.js'
import SingleUpload from '@/components/upload/index.vue'
import { listSalesOrder, updateSalesOrder } from '@/api/bus/salesOrder.js'
import { getCustomerFinanceStatus } from '@/api/bus/customer.js'
import { getCustomer } from '@/api/bus/customer.js'
import { listOrderFinance, getSalesOrderFinance } from '@/api/bus/index.js'
import { listSalesOrderItem, listSalesOrderPrice } from '@/api/bus/salesOrderItem.js'

export default {
  name: 'OrderEdit',

  components: {
    // SingleUpload,
    MultipleUpload

  },
  data() {
    return {
      contractOptions: [],
      labelWith: '120px',
      searchForm: {
        deptId: '',
        projectId: '',
        salesmanId: '',
        departmentId: '',
        customerId: '',
        orderCreatorId: '',
        orderDate: '',
        freightSettlementRoute: '',
        shippingAddress: '',
        remark: '',
        orderSerialNo: '',
        isFrameContract: 0,
        contractId: '',
        filePath: []
      },
      companyOptions: [],
      areaPlace: [],
      projectOptions: [],
      customerOptions: [],
      salesmanOptions: [],
      freightAddressOptions: [],
      departmentOptions: [],
      tableData: [],
      // ======
      productList: [
        {
          id: 1,
          type: '螺纹',
          stockMaterial: '马钢HRB400E/C',
          contractMaterial: '马钢HRB400E/B',
          spec: 'φ22',
          length: 9,
          steelMill: '马钢',
          warehouse: '总仓',
          pieceWeight: 2.1,
          pieceCount: 1,
          weight: 6300,
          shippedWeight: 0,
          remainingWeight: 6300,
          settleWeight: 0,
          settleAmount: 6300
        },
        {
          id: 2,
          type: '螺纹',
          stockMaterial: '马钢HRB400E/C',
          contractMaterial: '马钢HRB400E/B',
          spec: 'φ22',
          length: 9,
          steelMill: '马钢',
          warehouse: '总仓',
          pieceWeight: 1.76,
          pieceCount: 2,
          weight: 1760,
          shippedWeight: 0,
          remainingWeight: 820,
          settleWeight: '合计',
          settleAmount: '合计'
        }
      ],
      id: null,
      headerInfo: null,
      guarantorOptions: [],
      orderCreatorOptions: []
    }
  },
  created() {
    this.id = this.$route.query.id
    this.getOrderDetail(this.id)

    this.getCompanyList() // 本方单位
    this.getProject() // 项目
    this.getCustomerList() // 客户
  },
  methods: {
    // 计算入库重量
    calculateWarehousingWeight(row) {
      // 入库重量 = 入库件数 * 件重
      this.$nextTick(() => {
        const pieces = Number(row.quantity) || 0
        const pieceWeight = Number(row.pieceWeight) || 0
        row.weight = (pieces * pieceWeight).toFixed(2)
      })
    },
    // 聚焦时清掉 0
    clearZero(row, key) {
      if (Number(row[key]) === 0) row[key] = ''
    },
    // 失焦时补回 0
    fillZero(row, key) {
      if (row[key] === '' || row[key] == null) row[key] = 0
    },

    // 获取销售订单明细
    async getOrderDetail(id) {
      const params = { id: id }
      const res = await listSalesOrder(params)
      // 处理返回的数据
      const data = res.rows[0]
      console.log('data123 :>> ', data)

      // 订单主表
      this.headerInfo = {
        ...data
      }
      // 初始化表单数据
      console.log('this.headerInfo :>> ', this.headerInfo)

      this.initSearchForm(data)
      this.projectId = data.id
      // 获取客户财务信息
      const finance = await this.getCustomerFinance(data.customerId)
      const financeTerm = await this.getCustomerTerms(data.customerId)

      // const paramDetail = {
      //   orderSerialNo: id, // 销售单号
      //   customerName: data.customerId, // 客户名称
      //   deptName: data.deptName, // 本方单位
      //   projectName: data.projectName, // 项目名称
      //   orderDate: data.orderDate, // 开单日期
      //   empName: data.empName// 业务员
      // }
      // const financeOrder = await this.getOrderFinance(paramDetail)

      const paramsOrder = {
        orderId: data.id, // id
        customerId: data.customerId, // 客户id
        receiveRegion: data.receiveRegion// 收货区域
      }
      const datas = await this.getOrderItems(paramsOrder)
      // const saleData = await this.getSalesOrder(data.id)

      this.financialSummary = {
        orderNoDeliveryAmount: finance.orderNoDeliveryAmount || 0, // 已下单未发货
        deliveryNoSettledAmount: finance.deliveryNoSettledAmount || 0, // 已发货未结算
        settledAmount: finance.settledAmount || 0, // 已结算
        invoicedAmount: finance.invoicedAmount || 0, // 已开发票
        unInvoicedAmount: finance.unInvoicedAmount || 0, // 未开票
        receivedAmount: finance.receivedAmount || 0, // 已收款
        shouldReceiveAmount: finance.shouldReceiveAmount || 0, // 应收款
        accountPeriod: financeTerm.accountPeriod || 0, // 账期
        financingLimit: financeTerm.financingLimit || 0// 额度
      }
      this.detailData = {
        ...data,
        isFrameworkContract: data.isFrameworkContract === 1 ? '是' : '否', // 是否有框架合同
        needInvoice: data.needInvoice === 1 ? '是' : '否', // 是否需要开票
        filePath: (data.files && data.files.length > 0) ? data.files.map(item => item.filePath) : [] // 附件

      }
      const result = []
      console.log('datas :>> ', datas)
      datas.forEach((item, index) => {
        const object = {
          ...item
        }
        result.push(object)
      })
      this.tableData = result
      console.log('this.tableData :>> ', this.tableData)
    },

    initSearchForm(data) {
      // 根据详情页的数据结构映射字段
      const path = (data.files && data.files.length > 0) ? data.files.map(item => item.filePath) : [] // 附件
      console.log('path :>> ', path)
      this.searchForm = {
        deptId: data.deptId || '',
        projectId: data.projectId || '',
        salesmanId: data.empId || data.salesmanId || '',
        departmentId: data.departmentId || '',
        customerId: data.customerId || '',
        orderCreatorId: data.orderCreatorId || '',
        guarantorId: data.guarantorId || '',
        orderDate: data.orderDate || '',
        freightSettlementRoute: data.freightSettlementRoute || '',
        shippingAddress: data.shippingAddress || '',
        remark: data.remark || '',
        orderSerialNo: data.orderSerialNo || '',
        isFrameContract: data.isFrameworkContract || 0,
        isInvoice: data.needInvoice || 0,
        contractId: data.contractId || '',
        receiveRegion: data.receiveRegion || '',
        deliveryRequirements: data.deliveryRequirements || '',
        // filePath: data.filePath || ''
        filePath: path
      }

      // 初始化文件列表
      if (data.filePath) {
        this.fileList = [{
          name: '合同附件',
          url: data.filePath
        }]
      }

      // 设置下拉选项的默认值
      this.setDefaultOptions(data)
    },

    // 设置下拉选项的默认值
    setDefaultOptions(data) {
      // 本方公司
      if (data.deptId && data.deptName) {
        this.companyOptions = [{
          value: data.deptId,
          label: data.deptName
        }]
      }

      // 项目
      if (data.projectId && data.projectName) {
        this.projectOptions = [{
          value: data.projectId,
          label: data.projectName
        }]
      }

      // 客户
      if (data.customerId && data.customerName) {
        this.customerOptions = [{
          value: data.customerId,
          label: data.customerName
        }]
      }

      // 合同
      if (data.contractId && data.contractNo) {
        this.contractOptions = [{
          value: data.contractId,
          label: data.contractNo
        }]
      }

      // 业务员
      if (data.empId && data.empName) {
        this.salesmanOptions = [{
          value: data.empId,
          label: data.empName
        }]
      }

      // 部门
      if (data.departmentId && data.departmentName) {
        this.departmentOptions = [{
          value: data.departmentId,
          label: data.departmentName
        }]
      }

      // 收获区域
      if (data.receiveRegion) {
        this.departmentOptions = [{
          value: data.receiveRegion,
          label: data.receiveRegion
        }]
      }

      // 开单人
      if (data.orderCreatorId && data.orderCreatorName) {
        this.orderCreatorOptions = [{
          value: data.orderCreatorId,
          label: data.orderCreatorName
        }]
      }

      // 担保人
      if (data.guarantorId && data.guarantorName) {
        this.guarantorOptions = [{
          value: data.guarantorId,
          label: data.guarantorName
        }]
      }

      // 运费地址
      if (data.freightSettlementRoute) {
        this.freightAddressOptions = [{
          id: 1,
          address: data.freightSettlementRoute,
          name: data.freightSettlementRoute
        }]
      }
    },
    // 获取销售订单子表明细
    getOrderItems(params) {
      // 处理返回的数据
      return listSalesOrderPrice(params).then(res => {
        if (res.code === 200) {
          return res.rows
        }
      })
    },
    // 获取收获区域
    getRegion() {
      listReceiveRegion().then(response => {
        this.areaPlace = response.data.map(item => {
          return {
            label: item,
            value: item
          }
        })
      })
    },
    // 订单列表页的财务统计
    getOrderFinance(getOrderFinance) {
      return listOrderFinance(getOrderFinance).then(res => {
        if (res.code === 200) {
          return res.data
        }
      })
    },
    // 获取客户财务信息
    getCustomerFinance(customerId) {
      return getCustomerFinanceStatus(customerId).then(res => {
        if (res.code === 200) {
          return res.data
        }
      })
    },
    // 获取客户账期财务信息
    getCustomerTerms(customerId) {
      return getCustomer(customerId).then(res => {
        if (res.code === 200) {
          return res.data
        }
      })
    },

    getCompanyList() {
      listOurCompanyAll().then(res => {
        console.log(res, '========所有本方公司')
        if (res.code === 200) {
          this.companyOptions = res.data
        }
      })
    },
    getProject() {
      listProjectAll().then(res => {
        if (res.code === 200) {
          this.projectOptions = res.rows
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

    deleteProduct(id) {
      this.$confirm('确定要删除该产品吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const index = this.productList.findIndex(item => item.id === id)
        if (index !== -1) {
          this.productList.splice(index, 1)
          this.$message.success('删除成功')
        }
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },
    saveOrder() {
      // 保存订单的逻辑
      this.$message.success('订单保存成功')
    },
    cancelEdit() {
      this.$confirm('确定要取消编辑吗？未保存的更改将丢失。', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 取消编辑的逻辑
        this.$message.info('已取消编辑')
      }).catch(() => {
        this.$message.info('继续编辑')
      })
    }
  }
}
</script>

<style scoped>
.order-edit-container {
    padding: 20px;
    background-color: #f5f7fa;
    min-height: 100vh;
}

.page-header {
    margin-bottom: 20px;
}

.page-header h2 {
    color: #303133;
    margin: 0;
}

.form-card,
.table-card {
    margin-bottom: 20px;
}

.form-row {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 20px;
    align-items: center;
}

.table-header {
    margin-bottom: 15px;
}

.table-header h3 {
    margin: 0;
    color: #303133;
    font-size: 16px;
}

.instructions-section {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
    flex-wrap: wrap;
}

.warning-popover {
    max-width: 400px;
}

.warning-popover .el-popover__content {
    color: #f56c6c;
    line-height: 1.8;
    white-space: pre-wrap;
}

.action-buttons {
    margin-top: 30px;
    text-align: center;
}

.action-buttons .el-button {
    margin: 0 10px;
    min-width: 120px;
}

/* 响应式设计 */
@media (max-width: 1200px) {
    .form-row {
        flex-direction: column;
        align-items: flex-start;
    }

    .form-row .el-form-item {
        margin-bottom: 15px;
    }

    .instructions-section {
        flex-direction: column;
        gap: 10px;
    }
}

/* 数量和单价修改提示的特殊样式 */
.el-table .cell {
    font-size: 14px;
}

.el-table .el-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}
</style>

<style scoped>
.form-input {
    width: 220px;
}

.container {
    padding: 10px 15px;
    background-color: #F3F3F3;
}

.form-head {
    border-radius: 10px;
    background-color: #fff;
    padding: 10px;
}

.form-line {
    border-radius: 5px;
    padding: 10px 10px 0;
    background-color: #F3F3F3;
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
}

.mr-20 {
    margin-right: 20px;
}

.font-gray {
    color: #909399;
}

.font-blue {
    color: #409eff;
}

.card-font {
    text-align: center;
    margin: 0 15px 15px 0;
    width: 250px;
}

.card-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
}

.font-bold {
    font-weight: bold;
    font-size: 16px;
}

.mt-20 {
    margin-top: 20px;
}

.mb-10 {
    margin-bottom: 10px;
}

.mt-10 {
    margin-top: 10px;
}

.mb-20 {
    margin-bottom: 20px;
}

.margin-form {
    margin: 0 5% 20px 2%;
}

.form-bottom {
    margin: 10px 40%;
    display: flex;
    justify-content: space-around;
}
</style>
