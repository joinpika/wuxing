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
    <el-table :data="terms" border style="margin-top: 20px;">
      <el-table-column type="index" label="序号" width="60" align="center" />
      <el-table-column prop="clause" label="条款内容" />
      <el-table-column prop="remark" label="备注" />
    </el-table>
  </div>
</template>

<script>
export default {
  name: 'Contract',
  data() {
    return {
      contract: {
        partyA: '（甲方）',
        partyB: '江苏同力金属制品有限公司（乙方）',
        contractNo: 'TL20250312-WTK-c01',
        signDate: '2025年03月12日'
      },
      terms: [
        { clause: '产品名称：钢筋', remark: 'HRB400E' },
        { clause: '规格型号：Φ20', remark: '9 米定尺' },
        { clause: '数量：100 件', remark: '±3% 溢短装' },
        { clause: '单价：3850 元/吨', remark: '含税含运费' },
        { clause: '交货地点：甲方指定工地', remark: '' },
        { clause: '结算方式：货到30天电汇', remark: '' }
      ]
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
</style>
