<template>
  <div class="container">
    <div class="form-table">
      <el-form :inline="true" :model="returnForm" :label-width="labelWidth">
        <el-form-item label="客户名称：" prop="customerId">
          <el-select
            v-model="returnForm.customerId"
            placeholder="请选择"
            class="form-input"
            clearable
            @change="projectChange($event)"
          >
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称：" prop="projectId">
          <el-select
            v-model="returnForm.projectId"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loading"
            @change="projectChange($event)"
          >
            <el-option
              v-for="item in projectOptions"
              :key="item.id"
              :label="item.projectName"
              style="width:300px"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="销售订单：" prop="salesOrderId">
          <el-select
            v-model="returnForm.salesOrderId"
            placeholder="请选择"
            class="form-input"
            clearable
            :disabled="!returnForm.customerId || !returnForm.projectId"
            @change="changeOrder($event)"
          >
            <el-option v-for="item in salesOrderOptions" :key="item.id" :label="item.orderSerialNo" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="选择结算单：" prop="settleId">
          <el-select
            v-model="returnForm.settleId"
            :disabled="!returnForm.salesOrderId"
            placeholder="请选择"
            class="form-input"
            clearable
            @change="changeSettlement($event)"
          >
            <el-option v-for="item in settlementOptions" :key="item.id" :label="item.settlNo" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="物流公司：" prop="logisticsCompanyId">
          <el-select v-model="returnForm.logisticsCompanyId" placeholder="请选择" class="form-input" clearable>
            <el-option v-for="item in logisticsOptions" :key="item.id" :label="item.companyName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="退货原因：" prop="returnReason">
          <el-input v-model="returnForm.returnReason" type="textarea" placeholder="请输入退货原因" class="form-input" rows="2" />
        </el-form-item>
      </el-form>
      <!-- <div class="form-desc">
                <el-row class="mb-10">
                    <el-col :span="6">
                        结算金额：20000元
                    </el-col>
                    <el-col :span="6">
                        收款金额：200元
                    </el-col>
                    <el-col :span="6">
                        应收款：222元
                    </el-col>
                    <el-col :span="6">
                        未开票：2200元
                    </el-col>
                </el-row>
                <el-row class="mb-10">
                    <el-col :span="6">
                        账期：20000元
                    </el-col>
                    <el-col :span="6">
                        额度：200元
                    </el-col>
                    <el-col :span="6">
                        滞纳金：222元
                    </el-col>
                </el-row>
            </div> -->
      <div class="form-table">
        <h4 class="mb-10">本次退货明细</h4>
        <el-table
          ref="returnTable"
          border
          :data="returnData"
          show-summary
          :summary-method="getTableSummaries"
          :header-cell-style="{ background: '#f5f7fa' }"
        >
          <el-table-column label="序号" width="60" align="center" type="index" />
          <!-- <el-table-column label="品种" align="center" prop="productType" /> -->
          <el-table-column label="库存材质" align="center" prop="material" />
          <el-table-column label="合同材质" align="center" prop="contractMaterial" />
          <el-table-column label="规格" align="center" prop="specification" />
          <el-table-column label="米数" align="center" prop="length" />
          <el-table-column label="钢厂" align="center" prop="steelMill" />
          <el-table-column label="仓库" align="center" prop="warehouse" />
          <!-- <el-table-column label="结算件数" align="center" prop="settleQuantity" />
          <el-table-column label="结算重量/T" align="center" prop="settleWeight" width="150" /> -->
          <el-table-column label="可退货件数" align="center" prop="couldReturnQuantity" />
          <el-table-column label="可退货重量" align="center" prop="couldReturnWeight" />  
          <el-table-column label="退货件数" align="center" prop="returnQuantity">
            <template slot-scope="scope">
              <el-input
                v-model="scope.row.returnQuantity"
                placeholder="请输入"
                @input="calculateReturnWeight(scope.row)"
              />
            </template>
          </el-table-column>
          <el-table-column label="退货重量" align="center" prop="returnWeight">
            <template slot-scope="scope">
              <el-input v-model="scope.row.returnWeight" placeholder="请输入" @input="onReturnWeightInput(scope.row)" @blur="onReturnWeightBlur(scope.row)" />
            </template>
          </el-table-column>
          <el-table-column label="退货仓库" align="center" prop="returnWarehouse">
            <template slot-scope="scope">
              <el-select
                v-model="scope.row.returnWarehouse"
                placeholder="请选择"
                @change="getWarehouseType(scope.row, scope.row.returnWarehouse)"
              >
                <el-option
                  v-for="item in warehouseIdList"
                  :key="item.id"
                  :label="item.warehouseName"
                  :value="item.id"
                />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="仓库种类" align="center" prop="warehouseType">
            <template slot-scope="scope">
              <el-select v-model="scope.row.warehouseType" placeholder="请选择" disabled>
                <el-option
                  v-for="item in warehouseTypeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="退货运费单价" align="center" prop="freightUnitPrice">
            <template slot-scope="scope">
              <el-input v-model="scope.row.freightUnitPrice" placeholder="请输入" @input="onFreightUnitPriceChange(scope.row)" />
            </template>
          </el-table-column>
          <el-table-column label="退货运费总价" align="center" prop="freightAmount" />
          <el-table-column label="已退货件数" align="center" prop="returnedQuantity">
          <template slot-scope="scope">
              <span style="color: #f56c6c;">{{ scope.row.returnedQuantity }}</span>
            </template>
          </el-table-column>
          <el-table-column label="已退货重量/T" align="center" prop="returnedWeight">
            <template slot-scope="scope">
              <span style="color: #f56c6c;">{{ scope.row.returnedWeight }}</span>
            </template>
          </el-table-column>
          <el-table-column label="销售单价" align="center" prop="saleUnitPrice" />
          <el-table-column label="结算总金额" align="center" prop="settlementAmount" />
          <!-- <el-table-column label="运费结算单价" align="center" prop="freightUnitPrice" width="150" /> -->
          <!-- <el-table-column label="运费结算总价" align="center" prop="freightTotal" width="150" /> -->
          <el-table-column label="操作" align="center" fixed="right">
            <template slot-scope="scope">
              <el-button type="text" style="color: #f56c6c;" @click="onDelete(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="form-table">
        <h4 class="mb-10">结算明细</h4>
        <el-form :inline="true" :model="settleForm" label-width="150px">
          <!-- <el-form-item label="品种：">
            <el-select v-model="settleForm.productType" placeholder="请选择" class="form-input" clearable>
              <el-option v-for="item in productTypeList" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item> -->
          <el-form-item label="材质：">
            <el-select v-model="settleForm.material" placeholder="请选择" class="form-input" clearable>
              <el-option v-for="item in materialList" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="规格：">
            <el-select v-model="settleForm.specification" placeholder="请选择" class="form-input" clearable>
              <el-option v-for="item in guigeList" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="钢厂：">
            <el-select v-model="settleForm.steelMillId" placeholder="请选择" class="form-input" clearable>
              <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="仓库：">
            <el-select v-model="settleForm.warehouseId" placeholder="请选择" class="form-input" clearable>
              <el-option v-for="item in warehouseIdList" :key="item.id" :label="item.warehouseName" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item label=" ">
            <el-button type="primary" icon="el-icon-search" @click="getUnshippedList">查询</el-button>
            <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
        <el-button type="primary" icon="el-icon-plus" @click="handleReturn">加入退货</el-button>
        <el-table
          ref="settleTable"
          border
          :data="settleData"
          style="margin:10px 0 80px;"
          :header-cell-style="{ background: '#f5f7fa' }"
          @selection-change="handleSelectionChange"
          @row-click="handleRowClick"
        >
          <el-table-column width="60" align="center" type="selection" :selectable="selectableSettleRow" />
          <!-- <el-table-column label="品种" align="center" prop="productType" /> -->
          <el-table-column label="库存材质" align="center" prop="material" />
          <el-table-column label="合同材质" align="center" prop="contractMaterial" />
          <el-table-column label="规格" align="center" prop="specification" />
          <el-table-column label="米数" align="center" prop="length" />
          <el-table-column label="钢厂" align="center" prop="steelMill" />
          <el-table-column label="仓库" align="center" prop="warehouse" />
          <el-table-column label="结算件数" align="center" prop="settleQuantity" />
          <el-table-column label="结算重量/T" align="center" prop="settleWeight" />
          <el-table-column label="已退货件数" align="center" prop="returnedQuantity">
            <template slot-scope="scope">
              <span style="color: #f56c6c;">{{ scope.row.returnedQuantity }}</span>
            </template>
          </el-table-column>
          <el-table-column label="已退货重量/T" align="center" prop="returnedWeight">
            <template slot-scope="scope">
              <span style="color: #f56c6c;">{{ scope.row.returnedWeight }}</span>
            </template>
          </el-table-column>
          <el-table-column label="未退货件数" align="center" prop="couldReturnQuantity" />
          <el-table-column label="未退货重量" align="center" prop="couldReturnWeight" />
          <el-table-column label="销售单价" align="center" prop="saleUnitPrice" />
          <el-table-column label="结算总金额" align="center" prop="settlementAmount" />
          <el-table-column label="运价单价" align="center" prop="freightUnitPrice" />
          <el-table-column label="运价总价" align="center" prop="freightTotal" fixed="right"/>
        </el-table>
        <div class="text-right mt-10">
          <el-pagination
            layout="total, sizes, prev, pager, next, jumper"
            :total="total"
            :page-size.sync="settleForm.pageSize"
            :current-page.sync="settleForm.pageNum"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
      </div>
      <div class="form-submit">
        <el-button class="mb-10 mr-10 form-btn" @click="onBack">返回</el-button>
        <el-button type="primary" class="mb-10" @click="handleSubmit">提交退货</el-button>
      </div>
    </div>
  </div>
</template>
<script>
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listSteelMillAll, listCustomerAll, listOrderNoAll } from '@/api/bus/index.js'
import { listSalesSettle } from '@/api/bus/salesSettle.js'
import { listDetailBySettleId } from '@/api/bus/salesSettleDetail.js'
import { listProductType, listProductSpec, listProductMaterial } from '@/api/bus/product.js'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { listBusLogisticsCompany } from '@/api/bus/busLogisticsCompany.js'
import { addSalesReturn, approvalSalesReturn } from '@/api/bus/salesReturn.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  mixins: [useColumnAutoWidth],
  data() {
    return {
      returnForm: {
        customerId: null,
        projectId: null,
        settleId: null,
        orderId: null,
        salesOrderId: null,
        logisticsCompanyId: null,
        returnReason: null
      },
      returnData: [],
      labelWidth: '120px',
      customerOptions: [],
      projectOptions: [],
      settlementOptions: [],
      warehouseTypeOptions: [
        {
          value: 1,
          label: '良品库'
        }, {
          value: 2,
          label: '不良品库'
        }
      ],
      loading: false,
      productTypeList: [],
      materialList: [],
      guigeList: [],
      steelMillOptions: [],
      warehouseIdList: [],
      settleData: [],
      settleForm: {
        productType: null,
        material: null,
        specifications: null,
        steelMillId: null,
        warehouseId: null,
        salesOrderId: null,
        pageNum: 1,
        pageSize: 100
      },
      selectingList: [],
      salesOrderOptions: [],
      total: 0,
      logisticsOptions: [],
      rowData: {}
    }
  },
  watch: {
    returnData: {
      handler() {
        this.autoFitColumns('returnTable')
      },
      deep: true
    },
    settleData: {
      handler() {
        this.autoFitColumns('settleTable')
      },
      deep: true
    },
  },
  created() {
    console.log('123', this.rowData)
    if (this.$route.query.selectList) {
      this.getOrderData()
    }
    this.getCustomerList()
    this.getlistProductType()
    this.getlistProductMaterial()
    this.getlistProductSpec()
    this.getMill()
    this.getWarehouse()
    this.getLogistics()
    console.log(this.rowData, '=======opopopo')
    // this.returnForm = this.rowData
  },
  mounted() {
    this.autoFitColumns('returnTable')
    this.autoFitColumns('settleTable')
  },
  methods: {
    selectableSettleRow(row, index) {
      return (Number(row.couldReturnWeight) || 0) > 0
    },
    getTableSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        const excludedProps = ['material', 'contractMaterial', 'specification', 'length', 'steelMill', 'warehouse', 'returnWarehouse', 'warehouseType', 'saleUnitPrice', 'freightUnitPrice']
        if (excludedProps.includes(column.property)) {
          sums[index] = ''
          return
        }
        const values = data.map(item => Number(item[column.property]))
        if (!values.every(value => isNaN(value))) {
          sums[index] = values.reduce((prev, curr) => {
            const value = Number(curr)
            if (!isNaN(value)) {
              return prev + curr
            } else {
              return prev
            }
          }, 0)
          sums[index] = Math.round(sums[index] * 1000) / 1000
        } else {
          sums[index] = ''
        }
      })
      return sums
    },
    getOrderData() {
      this.rowData = JSON.parse(this.$route.query.selectList)[0]
      console.log('object :>> ', this.rowData)
      this.getOrderDetail(this.rowData)
    },
    async getOrderDetail(rowData) {
      this.initSearchForm(rowData)
    },
    initSearchForm(data) {
      console.log('`object1212314` :>> ', data)
      this.returnForm = {
        customerId: data.customerId || '',
        projectId: data.projectId || '',
        settleId: data.id || '',
        salesOrderId: data.salesOrderId || '',
        logisticsCompanyId: '' 
      }
      console.log('this.searchForm :>> ', this.searchForm)
      // 设置下拉选项的默认值
      this.setDefaultOptions(data)
      this.changeSettlement(data.id)
    },
    // 设置下拉选项的默认值
    setDefaultOptions(data) {
      console.log('123344:>> ', data)
      // 销售订单 - 如果当前选项中没有，就添加进去
      if (data.salesOrderId && data.salesOrderNo) {
        const exists = this.salesOrderOptions.some(item => item.id === data.salesOrderId)
        if (!exists) {
          this.salesOrderOptions.unshift({
            id: data.salesOrderId,
            orderSerialNo: data.salesOrderNo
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
        const exists = this.customerOptions.some(item => item.id === data.customerId)
        if (!exists) {
          this.customerOptions.unshift({
            customerName: data.customerName,
            id: data.customerId
          })
        }
      }

      // 结算单
      if (data.id && data.settlNo) {
        const exists = this.settlementOptions.some(item => item.id === data.id)
        if (!exists) {
          this.settlementOptions.unshift({
            settlNo: data.settlNo,
            id: data.id
          })
        }
      }
    },
    getWarehouseType(row, value) {
      console.log('仓库id', value)
      if (!value) return
      const categoryType = this.warehouseIdList.find(item => item.id === value)?.categoryType
      console.log('categoryType', categoryType)
      if (categoryType === 1) {
        row.warehouseType = 1
      } else if (categoryType === 2) {
        row.warehouseType = 2
      }
    },
    onDelete(row) {
      console.log(row, '>>>>>>row')
      // 弹出确认对话框
      this.$confirm('确定要删除这条退货明细吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 找到要删除的行在returnData数组中的索引
        const index = this.returnData.findIndex(item => item.id === row.id)
        // 如果找到索引，则删除该行
        if (index > -1) {
          this.returnData.splice(index, 1)
          // 显示删除成功的提示
          this.$message({
            type: 'success',
            message: '删除成功!'
          })
        }
      }).catch(() => {
        // 用户取消删除操作
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '总价'
          return
        }
        if (index === 4 || index === 5 || index === 6 || index === 7 || index === 12 ||
          index === 13 || index === 14 || index === 16 || index === 17) {
          sums[index] = ''
          return
        }
        const values = data.map(item => Number(item[column.property]))
        if (!values.every(value => isNaN(value))) {
          sums[index] = values.reduce((prev, curr) => {
            const value = Number(curr)
            if (!isNaN(value)) {
              return prev + curr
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
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code === 200) {
          this.customerOptions = res.rows
        }
      })
    },
    // 物流公司
    getLogistics() {
      listBusLogisticsCompany().then(res => {
        console.log(res, '======res物流公司')
        if (res.code === 200) {
          this.logisticsOptions = res.rows
        }
      })
    },
    // 项目名称change
    projectChange($event) {
      console.log($event, '======$event', this.returnForm.customerId)
      this.returnForm.salesOrderId = null
      this.getSalenum()
    },
    // 根据项目名称查销售订单
    getSalenum() {
      const params = {
        projectId: this.returnForm.projectId,
        customerId: this.returnForm.customerId
      }
      listOrderNoAll(params).then(res => {
        console.log(res, '======res销售单号')
        if (res.code === 200) {
          this.salesOrderOptions = res.data
        }
      })
    },
    // 根据销售订单查结算单
    changeOrder($event) {
      this.returnForm.settleId = null
      const params = {
        customerId: this.returnForm.customerId,
        projectId: this.returnForm.projectId,
        salesOrderId: this.returnForm.salesOrderId
        // pageNum: 1,
        // pageSize: 500,
      }
      listSalesSettle(params).then(res => {
        if (res.code === 200) {
          this.settlementOptions = res.rows || []
        }
      })
    },
    // 结算单change 查结算明细 选择结算单
    changeSettlement($event) {
      console.log($event, '======$event')
      const params = {
        id: $event
      }
      listDetailBySettleId(params).then(res => {
        if (res.code === 200) {
          this.settleData = res.rows || []
          this.autoFitColumns('settleTable')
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
    getMill() {
      listSteelMillAll().then(res => {
        console.log(res, '======res钢厂')
        if (res.code === 200) {
          this.steelMillOptions = res.rows
        }
      })
    },
    getWarehouse() {
      listWarehouseAll({ warehouseType: 1 }).then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.warehouseIdList = res.rows
          console.log('this.warehouseIdList', this.warehouseIdList)
        }
      })
    },
    calculateReturnWeight(row) {
      const maxQty = Number(row.couldReturnQuantity) || 0
      let qty = Number(row.returnQuantity) || 0
      if (maxQty > 0 && qty > maxQty) {
        qty = maxQty
        row.returnQuantity = qty
        this.$message.warning('退货件数不能大于可退货件数')
      }
      if (qty && row.pieceWeight) {
        const weight = Number((qty * parseFloat(row.pieceWeight)).toFixed(3))
        const maxWeight = Number(row.couldReturnWeight) || 0
        row.returnWeight = maxWeight > 0 && weight > maxWeight ? maxWeight : weight
        if (maxWeight > 0 && weight > maxWeight) {
          this.$message.warning('退货重量不能大于可退货重量')
        }
      } else {
        row.returnWeight = 0
      }
      this.recalcRowFreightAmount(row)
    },
    onReturnWeightInput(row) {
      // 只过滤非法字符，允许输入过程中保留小数点
      row.returnWeight = String(row.returnWeight).replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1')
      this.recalcRowFreightAmount(row)
    },
    onReturnWeightBlur(row) {
      // 失焦后格式化为最多3位小数的数字
      row.returnWeight = Number((Number(row.returnWeight) || 0).toFixed(3))
      this.recalcRowFreightAmount(row)
    },
    onFreightUnitPriceChange(row) {
      this.recalcRowFreightAmount(row)
    },
    recalcRowFreightAmount(row) {
      const w = Number(row.returnWeight) || 0
      const p = Number(row.freightUnitPrice) || 0
      row.freightAmount = Number((w * p).toFixed(2))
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
      }).catch(() => {
        this.projectOptions = []
      }).finally(() => {
        this.loading = false
      })
    },
    // 结算明细查询
    getUnshippedList() {
      const params = {
        ...this.settleForm,
        id: this.returnForm.settleId
      }
      listDetailBySettleId(params).then(res => {
        console.log(res, '========结算明细')
        if (res.code === 200) {
          this.settleData = res.rows || []
          this.autoFitColumns('settleTable')
        }
      })
    },
    handleReset() {
      this.settleForm = {
        productType: null,
        material: null,
        specifications: null,
        steelMillId: null,
        warehouseId: null,
        salesOrderId: null, // 假设这是订单ID
        pageNum: 1,
        pageSize: 100
      }
      this.getUnshippedList()
    },
    handleSizeChange(val) {
      this.settleForm.pageSize = val
      this.getUnshippedList()
    },
    handleCurrentChange(val) {
      this.settleForm.pageNum = val
      this.getUnshippedList()
    },
    handleSelectionChange(val) {
      this.selectingList = val
    },
    // 点击行选中复选框
    handleRowClick(row, column, event) {
      this.$refs.settleTable.toggleRowSelection(row)
    },
    // 提交退货
    handleSubmit() {
      // 表单验证
      let isValid = true
      let errorMsg = ''

      // 验证每一行数据
      for (let i = 0; i < this.returnData.length; i++) {
        const item = this.returnData[i]
        const rowNum = i + 1

        // 验证退货件数
        if (!item.returnQuantity || Number(item.returnQuantity) <= 0) {
          isValid = false
          errorMsg = `第${rowNum}行：退货件数必须大于0`
          break
        }

        // 验证退货重量
        if (!item.returnWeight || Number(item.returnWeight) <= 0) {
          isValid = false
          errorMsg = `第${rowNum}行：退货重量必须大于0`
          break
        }

        if (item.couldReturnQuantity != null && Number(item.returnQuantity) > Number(item.couldReturnQuantity)) {
          isValid = false
          errorMsg = `第${rowNum}行：退货件数不能大于可退货件数`
          break
        }
        if (item.couldReturnWeight != null && Number(item.returnWeight) > Number(item.couldReturnWeight)) {
          isValid = false
          errorMsg = `第${rowNum}行：退货重量不能大于可退货重量`
          break
        }

        if (!item.returnWarehouse) {
          isValid = false
          errorMsg = `第${rowNum}行：退货仓库不能为空`
          break
        }

        // 验证仓库种类
        if (!item.warehouseType) {
          isValid = false
          errorMsg = `第${rowNum}行：仓库种类不能为空`
          break
        }

        // 验证退货运费单价
        if (!item.freightUnitPrice || Number(item.freightUnitPrice) <= 0) {
          isValid = false
          errorMsg = `第${rowNum}行：退货运费单价必须大于0`
          break
        }
      }

      // 如果验证不通过，显示错误信息并返回
      if (!isValid) {
        this.$message.error(errorMsg)
        return
      }

      const params = {
        salesReturn: {
          customerId: this.returnForm.customerId,
          projectId: this.returnForm.projectId,
          settleId: this.returnForm.settleId,
          salesOrderId: this.returnForm.salesOrderId,
          logisticsCompanyId: this.returnForm.logisticsCompanyId,
          returnReason: this.returnForm.returnReason
        }
      }
      params.details = this.returnData.map(item => ({
        settleDetailId: item.id,
        productId: item.productId,
        contractMaterial: item.contractMaterial,
        steelMill: item.steelMillId,
        returnWarehouseId: item.returnWarehouse,
        warehouseId: item.warehouseId,
        returnQuantity: Number(item.returnQuantity) || 0,
        returnWeight: Number(item.returnWeight) || 0,
        salesUnitPrice: Number(item.saleUnitPrice) || 0,
        warehouseType: item.warehouseType,
        orderId: item.salesOrderId,
        freightUnitPrice: Number(item.freightUnitPrice) || 0,
        settleId: item.settleId
      }))
      addSalesReturn(params).then(res => {
        console.log(res, '======新增退货单')
        if (res.code === 200) {
          this.$message.success('新增退货单成功!')
          this.$store.dispatch('tagsView/delView', this.$route)
          this.$router.push({ path: '/salesManagement/salesReturn', query: { refresh: '1' } })
          if (res.data) {
            this.getReview(res.data)
          }
        }
      })
    },
    getReview(id) {
      approvalSalesReturn(id).then(res => {
        if (res.code === 200) {
          this.$message.success('已进入审批流程!')
        }
      })
    },
    onBack() {
      this.$router.go(-1)
    },
    handleReturn() {
      if (!this.selectingList.length) {
        this.$message({
          type: 'warning',
          message: '请选择未发货明细数据！'
        })
        return
      }

      // 获取已存在的ID集合
      const existingIds = new Set(this.returnData.map(item => item.id))

      const newItems = this.selectingList.filter(item => !existingIds.has(item.id) && (Number(item.couldReturnWeight) || 0) > 0)

      if (newItems.length === 0) {
        this.$message.warning('所选数据已全部在退货明细中，请勿重复添加')
        this.$refs.settleTable && this.$refs.settleTable.clearSelection()
        return
      }

      // 如果有重复数据被过滤，提示用户
      if (newItems.length < this.selectingList.length) {
        this.$message.info(`已过滤 ${this.selectingList.length - newItems.length} 条重复数据`)
      }

      newItems.forEach(item => {
        console.log(item, '======item')
        // 1. 先深拷贝，断开引用
        const clone = JSON.parse(JSON.stringify(item))
        console.log(clone, '======clone')
        // 2. 清空「退货」相关字段，避免误继承
        clone.returnQuantity = ''
        clone.returnWeight = ''
        clone.returnWarehouse = ''
        clone.warehouseType = ''
        clone.freightUnitPrice = ''

        // 3. 计算初始退货重量（虽然quantity为空，但保持逻辑一致性）
        this.calculateReturnWeight(clone)

        // 4. 加入已选列表
        this.returnData.push(clone)
      })

      // 5. 提示用户
      this.$message.success(`成功添加 ${newItems.length} 条数据到退货明细`)

      // 6. 可选：清空选择，避免重复添加
      this.$refs.settleTable && this.$refs.settleTable.clearSelection()
    }
  }
}
</script>
<style scoped>
.form-desc {
  background-color: #f2f2f2;
  border-radius: 10px;
  padding: 10px 20px;
  font-size: 14px;
}
</style>
