<template>
  <div class="container">
    <div class="padding-form">
      <div class="font-bold mb-20">供应商详情</div>
      <el-row class="mb-10">
        <el-col :span="6">
          <span class="font-gray">供应商名称：</span><span>{{ supplierInfo.supplierName }}</span>
        </el-col>
        <el-col :span="6">
          <span class="font-gray">地址：</span><span>{{ supplierInfo.detailedAddress }}</span>
        </el-col>
        <el-col :span="6">
          <span class="font-gray">联系人：</span><span>{{ supplierInfo.contactPerson }}</span>
        </el-col>
        <el-col :span="6">
          <span class="font-gray">联系电话：</span><span>{{ supplierInfo.contactPhone }}</span>
        </el-col>
      </el-row>
      <el-row class="mb-10">
        <el-col :span="6">
          <span class="font-gray">开户行：</span><span>{{ supplierInfo.bankName }}</span>
        </el-col>
        <el-col :span="6">
          <span class="font-gray">账号名称：</span><span>{{ supplierInfo.accountName }}</span>
        </el-col>
        <el-col :span="6">
          <span class="font-gray">对公账号：</span><span>{{ supplierInfo.publicAccount }}</span>
        </el-col>
        <el-col :span="6">
          <span class="font-gray">开户地址：</span><span>{{ supplierInfo.bankAddress }}</span>
        </el-col>
      </el-row>
      <div class="mt-20 card-list">
        <div v-for="item in feeGroup" :key="item.name">
          <el-card shadow="hover" class="card-font">
            <div class="font-gray mb-10">{{ item.name }}</div>
            <div class="font-blue">{{ item.num.toFixed(2) }}</div>
          </el-card>
        </div>
      </div>
      <el-table :data="feeTableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column prop="deptName" label="本方公司" align="center" />
        <el-table-column prop="accountBalance" label="账户余额" align="center" />
        <el-table-column prop="paidAmount" label="已付款金额" align="center" />
        <el-table-column prop="receivedInvoiceAmount" label="已收票金额" align="center" />
        <el-table-column prop="unReceivedInvoiceAmount" label="未收票金额" align="center" />
        <el-table-column prop="receivedAmount" label="入库金额" align="center" />
      </el-table>
      <div class="mt-20">
        <el-tabs v-model="activeName" style="min-height:300px" @tab-click="handleClick">
          <el-tab-pane label="入库记录" name="first">
            <el-table
              :data="recordTableData"
              style="width: 100%"
              :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            >
              <el-table-column prop="purchaseOrderNo" label="采购入库单" align="center" />
              <el-table-column prop="quantity" label="入库件数" align="center" />
              <el-table-column prop="weight" label="入库重量" align="center" width="150" />
              <el-table-column prop="amount" label="入库总金额" align="center" />
              <el-table-column prop="createByName" label="创建人" align="center" width="150" />
              <el-table-column prop="createTime" label="入库时间" align="center" width="200" />
              <el-table-column label="操作" align="center" width="150">
                <template>
                  <el-button type="text" size="small">查看明细</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="入库明细" name="second">
            入库明细
          </el-tab-pane>
          <el-tab-pane label="付款记录" name="third">
            <el-table :data="infoTableData" style="width: 100%">
              <el-table-column type="selection" align="center" width="50" />
              <el-table-column type="index" label="序号" align="center" width="50" />
              <el-table-column prop="name" label="结算单编号" align="center" width="200" />
              <el-table-column prop="fzdy" label="结算时间" align="center" width="170" />
              <el-table-column prop="xmmc" label="项目名称" align="center" width="150" />
              <el-table-column prop="dztz" label="订单编号" align="center" width="150" />
              <el-table-column prop="pz" label="品种" align="center" width="150" />
              <el-table-column prop="kccz" label="库存材质" align="center" width="150" />
              <el-table-column prop="htcz" label="合同材质" align="center" width="150" />
              <el-table-column prop="fgbh" label="钢厂" align="center" width="150" />
              <el-table-column prop="ckbh" label="仓库" align="center" width="150" />
              <el-table-column prop="gg" label="规格" align="center" width="150" />
              <el-table-column prop="ms" label="米数" align="center" width="150" />
              <el-table-column prop="jsl" label="结算件数" align="center" width="150" />
              <el-table-column prop="ztsl" label="结算重量/T" align="center" width="150" />
              <el-table-column prop="jsdj" label="结算单价" align="center" width="150" />
              <el-table-column prop="jszje" label="结算总金额" align="center" width="150" fixed="right" />
            </el-table>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
</template>

<script>
import { getSteelMill, getSteelMillFinance, getInboundRecord, getInboundDetail, getPaymentRecord } from '@/api/bus/steelMill.js'
export default {
  name: '',
  data() {
    return {
    //   feeGroup: [
    //     { name: '账户余额合计（元）', num: 20493.03 },
    //     { name: '已付金额合计（元）', num: 20493.03 },
    //     { name: '已收票金额合计（元）', num: 20493.03 },
    //     { name: '未收票金额合计（元）', num: 20493.03 },
    //     { name: '入库金额（元）', num: 20493.03 }
    //   ],
      recordTableData: [
        { name: '销售单号1', fzdy: '2023-01-01', xmmc: '项目名称1', djsl: '10', dztz: '100', je: '1000', fzsl: '50', ztsl: '50', je: '500', kje: '500', weikje: '0', ywbm: '业务部门1', ywy: '业务员1', kdrq: '2023-01-01', fzjh: '是', zt: '已完成' },
        { name: '销售单号2', fzdy: '2023-01-02', xmmc: '项目名称2', djsl: '15', dztz: '150', je: '1500', fzsl: '75', ztsl: '75', je: '750', kje: '750', weikje: '0', ywbm: '业务部门2', ywy: '业务员2', kdrq: '2023-01-02', fzjh: '是', zt: '已完成' },
        { name: '销售单号3', fzdy: '2023-01-03', xmmc: '项目名称3', djsl: '20', dztz: '200', je: '2000', fzsl: '100', ztsl: '100', je: '1000', kje: '1000', weikje: '0', ywbm: '业务部门3', ywy: '业务员3', kdrq: '2023-01-03', fzjh: '是', zt: '已完成' },
        { name: '销售单号4', fzdy: '2023-01-04', xmmc: '项目名称4', djsl: '25', dztz: '250', je: '2500', fzsl: '125', ztsl: '125', je: '1250', kje: '1250', weikje: '0', ywbm: '业务部门4', ywy: '业务员4', kdrq: '2023-01-04', fzjh: '是', zt: '已完成' }
      ],
      feeTableData: [
        // { deptName: '销售单号1', accountBalance: 100, paidAmount: 100, receivedInvoiceAmount: '10', unReceivedInvoiceAmount: '100', receivedAmount: '1000', fzsl: '50', ztsl: '50', je: '500', kje: '500', weikje: '0', ywbm: '业务部门1', ywy: '业务员1', kdrq: '2023-01-01', fzjh: '是', zt: '已完成' },
        // { deptName: '销售单号2', accountBalance: 200, paidAmount: 200, receivedInvoiceAmount: '20', unReceivedInvoiceAmount: '200', receivedAmount: '2000', fzsl: '75', ztsl: '75', je: '750', kje: '750', weikje: '0', ywbm: '业务部门2', ywy: '业务员2', kdrq: '2023-01-02', fzjh: '是', zt: '已完成' },
        // { deptName: '销售单号3', accountBalance: 300, paidAmount: 300, receivedInvoiceAmount: '30', unReceivedInvoiceAmount: '300', receivedAmount: '3000', fzsl: '100', ztsl: '100', je: '1000', kje: '1000', weikje: '0', ywbm: '业务部门3', ywy: '业务员3', kdrq: '2023-01-03', fzjh: '是', zt: '已完成' },
        // { deptName: '销售单号4', accountBalance: 400, paidAmount: 400, receivedInvoiceAmount: '40', unReceivedInvoiceAmount: '400', receivedAmount: '4000', fzsl: '125', ztsl: '125', je: '1250', kje: '1250', weikje: '0', ywbm: '业务部门4', ywy: '业务员4', kdrq: '2023-01-04', fzjh: '是', zt: '已完成' }

      ],
      activeName: 'first',
      infoTableData: [
        // { name: '结算单编号1', fzdy: '2023-01-01', xmmc: '项目名称1', dztz: '订单编号1', pz: '品种1', kccz: '库存材质1', htcz: '合同材质1', fgbh: '钢厂1', ckbh: '仓库1', gg: '规格1', ms: '1000', jsl: '50', ztsl: '50', jsdj: '1000', jszje: '50000' },
      ],
      supplierInfo: {},
      queryId: this.$route.query.id
    }
  },
  computed: {
  // 使用计算属性自动响应数据变化
    feeGroup() {
      if (!this.feeTableData || this.feeTableData.length === 0) {
        return this.getEmptyFeeGroup()
      }

      // 使用reduce一次性计算所有统计值
      const statistics = this.feeTableData.reduce((acc, item) => {
        acc.accountBalance += Number(item.accountBalance) || 0
        acc.paidAmount += Number(item.paidAmount) || 0
        acc.receivedInvoiceAmount += Number(item.receivedInvoiceAmount) || 0
        acc.unReceivedInvoiceAmount += Number(item.unReceivedInvoiceAmount) || 0
        acc.receivedAmount += Number(item.receivedAmount) || 0
        return acc
      }, {
        accountBalance: 0,
        paidAmount: 0,
        receivedInvoiceAmount: 0,
        unReceivedInvoiceAmount: 0,
        receivedAmount: 0
      })

      return [
        { name: '账户余额合计（元）', num: statistics.accountBalance },
        { name: '已付金额合计（元）', num: statistics.paidAmount },
        { name: '已收票金额合计（元）', num: statistics.receivedInvoiceAmount },
        { name: '未收票金额合计（元）', num: statistics.unReceivedInvoiceAmount },
        { name: '入库金额（元）', num: statistics.receivedAmount }
      ]
    }
  },
  created() {
    this.getSupplierDetail()
    this.getStatistics()
    this.getRecord()
    this.getDetail()
    this.getPay()
  },
  methods: {
    getEmptyFeeGroup() {
      return [
        { name: '账户余额合计（元）', num: 0 },
        { name: '已付金额合计（元）', num: 0 },
        { name: '已收票金额合计（元）', num: 0 },
        { name: '未收票金额合计（元）', num: 0 },
        { name: '入库金额（元）', num: 0 }
      ]
    },
    getSupplierDetail() {
      getSteelMill(this.queryId).then(res => {
        console.log(res, '=======供应商详情')
        if (res.code === 200) {
          this.supplierInfo = res.data
        }
      })
    },
    getStatistics() {
      getSteelMillFinance(this.queryId).then(res => {
        console.log(res, '=======供应商财务详情')
        if (res.code === 200) {
          this.feeTableData = res.data.list ? res.data.list : []
          console.log('this.feeTableData :>> ', this.feeTableData)
        }
      })
    },
    // 入库记录
    getRecord() {
      getInboundRecord({ steelMillId: this.queryId }).then(res => {
        console.log(res, '=======入库记录')
        if (res.code === 200) {
          this.recordTableData = res.rows
        }
      })
    },
    // 入库明细
    getDetail() {
      getInboundDetail().then(res => {
        console.log(res, '=======入库明细')
        if (res.code === 200) {
        }
      })
    },
    // 付款记录
    getPay() {
      getPaymentRecord().then(res => {
        console.log(res, '=======付款记录')
        if (res.code === 200) {
          // this.infoTableData = res.data
        }
      })
    },

    handleClick(tab, event) {
      console.log(tab, event)
    }
  }
}
</script>

<style scoped>
.font-gray {
    color: #909399;
}

.font-blue {
    color: #409eff;
}

.card-font {
    text-align: center;
    margin: 0 15px 15px 0;
    width: 250px;
}

.card-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
}

.font-bold {
    font-weight: bold;
    font-size: 16px;
}

.mt-20 {
    margin-top: 20px;
}

.mb-10 {
    margin-bottom: 10px;
}

.mb-20 {
    margin-bottom: 20px;
}
</style>
