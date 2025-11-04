<template>
  <div class="purchase-contract">
    <h3 style="text-align: center; margin-bottom: 20px;">购销合同</h3>

    <!-- 合同头部信息 -->
    <div class="contract-header">
      <div class="row">
        <div class="cell label">买方（甲方）</div>
        <div class="cell value">{{ contract.partyA }}</div>
        <div class="cell label">合同编号</div>
        <div class="cell value">{{ contract.contractNo }}</div>
      </div>
      <div class="row">
        <div class="cell label">卖方（乙方）</div>
        <div class="cell value">{{ contract.partyB }}</div>
        <div class="cell label">签订时间</div>
        <div class="cell value">{{ contract.signDate }}</div>
      </div>
    </div>

    <p style="margin-top: 20px; line-height: 1.8;">
      根据《中华人民共和国民法典》，经双方协商，就甲方向乙方采购钢筋事宜，达成以下条款：
    </p>

    <!-- 条款表格 -->
    <el-table :data="tableData" border style="margin-top: 20px; width: 100%">
      <el-table-column prop="businessId" label="销售单号" width="180" align="center" />
      <el-table-column prop="customerName" label="客户名称" width="180" align="center" />
      <el-table-column prop="deptName" label="本方单位" width="200" align="center" />
      <el-table-column prop="projectName" label="项目名称" width="180" align="center" />
      <el-table-column prop="totalOrderQuantity" label="订单件数" width="120" align="center" />
      <el-table-column prop="totalOrderWeight" label="订单总重量/T2" width="120" align="center" />
      <el-table-column prop="totalOrderAmount1" label="销售订单总金额" width="120" align="center" />
      <el-table-column prop="deliveryWeight" label="发货重量/T" width="120" align="center" />
      <el-table-column prop="unDeliveryWeight" label="未发货重量/T" width="120" align="center" />
      <el-table-column prop="totalSettledWeight" label="结算总重量/T" width="120" align="center" />
      <el-table-column prop="invoicedAmount" label="结算总金额" width="120" align="center" />
      <el-table-column prop="totalSettledAmount" label="已开票金额" width="120" align="center" />
      <el-table-column prop="unInvoiceAmount" label="未开票金额" width="120" align="center" />
      <el-table-column prop="orderCreatorDeptName" label="业务部门" width="120" align="center" />
      <el-table-column prop="orderCreatorName" label="业务员" width="120" align="center" />
      <el-table-column prop="orderDate" label="开单日期" width="120" align="center" />
      <el-table-column prop="isFrameworkContract" label="是否关联框架合同" width="140" align="center" />
      <el-table-column prop="orderStatus" label="订单状态" width="120" align="center" />
  </el-table>

  <div class="contract-text">
      <p>
        二、付款方式及期限<br>
        1、付款方式：汇票或电汇；乙方能接受的银行电子承兑汇票，可按当期市场贴息标准结算。<br>
        2、付款期限：甲乙双方确定发货明细后甲方支付货款，乙方组织发货。<br>
        3、转账付款，应以本合同所载乙方账户为准，除本合同签订后乙方盖章确认（必须包含具体的户名、银行账号、开户行）的其它收款账户外，任何个人或其它账户均不属于履行本合同项下付款义务。
      </p>

      <p>
        三、供货方式：<br>
        1、乙方负责将合同产品送到甲方指定地点：，运输费用由乙方承担，货到工地后卸力等费用由甲方承担。（甲方需提前五个工作日向乙方提交订单计划，如未提前下发计划，乙方按实际库存供货）
      </p>

      <p>
        四、验收方式：<br>
        1、直条按理论重量（可点支数，不参与过磅），盘卷实重与乙方送货单数据误差在3%以内的，按乙方送货单（抄牌）数据签收，盘卷误差超过3%应当由双方共同通过当地计量监督局认可的单位以随车送货单重量为基准进行复磅，如确实超过3%，超出部分及过磅费用乙方承担，如未超过3%过磅费用由甲方承担。<br>
        2、材料按对应钢厂规程进行质量检验。如检验不合格，应立即书面通知乙方复检，最后经双方认可的第三方检测仍不合格的，乙方协调钢厂在确认后 7 天内退、换该批钢材，退货运费由乙方承担。<br>
        3、货物到达甲方指定地点后，甲方如在5天内不验收或未经验收即使用，视为质量合格。
      </p>

      <p>
        五、违约责任：<>
        甲方未按合同约定付款或乙方未按合同约定发货，应承担对方相应的直接损失，不可抗力除外。
      </p>

      <p>
        六、争议解决方式：<>
        发生争议应友好协商；协商不成，可向甲乙双方当地法院提起诉讼。
      </p>

      <p>
        七、其他约定：<>
        1、甲方按本合同向乙方付款后，视同甲方认可了本合同所有条款。<br>
        2、合同签订后及合同履行过程中，合同、计划单、订货单、变更通知、往来函件等均应采取书面形式，且传真件、扫描件均有效。口头或电话通知无法律约束力，但对方认可除外。<>
        3、甲方在使用本合同产品时，应遵照有关技术规程及标准等。
      </p>

      <p>八、本合同一式两份，双方各执一份，盖章后生效。</p>


    </div>

       <!-- 买卖双方信息 -->
    <div class="party-info">
      <div class="party">
        <p><label>买方（甲方）：</label></p>
        <p><label>单位名称：</label></p>
        <p><label>单位地址：</label></p>
        <p><label>委托代表：</label></p>
        <p><label>电话（传真）：</label></p>
        <p><label>开户行：</label></p>
        <p><label>账号：</label></p>
        <p><label>行号：</label></p>
      </div>
      <div class="party">
        <p><label>卖方（乙方）：</label>江苏同力金属制品有限公司</p>
        <p><label>单位地址：</label>扬中市新坝镇电气工业品城</p>
        <p><label>委托代表：</label>魏</p>
        <p><label>电话（传真）：</label>0511-88411189</p>
        <p><label>开户行：</label>江苏扬中农村商业银行股份有限公司营业部</p>
        <p><label>账号：</label>3211050101010000379863</p>
        <p><label>行号：</label>314314300104</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Contract',
  data() {
    return {
       tableData: [
        {
          businessId: 'XS20250612001',
          customerName: '北京建工集团',
          deptName: '本方单位A',
          orderCreatorDeptName: '华东销售事业部',
          orderCreatorName: '业务员A',
          projectName: '上海虹桥枢纽扩建工程',
          totalOrderQuantity: 1680,
          totalOrderWeight: 42.5,
          totalOrderAmount1: 3187500,
          deliveryWeight: 38.2,
          unDeliveryWeight: 4.3,
          totalSettledWeight: 35.8,
          invoicedAmount: 2864000,
          totalSettledAmount: 2685000,
          unInvoiceAmount: 179000,
          orderDate: '2025-06-12',
          isFrameworkContract: '是',
          orderStatus: '部分发货'
        }
      ],
      contract: {
        partyA: '（甲方）',
        partyB: '江苏同力金属制品有限公司（乙方）',
        contractNo: 'TL20250312-WTK-c01',
        signDate: '2025年03月12日'
      },
     
    }
  }
}
</script>

<style scoped>
.purchase-contract {
  padding: 20px;
  background: #fff;
  border-radius: 6px;
}

.contract-header {
  border: 1px solid #dcdfe6;
  border-bottom: none;
}

.row {
  display: flex;
  border-bottom: 1px solid #dcdfe6;
}

.cell {
  padding: 12px 10px;
  font-size: 14px;
}

.label {
  width: 120px;
  background: #f5f7fa;
  font-weight: bold;
  text-align: right;
  color: #606266;
}

.value {
  flex: 1;
  color: #303133;
}

.contract-text {
  line-height: 1.8;
  white-space: pre-line;
}

.party-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.party {
  flex: 1;
  margin-right: 20px;
}

.party p {
  margin: 6px 0;
  line-height: 1.6;
}

.party label {
  font-weight: bold;
  color: #606266;
}
</style>
