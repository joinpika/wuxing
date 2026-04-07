<template>
  <div>
    <el-row class="mb-10">
      <el-col :span="8">
        <span class="font-gray font-label">发货时间：</span>{{ infoData.deliveryDate || '--' }}
      </el-col>
      <el-col :span="8">
        <span class="font-gray font-label">预计到货时间：</span>{{ infoData.estimatedArrivalDate || '--' }}
      </el-col>
      <el-col :span="8">
        <span class="font-gray font-label">收货地址：</span>{{ infoData.receiverAddress || '--' }}
      </el-col>
    </el-row>
    <el-row class="mb-10">
      <el-col :span="8">
        <span class="font-gray font-label">收货单位：</span>{{ infoData.receiverName || '--' }}
      </el-col>
      <el-col :span="8">
        <span class="font-gray font-label">：</span>{{ infoData.receiverContact ?
          (infoData.receiverPhone ? infoData.receiverContact + ' / ' + infoData.receiverPhone : infoData.receiverContact)
          : (infoData.receiverPhone || '--') }}
      </el-col>
      <el-col :span="8">
        <span class="font-gray font-label">发货要求：</span>{{ infoData.shippingRequirement || '--' }}
      </el-col>
    </el-row>
    <el-row class="mb-10">
      <el-col :span="8">
        <span class="font-gray font-label">物流公司：</span>{{ infoData.logisticsCompanyName || '--' }}
      </el-col>
      <el-col :span="8">
        <span class="font-gray font-label">结算运费地址：</span>{{ infoData.settlementFreightAddress || '--' }}
      </el-col>
    </el-row>
    <el-row class="mb-14" v-if="infoData.pickBy === 1">
      <el-col :span="8">
        <span class="font-label">已委托胖猫，第三方物流单号：</span>
        <span v-for="item in thirdDeliveryNo" :key="item.id">
          {{ item.goodsSourceCode }}
        </span>
      </el-col>
    </el-row>
    <div class="form-bg-gray">
      <el-button type="primary" icon="el-icon-download" class="form-btn" @click="handleExport">导出</el-button>
      <!-- <el-button type="danger" v-if="deliveryStatus !== 4 && deliveryStatus !== 3" icon="el-icon-refresh-left"
        class="form-btn" @click="handleRecall">召回</el-button>
      <el-button type="danger" v-if="deliveryStatus !== 4 && deliveryStatus !== 3" icon="el-icon-refresh-left"
        @click="handleChangeWarehouse">更换库位</el-button> -->

    </div>
    <div class="form-table">
      <el-table ref="mainTable" border :data="tableData" style="width: 100%" show-summary
        :summary-method="getTableSummaries" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column type="index" align="center" label="序号" width="60" />
        <!-- <el-table-column prop="productType" align="center" label="品种" /> -->
        <el-table-column prop="material" align="center" label="库存材质" />
        <el-table-column prop="contractMaterial" align="center" label="合同材质" />
        <el-table-column prop="specification" align="center" label="规格" />
        <el-table-column prop="length" align="center" label="米数" />
        <el-table-column prop="steelMillName" align="center" label="钢厂" />
        <el-table-column prop="warehouse" align="center" label="仓库" />
        <el-table-column prop="deliveryQuantity" align="center" label="发货件数">
        </el-table-column>
        <el-table-column prop="deliveryWeight" align="center" label="发货重量/T">
        </el-table-column>
        <el-table-column prop="pieceWeight" align="center" label="件重" />
        <el-table-column prop="freightUnitPrice" align="center" label="运费单价">
        </el-table-column>
        <el-table-column prop="freightTotal" align="center" label="运费总额" />
        <el-table-column prop="originalWarehouse" align="center" label="原始仓库" />
        <el-table-column prop="deliveryNo" align="center" label="发货编号" />
        <!-- <el-table-column prop="createTime" align="center" label="发货时间" width="180" fixed="right" /> -->
      </el-table>
    </div>

    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="tableData"
      :fields="excelFields"
      :name="excelFileName"
      worksheet="发货明细"
      class="hidden"
    />


    <!-- 召回弹窗 -->
    <el-dialog title="发货召回" :visible.sync="recallVisible" width="70%" append-to-body>
      <el-table border :data="recallTableData" @selection-change="handleRecallSelectionChange">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column prop="material" align="center" label="库存材质" />
        <el-table-column prop="contractMaterial" align="center" label="合同材质" />
        <el-table-column prop="specification" align="center" label="规格" />
        <el-table-column prop="length" align="center" label="米数" />
        <el-table-column prop="warehouse" align="center" label="仓库">
          <template slot-scope="scope">
            <el-select v-model="scope.row.warehouseId" placeholder="请选择仓库" size="small" filterable
              @change="(val) => handleWarehouseChange(val, scope.row)">
              <el-option v-for="item in scope.row.warehouseOptions" :key="item.id" :label="item.warehouseName"
                :value="item.id" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column prop="deliveryQuantity" align="center" label="召回件数">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.deliveryQuantity" placeholder="请输入件数" size="small" type="number"
              @input="handleRecallQuantityChange(scope.row)" />
          </template>
        </el-table-column>
        <el-table-column prop="deliveryWeight" align="center" label="召回重量/T">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.deliveryWeight" placeholder="请输入重量" size="small" type="number"
              @input="handleRecallWeightChange(scope.row)" />
          </template>
        </el-table-column>
        <el-table-column prop="pieceWeight" align="center" label="件重" />
        <el-table-column prop="steelMillName" align="center" label="钢厂" :fit="true">
          <!-- <template slot-scope="scope">
            <el-select v-model="scope.row.steelMillId" placeholder="请选择钢厂" size="small" filterable @change="(val) => handleSteelMillChange(val, scope.row)">
              <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName" :value="item.id" />
            </el-select>
          </template> -->
        </el-table-column>
        <el-table-column prop="warehouseDeptName" align="center" label="采购方" :fit="true" />
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="recallVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmRecall">确认召回</el-button>
      </div>
    </el-dialog>

    <!-- 变更仓库弹窗 -->
    <el-dialog title="更换库位" :visible.sync="changeWarehouseVisible" width="90%">
      <div class="change-warehouse-container" style="margin-top: 10px; overflow-y: auto;">
        <div v-for="(item, index) in changeWarehouseTableData" :key="item.uniqueId" class="mb-10">
          <el-card shadow="never">
            <!-- Header Info -->
            <el-row :gutter="24" class="mb-10">
              <el-col :span="6"><span class="font-gray">合同材质：</span>{{ item.contractMaterial }}</el-col>
              <el-col :span="3"><span class="font-gray">规格：</span>{{ item.specification }}</el-col>
              <el-col :span="3"><span class="font-gray">米数：</span>{{ item.length }}</el-col>
              <el-col :span="6"><span class="font-gray">原仓库：</span>{{ item.warehouse }}</el-col>
            </el-row>
            <el-row :gutter="24" class="mb-10">
              <el-col :span="6"><span class="font-gray">库存材质：</span><span class="font-highlight">{{ item.material
                  }}</span></el-col>
              <el-col :span="3"><span class="font-gray">发货件数：</span><span class="font-highlight">{{
                item.deliveryQuantity
                  }}</span></el-col>
              <el-col :span="3"><span class="font-gray">发货重量：</span><span class="font-highlight">{{ item.deliveryWeight
                  }}</span></el-col>
              <el-col :span="6"><span class="font-gray">原钢厂：</span>{{ item.steelMillName }}</el-col>
            </el-row>

            <!-- Divider / Title -->
            <div class="ship-title mt-10 mb-10" @click="toggleExpand(item)" style="cursor: pointer">
              <div class="title-line"></div>
              <i :class="item.isExpanded ? 'el-icon-arrow-down' : 'el-icon-arrow-right'"
                style="margin-right: 5px; font-weight: bold"></i>
              <div>可选库存资源</div>
            </div>

            <!-- Filter -->
            <div v-show="item.isExpanded">
              <el-row :gutter="24" class="mb-10">
                <el-col :span="8">
                  <span class="font-gray">库存材质：</span>
                  <el-select v-model="item.queryMaterial" placeholder="请选择材质" size="small" style="width: 150px"
                    @change="queryChangeWarehouseOptions(item)" filterable>
                    <el-option v-for="mat in item.materialOptions" :key="mat" :label="mat" :value="mat" />
                  </el-select>
                </el-col>
                <el-col :span="8">
                  <span class="font-gray">仓库：</span>
                  <el-select v-model="item.queryWarehouseId" placeholder="请选择仓库" size="small" style="width: 150px"
                    @change="queryChangeWarehouseOptions(item)" filterable clearable>
                    <el-option v-for="w in warehouseOptions" :key="w.id" :label="w.warehouseName" :value="w.id" />
                  </el-select>
                </el-col>
              </el-row>

              <!-- Options Table -->
              <el-table ref="childTable" :data="item.warehouseOptions" border size="mini"
                @select="(selection, row) => handleChildSelect(item, selection, row, index)"
                @selection-change="(val) => handleChildSelectionChange(item, val)">
                <el-table-column type="selection" width="55" align="center" />
                <el-table-column prop="warehouseName" label="仓库" align="center" />
                <el-table-column prop="material" label="材质" align="center" />
                <el-table-column prop="specification" label="规格" align="center" />
                <el-table-column prop="length" label="米数" align="center" />
                <el-table-column prop="couldDeliveryQuantity" label="可发件数" align="center" />
                <el-table-column prop="couldDeliveryWeight" label="可发重量" align="center" />
                <el-table-column label="发货件数" align="center">
                  <template slot-scope="scope">
                    <el-input v-model.number="scope.row.deliveryQuantity" size="mini" type="number"
                      @input="handleChangeWarehouseQuantityChange(scope.row)" />
                  </template>
                </el-table-column>
                <el-table-column label="发货重量" align="center">
                  <template slot-scope="scope">
                    <el-input v-model.number="scope.row.deliveryWeight" size="mini" type="number"
                      @input="handleChangeWarehouseWeightChange(scope.row)" />
                  </template>
                </el-table-column>
                <el-table-column prop="deptName" label="采购方" align="center" />
              </el-table>
            </div>
          </el-card>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="changeWarehouseVisible = false">取 消</el-button>
        <el-button type="primary" @click="confirmChangeWarehouse">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { listSalesDeliveryDetail } from '@/api/bus/salesDeliveryDetail.js'
import { getSalesDelivery, voidSalesDelivery, changeWarehouse, getThirdDelivery } from '@/api/bus/salesDelivery.js'
import { queryWarehouseByProductAndSteelMill, queryChangeWarehouse } from '@/api/bus/warehouseSnapshot.js'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { listProductMaterial } from '@/api/bus/product.js'
import { getUserMessage } from '@/api/system/userMessage.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
import VueJsonExcel from 'vue-json-excel'

export default {
  components: {
    VueJsonExcel
  },
  props: {
    id: {
      type: Number,
      default: null
    },
    deliveryNo: {
      type: String,
      default: ''
    },
    deliveryStatus: {
      type: Number,
      default: null
    }
  },
  mixins: [useColumnAutoWidth],
  data() {
    return {
      tableData: [],
      recallTableData: [],
      infoData: {},
      recallVisible: false,
      selectedRecallRows: [],
      steelMillOptions: [],
      warehouseOptions: [],
      changeWarehouseVisible: false,
      changeWarehouseTableData: [],
      selectedChangeWarehouseRows: [],
      thirdDeliveryNo: [],
      userMessageId: null,
      showExcelExport: false,
      excelFileName: '发货明细.xlsx',
      excelFields: {
        '物资': 'material',
        '合同材质': 'contractMaterial',
        '规格': 'specification',
        '米数': 'length',
        '钢厂': 'steelMillName',
        '仓库': 'warehouse',
        '发货件数': 'deliveryQuantity',
        '发货重量/T': 'deliveryWeight',
        '件重': 'pieceWeight',
        '运费单价': 'freightUnitPrice',
        '运费总额': 'freightTotal',
        '原始仓库': 'originalWarehouse',
        '发货编号': 'deliveryNo'
      }
    }
  },
  watch: {
    tableData: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    console.log(this.id, '========pppppppid')
    //取消息里的参数
    this.userMessageId = this.$route.query.messageId || null
    this.getDetaiMain()
    const detailSubPromise = this.getDetailSub()
    if (this.userMessageId) {
      Promise.resolve(detailSubPromise).then(() => {
        if(this.$route.query.messageType === 'DELIVERY_CALLBACK'){
          this.initRecallByMessageId(this.userMessageId)
        }
        if(this.$route.query.messageType === 'DELIVERY_CHANGE_WAREHOUSE'){
          this.initChangeWarehouseByMessageId(this.userMessageId)
        }
      })
    }
    this.getWarehouseList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    parseUserMessageParams(val) {
      if (!val) return []
      if (Array.isArray(val)) return val
      if (typeof val === 'string') {
        try {
          const parsed = JSON.parse(val)
          return Array.isArray(parsed) ? parsed : []
        } catch (e) {
          return []
        }
      }
      return []
    },
    initRecallByMessageId(messageId) {
      if (!messageId) return
      getUserMessage(messageId).then(res => {
        if (res.code !== 200) return
        const raw = res?.data?.messageParams ?? res?.data?.messageparams ?? res?.data?.params ?? res?.data
        const messageParams = this.parseUserMessageParams(raw.msgParams)
        if (!messageParams.length) return

        const matchedRows = messageParams.map(p => {
          const detailId = Number(p?.deliveryDetailId)
          const fromTable = this.tableData.find(r => Number(r?.id) === detailId)
          const row = fromTable ? JSON.parse(JSON.stringify(fromTable)) : { id: detailId }
          if (p?.warehouseId !== undefined) row.warehouseId = p.warehouseId
          if (p?.warehouseDeptId !== undefined) row.warehouseDeptId = p.warehouseDeptId
          if (p?.steelMillId !== undefined) row.steelMillId = p.steelMillId
          if (p?.productId !== undefined) row.productId = p.productId
          if (p?.quantity !== undefined) row.deliveryQuantity = p.quantity
          if (p?.weight !== undefined) row.deliveryWeight = p.weight
          if (p?.steelMillName !== undefined) row.steelMillName = p.steelMillName
          if (p?.warehouse !== undefined) row.warehouse = p.warehouse
          return row
        }).filter(r => r && r.id)

        if (!matchedRows.length) return

        this.recallVisible = true
        this.recallTableData = matchedRows
        this.recallTableData.forEach(row => {
          row.originDeliveryQuantity = row.deliveryQuantity
          row.originDeliveryWeight = row.deliveryWeight
          this.$set(row, 'warehouseOptions', [])
          if (row.productId && row.steelMillId) {
            listWarehouseAll({ warehouseType: 1, categoryType: 1 }).then(listRes => {
              if (listRes.code === 200) {
                row.warehouseOptions = listRes.rows || []
              }
            })
          }
        })
      })
    },
    initChangeWarehouseByMessageId(messageId) {
      if (!messageId) return
      getUserMessage(messageId).then(res => {
        if (res.code !== 200) return
        const raw = res?.data?.messageParams ?? res?.data?.messageparams ?? res?.data?.params ?? res?.data?.msgParams ?? res?.data
        const messageParams = this.parseUserMessageParams(raw?.msgParams ?? raw)
        if (!messageParams.length) return

        this.changeWarehouseVisible = true
        const rowParamsMap = new Map()
        messageParams.forEach(p => {
          if (p && p.id !== undefined && p.id !== null) {
            rowParamsMap.set(Number(p.id), p)
          }
        })

        const matchedRows = Array.from(rowParamsMap.entries()).map(([detailId, p]) => {
          const fromTable = this.tableData.find(r => Number(r?.id) === detailId)
          const row = fromTable ? JSON.parse(JSON.stringify(fromTable)) : { id: detailId }
          row.uniqueId = 'parent_' + row.id
          row.originDeliveryQuantity = fromTable ? fromTable.deliveryQuantity : (p.deliveryQuantity || 0)
          row.originDeliveryWeight = fromTable ? fromTable.deliveryWeight : (p.deliveryWeight || 0)
          row.pickedQuantity = row.pickedQuantity || 0
          row.pickedWeight = row.pickedWeight || 0
          row.deliveryQuantity = row.deliveryQuantity
          row.deliveryWeight = row.deliveryWeight
          row.freightUnitPrice = row.freightUnitPrice
          row.itemType = row.itemType
          row.material = row.material
          row.specification = row.specification
          row.length = row.length
          row.productId = row.productId
          row.steelMillId = row.steelMillId
          row.steelMillName = row.steelMillName
          row.warehouseDeptId = row.warehouseDeptId
          row.warehouseId = row.warehouseId
          row.warehouse = row.warehouse
          row.queryMaterial = p.material
          row.queryWarehouseId = p.warehouseId
          row.materialOptions = []
          row.warehouseOptions = []
          row.selectedChildren = []
          row.isExpanded = true
          row._messageWarehouseSnapshotId = p.warehouseSnapshotId
          row._deliveryQuantity = p.deliveryQuantity
          row._deliveryWeight = p.deliveryWeight
          return row
        }).filter(r => r && r.id)

        this.changeWarehouseTableData = matchedRows 
        
        this.$nextTick(() => {
          this.changeWarehouseTableData.forEach((row, index) => {
            this.getMaterialOptions(row)
            const params = {
              material: row.queryMaterial,
              specification: row.specification,
              length: row.length,
              steelMillId: row.steelMillId,
              warehouseId: row.queryWarehouseId
            }
            queryChangeWarehouse(params).then(listRes => {
              if (listRes.code !== 200) {
                row.warehouseOptions = []
                return
              }
              const list = listRes.rows || listRes.data || []
              row.warehouseOptions = list.map(item => {
                return {
                  ...item,
                  uniqueId: 'child_' + row.id + '_' + item.id,
                  parentId: row.id,
                  isChild: true,
                  originDeliveryQuantity: row.originDeliveryQuantity,
                  originDeliveryWeight: row.originDeliveryWeight,
                  pickedQuantity: row.pickedQuantity,
                  pickedWeight: row.pickedWeight,
                  deliveryQuantity: row.originDeliveryQuantity - row.pickedQuantity,
                  deliveryWeight: row.originDeliveryWeight - row.pickedWeight,
                  pieceWeight: item.pieceWeight || row.pieceWeight
                }
              })

              const snapshotId = row._messageWarehouseSnapshotId 

              if (!snapshotId) return
              const selected = row.warehouseOptions.find(o => Number(o.id) === Number(snapshotId) || Number(o.snapshotId) === Number(snapshotId))
              if (!selected) return
              selected.deliveryQuantity = row._deliveryQuantity
              selected.deliveryWeight = row._deliveryWeight
              row.selectedChildren = [selected]

              this.$nextTick(() => {
                const tableRefs = this.$refs.childTable
                const table = Array.isArray(tableRefs) ? tableRefs[index] : tableRefs
                if (table && typeof table.clearSelection === 'function' && typeof table.toggleRowSelection === 'function') {
                  table.clearSelection()
                  table.toggleRowSelection(selected, true)
                }
              })
            })
          })
        })
      })
    },
    getStockSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (column.property === 'specification' || column.property === 'length') {
          sums[index] = ''
          return
        }
        // 数值类型的列进行求和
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
          // 统计最大的小数位
          let maxDecimals = 0
          data.forEach(item => {
            const val = item[column.property]
            if (val !== null && val !== undefined && val !== '') {
              const strVal = String(val)
              if (strVal.includes('.')) {
                const decimalLen = (strVal.split('.')[1] || '').length
                if (decimalLen > maxDecimals) {
                  maxDecimals = decimalLen
                }
              }
            }
          })
          sums[index] = sums[index].toFixed(maxDecimals)
        } else {
          sums[index] = ''
        }
      })
      // 设置合计行的标题
      sums[0] = '合计'
      return sums
    },
    // 仓库
    getWarehouseList() {
      listWarehouseAll({ warehouseType: 1, categoryType: 1 }).then(res => {
        if (res.code === 200) {
          this.warehouseOptions = res.rows || []
        }
      })
    },
    // 变更仓库
    handleChangeWarehouse() {
      this.changeWarehouseVisible = true
      const data = JSON.parse(JSON.stringify(this.tableData))
      this.changeWarehouseTableData = data.map(row => {
        row.uniqueId = 'parent_' + row.id
        row.originDeliveryQuantity = row.deliveryQuantity
        row.originDeliveryWeight = row.deliveryWeight
        row.pickedQuantity = row.pickedQuantity || 0
        row.pickedWeight = row.pickedWeight || 0
        row.queryMaterial = row.material
        row.queryWarehouseId = row.warehouseId // Default to item's warehouse
        row.materialOptions = [] // Store material options
        row.warehouseOptions = []
        row.selectedChildren = [] // Store selected options for this item 
        row.isExpanded = false
        return row
      }) 
    },
    // 可选库存资源展开事件
    toggleExpand(row) {
      row.isExpanded = !row.isExpanded
      if (row.isExpanded) {
        if (!row.warehouseOptions || row.warehouseOptions.length === 0) {
          this.queryChangeWarehouseOptions(row)
        }
        // Load material options if not loaded
        if (!row.materialOptions || row.materialOptions.length === 0) {
          this.getMaterialOptions(row)
        }
      }
    },
    getMaterialOptions(row) {
      const params = {
        steelMillId: row.steelMillId,
        specification: row.specification,
        length: row.length
      }
      listProductMaterial(params).then(res => {
        if (res.code === 200) {
          row.materialOptions = res.rows || []
          // Ensure current material is in the list
          if (row.queryMaterial && !row.materialOptions.includes(row.queryMaterial)) {
            row.materialOptions.unshift(row.queryMaterial)
          }
        }
      })
    },
    // 库存/材质 changge事件
    queryChangeWarehouseOptions(row) {
      if (!row.queryWarehouseId) {
        row.queryWarehouseId = row.warehouseId
      }
      const params = {
        material: row.queryMaterial,
        specification: row.specification,
        length: row.length,
        steelMillId: row.steelMillId,
        warehouseId: row.queryWarehouseId
      }
      queryChangeWarehouse(params).then(res => {
        if (res.code === 200) {
          const list = res.rows || res.data || []
          row.warehouseOptions = list.map(item => {
            return {
              ...item,
              uniqueId: 'child_' + row.id + '_' + item.id,
              parentId: row.id,
              isChild: true,
              originDeliveryQuantity: row.originDeliveryQuantity,
              originDeliveryWeight: row.originDeliveryWeight,
              pickedQuantity: row.pickedQuantity,
              pickedWeight: row.pickedWeight,
              deliveryQuantity: row.originDeliveryQuantity - row.pickedQuantity,
              deliveryWeight: row.originDeliveryWeight - row.pickedWeight,
              pieceWeight: item.pieceWeight || row.pieceWeight
            }
          })
        } else {
          row.warehouseOptions = []
        }
      })
    },
    handleChildSelectionChange(parentRow, val) {
      parentRow.selectedChildren = val
    },
    handleChildSelect(parentRow, selection, row, index) {
      // Single selection logic
      const table = this.$refs.childTable[index]
      if (selection.includes(row)) {
        // Selected
        table.clearSelection()
        table.toggleRowSelection(row, true)
        parentRow.selectedChildren = [row]
      } else {
        // Deselected
        parentRow.selectedChildren = []
      }
    },
    handleChildQuantityChange(row, parentRow) {
      this.handleChangeWarehouseQuantityChange(row)
    },
    handleChildWeightChange(row, parentRow) {
      this.handleChangeWarehouseWeightChange(row)
    },
    handleBatchSteelMillChange(val) {
      const option = this.steelMillOptions.find(item => item.id === val)
      const steelMillName = option ? option.supplierName : ''

      this.changeWarehouseTableData.forEach(row => {
        row.steelMillId = val
        row.steelMillName = steelMillName
        row.warehouseId = null
        row.warehouse = ''
        row.warehouseOptions = []

        if (row.productId && val) {
          queryWarehouseByProductAndSteelMill(row.productId, val).then(res => {
            if (res.code === 200) {
              row.warehouseOptions = res.data || []
            }
          })
        }
      })
    },
    handleBatchWarehouseChange(val, triggeringRow) {
      const selectedOption = triggeringRow.warehouseOptions.find(item => item.warehouseId === val)
      this.changeWarehouseTableData.forEach(row => {
        row.warehouseId = val
        if (selectedOption) {
          row.warehouse = selectedOption.warehouseName
          row.warehouseDeptId = selectedOption.deptId
          row.warehouseDeptName = selectedOption.deptName
        }
      })
    },
    handleChangeWarehouseSelectionChange(val) {
      this.selectedChangeWarehouseRows = val
    },
    handleRecallQuantityChange(row) {
      const maxQuantity = row.originDeliveryQuantity-row.settleQuantity
      if (row.deliveryQuantity > maxQuantity) {
        this.$message.warning(`召回件数不能超过发货件数-已结算件数: ${maxQuantity}`)
        row.deliveryQuantity = maxQuantity
      }
      if (row.pieceWeight) {
        if (row.deliveryQuantity === maxQuantity) {
          row.deliveryWeight = row.originDeliveryWeight
        } else {
          row.deliveryWeight = parseFloat((row.deliveryQuantity * row.pieceWeight).toFixed(3))
        }
      }
    },
    handleRecallWeightChange(row) {
      const maxWeight = row.originDeliveryWeight-row.settleWeight
      if (row.deliveryWeight > maxWeight) {
        this.$message.warning(`召回重量不能超过发货重量-已结算重量: ${maxWeight}`)
        row.deliveryWeight = maxWeight
      }
    },
    handleChangeWarehouseQuantityChange(row) {
      const maxQuantity = row.originDeliveryQuantity - row.pickedQuantity
      if (row.deliveryQuantity > maxQuantity) {
        this.$message.warning(`变更件数不能超过(原发货件数 - 已提货件数): ${maxQuantity}`)
        row.deliveryQuantity = maxQuantity
      }
      if (row.pieceWeight) {
        if (row.deliveryQuantity === maxQuantity) {
          // If max quantity, calculate max weight
          const maxWeight = row.originDeliveryWeight - row.pickedWeight
          row.deliveryWeight = parseFloat(maxWeight.toFixed(3))
        } else {
          row.deliveryWeight = parseFloat((row.deliveryQuantity * row.pieceWeight).toFixed(3))
        }
      }
    },
    handleChangeWarehouseWeightChange(row) {
      const maxWeight = row.originDeliveryWeight - row.pickedWeight
      if (row.deliveryWeight > maxWeight) {
        this.$message.warning(`变更重量不能超过(原发货重量 - 已提货重量): ${maxWeight}`)
        row.deliveryWeight = maxWeight
      }
    },
    confirmChangeWarehouse() {
      // Collect all selected children
      const allSelectedChildren = []

      for (const parentRow of this.changeWarehouseTableData) {
        if (parentRow.selectedChildren && parentRow.selectedChildren.length > 0) {
          if (parentRow.selectedChildren.length > 1) {
            this.$message.warning(`每个发货明细只能选择一个新仓库 (合同材质: ${parentRow.contractMaterial})`)
            return
          }
          allSelectedChildren.push(...parentRow.selectedChildren)
        }
      }

      if (allSelectedChildren.length === 0) {
        this.$message.warning('请选择要更换库位的发货明细（请在表格中勾选新的仓库）')
        return
      }

      const selectedChildren = allSelectedChildren

      // 校验必填项
      for (const row of selectedChildren) {
        if (!row.steelMillId) {
          this.$message.warning(`未选择钢厂`)
          return
        }
        if (!row.warehouseId && !row.id) {
          this.$message.warning(`未选择仓库`)
          return
        }
        if (!row.deptId) {
          this.$message.warning(`对应仓库缺少部门信息，请重新选择仓库`)
          return
        }
      }
      this.$confirm('确认变更选中发货明细的仓库吗？', '提示', {
        type: 'warning'
      }).then(() => {
        // 构造请求体
        const body = selectedChildren.map(row => {
          const parent = this.changeWarehouseTableData.find(p => p.id === row.parentId)
          return {
            id: row.parentId, // 发货明细ID
            warehouseId: row.warehouseId,
            warehouseDeptId: row.deptId, 
            steelMillId: parent ? parent.steelMillId : row.steelMillId,   // 保持原钢厂
            steelMillName: parent ? parent.steelMillName : row.steelMillName,
            freightUnitPrice: parent ? parent.freightUnitPrice : row.freightUnitPrice,
            productId: row.productId,
            warehouse: row.warehouseName, // 快照返回 warehouseName
            material: row.material,
            specification: row.specification,
            length: row.length,
            deliveryQuantity: row.deliveryQuantity, // 使用行上编辑的数量
            deliveryWeight: row.deliveryWeight,
            warehouseSnapshotId: row.id, // 仓库快照ID
            version: row.version
          }
        })
        changeWarehouse(body, this.id).then(res => {
          if (res.code === 200) {
            this.$message.success('更换库位成功')
            this.changeWarehouseVisible = false
            this.$emit('refresh')
          }
        })
      })
    },
    handleRecall() {
      this.recallVisible = true
      this.recallTableData = JSON.parse(JSON.stringify(this.tableData))
      this.recallTableData.forEach(row => {
        row.originDeliveryQuantity = row.deliveryQuantity
        row.originDeliveryWeight = row.deliveryWeight
        this.$set(row, 'warehouseOptions', [])
        if (row.productId && row.steelMillId) {
          listWarehouseAll({ warehouseType: 1, categoryType: 1 }).then(res => {
            if (res.code === 200) {
              row.warehouseOptions = res.rows || []
            }
          })
        }
      })
      // this.getSteelMills()
    },
    handleRecallSelectionChange(val) {
      this.selectedRecallRows = val
    },
    confirmRecall() {
      if (this.selectedRecallRows.length === 0) {
        this.$message.warning('请选择要召回的发货明细')
        return
      }
      // 校验必填项
      for (const row of this.selectedRecallRows) {
        if (!row.steelMillId) {
          this.$message.warning(`未选择钢厂`)
          return
        }
        if (!row.warehouseId) {
          this.$message.warning(`未选择仓库`)
          return
        }
        if (!row.warehouseDeptId) {
          this.$message.warning(`对应仓库缺少部门信息，请重新选择仓库`)
          return
        }
      }
      this.$confirm('确认召回选中的发货明细吗？', '提示', {
        type: 'warning'
      }).then(() => {
        const recallDtos = this.selectedRecallRows.map(row => ({
          deliveryDetailId: row.id,
          warehouseId: row.warehouseId,
          warehouseDeptId: row.warehouseDeptId,
          steelMillId: row.steelMillId,
          productId: row.productId,
          quantity: row.deliveryQuantity,
          weight: row.deliveryWeight,
          steelMillName: row.steelMillName,
          warehouse: row.warehouse
        }))
        voidSalesDelivery(this.id, recallDtos).then(res => {
          if (res.code === 200) {
            this.$message.success('召回成功')
            this.recallVisible = false
            this.getDetailSub()
            this.$emit('refresh')
          }
        })
      })
    },
    getDetaiMain() {
      getSalesDelivery(this.id).then(res => {
        console.log(res, '========销售发货主详细')
        if (res.code == 200) {
          this.infoData = res.data
          if (this.infoData.pickBy === 1) {
            getThirdDelivery(this.infoData.pickBy, this.id).then(res => {
              if (res.code === 200) {
                this.thirdDeliveryNo = res.data || []
              }
            })
          }
        }
      })
    },
    getDetailSub() {
      return listSalesDeliveryDetail({ deliveryId: this.id }).then(res => {
        console.log(res, '========销售发货详情')
        if (res.code == 200) {
          this.tableData = res.rows || []
        }
      })
    },
    handleExport() {
      if (!this.tableData.length) {
        this.$message.warning('暂无数据导出')
        return
      }
      this.excelFileName = `发货明细_${this.formatExportDate(new Date())}.xlsx`
      this.showExcelExport = true
      this.$nextTick(() => {
        if (this.$refs.excelExport && this.$refs.excelExport.$el) {
          this.$refs.excelExport.$el.click()
        }
        setTimeout(() => {
          this.showExcelExport = false
        }, 1000)
      })
    },
    formatExportDate(date) {
      const pad = value => String(value).padStart(2, '0')
      return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`
    },
    getSteelMills() {
      listSteelMill().then(res => {
        if (res.code === 200) {
          this.steelMillOptions = res.rows || []
        }
      })
    },
    handleSteelMillChange(val, row) {
      const option = this.steelMillOptions.find(item => item.id === val)
      if (option) {
        row.steelMillName = option.supplierName
      }
      row.warehouseId = null
      row.warehouse = ''
      row.warehouseOptions = []
      if (row.productId && val) {
        queryWarehouseByProductAndSteelMill(row.productId, val).then(res => {
          if (res.code === 200) {
            row.warehouseOptions = res.data || []
          }
        })
      }
    },
    handleWarehouseChange(val, row) {
      let option = row.warehouseOptions.find(item => item.warehouseId === val)
      if (!option) {
        option = row.warehouseOptions.find(item => item.id === val)
      }
      if (option) {
        row.warehouse = option.warehouseName
        // 切换仓库时，钢厂 和 采购方 不发生变化
        // row.warehouseDeptId = option.deptId
        // row.warehouseDeptName = option.deptName

        // 更新快照相关信息
        if (option.id) row.snapshotId = option.id
        if (option.version) row.version = option.version
        if (option.material !== undefined) row.material = option.material
        if (option.specification !== undefined) row.specification = option.specification
        if (option.length !== undefined) row.length = option.length
        // if (option.steelMillId !== undefined) row.steelMillId = option.steelMillId
        // if (option.steelMillName !== undefined) row.steelMillName = option.steelMillName
        if (option.pieceWeight !== undefined) {
          row.pieceWeight = option.pieceWeight
          if (row.deliveryQuantity) {
            row.deliveryWeight = parseFloat((row.deliveryQuantity * row.pieceWeight).toFixed(3))
          }
        }
        if (option.couldDeliveryQuantity !== undefined) row.couldDeliveryQuantity = option.couldDeliveryQuantity
        if (option.couldDeliveryWeight !== undefined) row.couldDeliveryWeight = option.couldDeliveryWeight
      }
    },
  }
}

</script>
<style scoped>
.font-label {
  font-size: 14px;
}

.ship-title {
  display: flex;
  align-items: center;
  font-weight: bold;
  font-size: 15px;
}

.title-line {
  width: 4px;
  height: 16px;
  background: #1890ff;
  margin-right: 8px;
}

.mb-10 {
  margin-bottom: 10px;
}

.mt-10 {
  margin-top: 10px;
}

.font-gray {
  color: #999;
}

.font-highlight {
  font-weight: bold;
  color: #1890ff;
  font-size: 15px;
}
</style>
