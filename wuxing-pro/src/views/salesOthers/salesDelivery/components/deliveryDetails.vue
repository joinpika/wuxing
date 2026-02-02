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
        <span class="font-gray font-label">收货单位：</span>{{ infoData.logisticsCompany || '--' }}
      </el-col>
      <el-col :span="8">
        <span class="font-gray font-label">收货联系人/电话：</span>{{ infoData.receiverContact ? 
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
    <el-row class="mb-14" v-if="infoData.pickBy===1">
      <el-col :span="8">
        <span class="font-label">已委托胖猫，第三方物流单号：</span>
        <el-span v-for="item in thirdDeliveryNo" :key="item.id">
          {{ item.goodsSourceCode }}
        </el-span> 
      </el-col>
    </el-row>
    <div class="form-bg-gray">
      <el-button type="primary" icon="el-icon-download" class="form-btn" @click="handleExport">导出</el-button>
      <el-button type="danger" icon="el-icon-refresh-left" class="form-btn" @click="handleRecall">召回</el-button>
      <el-button type="danger" icon="el-icon-refresh-left"  @click="handleChangeWarehouse">变更仓库</el-button>
    </div>
    <div class="form-table">
      <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column type="index" align="center" label="序号" width="60" />
        <!-- <el-table-column prop="productType" align="center" label="品种" /> -->
        <el-table-column prop="material" align="center" label="库存材质" />
        <el-table-column prop="contractMaterial" align="center" label="合同材质" />
        <el-table-column prop="specification" align="center" label="规格"> 
        </el-table-column>
        <el-table-column prop="length" align="center" label="米数"/>
        <el-table-column prop="steelMillName" align="center" label="钢厂" min-width="120" />
        <el-table-column prop="warehouse" align="center" label="仓库" width="150" :show-overflow-tooltip="true" />
        <el-table-column prop="deliveryQuantity" align="center" label="发货件数" min-width="150"> 
        </el-table-column>
        <el-table-column prop="deliveryWeight" align="center" label="发货重量/T" min-width="150"> 
        </el-table-column>
        <el-table-column prop="deliveryNo" align="center" label="发货编号" fixed="right" min-width="200" :show-overflow-tooltip="true" />
        <!-- <el-table-column prop="createTime" align="center" label="发货时间" width="180" fixed="right" /> -->
      </el-table>
    </div>


    <!-- 召回弹窗 -->
    <el-dialog title="发货召回" :visible.sync="recallVisible" width="90%" append-to-body>
      <el-table :data="recallTableData" @selection-change="handleRecallSelectionChange">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column prop="material" align="center" label="库存材质" width="100" />
        <el-table-column prop="contractMaterial" align="center" label="合同材质" width="100" />
        <el-table-column prop="specification" align="center" label="规格" width="100" />
        <el-table-column prop="length" align="center" label="米数" width="100" />
        <el-table-column prop="steelMillName" align="center" label="钢厂" width="150">
          <template slot-scope="scope">
            <el-select v-model="scope.row.steelMillId" placeholder="请选择钢厂" size="small" filterable @change="(val) => handleSteelMillChange(val, scope.row)">
              <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName" :value="item.id" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column prop="warehouse" align="center" label="仓库" width="150" :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-select v-model="scope.row.warehouseId" placeholder="请选择仓库" size="small" filterable @change="(val) => handleWarehouseChange(val, scope.row)">
              <el-option v-for="item in scope.row.warehouseOptions" :key="item.warehouseId" :label="item.warehouseName" :value="item.warehouseId" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column prop="deliveryQuantity" align="center" label="召回件数" width="120">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.deliveryQuantity" placeholder="请输入件数" size="small" type="number" @input="handleRecallQuantityChange(scope.row)" />
          </template>
        </el-table-column>
        <el-table-column prop="deliveryWeight" align="center" label="召回重量/T" width="120">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.deliveryWeight" placeholder="请输入重量" size="small" type="number" @input="handleRecallWeightChange(scope.row)" />
          </template>
        </el-table-column>
        <el-table-column prop="warehouseDeptName" align="center" label="采购方" width="200" :show-overflow-tooltip="true" />
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="recallVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmRecall">确认召回</el-button>
      </div>
    </el-dialog>

    <!-- 变更仓库弹窗 -->
    <el-dialog title="变更仓库" :visible.sync="changeWarehouseVisible" width="90%" append-to-body>
      <el-table :data="changeWarehouseTableData" style="width: 100%" @selection-change="handleChangeWarehouseSelectionChange">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column prop="material" align="center" label="库存材质" width="100" />
        <el-table-column prop="contractMaterial" align="center" label="合同材质" width="100" />
        <el-table-column prop="specification" align="center" label="规格" width="100" />
        <el-table-column prop="length" align="center" label="米数" width="100" />
        <el-table-column prop="steelMillName" align="center" label="钢厂" width="150">
          <template slot-scope="scope">
            <el-select v-model="scope.row.steelMillId" placeholder="请选择钢厂" size="small" filterable @change="(val) => handleBatchSteelMillChange(val)">
              <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName" :value="item.id" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column prop="warehouse" align="center" label="仓库" width="150" :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-select v-model="scope.row.warehouseId" placeholder="请选择仓库" size="small" filterable @change="(val) => handleBatchWarehouseChange(val, scope.row)">
              <el-option v-for="item in scope.row.warehouseOptions" :key="item.warehouseId" :label="item.warehouseName" :value="item.warehouseId" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column prop="deliveryQuantity" align="center" label="发货件数" width="120">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.deliveryQuantity" placeholder="请输入件数" size="small" type="number" @input="handleChangeWarehouseQuantityChange(scope.row)" />
          </template>
        </el-table-column>
        <el-table-column prop="deliveryWeight" align="center" label="发货重量/T" width="120">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.deliveryWeight" placeholder="请输入重量" size="small" type="number" @input="handleChangeWarehouseWeightChange(scope.row)" />
          </template>
        </el-table-column> 
        <el-table-column prop="warehouseDeptName" align="center" label="采购方" width="200" :show-overflow-tooltip="true" />
      </el-table>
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
import { queryWarehouseByProductAndSteelMill } from '@/api/bus/warehouseSnapshot.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
export default {
  props: {
    id: {
      type: Number,
      default: null
    },
    deliveryNo: {
      type: String,
      default: ''
    },
  },
  data() {
    return {
      tableData: [],
      recallTableData: [],
      infoData: {},
      recallVisible: false,
      selectedRecallRows: [],
      steelMillOptions: [],
      changeWarehouseVisible: false,
      changeWarehouseTableData: [],
      selectedChangeWarehouseRows: [],
      thirdDeliveryNo: []
    }
  },
  created() {
    console.log(this.id, '========pppppppid')
    this.getDetaiMain()
    this.getDetailSub()
  },
  methods: {
    // 变更仓库
    handleChangeWarehouse() {
      this.changeWarehouseVisible = true
      this.changeWarehouseTableData = JSON.parse(JSON.stringify(this.tableData))
      this.changeWarehouseTableData.forEach(row => {
        row.originDeliveryQuantity = row.deliveryQuantity
        row.originDeliveryWeight = row.deliveryWeight
        // 假设 pickedQuantity 和 pickedWeight 是从后端获取的，如果未提供，默认为 0
        row.pickedQuantity = row.pickedQuantity || 0
        row.pickedWeight = row.pickedWeight || 0

        if (!row.pieceWeight && row.deliveryQuantity && row.deliveryQuantity !== 0) {
          row.pieceWeight = row.deliveryWeight / row.deliveryQuantity
        }
        this.$set(row, 'warehouseOptions', [])
        if (row.productId && row.steelMillId) {
          queryWarehouseByProductAndSteelMill(row.productId, row.steelMillId).then(res => {
            if (res.code === 200) {
              row.warehouseOptions = res.data || []
            }
          })
        }
      })
      this.getSteelMills()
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
      const maxQuantity = row.originDeliveryQuantity
      if (row.deliveryQuantity > maxQuantity) {
        this.$message.warning(`召回件数不能超过原发货件数: ${maxQuantity}`)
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
      const maxWeight = row.originDeliveryWeight
      if (row.deliveryWeight > maxWeight) {
        this.$message.warning(`召回重量不能超过原发货重量: ${maxWeight}`)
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
      if (this.selectedChangeWarehouseRows.length === 0) {
        this.$message.warning('请选择要变更仓库的发货明细')
        return
      }
      // 校验必填项
      for (const row of this.selectedChangeWarehouseRows) {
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
      this.$confirm('确认变更选中发货明细的仓库吗？', '提示', {
        type: 'warning'
      }).then(() => { 
        const body = this.selectedChangeWarehouseRows
        changeWarehouse(body, this.id).then(res => {
          if (res.code === 200) {
            this.$message.success('变更仓库成功')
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
        if (!row.pieceWeight && row.deliveryQuantity && row.deliveryQuantity !== 0) {
          row.pieceWeight = row.deliveryWeight / row.deliveryQuantity
        }
        this.$set(row, 'warehouseOptions', [])
        if (row.productId && row.steelMillId) {
          queryWarehouseByProductAndSteelMill(row.productId, row.steelMillId).then(res => {
            if (res.code === 200) {
              row.warehouseOptions = res.data || []
            }
          })
        }
      })
      this.getSteelMills()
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
      listSalesDeliveryDetail({ deliveryId: this.id }).then(res => {
        console.log(res, '========销售发货详情')
        if (res.code == 200) {
          this.tableData = res.rows || []
        }
      })
    },
    handleExport() {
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
      const option = row.warehouseOptions.find(item => item.warehouseId === val)
      if (option) {
        row.warehouse = option.warehouseName
        row.warehouseDeptId = option.deptId
        row.warehouseDeptName = option.deptName
      }
    },
    handleRecallQuantityChange(row) {
      if (row.deliveryQuantity > row.originDeliveryQuantity) {
        this.$message.warning(`召回件数不能超过原发货件数 ${row.originDeliveryQuantity}`)
        row.deliveryQuantity = row.originDeliveryQuantity
      }
      if (row.pieceWeight) {
        if (row.deliveryQuantity === row.originDeliveryQuantity) {
          row.deliveryWeight = row.originDeliveryWeight
        } else {
          row.deliveryWeight = parseFloat((row.deliveryQuantity * row.pieceWeight).toFixed(3))
        }
      }
    },
    handleRecallWeightChange(row) {
      if (row.deliveryWeight > row.originDeliveryWeight) {
        this.$message.warning(`召回重量不能超过原发货重量 ${row.originDeliveryWeight}`)
        row.deliveryWeight = row.originDeliveryWeight
      }
    }
  }
}

</script>
<style scoped>
.font-label {
  font-size: 14px;
}
</style>
