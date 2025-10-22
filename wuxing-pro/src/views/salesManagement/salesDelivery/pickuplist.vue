<template>
  <div class="delivery-order-container">
    <div class="page-header">
      <h2>提货单管理</h2>
    </div>

    <!-- 提货说明部分 -->
    <el-card class="form-card">
      <div class="form-section-title">提货说明</div>
      <div class="form-row">
        <el-form-item label="发货时间" label-width="100px" required>
          <el-date-picker
            v-model="deliveryInfo.deliveryDate"
            type="date"
            placeholder="请选择日期"
            style="width: 200px;"
          ></el-date-picker>
        </el-form-item>
        
        <el-form-item label="预计到货时间" label-width="120px">
          <el-date-picker
            v-model="deliveryInfo.expectedArrivalDate"
            type="date"
            placeholder="请选择日期"
            style="width: 200px;"
          ></el-date-picker>
        </el-form-item>
        
        <el-form-item label="收货地址" label-width="100px" required>
          <el-input 
            v-model="deliveryInfo.receiverAddress" 
            placeholder="请输入"
            style="width: 300px;"
          ></el-input>
        </el-form-item>
      </div>
      
      <div class="form-row">
        <el-form-item label="联系人" label-width="100px" required>
          <el-input 
            v-model="deliveryInfo.contactPerson" 
            placeholder="请输入"
            style="width: 200px;"
          ></el-input>
        </el-form-item>
        
        <el-form-item label="联系电话" label-width="100px" required>
          <el-input 
            v-model="deliveryInfo.contactPhone" 
            placeholder="请输入"
            style="width: 200px;"
          ></el-input>
        </el-form-item>
        
        <el-form-item label="提货单位" label-width="100px" required>
          <el-input 
            v-model="deliveryInfo.pickupUnit" 
            placeholder="提货单位是否本公司???支持修改"
            style="width: 300px;"
          ></el-input>
        </el-form-item>
      </div>
    </el-card>

    <!-- 车辆信息部分 -->
    <div class="vehicle-section">
      <div v-for="(vehicle, index) in vehicles" :key="vehicle.id" class="vehicle-card">
        <el-card>
          <div class="vehicle-header">
            <div class="vehicle-title">车辆信息{{ index + 1 }}</div>
            <el-button 
              type="danger" 
              size="small" 
              @click="removeVehicle(vehicle.id)"
              class="remove-vehicle-btn"
            >删除</el-button>
          </div>
          
          <el-form-item label="车辆信息" label-width="80px">
            <el-input 
              v-model="vehicle.vehicleInfo" 
              placeholder="请输入"
              style="width: 400px;"
            ></el-input>
          </el-form-item>
          
          <el-table :data="vehicle.products" stripe border>
            <el-table-column type="index" label="序号" width="60"></el-table-column>
            <el-table-column prop="productName" label="产品名称" width="100"></el-table-column>
            <el-table-column prop="stockBrand" label="库存品牌" width="120"></el-table-column>
            <el-table-column prop="contractBrand" label="合同品牌" width="120"></el-table-column>
            <el-table-column prop="spec" label="规格" width="100"></el-table-column>
            <el-table-column prop="steelMill" label="钢厂" width="80"></el-table-column>
            <el-table-column prop="warehouse" label="仓库" width="80"></el-table-column>
            <el-table-column prop="deliveryWeight" label="发货重量/T" width="100"></el-table-column>
            <el-table-column prop="loadedWeight" label="已提货重量/T" width="120"></el-table-column>
            <el-table-column prop="unloadedWeight" label="未提货重量/T" width="120"></el-table-column>
            <el-table-column prop="packageCount" label="提货件数" width="100"></el-table-column>
            <el-table-column prop="orderWeight" label="订单重量" width="100"></el-table-column>
            <el-table-column prop="totalOrderWeight" label="订单总重量/T" width="120"></el-table-column>
            <el-table-column label="操作" width="80">
              <template slot-scope="scope">
                <el-button 
                  type="danger" 
                  size="small" 
                  @click="removeVehicleProduct(vehicle.id, scope.row.id)"
                >删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </div>
    </div>

    <!-- 未提货明细部分 -->
    <el-card class="unloaded-products-card">
      <div class="filter-section">
        <div class="filter-row">
          <el-button type="primary" @click="addVehicle">添加车辆</el-button>
          
          <el-form :inline="true" :model="filterForm" class="filter-form">
            <el-form-item label="产品名称">
              <el-select v-model="filterForm.productName" placeholder="请选择">
                <el-option label="螺纹" value="螺纹"></el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item label="品牌">
              <el-select v-model="filterForm.brand" placeholder="请选择">
                <el-option label="马钢HRB400E/C" value="马钢HRB400E/C"></el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item label="规格">
              <el-select v-model="filterForm.spec" placeholder="请选择">
                <el-option label="φ22*9" value="φ22*9"></el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item label="钢厂">
              <el-select v-model="filterForm.steelMill" placeholder="请选择">
                <el-option label="马钢" value="马钢"></el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item label="仓库">
              <el-select v-model="filterForm.warehouse" placeholder="请选择">
                <el-option label="总仓" value="总仓"></el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item>
              <el-button type="primary" @click="search">搜索</el-button>
              <el-button @click="resetFilter">重置</el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
      
      <el-table 
        :data="unloadedProducts" 
        stripe 
        border
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55"></el-table-column>
        <el-table-column prop="productName" label="产品名称" width="100"></el-table-column>
        <el-table-column prop="stockBrand" label="库存品牌" width="120"></el-table-column>
        <el-table-column prop="contractBrand" label="合同品牌" width="120"></el-table-column>
        <el-table-column prop="spec" label="规格" width="100"></el-table-column>
        <el-table-column prop="steelMill" label="钢厂" width="80"></el-table-column>
        <el-table-column prop="warehouse" label="仓库" width="80"></el-table-column>
        <el-table-column prop="deliveryWeight" label="发货重量/T" width="100"></el-table-column>
        <el-table-column prop="loadedWeight" label="已提货重量/T" width="120"></el-table-column>
        <el-table-column prop="unloadedWeight" label="未提货重量/T" width="120"></el-table-column>
        <el-table-column prop="packageCount" label="提货件数" width="100"></el-table-column>
        <el-table-column prop="orderWeight" label="订单重量" width="100">
          <template slot-scope="scope">
            <el-input 
              v-model.number="scope.row.orderWeight" 
              size="small" 
              style="width: 100px;"
            ></el-input>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="action-footer">
        <el-button @click="back">返回</el-button>
        <el-button type="primary" @click="confirmGenerate">确认生成提货单</el-button>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'DeliveryOrder',
  data() {
    return {
      deliveryInfo: {
        deliveryDate: '2025-07-28',
        expectedArrivalDate: '',
        receiverAddress: '',
        contactPerson: '',
        contactPhone: '',
        pickupUnit: ''
      },
      vehicles: [
        {
          id: 1,
          vehicleInfo: '',
          products: [
            {
              id: 1,
              productName: '螺纹',
              stockBrand: '马钢HRB400E/C',
              contractBrand: '马钢HRB400E/C',
              spec: 'φ22*9',
              steelMill: '马钢',
              warehouse: '总仓',
              deliveryWeight: 0,
              loadedWeight: 183.00,
              unloadedWeight: 20.00,
              packageCount: 12,
              orderWeight: 183.00,
              totalOrderWeight: 183.00
            },
            {
              id: 2,
              productName: '螺纹',
              stockBrand: '马钢HRB400E/C',
              contractBrand: '马钢HRB400E/C',
              spec: 'φ22*9',
              steelMill: '马钢',
              warehouse: '总仓',
              deliveryWeight: 220.00,
              loadedWeight: 320.00,
              unloadedWeight: 20.00,
              packageCount: 12,
              orderWeight: 183.00,
              totalOrderWeight: 320.00
            },
            {
              id: 3,
              productName: '螺纹',
              stockBrand: '马钢HRB400E/C',
              contractBrand: '马钢HRB400E/C',
              spec: 'φ22*9',
              steelMill: '马钢',
              warehouse: '总仓',
              deliveryWeight: 0,
              loadedWeight: 183.00,
              unloadedWeight: 20.00,
              packageCount: 12,
              orderWeight: 183.00,
              totalOrderWeight: 183.00
            }
          ]
        },
        {
          id: 2,
          vehicleInfo: '皖A88888B 张18559292222',
          products: [
            {
              id: 4,
              productName: '螺纹',
              stockBrand: '马钢HRB400E/C',
              contractBrand: '马钢HRB400E/C',
              spec: 'φ22*9',
              steelMill: '马钢',
              warehouse: '总仓',
              deliveryWeight: 0,
              loadedWeight: 183.00,
              unloadedWeight: 20.00,
              packageCount: 12,
              orderWeight: 183.00,
              totalOrderWeight: 183.00
            },
            {
              id: 5,
              productName: '螺纹',
              stockBrand: '马钢HRB400E/C',
              contractBrand: '马钢HRB400E/C',
              spec: 'φ22*9',
              steelMill: '马钢',
              warehouse: '总仓',
              deliveryWeight: 220.00,
              loadedWeight: 320.00,
              unloadedWeight: 20.00,
              packageCount: 12,
              orderWeight: 183.00,
              totalOrderWeight: 320.00
            },
            {
              id: 6,
              productName: '螺纹',
              stockBrand: '马钢HRB400E/C',
              contractBrand: '马钢HRB400E/C',
              spec: 'φ22*9',
              steelMill: '马钢',
              warehouse: '总仓',
              deliveryWeight: 0,
              loadedWeight: 183.00,
              unloadedWeight: 20.00,
              packageCount: 12,
              orderWeight: 183.00,
              totalOrderWeight: 183.00
            }
          ]
        }
      ],
      filterForm: {
        productName: '',
        brand: '',
        spec: '',
        steelMill: '',
        warehouse: ''
      },
      unloadedProducts: [
        {
          id: 1,
          productName: '螺纹',
          stockBrand: '马钢HRB400E/C',
          contractBrand: '马钢HRB400E/C',
          spec: 'φ22*9',
          steelMill: '马钢',
          warehouse: '总仓',
          deliveryWeight: 0,
          loadedWeight: 183.00,
          unloadedWeight: 20.00,
          packageCount: 12,
          orderWeight: 183.00
        },
        {
          id: 2,
          productName: '螺纹',
          stockBrand: '马钢HRB400E/C',
          contractBrand: '马钢HRB400E/C',
          spec: 'φ22*9',
          steelMill: '马钢',
          warehouse: '总仓',
          deliveryWeight: 220.00,
          loadedWeight: 320.00,
          unloadedWeight: 20.00,
          packageCount: 12,
          orderWeight: 100.00
        },
        {
          id: 3,
          productName: '螺纹',
          stockBrand: '马钢HRB400E/C',
          contractBrand: '马钢HRB400E/C',
          spec: 'φ22*9',
          steelMill: '马钢',
          warehouse: '总仓',
          deliveryWeight: 0,
          loadedWeight: 183.00,
          unloadedWeight: 20.00,
          packageCount: 12,
          orderWeight: 183.00
        },
        {
          id: 4,
          productName: '螺纹',
          stockBrand: '马钢HRB400E/C',
          contractBrand: '马钢HRB400E/C',
          spec: 'φ22*9',
          steelMill: '马钢',
          warehouse: '总仓',
          deliveryWeight: 220.00,
          loadedWeight: 320.00,
          unloadedWeight: 20.00,
          packageCount: 12,
          orderWeight: 100.00
        },
        {
          id: 5,
          productName: '螺纹',
          stockBrand: '马钢HRB400E/C',
          contractBrand: '马钢HRB400E/C',
          spec: 'φ22*9',
          steelMill: '马钢',
          warehouse: '总仓',
          deliveryWeight: 220.00,
          loadedWeight: 320.00,
          unloadedWeight: 20.00,
          packageCount: 0,
          orderWeight: 0
        },
        {
          id: 6,
          productName: '螺纹',
          stockBrand: '马钢HRB400E/C',
          contractBrand: '马钢HRB400E/C',
          spec: 'φ22*9',
          steelMill: '马钢',
          warehouse: '总仓',
          deliveryWeight: 220.00,
          loadedWeight: 320.00,
          unloadedWeight: 20.00,
          packageCount: 0,
          orderWeight: 0
        }
      ],
      selectedProducts: []
    }
  },
  methods: {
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
      const newVehicleId = Math.max(...this.vehicles.map(v => v.id), 0) + 1;
      this.vehicles.push({
        id: newVehicleId,
        vehicleInfo: '',
        products: []
      });
    },
    
    // 处理产品选择
    handleSelectionChange(selection) {
      this.selectedProducts = selection;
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
.delivery-order-container {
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

.filter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 15px;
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
  
  .filter-row {
    flex-direction: column;
    align-items: flex-start;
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
.el-form-item.is-required:not(.is-no-asterisk) > .el-form-item__label:before {
  content: "*";
  color: #f56c6c;
  margin-right: 4px;
}

/* 红色文字样式 */
.red-text {
  color: #f56c6c;
}
</style>