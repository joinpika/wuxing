<template>
  <div class="container">
    <!-- 提货说明部分 -->
    <el-card class="form-card">
      <div class="form-section-title">提货明细</div>
      <div class="form-row">
        <el-form ref="deliveryFormRef" :model="deliveryInfo" :inline="true" :rules="rules" :label-width="labelWidth">
          <el-form-item label="提货时间" prop="pickupDate">
            <el-date-picker
              v-model="deliveryInfo.pickupDate"
              type="date"
              placeholder="请选择日期"
              class="form-input"
            />
          </el-form-item>
          <el-form-item label="预计到货时间" prop="estimatedArrivalDate">
            <el-date-picker
              v-model="deliveryInfo.estimatedArrivalDate"
              type="date"
              placeholder="请选择日期"
              class="form-input"
            />
          </el-form-item>
          <el-form-item label="收货地址" prop="receiverAddress">
            <el-input v-model="deliveryInfo.receiverAddress" placeholder="请输入" class="form-input" />
          </el-form-item>
          <el-form-item label="联系人" prop="receiverContact">
            <el-input v-model="deliveryInfo.receiverContact" placeholder="请输入" class="form-input" />
          </el-form-item>
          <el-form-item label="联系电话" prop="receiverPhone">
            <el-input v-model="deliveryInfo.receiverPhone" placeholder="请输入" class="form-input" />
          </el-form-item>
          <el-form-item label="提货单位" prop="pickupCompanyId">
            <el-select v-model="deliveryInfo.pickupCompanyId" placeholder="请选择" class="form-input" clearable>
              <el-option
                v-for="item in companyOptions"
                :key="item.deptId"
                :label="item.deptName"
                :value="item.deptId"
              />
            </el-select>
          </el-form-item>
        </el-form>
      </div>
    </el-card>

    <!-- 车辆信息部分 -->
    <div class="vehicle-section">
      <div v-for="(item, index) in vehicles" :key="item.id" class="vehicle-card">
        <el-card>
          <div class="vehicle-header">
            <div class="vehicle-title">车辆信息{{ index + 1 }}</div>
            <el-button
              type="text"
              size="small"
              class="remove-vehicle-btn"
              @click="removeVehicle(item.id)"
            >删除</el-button>
          </div>
          <el-input v-model="item.carInfo" class="mb-10" placeholder="请输入" style="width: 500px;">
            <template slot="prepend">车辆信息</template>
          </el-input>
          <el-table :data="item.productsData" :header-cell-style="{ background: '#f5f7fa' }">
            <el-table-column type="index" label="序号" width="60" />
            <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
            <el-table-column prop="material" label="库存材质" align="center" />
            <el-table-column prop="contractMaterial" label="合同材质" align="center" />
            <el-table-column prop="specification" label="规格" align="center" />
            <el-table-column prop="length" label="米数" align="center" />
            <el-table-column prop="steelMillName" label="钢厂" :show-overflow-tooltip="true" align="center" />
            <el-table-column prop="warehouse" label="仓库" :show-overflow-tooltip="true" align="center" />
            <el-table-column prop="deliveryWeight" label="发货重量/T" align="center" width="150" :show-overflow-tooltip="true" />
            <!-- <el-table-column prop="pickedWeight" label="已提单重量/T" align="center" width="150" :show-overflow-tooltip="true"/> -->
            <!-- <el-table-column prop="unPickupWeight" label="未提单重量/T" align="center" width="150" :show-overflow-tooltip="true"/> -->
            <el-table-column prop="pickQuantity" label="提单件数" align="center" />
            <el-table-column prop="pickupWeight" label="提单重量" align="center" />
            <el-table-column prop="pieceWeight" label="件重吨/件" align="center" />
            <el-table-column label="操作" width="80" fixed="right" align="center">
              <template slot-scope="scope">
                <el-button
                  type="text"
                  size="small"
                  style="color:#f56c6c"
                  @click="removeVehicleProduct(item.id, scope.row.id)"
                >删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </div>
    </div>

    <!-- 未提货明细部分 -->
    <el-card class="unloaded-products-card">
      <div class="form-section-title">未提货明细</div>
      <div class="filter-section">
        <el-form :inline="true" :model="filterForm" class="filter-form" :label-width="labelWidth">
          <!-- <el-form-item label="品种">
            <el-select v-model="filterForm.productType" placeholder="请选择" class="form-input" clearable filterable>
              <el-option v-for="item in productTypeList" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item> -->
          <el-form-item label="材质">
            <el-select v-model="filterForm.material" placeholder="请选择" class="form-input" clearable filterable>
              <el-option v-for="item in materialList" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="规格">
            <el-select v-model="filterForm.specification" placeholder="请选择" class="form-input" clearable filterable>
              <el-option v-for="item in guigeList" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="钢厂">
            <el-select v-model="filterForm.steelMillId" placeholder="请选择" class="form-input" clearable filterable>
              <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="仓库">
            <el-select v-model="filterForm.warehouseId" placeholder="请选择" class="form-input" clearable filterable>
              <el-option v-for="item in warehouseIdList" :key="item.id" :label="item.warehouseName" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item label=" ">
            <el-button type="primary" icon="el-icon-search" @click="getUnloaded">搜索</el-button>
            <el-button icon="el-icon-refresh" @click="resetFilter">重置</el-button>
          </el-form-item>
        </el-form>
        <el-button type="primary" icon="el-icon-plus" @click="addVehicle">加入提货</el-button>
      </div>
      <el-table
        ref="unloadedTable"
        style="margin-bottom:100px"
        :data="unloadedProducts"
        :header-cell-style="{ background: '#f5f7fa' }"
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
      >
        <el-table-column type="selection" width="55" />
        <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
        <el-table-column prop="material" label="库存材质" align="center" />
        <el-table-column prop="contractMaterial" label="合同材质" align="center" />
        <el-table-column prop="specification" label="规格" align="center" />
        <el-table-column prop="length" label="米数" align="center" />
        <el-table-column prop="steelMillName" label="钢厂" :show-overflow-tooltip="true" align="center" />
        <el-table-column prop="warehouse" label="仓库" :show-overflow-tooltip="true" align="center" />
        <el-table-column prop="deliveryQuantity" label="发货件数" :show-overflow-tooltip="true" align="center" />
        <el-table-column prop="deliveryWeight" label="发货重量/T" align="center" width="130" :show-overflow-tooltip="true" />
        <el-table-column prop="pickedQuantity" label="已提单件数" :show-overflow-tooltip="true" align="center" width="120"/>
        <el-table-column prop="pickedWeight" label="已提单重量/T" align="center" width="130" :show-overflow-tooltip="true" />
        <el-table-column  label="未提单件数" align="center" width="130" :show-overflow-tooltip="true">
          <template slot-scope="scope">
            {{ (scope.row.deliveryQuantity || 0) - (scope.row.pickedQuantity || 0) }}
          </template>
        </el-table-column>
        <el-table-column prop="unPickupWeight" label="未提单重量/T" align="center" width="130" :show-overflow-tooltip="true">
          <template slot-scope="scope">
            {{ scope.row.deliveryWeight - scope.row.pickedWeight }}
          </template>
        </el-table-column>
        <el-table-column prop="pickQuantity" label="提单件数" align="center" width="150" :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-input v-model="scope.row.pickQuantity" size="small" @input="onPickQuantityInput(scope.row)" />
          </template>
        </el-table-column>
        <el-table-column prop="pickupWeight" label="提单重量" align="center" width="150" :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-input v-model="scope.row.pickupWeight" size="small" @input="onPickupWeightInput(scope.row)" />
          </template>
        </el-table-column>
        <el-table-column label="件重吨/件" prop="pieceWeight" align="center" fixed="right" width="150" :show-overflow-tooltip="true">
          <template slot-scope="scope">
            {{ Number(scope.row.pieceWeight).toFixed(3) }}
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <div class="form-submit">
      <el-button class="mb-10 mr-10 form-btn" @click="back">返回</el-button>
      <el-button type="primary" class="mb-10" @click="confirmGenerate">确认生成提货单</el-button>
    </div>
  </div>
</template>

<script>
import { listUnPickupDetail } from '@/api/bus/salesPick'
import { getSalesDelivery } from '@/api/bus/salesDelivery.js'
import { listProductType, listProductSpec, listProductMaterial } from '@/api/bus/product.js'
import { listSteelMillAll, listOurCompanyAll } from '@/api/bus/index.js'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { addSalesPickup } from '@/api/bus/salesPickup.js'
export default {
  data() {
    return {
      labelWidth: '120px',
      queryPickNo: this.$route.query.deliveryNo || '',
      queryPickId: this.$route.query.id ? Number(this.$route.query.id) : null,
      queryCustomerId: this.$route.query.customerId ? Number(this.$route.query.customerId) : null,
      productTypeList: [],
      guigeList: [],
      steelMillOptions: [],
      materialList: [],
      warehouseIdList: [],
      selectingList: [],
      deliveryInfo: {
        pickupDate: '',
        estimatedArrivalDate: '',
        receiverAddress: '',
        receiverContact: '',
        receiverPhone: '',
        pickupCompanyId: null
      },
      companyOptions: [],
      pickupCompanyOptions: [
        { id: 1, supplierName: '钢厂1' },
        { id: 2, supplierName: '钢厂2' },
        { id: 3, supplierName: '钢厂3' }
      ],
      rules: {
        pickupDate: [{ required: true, message: '请选择提货时间', trigger: 'blur' }],
        estimatedArrivalDate: [{ required: true, message: '请选择预计到货时间', trigger: 'blur' }],
        receiverAddress: [{ required: true, message: '请输入接收地址', trigger: 'blur' }],
        receiverContact: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
        receiverPhone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
        pickupCompanyId: [{ required: true, message: '请输入提货单位', trigger: 'blur' }]
      },
      vehicles: [],
      filterForm: {
        productName: '',
        brand: '',
        spec: '',
        steelMill: '',
        warehouse: ''
      },
      unloadedProducts: [],
      _processingPickupWeight: false
    }
  },
  created() {
    this.getUnloaded()
    this.getlistProductType()
    this.getlistProductSpec()
    this.getMill()
    this.getWarehouse()
    this.getQuality()
    this.getCompanyList()
    if (this.queryPickId) {
      getSalesDelivery(this.queryPickId).then(res => {
        if (res.code === 200 && res.data) {
          this.deliveryInfo.receiverAddress = res.data.receiverAddress
        }
      })
    }
  },
  methods: {
    handleRowClick(row, column, cell, event) {
      this.$refs.unloadedTable.toggleRowSelection(row)
    },

    onPickQuantityInput(row) {
      // 防止递归调用
      if (this._processingPickupWeight) return

      const q = Number(row.pickQuantity) || 0 // 提单件数
      const pw = Number(row.pieceWeight) || 0 // 件重吨/件
      let weight = Number((q * pw).toFixed(3))
      const un = Number(row.deliveryWeight) - Number(row.pickedWeight) // 发货重量-已提单重量
      const maxWeight = Number((isNaN(un) ? 0 : un).toFixed(3))

      if (weight > maxWeight) {
        this.$message({
          message: '输入的件数错误，超过未提货重量！',
          type: 'warning'
        })
        weight = maxWeight
      }
      if (weight < 0) weight = 0

      // 设置标志防止递归
      this._processingPickupWeight = true

      // 直接设置重量
      this.$set(row, 'pickupWeight', weight)

      // 清除标志
      this.$nextTick(() => {
        this._processingPickupWeight = false
      })
    },
    onPickupWeightInput(row) {
      // 防止递归调用
      if (this._processingPickupWeight) return

      const weight = Number(row.pickupWeight) || 0
      const un = Number(row.deliveryWeight) - Number(row.pickedWeight)
      const maxWeight = Number((isNaN(un) ? 0 : un).toFixed(3))

      let hasError = false

      // 检查是否超出限制
      if (weight > maxWeight) {
        this.$message({
          message: '输入的重量错误，超过未提货重量！',
          type: 'warning'
        })
        hasError = true
      }

      if (weight < 0) {
        this.$message({
          message: '输入的重量不能为负数！',
          type: 'warning'
        })
        hasError = true
      }

      // 如果有错误，不更新值
      if (hasError) return

      // 更新重量值（保留3位小数）
      this.$set(row, 'pickupWeight', Number(weight.toFixed(3)))
    },
    getCompanyList() {
      listOurCompanyAll().then(res => {
        console.log(res, '========所有本方公司')
        if (res.code === 200) {
          this.companyOptions = res.data
        }
      })
    },
    getUnloaded() {
      listUnPickupDetail({ deliveryId: this.queryPickId, ...this.filterForm }).then(res => {
        console.log(res, '=======查询未提货明细结果')
        if (res.code === 200) {
          this.unloadedProducts = res.rows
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
      listWarehouseAll({ warehouseType: 1, categoryType: 1 }).then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.warehouseIdList = res.rows
        }
      })
    },
    getQuality() {
      listProductMaterial().then(res => {
        console.log(res, '======res材质')
        if (res.code === 200) {
          this.materialList = res.rows || []
        }
      })
    },
    // 移除车辆
    removeVehicle(vehicleId) {
      this.$confirm('确定要删除该车辆信息吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const index = this.vehicles.findIndex(v => v.id === vehicleId)
        if (index !== -1) {
          const vehicle = this.vehicles[index]

          // 恢复未提货明细中的已提单重量和未提单重量以及已提单件数
          vehicle.productsData.forEach(product => {
            const unloadedProduct = this.unloadedProducts.find(u => u.id === product.id)
            if (unloadedProduct) {
              const pickupWeight = Number(product.pickupWeight) || 0
              const pickQuantity = Number(product.pickQuantity) || 0
              
              // 恢复已提单重量和已提单件数（减去该车辆中的提单重量/件数）
              unloadedProduct.pickedWeight = (Number(unloadedProduct.pickedWeight) || 0) - pickupWeight
              unloadedProduct.pickedQuantity = (Number(unloadedProduct.pickedQuantity) || 0) - pickQuantity
              
              // 重新计算未提单重量 (未提单件数靠模板自动计算)
              unloadedProduct.unPickupWeight = (Number(unloadedProduct.deliveryWeight) || 0) - unloadedProduct.pickedWeight
            }
          })

          this.vehicles.splice(index, 1)
          this.$message.success('车辆信息删除成功')
        }
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },

    // 移除车辆中的产品
    removeVehicleProduct(vehicleId, productId) {
      this.$confirm('确定要删除该产品吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const vehicle = this.vehicles.find(v => v.id === vehicleId)
        if (vehicle) {
          const index = vehicle.productsData.findIndex(p => p.id === productId)
          if (index !== -1) {
            const product = vehicle.productsData[index]

            // 恢复未提货明细中的已提单重量和未提单重量以及已提单件数
            const unloadedProduct = this.unloadedProducts.find(u => u.id === product.id)
            if (unloadedProduct) {
              const pickupWeight = Number(product.pickupWeight) || 0
              const pickQuantity = Number(product.pickQuantity) || 0
              
              // 恢复已提单重量和已提单件数（减去该产品在车辆中的提单重量/件数）
              unloadedProduct.pickedWeight = (Number(unloadedProduct.pickedWeight) || 0) - pickupWeight
              unloadedProduct.pickedQuantity = (Number(unloadedProduct.pickedQuantity) || 0) - pickQuantity
              
              // 重新计算未提单重量
              unloadedProduct.unPickupWeight = (Number(unloadedProduct.deliveryWeight) || 0) - unloadedProduct.pickedWeight
            }

            vehicle.productsData.splice(index, 1)
            this.$message.success('产品删除成功')
          }
        }
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },

    // 添加车辆
    addVehicle() {
      if (!this.selectingList.length) {
        this.$message({
          type: 'warning',
          message: '请选择未提货明细数据！'
        })
        return
      }

      // 校验选中数据的提单件数和提单重量
      let hasValidationError = false
      const errorMessages = []

      this.selectingList.forEach((item, index) => {
        const pickQuantity = Number(item.pickQuantity) || 0
        const pickupWeight = Number(item.pickupWeight) || 0
        const pieceWeight = Number(item.pieceWeight) || 0
        const unPickupWeight = Number(item.deliveryWeight) - Number(item.pickedWeight)

        // 校验提单件数
        if (pickQuantity <= 0) {
          hasValidationError = true
          errorMessages.push(`❌ 第${index + 1}行：提单件数必须大于0（当前值：${pickQuantity}）`)
        }

        // 校验提单重量
        if (pickupWeight <= 0) {
          hasValidationError = true
          errorMessages.push(`❌ 第${index + 1}行：提单重量必须大于0（当前值：${pickupWeight}T）`)
        }

        // 校验提单重量是否超过未提货重量
        if (pickupWeight > unPickupWeight) {
          hasValidationError = true
          errorMessages.push(`❌ 第${index + 1}行：提单重量超出限制\n   当前重量：${pickupWeight}T\n   未提货重量：${unPickupWeight.toFixed(3)}T\n   超出：${(pickupWeight - unPickupWeight).toFixed(3)}T`)
        }

        // 校验计算一致性（件数×件重应该等于重量）
        const calculatedWeight = Number((pickQuantity * pieceWeight).toFixed(3))
        if (Math.abs(calculatedWeight - pickupWeight) > 0.001) {
          // 允许一定误差范围内的差异
          console.warn(`第${index + 1}行：计算重量(${calculatedWeight}T)与输入重量(${pickupWeight}T)存在差异`)
        }
      })

      // 如果有校验错误，显示错误信息并阻止加入
      if (hasValidationError) {
        const errorMessage = '以下数据存在问题，请修改后重新加入：\n\n' + errorMessages.join('\n')
        this.$alert(errorMessage, '数据校验失败', {
          confirmButtonText: '我知道了',
          type: 'error',
          dangerouslyUseHTMLString: false,
          closeOnClickModal: false,
          closeOnPressEscape: false,
          center: true
        })
        return
      }

      console.log(this.selectingList, '=======this.selectingList')
      this.vehicles.push({
        carInfo: '',
        productsData: this.selectingList.map(item => ({
          ...item,
          unPickupWeight: item.deliveryWeight - item.pickedWeight - item.pickupWeight
        }))
      })

      // 更新原始数据中的已提单重量、已提单件数并重新计算未提单重量
      this.selectingList.forEach(item => {
        // 更新已提单重量和已提单件数
        const newPickedWeight = (Number(item.pickedWeight) || 0) + (Number(item.pickupWeight) || 0)
        const newPickedQuantity = (Number(item.pickedQuantity) || 0) + (Number(item.pickQuantity) || 0)
        
        item.pickedWeight = newPickedWeight
        item.pickedQuantity = newPickedQuantity

        // 重新计算未提单重量
        item.unPickupWeight = (Number(item.deliveryWeight) || 0) - newPickedWeight

        // 清空输入框
        item.pickQuantity = ''
        item.pickupWeight = ''
      })

      // 清空选择状态
      this.selectingList = []
      // 清空表格的选择状态
      this.$refs.unloadedTable && this.$refs.unloadedTable.clearSelection()

      this.$message.success('车辆添加成功，已将选中的产品添加到新车辆中！')
    },

    // 处理产品选择
    handleSelectionChange(selection) {
      this.selectingList = selection
    },

    // 重置筛选条件
    resetFilter() {
      this.filterForm = {
        productType: null,
        material: null,
        specification: null,
        steelMillId: null,
        warehouseId: null
      }
      this.getUnloaded()
    },

    // 确认生成提货单
    confirmGenerate() {
      this.$refs.deliveryFormRef.validate(valid => {
        if (valid) {
          if (this.vehicles.length === 0) {
            this.$message({
              type: 'warning',
              message: '请至少添加一个车辆信息！'
            })
            return
          }

          for (let i = 0; i < this.vehicles.length; i++) {
            if (!this.vehicles[i].carInfo || this.vehicles[i].carInfo.trim() === '') {
              this.$message({
                type: 'warning',
                message: `请输入第${i + 1}个车辆的车辆信息！`
              })
              return
            }
          }

          const params = {
            pickup: {
              deliveryId: this.queryPickId,
              deliveryNo: this.queryPickNo,
              customerId: this.queryCustomerId,
              pickupDate: this.deliveryInfo.pickupDate,
              estimatedArrivalDate: this.deliveryInfo.estimatedArrivalDate,
              receiverAddress: this.deliveryInfo.receiverAddress,
              receiverContact: this.deliveryInfo.receiverContact,
              receiverPhone: this.deliveryInfo.receiverPhone,
              pickupCompanyId: this.deliveryInfo.pickupCompanyId
            },
            details: []
          }
          this.vehicles.map(item => {
            item.productsData.map(i => {
              i.carInfo = item.carInfo || ''
            })
          })
          console.log(this.vehicles, '===== this.vehicles this.vehicles')
          this.vehicles.map(item => {
            item.productsData.map(item => {
              params.details.push({
                deliveryDetailId: item.id,
                carInfo: item.carInfo,
                productId: item.productId,
                inventoryMaterial: item.material,
                contractMaterial: item.contractMaterial,
                specification: item.specification,
                steelMillId: item.steelMillId,
                warehouseId: item.warehouseId,
                warehouseDeptId: item.warehouseDeptId,
                pickupQuantity: item.pickQuantity || 2,
                pickupWeight: item.pickupWeight || 2
              })
            })
          })
          console.log(params, '======确认提货参数')
          addSalesPickup(params).then(res => {
            if (res.code == 200) {
              this.$message('提货成功!')
              this.$router.push({
                path: '/salesManagement/shipped',
                query: {
                  type: 'second',
                  id: this.queryPickId,
                  deliveryNo: this.queryPickNo,
                  customerId: this.queryCustomerId,
                  pickBy: 0,
                  refresh: new Date().getTime()
                }
              })
              this.$store.dispatch('tagsView/delView', this.$route)
            }
          })
        }
      })
    },

    // 返回
    back() {
      this.$confirm('确定要返回吗？未保存的更改将丢失。', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 这里可以添加返回逻辑
        console.log('返回')
        this.$message.info('已返回')
        this.$router.go(-1)
      }).catch(() => {
        this.$message.info('继续编辑')
      })
    }
  }
}
</script>

<style scoped>
.form-input {
  width: 220px;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h2 {
  color: #303133;
  margin: 0;
}

.form-card,
.vehicle-card,
.unloaded-products-card {
  margin-bottom: 20px;
}

.form-section-title {
  font-size: 16px;
  font-weight: bold;
  color: #303133;
  margin-bottom: 20px;
}

.form-row {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 20px;
  align-items: center;
}

.vehicle-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.vehicle-title {
  font-size: 16px;
  font-weight: bold;
  color: #303133;
}

.remove-vehicle-btn {
  margin-right: 10px;
  color: #f56c6c;
  cursor: pointer;
}

.filter-section {
  margin-bottom: 20px;
}

.filter-form {
  flex: 1;
  min-width: 500px;
}

.action-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
  gap: 10px;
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

  .filter-form {
    width: 100%;
    min-width: auto;
  }

  .action-footer {
    justify-content: center;
  }
}

/* 必填项样式 */
.el-form-item.is-required:not(.is-no-asterisk)>.el-form-item__label:before {
  content: "*";
  color: #f56c6c;
  margin-right: 4px;
}

/* 红色文字样式 */
.red-text {
  color: #f56c6c;
}
</style>
