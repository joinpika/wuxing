<template>
  <div class="container">
    <div class="form-function">
      <!-- 模块1 -->
      <el-row>
        <el-col :span="3">
          <div class="status-tag">
            <span v-if="detailData.auditStatus === 1">待审核</span>
            <span v-if="detailData.auditStatus === 2">已完成</span>
            <span v-if="detailData.auditStatus === 3">审核驳回</span>
          </div>

        </el-col>
        <el-col :span="18">
          <div class="ml-10" style="padding-top: 6px">
            <el-row class="mb-10">
              <el-col :span="10" style="padding:4px 6px">
                <span class="font-gray">调出公司：</span>{{ this.detailData.outDeptName }}
              </el-col>
              <el-col :span="10" style="background-color: #edeff4;padding:4px 6px ">
                账户总余额：{{ outBalance }}
              </el-col>
            </el-row>
            <el-row class="mb-10">
              <el-col :span="10" style="padding:4px 6px">
                <span class="font-gray">调入公司：</span>{{ this.detailData.inDeptName }}
              </el-col>
              <el-col :span="10" style="background-color: #edeff4;padding:4px 6px ">
                账户总余额：{{ inBalance }}
              </el-col>
            </el-row>
          </div>
        </el-col>
      </el-row>

      <!-- 模块2 -->
      <el-row class="mb-10" style="padding: 5px 10px;">
        <el-col :span="6">
          调拨单号：{{ this.detailData.transferOrderNo }}
        </el-col>
        <el-col :span="6">
          总件数：{{ this.detailData.totalQuantity }}
        </el-col>
        <el-col :span="6">
          总重量：{{ this.detailData.totalWeight }}
        </el-col>
      </el-row>
    </div>
    <!-- 表格区域 -->
    <div class="form-function">
      <h4>产品明细</h4>
      <el-table ref="mainTable" show-summary :summary-method="getTableSummaries" :data="checkList" border style="width: 100%">
        <el-table-column prop="productType" align="center" label="产品名称" />
        <el-table-column prop="specification" align="center" label="材质" />
        <el-table-column prop="steelMillName" align="center" label="钢厂" />
        <el-table-column prop="outWarehouseName" align="center" label="仓库" />
        <el-table-column prop="inWarehouseName" align="center" label="入库仓库" />
        <el-table-column prop="specification" align="center" label="规格" />
        <el-table-column prop="quantity" align="center" label="件数" />
        <el-table-column prop="weight" align="center" label="重量/T" />
        <el-table-column prop="costTotalAmount" align="center" label="库存成本" />
      </el-table>
    </div>

    <!-- 操作按钮 -->
    <!-- <div class="action-buttons">
      <el-button type="error" style="background-color: #eb5304; color: #ffffff;" @click="rejectOrder">拒绝</el-button>
      <el-button type="primary" @click="saveOrder">通过</el-button>
      <el-button @click="cancelEdit">返回</el-button>
    </div> -->
  </div>
</template>

<script>
import { getSteelMillFinance } from '@/api/bus/steelMill.js'
import { listDetailList } from '@/api/bus/transferDetail.js'
import { listDeptBalance } from '@/api/system/dept.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  // 仓库调拨审核
  name: 'Check',
  mixins: [useColumnAutoWidth],
  props: {
    detailData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      inBalance: 0,
      outBalance: 0,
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
    console.log('detailData :>> ', this.detailData)
    this.getProductDetail()
  },
  mounted() {

  },
  methods: {
    // 根据本方公司id查询余额
    getBalance(deptId) {
      if (!deptId) return 0
      return listDeptBalance(deptId).then(response => {
        if (response.code === 200) {
          return response.data || 0
        } else {
          return 0
        }
      })
    },

    // 获取产品明细
    async getProductDetail() {
      const params = {
        transferOrderNo: this.detailData.transferOrderNo
      }
      // listDetailList(params).then(response => {
      //   this.checkList = response.rows
      // })
      const { rows } = await listDetailList(params)
      this.checkList = rows
      this.autoFitColumns('mainTable')
      this.outBalance = await this.getBalance(this.detailData.outDeptId)
      this.inBalance = await this.getBalance(this.detailData.inDeptId)
    },

    // 返回
    cancelEdit() {
      this.$emit('close')
    },
    saveOrder() {
      // this.$emit('aggree', this.detailData.id)
      this.$emit('aggree')
    },
    rejectOrder() {
      // this.$emit('reject', this.detailData.id)
      this.$emit('reject')
    }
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
