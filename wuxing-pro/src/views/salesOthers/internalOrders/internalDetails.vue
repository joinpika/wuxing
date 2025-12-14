<!-- 内部销售订单-详情审核 -->
<template>
  <div class="container">
    <div class="padding-form">
      <el-tabs v-model="activeNameNew">
        <el-tab-pane label="订单基础信息" name="first">
          <!-- <h3 style="font-weight: bold;">订单基础信息</h3> -->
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
          <el-button type="primary" class="mt-10 mb-10">编辑</el-button>
          <div class="form-table">
            <el-table
              :data="tableData"
              style="width: 100%"
              show-summary
              :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            >
              <el-table-column type="index" label="序号" align="center" width="50" />
              <el-table-column prop="" label="品种" align="center" />
              <el-table-column prop="" label="库存材质" align="center" />
              <el-table-column prop="" label="规格" align="center" />
              <el-table-column prop="" label="米数" align="center" />
              <el-table-column prop="" label="钢厂" align="center" />
              <el-table-column prop="" label="仓库" align="center" />
              <el-table-column prop="" label="件重" align="center" />
              <el-table-column prop="" label="结算件数" align="center" />
              <el-table-column prop="" label="结算重量" align="center" />
              <el-table-column prop="" label="销售单价/元" align="center" width="120" />
              <el-table-column prop="" label="总价/元" align="center" width="100" />
              <el-table-column prop="" label="结算单号" align="center" width="180" />
              <el-table-column prop="" label="结算时间" align="center" fixed="right" width="100" />
            </el-table>
          </div>
        </el-tab-pane>
        <el-tab-pane label="开票记录" name="second">123</el-tab-pane>
      </el-tabs></div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      activeNameNew: 'first',
      tableData: [
        {
          品种: '1001',
          库存材质: '1001',
          规格: '1001',
          米数: '1001',
          钢厂: '1001',
          仓库: '1001',
          件重: '1001',
          件数: '1001',
          重量: '1001',
          销售参考单价: '1001',
          销售单价: '1001',
          总价: '1001',
          参考区域钢厂: '1001',
          每日400E网价: '1001',
          极差: '1001',
          销售加价: '1001'
        }
      ],
      id: '',
      row: {}
    }
  },
  created() {
    this.id = this.$route.query.id
    this.row = this.$route.query.row
    console.log('first', this.row)
  },
  methods: {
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
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  gap: 15px; /* 按钮间距 */
  padding: 20px 0;
}

.action-buttons .el-button {
  min-width: 100px;
  padding: 12px 24px;
}
</style>
