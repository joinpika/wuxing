<template>
  <div class="container">
    <div class="form-function">
      <!-- 模块1 -->
      <el-row>
        <el-col :span="3">
          <div class="status-tag">待审核</div>

        </el-col>
        <el-col :span="18">
          <div class="ml-10" style="padding-top: 6px">
            <el-row class="mb-10">
              <el-col :span="10" style="padding:4px 6px">
                <span class="font-gray">调出公司：</span>xxx公司1
              </el-col>
              <el-col :span="10" style="background-color: #edeff4;padding:4px 6px ">
                账户总余额：3000.00
              </el-col>
            </el-row>
            <el-row class="mb-10">
              <el-col :span="10" style="padding:4px 6px">
                <span class="font-gray">调入公司：</span>xxx公司2
              </el-col>
              <el-col :span="10" style="background-color: #edeff4;padding:4px 6px ">
                账户总余额：-3000.00
              </el-col>
            </el-row>
          </div>
        </el-col>
      </el-row>

      <!-- 模块2 -->
      <el-row class="mb-10" style="padding: 5px 10px;">
        <el-col :span="6">
          调拨单号：8888888
        </el-col>
        <el-col :span="6">
          总件数：20
        </el-col>
        <el-col :span="6">
          总重量：400
        </el-col>
      </el-row>
    </div>
    <!-- 表格区域 -->
    <div class="form-function">
      <h4>产品明细</h4>
      <el-table :data="checkList" border style="width: 100%">
        <el-table-column prop="productName" align="center" label="产品名称" />
        <el-table-column prop="brand" align="center" label="品牌" />
        <el-table-column prop="steelMill" align="center" label="钢厂" />
        <el-table-column prop="warehouse" align="center" label="仓库" />
        <el-table-column prop="inboundWarehouse" align="center" label="入库仓库" />
        <el-table-column prop="specification" align="center" label="规格" />
        <el-table-column prop="pieceCount" align="center" label="件数" />
        <el-table-column prop="weight" align="center" label="重量/T" />
        <el-table-column prop="inventoryCost" align="center" label="库存成本" fixed="right" />
      </el-table>
    </div>

    <!-- 操作按钮 -->
    <div class="action-buttons">
      <el-button type="error" style="background-color: #eb5304; color: #ffffff;" @click="rejectOrder">拒绝</el-button>
      <el-button type="primary" @click="saveOrder">通过</el-button>
      <el-button @click="cancelEdit">返回</el-button>
    </div>
  </div>
</template>

<script>
export default {
  // 仓库调拨审核
  name: 'Check',
  data() {
    return {
      checkList: [
        {
          'productName': '螺纹钢',
          'brand': '宝钢',
          'steelMill': '宝山钢铁股份有限公司',
          'warehouse': '上海中心库',
          'inboundWarehouse': '上海松江一号库',
          'specification': 'φ25mm*12m',
          'pieceCount': 150,
          'weight': 45.8,
          'inventoryCost': 183200.00
        }
      ]

    }
  },
  created() {

  },
  mounted() {

  },
  methods: {

  }
}
</script>
<style scoped>
/* 更现代的居中方案 */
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
.header {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}
.status-tag {
  margin: 0 auto;
   width: 70px;
  height: 70px;
  line-height: 70px;
  text-align: center;
  border-radius: 50%;
  background-color: #409EFF;
  color: #ffffff;
  font-size: 14px;
  font-weight: bold;
}
</style>
