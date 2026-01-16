<!-- 销售发货-发货单提货单详情 -->
<template>
  <div class="container">
    <div class="form-function">
      <h4>提货明细</h4>
      <div class="ml-10">
        <el-row class="mb-10">
          <el-col :span="6">
            <span class="font-gray">提货时间：</span>{{ infoData.pickupDate }}
          </el-col>
          <el-col :span="6">
            <span class="font-gray">预计到货时间：</span>{{ infoData.estimatedArrivalDate }}
          </el-col>
          <el-col :span="6">
            <span class="font-gray">收货地址：</span>{{ infoData.receiverAddress }}
          </el-col>
        </el-row>
        <el-row class="mb-10">
          <el-col :span="6">
            <span class="font-gray">联系人：</span>{{ infoData.receiverContact || '--' }}
          </el-col>
          <el-col :span="6">
            <span class="font-gray">联系电话：</span>{{ infoData.receiverPhone || '--' }}
          </el-col>
          <el-col :span="6">
            <span class="font-gray">提货单位：</span>{{ infoData.pickupCompanyName || '--' }}
          </el-col>
        </el-row>
      </div>
    </div>
    <div class="form-function">
      <div v-for="item in carList" :key="item.id" class="mb-10">
        <h4>{{ item.carName }}</h4>
        <el-input v-model="item.carInfo" placeholder="请输入" class="mb-10">
          <template slot="prepend">车辆信息</template>
        </el-input>
        <el-table
          :data="item.tableData"
          show-summary
          style="width: 100%"
          :header-cell-style="{ background: '#f5f7fa' }"
          :summary-method="getOwnSummaries"
        >
          <el-table-column type="index" label="序号" width="50" align="center" />
          <!-- <el-table-column prop="productType" label="产品名称" width="180" align="center" /> -->
          <el-table-column prop="inventoryMaterial" label="库存材质" width="180" align="center" />
          <el-table-column prop="contractMaterial" label="合同材质" width="180" align="center" />
          <el-table-column prop="specification" label="规格" align="center" />
          <el-table-column prop="steelMill" label="钢厂" align="center" width="150" />
          <el-table-column prop="warehouse" label="仓库" width="180" align="center" />
          <el-table-column prop="pickupQuantity" label="提单件数" width="100" align="center" />
          <el-table-column prop="pickupWeight" label="提单件重" width="100" align="center" />
          <el-table-column prop="unit" label="提货重量" width="120" fixed="right" align="center" />
        </el-table>
      </div>
    </div>
    <div class="foot-btn">
      <el-button style="width:120px" @click="onBack">返回</el-button>
    </div>
  </div>
</template>
<script>
import { getSalesPickup } from '@/api/bus/salesPickup.js'
import { listSalesPickupDetail } from '@/api/bus/salesPickupDetail.js'
export default {
  data() {
    return {
      pickupId: Number(this.$route.query.id) || null,
      infoData: {},
      carList: []
    }
  },
  created() {
    this.getMianDetail()
    this.getSubDetail()
  },
  methods: {
    getOwnSummaries(param) {
      const { columns, data } = param
      const sums = []

      columns.forEach((column, index) => {
        // 类型、品种、库存材质、规格不参与合计
        if (column.property === 'specification' ||
        column.property === 'warehouse' ||
        column.property === 'steelMill' ||
        column.property === 'contractMaterial' ||
        column.property === 'inventoryMaterial' ||
          column.property === 'pickupWeight') {
          sums[index] = ''
          return
        }

        // 数值类型的列进行求和
        if (
          column.property === 'pickupQuantity' ||
          column.property === 'unit') {
          const values = data.map(item => Number(item[column.property] || 0))
          if (!values.every(value => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr)
              if (!isNaN(value)) {
                return prev + curr
              } else {
                return prev
              }
            }, 0)
            // 保留两位小数
            sums[index] = sums[index].toFixed(2)
          } else {
            sums[index] = ''
          }
        } else {
          sums[index] = ''
        }
      })

      // 设置合计行的标题
      sums[0] = '合计'
      return sums
    },
    onBack() {
      this.$router.go(-1)
    },
    getMianDetail() {
      getSalesPickup(this.pickupId).then(res => {
        console.log(res, '========提货主详情')
        if (res.code == 200) {
          this.infoData = res.data
        }
      })
    },
    getSubDetail() {
      listSalesPickupDetail({ pickupId: this.pickupId }).then(res => {
        console.log(res, '========提货副详情')
        if (res.code == 200) {
          // 假设res.data或res.rows是类似dataRes的结构
          const dataRes = res.data || {}
          // 转换dataRes为carList格式
          this.carList = Object.keys(dataRes).map(carNumber => ({
            carName: carNumber, // 车牌号作为车辆名称
            carInfo: carNumber, // 初始化时只设置车牌号，用户可编辑
            tableData: dataRes[carNumber] || []
          }))
          // 如果没有数据，保持默认数据
          if (this.carList.length === 0) {
            console.log('暂无车辆数据，使用默认数据')
          }
        }
      }).catch(error => {
        console.error('获取提货副详情失败:', error)
      })
    }
  }
}
</script>
<style scoped>
.foot-btn {
    text-align: right;
}
</style>
