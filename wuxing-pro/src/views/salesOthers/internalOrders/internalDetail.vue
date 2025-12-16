<!-- 内部销售订单-详情审核 -->
<template>
  <div class="container">
    <div class="padding-form">
      <h3 style="font-weight: bold;">订单基础信息</h3>
      <div class="mb-10 mt-10">
        <el-row>
          <el-col :span="6">
            内部订单编号：424324234324234
          </el-col>
          <el-col :span="6">
            创建时间：2023-08-01
          </el-col>
          <el-col :span="6">
            创建人：李四
          </el-col>
          <el-col :span="6">
            审核状态：待审核
          </el-col>
        </el-row>
      </div>
      <div class="mb-10 mt-10">
        <el-row>
          <el-col :span="6">
            销售方：吾兴
          </el-col>
          <el-col :span="6">
            购买方：同力
          </el-col>
          <!-- <el-col :span="6">
            合同附件：
          </el-col> -->
        </el-row>
      </div>
      <h3 style="font-weight: bold; margin-top:30px">产品基础信息</h3>
      <el-button type="primary" class="mt-10 mb-10 form-btn" @click="isEdit = !isEdit">编辑</el-button>
      <div class="form-table">
        <el-table :data="tableData" style="width: 100%" show-summary
          :header-cell-style="{ backgroundColor: '#f5f7fa' }">
          <el-table-column type="index" label="序号" align="center" width="50" />
          <el-table-column prop="productType" label="品种" align="center" width="100" />
          <el-table-column prop="material" label="库存材质" align="center" width="100" />
          <el-table-column prop="specification" label="规格" align="center" width="100" />
          <el-table-column prop="length" label="米数" align="center" width="100" />
          <el-table-column prop="steelMillName" label="钢厂" align="center" width="100" />
          <el-table-column prop="warehouseName" label="仓库" align="center" width="140" />
          <el-table-column prop="pieceWeight" label="件重" align="center" width="100" />
          <el-table-column prop="" label="结算件数" align="center" width="120" />
          <el-table-column prop="totalWeight" label="结算重量" align="center" width="120" />
          <el-table-column prop="salesPrice" label="销售单价/元" align="center" width="120">
            <template slot-scope="scope">
              <span v-if="!isEdit">{{ scope.row.salesPrice }}</span>
              <el-input v-else v-model="scope.row.salesPrice" placeholder="请输入" />
            </template>
          </el-table-column>
          <el-table-column prop="totalPrice" label="总价/元" align="center" width="120" />
          <el-table-column prop="settleNo" label="结算单号" align="center" width="200"
            :show-overflow-tooltip="true" />
          <el-table-column prop="settleTime" label="结算时间" align="center" fixed="right" width="180" />
        </el-table>
      </div>
      <div class="action-buttons">
        <el-button type="error" style="background-color: #eb5304; color: #ffffff;" @click="rejectOrder">拒绝</el-button>
        <el-button type="primary" @click="onSubmit">通过</el-button>
        <el-button @click="returnBack">返回</el-button>
      </div>
    </div>
  </div>
</template>
<script>
import { listInternalSalesOrderItem,updateInternalSalesOrderItem,initiateInternalSalesOrderApproval } from '@/api/bus/salesInvoice'
export default {
  data() {
    return {
      isEdit: false,
      tableData: [],
      queryId: Number(this.$route.query.id) || null,
    }
  },
  created() {
    this.getList()
  },
  methods: {
    getList() {
      listInternalSalesOrderItem({
        mainOrderId: this.queryId
      }).then(res => {
        console.log(res, '=======主表')
        if (res.code === 200) {
          this.tableData = res.rows || []
        }
      })
    },
    // 通过订单
    onSubmit() {
      updateInternalSalesOrderItem(this.tableData).then(res => {
        console.log(res, '=======修改')
        if (res.code === 200) {
          this.$message.success('修改成功!')
          this.$router.push({ path: '/salesManagement/internalOrders' })
        }
      })
    },
    // 拒绝订单
    rejectOrder(){

    },
    returnBack() {
      this.$router.push({ path: '/salesManagement/internalOrders' })
    }
  }
}
</script>
<style scoped>
.action-buttons {
  margin-top: 30px;
  display: flex;
  justify-content: center;
  /* 水平居中 */
  align-items: center;
  /* 垂直居中 */
  gap: 15px;
  /* 按钮间距 */
  padding: 20px 0;
}

.action-buttons .el-button {
  min-width: 100px;
  padding: 12px 24px;
}
</style>
