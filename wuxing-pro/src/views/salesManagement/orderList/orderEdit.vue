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

              :label="headerInfo.deptName"
              :value="headerInfo.deptId"
            /></el-select>
        </el-form-item>
        <el-form-item label="项目名称：">
          <el-select v-model="searchForm.projectId" clearable placeholder="请选择" class="form-input">
            <el-option
              v-for="item in projectOptions"
              :key="item.id"
              :label="item.projectName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="业务员：" disabled>
          <el-select v-model="searchForm.salesman" placeholder="请选择" class="form-input">
            <el-option
              v-for="item in salesmanOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="部门：" disabled>
          <el-select v-model="searchForm.ownCompany" placeholder="请选择" class="form-input">
            <el-option
              v-for="item in companyOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="客户名称：" disabled>
          <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input">
            <el-option
              v-for="item in customerOptions"
              :key="item.id"
              :label="item.customerName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="开单人：" disabled>
          <el-select v-model="searchForm.salesman" placeholder="请选择" class="form-input">
            <el-option
              v-for="item in salesmanOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="开单日期：" disabled>
          <el-date-picker
            v-model="searchForm.orderDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="选择日期"
            class="form-input"
          />
        </el-form-item>
        <el-form-item label="运费地址：" disabled>
          <el-select v-model="searchForm.freightAddress" placeholder="请选择" class="form-input">
            <el-option
              v-for="item in freightAddressOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="收货地址：" disabled>
          <el-input v-model="searchForm.receivingAddress" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="备注：" disabled>
          <el-input v-model="searchForm.remark" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="流水号：" disabled>
          <el-input v-model="searchForm.serialNumber" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="是否框架合同：" disabled>
          <el-radio-group v-model="searchForm.isFrameContract" class="demo-radio-group">
            <el-radio label="1">是</el-radio>
            <el-radio label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="选择合同：" disabled>
          <el-select v-model="searchForm.department" placeholder="请选择" class="form-input">
            <el-option
              v-for="item in departmentOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="附件上传：" disabled>
          <single-upload v-model="searchForm.fileContract" accept=".jpg,.jpeg,.png,.pdf" />
        </el-form-item>
      </el-form>
    </div>
    <!-- 产品明细表格 -->
    <el-card class="table-card">
      <div class="table-header">
        <h3>产品明细</h3>
      </div>
      <el-table :data="productList">
        <el-table-column prop="id" label="序号" width="60" />
        <el-table-column prop="type" label="品种" width="80" />
        <el-table-column prop="stockMaterial" label="库存材质" width="120" />
        <el-table-column prop="contractMaterial" label="合同材质" width="120" />
        <el-table-column prop="spec" label="规格" width="80" />
        <el-table-column prop="length" label="米数" width="60" />
        <el-table-column prop="steelMill" label="钢厂" width="80" />
        <el-table-column prop="warehouse" label="仓库" width="80" />
        <el-table-column prop="pieceWeight" label="件重" width="80" />
        <el-table-column prop="pieceCount" label="件数" width="180">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.pieceCount" size="small" style="width: 80px;" />
          </template>
        </el-table-column>
        <el-table-column prop="weight" label="重量" width="100" />
        <el-table-column prop="shippedWeight" label="已发货重量" width="120" />
        <el-table-column prop="remainingWeight" label="剩余发货重量" width="120" />
        <el-table-column prop="settleWeight" label="结算总重量" width="100" />
        <el-table-column prop="settleAmount" label="结算总金额" width="120" />
        <el-table-column prop="settleAmount" label="已开票重量" width="120" />
        <el-table-column prop="settleAmount" label="已开票总金额" width="120" />
        <el-table-column prop="settleAmount" label="剩余开票重量" width="120" />
        <el-table-column prop="settleAmount" label="剩余开票金额" width="120" />
        <el-table-column prop="settleAmount" label="销售参考单价/元" width="120" />
        <el-table-column prop="settleAmount" label="销售单价/元" width="120" />
        <el-table-column prop="settleAmount" label="总价/元" width="120" />
        <el-table-column prop="settleAmount" label="采购成本单价" width="120" />
        <el-table-column prop="settleAmount" label="采购成本总价" width="120" />
        <el-table-column prop="settleAmount" label="物流结算运价" width="120" />
        <el-table-column prop="settleAmount" label="运价总金额" width="120" />
        <el-table-column prop="settleAmount" label="销售参考利润单价" width="130" />
        <el-table-column prop="settleAmount" label="销售参考利润" width="120" />
        <el-table-column prop="settleAmount" label="参考区域+钢厂" width="120" />
        <el-table-column prop="settleAmount" label="每日400E网价" width="120" />
        <el-table-column prop="settleAmount" label="极差" width="120" />
        <el-table-column prop="settleAmount" label="销售加价" width="120" />
        <el-table-column prop="settleAmount" label="销售发货运费" width="120" />
        <el-table-column label="操作" width="80" fixed="right">
          <template slot-scope="scope">
            <el-button
              type="danger"
              size="small"
              :disabled="scope.row.shippedWeight > 0"
              @click="deleteProduct(scope.row.id)"
            >删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 操作按钮 -->
    <div class="action-buttons">
      <el-button type="primary" @click="saveOrder">保存</el-button>
      <el-button @click="cancelEdit">取消</el-button>
    </div>
  </div>
</template>

<script>
import { listOurCompanyAll, listProjectAll, listCustomerAll } from '@/api/bus/index.js'
import SingleUpload from '@/components/upload/index.vue'
import { listSalesOrder, updateSalesOrder } from '@/api/bus/salesOrder.js'
import { getCustomerFinanceStatus } from '@/api/bus/customer.js'
import { getCustomer } from '@/api/bus/customer.js'
import { listOrderFinance, getSalesOrderFinance } from '@/api/bus/index.js'

export default {
  name: 'OrderEdit',

  components: {
    SingleUpload
  },
  data() {
    return {
      labelWith: '120px',
      searchForm: {
        customerName: ''
      },
      companyOptions: [],
      projectOptions: [],
      customerOptions: [],
      salesmanOptions: [
        { value: '1', label: '业务员A' },
        { value: '2', label: '业务员B' },
        { value: '3', label: '业务员C' }
      ],
      freightAddressOptions: [
        { value: '1', label: '北京' },
        { value: '2', label: '上海' },
        { value: '3', label: '广州' }
      ],
      departmentOptions: [
        { value: '1', label: '销售部' },
        { value: '2', label: '采购部' },
        { value: '3', label: '运营部' }
      ],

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
      headerInfo: null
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
    // 获取销售订单明细
    async getOrderDetail(id) {
      const params = { id: id }
      const res = await listSalesOrder(params)
      // 处理返回的数据
      const data = res.rows[0]

      // 订单主表
      this.headerInfo = {
        ...data
      }
      console.log('this.headerInfo :>> ', this.headerInfo)
      this.projectId = data.id
      // 获取客户财务信息
      const finance = await this.getCustomerFinance(data.customerId)
      const financeTerm = await this.getCustomerTerms(data.customerId)

      const paramDetail = {
        orderSerialNo: id, // 销售单号
        customerName: data.customerId, // 客户名称
        deptName: data.deptName, // 本方单位
        projectName: data.projectName, // 项目名称
        orderDate: data.orderDate, // 开单日期
        empName: data.empName// 业务员
      }
      const financeOrder = await this.getOrderFinance(paramDetail)

      const paramsOrder = {
        orderId: data.id, // id
        customerId: data.customerId, // 客户id
        receiveRegion: data.receiveRegion// 收货区域
      }
      const datas = await this.getOrderItems(paramsOrder)
      const saleData = await this.getSalesOrder(data.id)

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
      this.financialOrder = {
        totalAmount: financeOrder.totalAmount || 0, // 订单总金额
        totalInvoicedAmount: financeOrder.totalInvoicedAmount || 0, // 已开票金额
        totalPaidAmount: financeOrder.totalPaidAmount || 0, // 已支付金额
        totalSettledAmount: financeOrder.totalSettledAmount || 0, // 结算金额
        totalSettledWeight: financeOrder.totalSettledWeight || 0, // 结算重量
        totalUnInvoicedAmount: financeOrder.totalUnInvoicedAmount || 0, // 未开票金额
        totalUnLateFeeAmount: financeOrder.totalUnLateFeeAmount || 0, // 未逾期费用金额
        totalWeight: financeOrder.totalWeight || 0, // 订单总重量
        totalLogisticsFeeAmount: saleData.totalLogisticsFeeAmount || 0, // 物流运费金额
        totalCustomerLateFeeAmount: saleData.totalCustomerLateFeeAmount || 0, // 客户违约金金额
        totalEmpLateFeeAmount: saleData.totalEmpLateFeeAmount, // 业务员滞纳金额
        deliveryWeight: data.deliveryWeight || 0, // 已发货重量
        unDeliveryWeight: data.unDeliveryWeight || 0 // 未发货重量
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
          ...item,
          index: index + 1 // 序号
          // productType: item.productType, // 品种
          // inventoryMaterial: item.inventoryMaterial, // 库存材质
          // contractMaterial: item.contractMaterial, // 合同材质
          // specification: item.specification, // 规格
          // length: item.length, // 米数
          // steelMill: item.steelMill, // 钢厂名称
          // warehouse: item.warehouse, // 仓库
          // pieceWeight: item.pieceWeight, // 件重
          // quantity: item.quantity, // 件数
          // weight: item.weight, // 重量
          // salesReferencePrice: item.salesReferencePrice, // 销售参考单价(元)
          // salesUnitPrice: item.salesUnitPrice, // 销售单价
          // amount: item.amount, // 总价(元)
          // purchaseUnitPrice: item.purchaseUnitPrice, // 采购成本单价
          // purchaseAmount: item.purchaseAmount, // 采购成本(采购总价)
          // 物流结算运价1
          // 运价总金额1
          // 销售参考利润单价1
          // 销售参考利润1
          // referenceRegionMill: item.referenceRegionMill, // 参考区域+钢厂
          // dailyFourEPrice: item.dailyFourEPrice, // 每日400E网价
          // priceGap: item.priceGap, // 极差
          // salesMarkup: item.salesMarkup, // 销售加价
          // salesShippingFee: item.salesShippingFee// 销售发货运费
        }
        result.push(object)
      })
      this.tableData = result
      console.log('this.tableData :>> ', this.tableData)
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
        if (res.code == 200) {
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
        if (res.code == 200) {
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
