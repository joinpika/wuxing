<!-- 销售下单-订单编辑 -->
<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <div class="font-bold mb-20">单位信息</div>
      <el-form :inline="true" :model="searchForm" :label-width="labelWith">
        <el-form-item label="本方公司：">
          <el-select
            v-model="searchForm.ownCompanyId"
            placeholder="请选择"
            class="form-input"
          >
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <!-- 只读输入框，点击触发弹窗 -->
          <el-input v-model="searchForm.projectName" placeholder="请选择项目" readonly @focus="openProjectDialog" />
        </el-form-item>
        <el-form-item label="业务员：">
          <el-select v-model="searchForm.salesman" placeholder="请选择" class="form-input">
            <el-option v-for="item in salesmanOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="部门：">
          <el-select v-model="searchForm.department" placeholder="请选择" class="form-input">
            <el-option
              v-for="item in departmentOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="客户名称：">
          <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input" @change="onCustomerChange">
            <el-option v-for="item in customerNameOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="开单人：">
          <el-select v-model="searchForm.invoicePerson" placeholder="请选择" class="form-input">
            <el-option
              v-for="item in invoicePersonOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="开单人日期：">
          <el-date-picker
            v-model="searchForm.invoiceDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择"
            class="form-input"
          />
        </el-form-item>
        <el-form-item label="运费结算路线：">
          <el-cascader
            ref="cascader"
            v-model="areaData"
            class="form-input"
            :options="options"
            filterable
            :props="{ multiple: false, checkStrictly: true }"
            :show-all-levels="true"
            placeholder="请选择省市区"
            @change="handleChange($event)"
          />
        </el-form-item>
        <el-form-item label="选择担保人：">
          <el-select v-model="searchForm.guarantor" placeholder="请选择" class="form-input">
            <el-option v-for="item in guarantorOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="收货地址：">
          <el-input
            v-model="searchForm.receiveAddress"
            type="textarea"
            :rows="2"
            placeholder="请输入"
            class="form-input"
          />
        </el-form-item>
        <el-form-item label="收货区域：">
          <el-select v-model="searchForm.receiveRegion" placeholder="请选择" class="form-input">
            <el-option v-for="item in areaPlace" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="发货要求：">
          <el-input
            v-model="searchForm.deliveryRequirements"
            type="textarea"
            :rows="2"
            placeholder="请输入"
            class="form-input"
          />
        </el-form-item>
        <el-form-item label="订单备注：">
          <el-input v-model="searchForm.orderNotes" type="textarea" :rows="2" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="流水号：">
          <el-input v-model="searchForm.orderSerialNo" disabled placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="是否框架合同：">
          <el-radio-group
            v-model="searchForm.isFrameContract"
            @change="onFrameContractChange"
          >
            <el-radio label="1">是</el-radio>
            <el-radio label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="searchForm.isFrameContract=='1'" label="选择合同：">
          <el-select v-model="searchForm.contractId" placeholder="请选择" class="form-input">
            <el-option v-for="item in contractOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="是否需要开票：">
          <el-radio-group v-model="searchForm.isInvoice">
            <el-radio label="1">是</el-radio>
            <el-radio label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="附件：" prop="fileContract">
          <multiple-upload v-model="searchForm.fileContract" />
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
        <el-table-column prop="contractMaterial" align="center" label="合同材质">
          <template slot-scope="scope">
            <el-input v-model="scope.row.contractMaterial" placeholder="请输入合同材质" />
          </template>
        </el-table-column>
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
        <!-- <el-table-column prop="salesReferencePrice" align="center" label="销售参考单价(元)" width="140" />
        <el-table-column prop="salesUnitPrice" align="center" label="销售单价" width="80" /> -->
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
      <el-button type="primary" @click="handleSubmitReview">保存并提交审核</el-button>
      <el-button @click="cancelEdit">取消</el-button>
    </div>

    <!-- 确认下单 -->
    <el-dialog title="销售下单" :visible.sync="confirmDialogVisible" width="500px" :before-close="handleConfirmClose">
      <div class="dialog-content">
        <p>您即将提交下单申请，请确认是否下单？</p>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleCancelOrder">返回</el-button>
        <el-button type="primary" @click="handleConfirmOrder">确认下单</el-button>
      </div>
    </el-dialog>

    <!-- 负库存提示 -->
    <el-dialog title="销售下单" :visible.sync="negativeStockDialogVisible" width="900px" :before-close="handleNegativeStockClose">
      <div class="dialog-content">
        <p style="text-align:left;" class="mb-20">
          以下产品出现<span style="color:red;">负库存</span>情况，请核实库存后下单
        </p>
        <el-table :data="negativeStockData" border style="width: 100%; margin-top: 20px">
          <el-table-column label="序号" type="index" width="60" align="center" />
          <el-table-column prop="deptName" label="本方公司" align="center" width="220" />
          <el-table-column prop="productType" label="品种" align="center" />
          <el-table-column prop="material" label="库存材质" align="center" />
          <el-table-column prop="contractMaterial" label="合同材质" align="center" />
          <el-table-column prop="specification" label="规格" align="center" />
          <el-table-column prop="length" label="米数" align="center" />
          <el-table-column prop="steelMillName" label="钢厂" align="center" />
          <el-table-column prop="warehouseName" label="仓库" align="center" />
          <el-table-column prop="quantityAfter" label="库存可用件数" align="center" width="120">
            <template slot-scope="scope">
              <span :class="{ 'negative-number': scope.row.quantityAfter < 0 }">
                {{ scope.row.quantityAfter }}
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="weightAfter" label="库存可用重量" align="center" width="120">
            <template slot-scope="scope">
              <span :class="{ 'negative-number': scope.row.weightAfter < 0 }">
                {{ scope.row.weightAfter }}
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="pieceWeightOn" label="件重" align="center" />
          <el-table-column prop="lockQuantityOn" label="件数" align="center" />
        </el-table>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleNegativeStockClose">返回</el-button>
        <el-button type="primary" @click="handleConfirmOrder">确认下单</el-button>
      </div>
    </el-dialog>

    <!-- 选择项目对话框 -->
    <el-dialog title="选择项目" :visible.sync="projectDialogVisible" width="65%" @submit.native.prevent>
      <el-form :model="projectForm" label-width="80px">
        <el-form-item label="选择项目" prop="projectName">
          <el-input
            v-model="projectForm.projectName"
            class="form-input"
            placeholder="请输入项目名称进行搜索"
            @keyup.enter.native="handleSearch"
          />
        </el-form-item>
      </el-form>
      <el-table ref="projectTable" :data="projectList" style="width: 100%">
        <el-table-column type="selection" align="center" width="50" />
        <el-table-column prop="projectName" label="项目名称" align="center" />
        <el-table-column prop="projectAlias" label="项目别称" align="center" />
        <el-table-column prop="projectMainEmp" label="项目主负责人" align="center" />
        <el-table-column prop="createTime" label="创建时间" align="center" />
      </el-table>
      <div class="text-right mt-10">
        <el-pagination
          layout="total, sizes, prev, pager, next, jumper"
          :total="projectTotal"
          :page-size.sync="projectForm.pageSize"
          :current-page.sync="projectForm.pageNum"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="projectDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmProject">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listCustomerShippingRequirement } from '@/api/bus/customerShippingRequirement.js'
import { listDeptByCompanyId, listUserNameByIds, listUserNameByDduserId, listContractAll, listFrameContract, listSteelMillAll, getProductSalesPrice } from '@/api/bus/index'
import { listProjectLibrary } from '@/api/bus/projectLibrary'
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import { listOurCompanyAll, listProjectAll, listCustomerAll } from '@/api/bus/index.js'
import SingleUpload from '@/components/upload/index.vue'
import { listSalesOrder, updateSalesOrder } from '@/api/bus/salesOrder.js'
import { getCustomerFinanceStatus } from '@/api/bus/customer.js'
import { getCustomer } from '@/api/bus/customer.js'
import { listOrderFinance, getSalesOrderFinance } from '@/api/bus/index.js'
import { listSalesOrderItem, listSalesOrderPrice } from '@/api/bus/salesOrderItem.js'
import { listAllEmployees, listWarehouse } from '@/api/bus/index'
import { listReceiveRegion } from '@/api/bus/dayPricing.js'
import { listProductSpec, listProductMaterial, listProductType } from '@/api/bus/product.js'
import { addSalesOrder, getProcesser } from '@/api/bus/salesOrder.js'
import { pinyin } from 'pinyin-pro'
import { mapState } from 'vuex'
import { regionData } from 'element-china-area-data'

export default {
  name: 'OrderEdit',

  components: {
    // SingleUpload,
    MultipleUpload

  },
  data() {
    return {
      projectTotal: 0,
      projectForm: {
        projectName: '',
        pageNum: 1,
        pageSize: 10
      }, // 弹窗内搜索条件
      projectList: [],
      contractOptions: [],
      labelWith: '120px',
      searchForm: {
        ownCompanyId: '', // 本方公司ID
        projectId: '',
        projectName: '', // 项目名称
        salesman: '', // 业务员
        department: '', // 部门
        customerId: '', // 客户ID
        invoicePerson: '', // 开单人
        invoiceDate: '', // 开单日期
        guarantor: '', // 担保人
        receiveAddress: '', // 收货地址
        receiveRegion: '', // 收货区域
        deliveryRequirements: '', // 发货要求
        orderNotes: '', // 订单备注
        orderSerialNo: '', // 流水号
        isFrameContract: '0', // 是否框架合同
        contractId: '', // 合同ID
        isInvoice: '0', // 是否需要开票
        freightSettlementRoute: '', // 运费结算路线
        fileContract: [] // 附件
      },
      confirmDialogVisible: false,
      negativeStockDialogVisible: false,
      negativeStockData: [],
      areaData: [], // 级联选择器数据
      options: [], // 省市区选项
      companyOptions: [],
      areaPlace: [],
      projectOptions: [],
      customerNameOptions: [], // 客户名称选项
      salesmanOptions: [],
      departmentOptions: [],
      invoicePersonOptions: [], // 开单人选项
      guarantorOptions: [], // 担保人选项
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
      projectDialogVisible: false

    }
  },
  computed: {

    ...mapState({
      id: state => state.user.id, // 从 user 模块里拿
      name: state => state.user.name
    })
  },
  created() {
    this.id = this.$route.query.id
    // 初始化省市区数据
    this.options = regionData
    this.getOrderDetail(this.id)

    this.getCompanyList() // 本方单位
    this.getProject() // 项目
    this.getCustomerList() // 客户

    this.getCustomerEmployees() // 开单人
    this.getGuarantor() // 担保人
    this.getRegion() // 收货区域
    this.getSteel() // 钢厂
    this.getWarehouse() // 仓库
    this.getlistProductSpec() // 规格
    this.getlistProductMaterial()// 材质
    this.getlistProductType() // 品种
  },

  methods: {
    /* 1. 客户变化也要重新拉合同 */
    onCustomerChange(customerId) {
      this.searchForm.contractId = '' // 先清空已选合同
      this.contractOptions = [] // 清空下拉

      this.getCustomerFinance(customerId)
      this.getCustomerTerms(customerId)
      if (this.searchForm.isFrameContract !== '') {
        this.loadContractByCustomer()
      }
      this.getSendQuirement()
    },
    // 点击“确定”把整条数据回填
    confirmProject() {
      const selected = this.$refs.projectTable.selection
      if (!selected || selected.length === 0) {
        this.$message.warning('请选择一条项目')
        return
      }
      // 只取第一条（单选场景）
      this.searchForm.projectName = selected[0].projectName
      this.searchForm.projectId = selected[0].id
      this.projectDialogVisible = false
      // 获取业务员列表
      this.getSalesmanOptions(selected[0].id)
      this.getSendQuirement()
    },
    // 获取业务员
    // 获取业务员
    getSalesmanOptions(projectId) {
      if (!projectId) {
        this.$message.warning('请先选择项目')
        this.salesmanOptions = []
        return
      }

      getProjectLibrary(projectId).then(res => {
        // 获取业务员数组
        if (res.code === 200) {
          // 获取业务员数组
          this.salesmanOptions = [{
            label: res.data.projectMainEmp,
            value: res.data.projectMainEmpId
          }]
          this.departmentOptions = [{
            label: res.data.dept,
            value: res.data.deptId
          }]
          this.searchForm.salesman = res.data.projectMainEmpId
          this.searchForm.department = res.data.deptId

          const ddUserIds = [
            res.data.deputyEmp1Id,
            res.data.deputyEmp2Id,
            res.data.deputyEmp3Id,
            res.data.projectMainEmpId
          ].filter(Boolean) // 去掉 null / undefined / 空字符串
          this.getUserNamesByIds(ddUserIds)
        }
      })
    },

    // 根据用户ids获取用户名
    getUserNamesByIds(ddUserIds) {
      listUserNameByIds({ ddUserIds: ddUserIds }).then(res => {
        if (res.code === 200) {
          // 获取业务员数组
          // this.salesmanOptions = res.data.map(item => ({
          //   label: item.nickName,
          //   value: item.userId
          // }))

          this.salesmanNames = res.data.map(item => item.nickName).join(',')
        }
      })
    },
    // 获取发货要求
    getSendQuirement() {
      const { customerId, projectId } = this.searchForm
      this.deliveryRequirements = ''
      if (!customerId || !projectId) return
      const param = {
        customerId: customerId,
        projectId: projectId
      }
      listCustomerShippingRequirement(param).then(res => {
        if (res.code === 200) {
          this.deliveryRequirements = res.rows.length > 0 ? res.rows[0].shippingRequirements : ''
        } else {
          this.deliveryRequirements = ''
        }
      })
    },
    handleSizeChange(val) {
      this.projectForm.pageSize = val
      this.getProject()
    },
    handleCurrentChange(val) {
      this.projectForm.pageNum = val
      this.getProject()
    },
    /* 1. 入口：保存并提交审核 */
    handleSubmitReview() {
      if (!this.tableData || this.tableData.length === 0) {
        this.$message.warning('请先选择并加入至少一条库存物资信息后再提交审核')
        return
      }
      if (!this.validateTotalAmounts()) return

      /* 负库存检查 */
      const negativeRows = this.tableData.filter(
        item => Number(item.quantity) < 0 || Number(item.weight) < 0
      )
      if (negativeRows.length) {
        this.negativeStockData = negativeRows
        this.negativeStockDialogVisible = true
      } else {
        this.confirmDialogVisible = true
      }
    },

    /* 2. 总价校验 */
    validateTotalAmounts() {
      const invalidItems = []
      this.tableData.forEach((item, index) => {
        const total = Number(item.quantity || 0) * Number(item.salesUnitPrice || 0)
        if (isNaN(total) || total < 0) {
          invalidItems.push(`第 ${index + 1} 行总价为非法数值`)
        } else if (Math.floor(total).toString().length > 8) {
          invalidItems.push(`第 ${index + 1} 行总价超过8位整数`)
        }
      })
      if (invalidItems.length) {
        this.$message.error('总价校验不通过：\n' + invalidItems.join('；\n'))
        return false
      }
      return true
    },

    /* 3. 弹窗关闭 */
    handleConfirmClose() { this.confirmDialogVisible = false },
    handleNegativeStockClose() { this.negativeStockDialogVisible = false },
    handleCancelOrder() { this.confirmDialogVisible = false },

    /* 4. 真正提交（照搬参考 buildOrderBase + addSalesOrder） */
    handleConfirmOrder() {
      this.confirmDialogVisible = false
      this.negativeStockDialogVisible = false

      const params = this.buildOrderBase()
      params.order.orderStatus = 1
      params.order.auditStatus = 1
      addSalesOrder(params).then(res => {
        if (res.code === 200) {
          getProcesser(res.data).then(pr => {
            if (pr.code === 200) {
              this.$message.success('销售订单已下单成功')
              this.$router.push({ path: '/salesManagement/orderList' })
            }
          })
        } else {
          this.$message.error('销售订单下单失败')
        }
      })
    },

    /* 5. 构造提交参数（字段映射到你的表单 & tableData） */
    buildOrderBase() {
      return {
        /* ---------- 1. 订单主表（公共部分） ---------- */
        order: {
          orderSerialNo: this.searchForm.serialNo, // 流水号
          deptId: this.searchForm.ownCompanyId, // 本方公司ID
          empId: this.searchForm.salesman, // 业务员ID
          empName: this.salesmanNames, // 业务员
          projectId: this.searchForm.projectId || null, // 项目ID（可选）
          departmentId: this.searchForm.department || null, // 部门ID（可选）
          customerId: this.searchForm.customerId, // 客户ID
          orderCreatorId: this.searchForm.invoicePerson, // 开单人ID
          orderDate: this.searchForm.invoiceDate, // 开单日期
          receiveRegion: this.searchForm.receiveRegion, // 收货区域
          freightSettlementRoute: this.searchForm.settlementRoute, // 运费结算线路
          shippingAddress: this.searchForm.receiveAddress, // 收货地址
          deliveryRequirements: this.searchForm.deliveryRequirements, // 发货要求
          orderNotes: this.searchForm.orderRemark, // 订单备注
          isFrameworkContract: Number(this.searchForm.isFrameContract), // 是否框架合同 0|1
          contractId: this.searchForm.contractId || null, // 合同ID（可选）
          contractNo: this.contractOptions.map(item => item.value).join(',') || null, // 合同编号
          needInvoice: Number(this.searchForm.isInvoice), // 是否需要开票 0|1
          guarantorId: this.searchForm.guarantor || null, // 担保人ID（可选）
          guarantorName: this.guarantorOptions.find(item => item.value === this.searchForm.guarantor)?.label || '', // 担保人姓名
          guaranteeStatus: this.searchForm.guarantor ? 1 : 0, // 担保状态 0未担保 1已担保
          delFlag: 0 // 删除标记：0正常 1删除
        },

        /* ---------- 2. 订单产品明细 ---------- */
        details: this.addedItems.map(item => ({
          productId: item.productId, // 产品ID
          warehouseDeptId: item.deptId, // 仓库本方公司ID
          deptId: this.searchForm.ownCompanyId, // 本方公司ID
          steelMillId: item.steelMillId || null, // 钢厂ID（可选）
          warehouseId: item.warehouseId || null, // 仓库ID（可选）
          warehouse: item.warehouseName || '', // 仓库名称
          inventoryMaterial: item.material, // 库存材质
          contractMaterial: item.contractMaterial, // 合同材质（可编辑）
          availableQuantity: item.quantityAfter ?? 0, // 库存可用件数
          availableWeight: item.weightAfter ?? 0, // 库存可用重量
          quantity: item.lockQuantityOn ?? 0, // 订单件数
          weight: item.pieceWeightOn ?? 0, // 订单重量
          salesReferencePrice: item.totalPrice ?? 0, // 销售参考单价
          salesUnitPrice: item.totalPriceChange ?? 0, // 销售单价（手工改）
          purchaseUnitPrice: item.unitPriceAfter ?? 0, // 库存成本--记录下单时的成本单价
          amount: item.amount ?? 0, // 总价 = 重量 * 单价
          inventorySource: 1 // 1自有库存 2钢厂库存
        })),
        /* ---------- 3. 附件 ---------- */
        files: this.searchForm.fileContract.map(file => ({
          fileId: file.uid || file.id, // 文件ID
          fileName: file.name, // 文件名称
          filePath: file, // 文件路径
          fileSize: file.size || 0, // 文件大小 byte
          attachmentType: file.attachmentType || 'other', // 附件类型
          effectiveDate: new Date(), // 生效日期
          expirationDate: new Date(Date.now() + 365 * 24 * 3600 * 1000) // 失效日期 默认一年
        }))
      }
    },

    /* 6. 生成 5 位随机串 */
    generateRandomString5() {
      return Math.random().toString(36).substr(2, 5).toUpperCase()
    },
    /* 获取开单人选项 */
    getCustomerEmployees() {
      listAllEmployees().then(res => {
        if (res.code === 200) {
          this.invoicePersonOptions = res.rows.map(item => ({
            label: item.nickName,
            value: item.userId
          }))
        }
      })
    },

    /* 本方公司变化时获取部门 */
    // 根据本方公司获取部门信息
    getDeptByCompanyId(companyId) {
      this.chooseCompanyName = this.companyOptions.find(item => item.deptId === companyId)?.deptName || ''
      listDeptByCompanyId(companyId).then(res => {
        if (res.code === 200) {
          this.departmentOptions = res.data
        }
      })
      if (this.searchForm.isFrameContract !== '') {
        this.loadContractByCustomer()
      }
    },

    loadContractByCustomer() {
      const { customerId, ownCompanyId, isFrameContract } = this.searchForm

      this.searchForm.contractId = '' // 先清空已选
      this.contractOptions = [] // 清空下拉

      if (isFrameContract === '1') {
        const params = {
          customerId: customerId,
          deptId: ownCompanyId
        }
        // 框架合同
        this.loadFrameContract(params)
      } else if (isFrameContract === '0') {
        // 普通/专属合同
        this.contractOptions = []
        return
      }
    },

    /* 打开项目选择弹窗 */
    openProjectDialog() {
      this.projectDialogVisible = true
      this.getProject() // 拉最新数据
    },
    // 获取项目名称
    getProject() {
      // 这里可以添加搜索逻辑
      listProjectLibrary(this.projectForm).then(res => {
        if (res.code === 200) {
          this.projectList = res.rows.map(item => ({
            ...item,
            projectMainEmp: item.projectMainEmp.replace(/[\[\]]/g, '') // 去掉中括号
          }))
          this.projectTotal = res.total
        }
      }).catch(error => {
        console.error('获取项目列表失败:', error)
      })
    },
    handleSearch() {
      this.projectForm.pageNum = 1
      this.getProject()
    },

    /* 2. 框架合同切换回调 */
    onFrameContractChange(value) {
      const { customerId, ownCompanyId } = this.searchForm

      if (!customerId || !ownCompanyId) {
        this.$message.warning('请先选择本方公司和客户')
        this.contractOptions = []
        this.searchForm.isFrameContract = null
        return
      }
      this.loadContractByCustomer() // 拉合同
    },

    // 根据客户、本方公司、 查询未绑定销售订单的 框架合同
    loadFrameContract(params) {
      listFrameContract(params).then(res => {
      // listFrameContract().then(res => {
        if (res.code === 200) {
          this.contractOptions = res.data.map(item => ({
            label: item.contractNo,
            value: item.id
          }))

          // const contractOptions2 = res.data.filter(item => item.frameContract === 1).map(item => ({
          //   label: item.contractNo,
          //   value: item.id
          // }))
        }
      })
    },
    // 根据客户id，查询通用合同 和 专属合同
    loadNormalContract(customerId) {
      listContractAll({ customerId }).then(res => {
        if (res.code === 200) {
          this.contractOptions = res.data.map(item => ({
            label: item.templateName,
            value: item.id
          }))
        }
      })
    },

    /* 省市区选择变化 */
    // handleChange(value) {
    //   if (value && value.length > 0) {
    //     const labels = this.$refs.cascader.getCheckedNodes()[0].pathLabels
    //     this.searchForm.freightSettlementRoute = labels.join('/')
    //   }
    // },
    handleChange(data) {
      this.$nextTick(() => {
        this.searchForm.freightSettlementRoute = this.$refs['cascader'].getCheckedNodes()[0].pathLabels.join(',')
      })
    },
    /* 2. 担保人 */
    getGuarantor() {
      listAllEmployees().then(res => {
        if (res.code === 200) {
          this.guarantorOptions = res.rows.map(item => ({
            label: item.nickName,
            value: item.userId
          }))
        }
      })
    },

    /* 3. 收货区域 */
    getRegion() {
      listReceiveRegion().then(response => {
        this.areaPlace = response.data.map(item => ({
          label: item,
          value: item
        }))
      })
    },

    /* 4. 钢厂 */
    getSteel() {
      listSteelMillAll().then(res => {
        if (res.code === 200) {
          this.steelMillIdList = res.rows.map(item => ({
            label: item.supplierName,
            value: item.id
          }))
        }
      })
    },

    /* 5. 仓库 */
    getWarehouse() {
      listWarehouse().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.warehouseIdList = res.rows.map(item => ({
            label: item.warehouseName,
            value: item.id
          }))
        }
      })
    },

    /* 6. 规格 */
    getlistProductSpec() {
      listProductSpec().then(res => {
        if (res.code === 200) {
          this.guigeList = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },

    /* 7. 材质 */
    getlistProductMaterial() {
      listProductMaterial().then(res => {
        if (res.code === 200) {
          this.materialList = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },

    /* 8. 品种 */
    getlistProductType() {
      listProductType().then(res => {
        if (res.code === 200) {
          this.productTypeList = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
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

      // 订单主表
      this.headerInfo = {
        ...data
      }
      // 初始化表单数据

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
      datas.forEach((item, index) => {
        const object = {
          ...item
        }
        result.push(object)
      })
      this.tableData = result
    },

    initSearchForm(data) {
      // 根据详情页的数据结构映射字段
      const path = (data.files && data.files.length > 0) ? data.files.map(item => item.filePath) : [] // 附件
      const codes = this.pathToCodes(data.freightSettlementRoute)

      this.searchForm = {
        ownCompanyId: data.deptId || '',
        projectId: data.projectId || '',
        projectName: data.projectName || '',
        salesman: data.empId || data.salesmanId || '',
        department: data.departmentId || '',
        customerId: data.customerId || '',
        invoicePerson: data.orderCreatorId || '',
        guarantor: data.guarantorId || '',
        invoiceDate: data.orderDate || '',
        receiveAddress: data.shippingAddress || '',
        receiveRegion: data.receiveRegion || '',
        deliveryRequirements: data.deliveryRequirements || '',
        orderNotes: data.orderNotes || '',
        orderSerialNo: data.orderSerialNo || '',
        isFrameContract: String(data.isFrameworkContract || 0),
        isInvoice: String(data.needInvoice || 0),
        contractId: data.contractId || '',
        freightSettlementRoute: data.freightSettlementRoute || '',
        fileContract: path
      }

      // 设置级联选择器的值
      this.$nextTick(() => {
        this.areaData = codes
      })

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
        const exists = this.customerNameOptions.some(item => item.value === data.customerId)
        if (!exists) {
          this.customerNameOptions.unshift({
            label: data.customerName,
            value: data.customerId
          })
        }
      }

      // 合同
      if (data.contractId && data.contractNo) {
        const exists = this.contractOptions.some(item => item.value === data.contractId)
        if (!exists) {
          this.contractOptions.unshift({
            value: data.contractId,
            label: data.contractNo
          })
        }
      }

      // 业务员
      if (data.empId && data.empName) {
        const exists = this.salesmanOptions.some(item => item.value === data.empId)
        if (!exists) {
          this.salesmanOptions.unshift({
            value: data.empId,
            label: data.empName
          })
        }
      }

      // 部门
      if (data.departmentId && data.departmentName) {
        const exists = this.departmentOptions.some(item => item.value === data.departmentId)
        if (!exists) {
          this.departmentOptions.unshift({
            value: data.departmentId,
            label: data.departmentName
          })
        }
      }

      // 收获区域
      if (data.receiveRegion) {
        const exists = this.areaPlace.some(item => item.value === data.receiveRegion)
        if (!exists) {
          this.areaPlace.unshift({
            value: data.receiveRegion,
            label: data.receiveRegion
          })
        }
      }

      // 开单人
      if (data.orderCreatorId && data.orderCreatorName) {
        const exists = this.invoicePersonOptions.some(item => item.value === data.orderCreatorId)
        if (!exists) {
          this.invoicePersonOptions.unshift({
            value: data.orderCreatorId,
            label: data.orderCreatorName
          })
        }
      }

      // 担保人
      if (data.guarantorId && data.guarantorName) {
        const exists = this.guarantorOptions.some(item => item.value === data.guarantorId)
        if (!exists) {
          this.guarantorOptions.unshift({
            value: data.guarantorId,
            label: data.guarantorName
          })
        }
      }

      // 运费地址 - 如果有的话，解析为级联选择器数据
      // if (data.freightSettlementRoute) {
      //   const codes = this.pathToCodes(data.freightSettlementRoute)

      //   this.areaData = codes
      // }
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
    // 获取收货区域（删除重复的方法）
    // getRegion() {
    //   listReceiveRegion().then(response => {
    //     this.areaPlace = response.data.map(item => {
    //       return {
    //         label: item,
    //         value: item
    //       }
    //     })
    //   })
    // },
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
        if (res.code === 200) {
          this.companyOptions = res.data.map(item => ({
            deptId: item.deptId,
            deptName: item.deptName
          }))
        }
      })
    },

    getCustomerList() {
      listCustomerAll().then(res => {
        if (res.code === 200) {
          this.customerNameOptions = res.rows.map(item => ({
            label: item.customerName,
            value: item.id
          }))
        }
      })
    },

    deleteProduct(id) {
      this.$confirm('确定要删除该产品吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const index = this.tableData.findIndex(item => item.id === id)
        if (index !== -1) {
          this.tableData.splice(index, 1)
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
        this.$router.back()
      }).catch(() => {
        // 用户取消，继续编辑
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
.negative-number {
  color: #F56C6C;
  font-weight: bold;
}
</style>
