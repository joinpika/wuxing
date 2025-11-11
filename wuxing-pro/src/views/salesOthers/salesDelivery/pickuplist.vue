<template>
  <div class="container">
    <!-- 提货说明部分 -->
    <el-card class="form-card">
      <div class="form-section-title">提货说明</div>
      <div class="form-row">
        <el-form :model="deliveryInfo" :inline="true" ref="deliveryForm" :rules="rules" :label-width="labelWidth">
          <el-form-item label="发货时间" label-width="100px" required>
            <el-date-picker v-model="deliveryInfo.deliveryDate" type="date" placeholder="请选择日期"
              class="form-input"></el-date-picker>
          </el-form-item>
          <el-form-item label="预计到货时间" label-width="120px">
            <el-date-picker v-model="deliveryInfo.expectedArrivalDate" type="date" placeholder="请选择日期"
              class="form-input"></el-date-picker>
          </el-form-item>
          <el-form-item label="收货地址" label-width="100px" required>
            <el-input v-model="deliveryInfo.receiverAddress" placeholder="请输入" class="form-input"></el-input>
          </el-form-item>
          <el-form-item label="联系人" label-width="100px" required>
            <el-input v-model="deliveryInfo.contactPerson" placeholder="请输入" class="form-input"></el-input>
          </el-form-item>
          <el-form-item label="联系电话" label-width="100px" required>
            <el-input v-model="deliveryInfo.contactPhone" placeholder="请输入" class="form-input"></el-input>
          </el-form-item>
          <el-form-item label="提货单位" label-width="100px" required>
            <el-input v-model="deliveryInfo.pickupUnit" placeholder="请输入" class="form-input"></el-input>
          </el-form-item>
        </el-form>
      </div>
    </el-card>

    <!-- 车辆信息部分 -->
    <div class="vehicle-section">
      <div v-for="(vehicle, index) in vehicles" :key="vehicle.id" class="vehicle-card">
        <el-card>
          <div class="vehicle-header">
            <div class="vehicle-title">车辆信息{{ index + 1 }}</div>
            <el-button type="text" size="small" @click="removeVehicle(vehicle.id)"
              class="remove-vehicle-btn">删除</el-button>
          </div>
          <el-input class="mb-10" v-model="vehicleInfo" placeholder="请输入" style="width: 500px;">
            <template slot="prepend">车辆信息</template>
          </el-input>
          <el-table :data="vehicle.productsData" stripe border>
            <el-table-column type="index" label="序号" width="60" />
            <el-table-column type="selection" width="55" />
            <el-table-column prop="productType" label="品种" width="100" />
            <el-table-column prop="material" label="库存材质" width="120" />
            <el-table-column prop="contractMaterial" label="合同材质" width="120" />
            <el-table-column prop="specification" label="规格" width="100" />
            <el-table-column prop="" label="米数" width="100" />
            <el-table-column prop="steelMillName" label="钢厂" width="80" />
            <el-table-column prop="warehouse" label="仓库" width="80" />
            <el-table-column prop="deliveryWeight" label="发货重量/T" width="100" />
            <el-table-column prop="pickedWeight" label="已提单重量/T" width="120" />
            <el-table-column prop="unPickupWeight" label="未提单重量/T" width="120" />
            <el-table-column prop="pickQuantity" label="提单件数" width="100" />
            <el-table-column label="件重吨/件" pro="pieceWeight" width="100" />
            <el-table-column prop="pickupWeight" label="提单重量" width="100" fixed="right" />
            <el-table-column label="操作" width="80">
              <template slot-scope="scope">
                <el-button type="danger" size="small"
                  @click="removeVehicleProduct(vehicle.id, scope.row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </div>
    </div>

    <!-- 未提货明细部分 -->
    <el-card class="unloaded-products-card">
      <div class="filter-section">
        <el-form :inline="true" :model="filterForm" class="filter-form" :label-width="labelWidth">
          <el-form-item label="品种">
            <el-select v-model="filterForm.productType" placeholder="请选择" class="form-input">
              <el-option v-for="item in productTypeList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="材质">
            <el-select v-model="filterForm.material" placeholder="请选择" class="form-input">
              <el-option v-for="item in materialList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="规格">
            <el-select v-model="filterForm.specification" placeholder="请选择" class="form-input">
              <el-option v-for="item in guigeList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="钢厂">
            <el-select v-model="filterForm.steelMillId" placeholder="请选择" class="form-input">
              <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="仓库">
            <el-select v-model="filterForm.warehouseId" placeholder="请选择" class="form-input">
              <el-option v-for="item in warehouseIdList" :key="item.id" :label="item.warehouseName" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item label=" ">
            <el-button type="primary" @click="search">搜索</el-button>
            <el-button @click="resetFilter">重置</el-button>
          </el-form-item>
        </el-form>
        <el-button type="primary" icon="el-icon-plus" @click="addVehicle">加入提货</el-button>
      </div>
      <el-table :data="unloadedProducts" @selection-change="handleSelectionChange"
        :header-cell-style="{ background: '#f5f7fa' }">
        <el-table-column type="selection" width="55"></el-table-column>
        <el-table-column prop="productType" label="品种" width="100"></el-table-column>
        <el-table-column prop="material" label="库存材质" width="120"></el-table-column>
        <el-table-column prop="contractMaterial" label="合同材质" width="120"></el-table-column>
        <el-table-column prop="specification" label="规格" width="100"></el-table-column>
        <el-table-column prop="" label="米数" width="100"></el-table-column>
        <el-table-column prop="steelMillName" label="钢厂" width="80"></el-table-column>
        <el-table-column prop="warehouse" label="仓库" width="80"></el-table-column>
        <el-table-column prop="deliveryWeight" label="发货重量/T" width="100"></el-table-column>
        <el-table-column prop="pickedWeight" label="已提单重量/T" width="120"></el-table-column>
        <el-table-column prop="unPickupWeight" label="未提单重量/T" width="120">
          <template slot-scope="scope">
            {{ scope.row.deliveryWeight - scope.row.pickedWeight }}
          </template>
        </el-table-column>
        <el-table-column prop="pickQuantity" label="提单件数" width="100">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.pickQuantity" size="small"></el-input>
          </template>
        </el-table-column>
        <el-table-column label="件重吨/件" pro="pieceWeight" width="100">
          <template slot-scope="scope">
            {{ Number(scope.row.pieceWeight).toFixed(3) }}
          </template>
        </el-table-column>
        <el-table-column prop="pickupWeight" label="提单重量" width="100" fixed="right">
          <template slot-scope="scope">
            {{ Number(scope.row.pickQuantity * scope.row.pieceWeight).toFixed(3) }}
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
import { listProductType, listProductSpec, listProductMaterial } from '@/api/bus/product.js'
import { listSteelMillAll } from '@/api/bus/index.js'
import { listWarehouse } from '@/api/bus/warehouse.js'
export default {
  data() {
    return {
      labelWidth: '120px',
      queryPickId: this.$route.query.id ? Number(this.$route.query.id) : null,
      productTypeList: [],
      guigeList: [],
      steelMillOptions: [],
      materialList: [],
      warehouseIdList: [],
      selectingList: [],

      deliveryInfo: {
        deliveryDate: '2025-07-28',
        expectedArrivalDate: '',
        receiverAddress: '',
        contactPerson: '',
        contactPhone: '',
        pickupUnit: ''
      },
      rules: {
        // deliveryDate: [{ required: true, message: '请选择发货时间', trigger: 'blur' }],
        // expectedArrivalDate: [{ required: true, message: '请选择预期到车时间', trigger: 'blur' }],
        // receiverAddress: [{ required: true, message: '请输入接收地址', trigger: 'blur' }],
        // contactPerson: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
        // contactPhone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
        // pickupUnit: [{ required: true, message: '请输入提货单位', trigger: 'blur' }],
      },
      vehicles: [],
      vehicleInfo: '',
      filterForm: {
        productName: '',
        brand: '',
        spec: '',
        steelMill: '',
        warehouse: ''
      },
      unloadedProducts: [],
    }
  },
  created() {
    this.getUnloaded()
    this.getlistProductType()
    this.getlistProductSpec()
    this.getMill()
    this.getWarehouse()
    this.getQuality()

  },
  methods: {
    getUnloaded() {
      listUnPickupDetail({ deliveryId: this.queryPickId }).then(res => {
        console.log(res, '=======查询未提货明细结果')
        if (res.code == 200) {
          this.unloadedProducts = res.rows
        }
      })
    },
    // 获取产品品种
    getlistProductType() {
      listProductType().then(res => {
        console.log('res :>> =====品种', res)
        if (res.code === 200) {
          this.productTypeList = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 获取产品规格
    getlistProductSpec() {
      listProductSpec().then(res => {
        console.log(res, '======res规格')
        if (res.code === 200) {
          this.guigeList = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    getMill() {
      listSteelMillAll().then(res => {
        console.log(res, '======res钢厂')
        if (res.code == 200) {
          this.steelMillOptions = res.rows
        }
      })
    },
    getWarehouse() {
      listWarehouse().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.warehouseIdList = res.rows
        }
      })
    },
    getQuality() {
      listProductMaterial().then(res => {
        console.log(res, '======res材质')
        if (res.code === 200) {
          this.materialList = res.data.map(item => ({
            label: item,
            value: item
          }))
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
        const index = this.vehicles.findIndex(v => v.id === vehicleId);
        if (index !== -1) {
          this.vehicles.splice(index, 1);
          this.$message.success('车辆信息删除成功');
        }
      }).catch(() => {
        this.$message.info('已取消删除');
      });
    },

    // 移除车辆中的产品
    removeVehicleProduct(vehicleId, productId) {
      this.$confirm('确定要删除该产品吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const vehicle = this.vehicles.find(v => v.id === vehicleId);
        if (vehicle) {
          const index = vehicle.products.findIndex(p => p.id === productId);
          if (index !== -1) {
            vehicle.products.splice(index, 1);
            this.$message.success('产品删除成功');
          }
        }
      }).catch(() => {
        this.$message.info('已取消删除');
      });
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

    },

    // 处理产品选择
    handleSelectionChange(selection) {
      this.selectingList = selection;
    },

    // 搜索
    search() {
      // 这里可以添加搜索逻辑
      console.log('搜索条件:', this.filterForm);
      this.$message.info('搜索功能已触发');
    },

    // 重置筛选条件
    resetFilter() {
      this.filterForm = {
        productName: '',
        brand: '',
        spec: '',
        steelMill: '',
        warehouse: ''
      };
    },

    // 确认生成提货单
    confirmGenerate() {
      this.$confirm('确定要生成提货单吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'success'
      }).then(() => {
        // 这里可以添加生成提货单的逻辑
        console.log('生成提货单');
        this.$message.success('提货单生成成功');
      }).catch(() => {
        this.$message.info('已取消生成');
      });
    },

    // 返回
    back() {
      this.$confirm('确定要返回吗？未保存的更改将丢失。', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 这里可以添加返回逻辑
        console.log('返回');
        this.$message.info('已返回');
      }).catch(() => {
        this.$message.info('继续编辑');
      });
    }
  }
}
</script>

<style scoped>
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