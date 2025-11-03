<template>
  <div class="container">
    <div class="form-head mb-10">
      <div class="font-bold mb-20">单位信息</div>
      <el-form :inline="true" :model="searchForm" label-width="110px" class="demo-form-inline">
        <el-form-item label="流水号：">
          <el-input v-model="searchForm.companyName" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="本方公司：">
          <el-select v-model="searchForm.ownCompany" placeholder="请选择" class="form-input">
            <el-option v-for="item in companyOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称：">
          <el-select v-model="searchForm.projectName" placeholder="请选择" class="form-input">
            <el-option v-for="item in projectOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="业务员：">
          <el-select v-model="searchForm.salesman" placeholder="请选择" class="form-input">
            <el-option v-for="item in salesmanOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="部门：">
          <el-select v-model="searchForm.department" placeholder="请选择" class="form-input">
            <el-option v-for="item in departmentOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="客户名称：">
          <el-select v-model="searchForm.customerName" placeholder="请选择" class="form-input">
            <el-option v-for="item in customerNameOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <div class="form-line font-gray margin-form">
          <div class="mr-20 mb-10">已下单未发货：2000元</div>
          <div class="mr-20 mb-10">已发货未结算：1000元</div>
          <div class="mr-20 mb-10">已结算：2000元</div>
          <div class="mr-20 mb-10">已开票：2000元</div>
          <div class="mr-20 mb-10">未开票：2000元</div>
          <div class="mr-20 mb-10">已收款：2000元</div>
          <div class="mr-20 mb-10" style="color: red;">应收款：2000元</div>
          <div class="mr-20 mb-10">账期：30天</div>
          <div class="mr-20 mb-10">额度：30000元</div>
        </div>
        <el-form-item label="开单人：">
          <el-select v-model="searchForm.invoicePerson" placeholder="请选择" class="form-input">
            <el-option v-for="item in invoicePersonOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="开单人日期：">
          <el-date-picker v-model="searchForm.invoiceDate" type="date" value-format="yyyy-MM-dd" placeholder="请选择"
            class="form-input" />
        </el-form-item>
        <el-form-item label="运费结算路线：">
          <el-select v-model="searchForm.settlementRoute" placeholder="请选择" class="form-input">
            <el-option v-for="item in settlementRouteOptions" :key="item.value" :label="item.label"
              :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="选择担保人：">
          <el-select v-model="searchForm.guarantor" placeholder="请选择" class="form-input">
            <el-option v-for="item in guarantorOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="收货地址：">
          <el-input type="textarea" :rows="2" v-model="searchForm.receiveAddress" placeholder="请输入"
            class="form-input" />
        </el-form-item>
        <el-form-item label="发货要求：">
          <el-input type="textarea" :rows="2" v-model="searchForm.deliveryRequirements" placeholder="请输入"
            class="form-input" />
        </el-form-item>
        <el-form-item label="订单备注：">
          <el-input type="textarea" :rows="2" v-model="searchForm.orderRemark" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="是否框架合同：">
          <el-radio-group v-model="searchForm.isFrameContract">
            <el-radio label="1">是</el-radio>
            <el-radio label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="选择合同：">
          <el-select v-model="searchForm.contractId" placeholder="请选择" class="form-input">
            <el-option v-for="item in contractOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="是否需要开票：">
          <el-radio-group v-model="searchForm.isInvoice">
            <el-radio label="1">是</el-radio>
            <el-radio label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="附件：">
          <el-upload class="avatar-uploader" :action="uploadUrl" :show-file-list="false"
            :on-success="handleAvatarSuccess">
            <el-button size="small" type="primary">上传</el-button>
          </el-upload>
        </el-form-item>
      </el-form>
      <div class="mb-10 mt-10">
        销售加价规则：济南石横400E,860元，极差（跟具体规格有关），加价700，运费（运费要根据具体发货仓库）
      </div>
      <div class="mb-10 mt-10">
        采购成本结算规则：网价111，加价金额：111，运费金额：111，
      </div>
    </div>
    <div class="form-head mb-10">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="新增库存物资信息" name="first">
          <el-table :data="recordTableData" style="width: 100%">
            <el-table-column label="序号" align="center" type="index" />
            <el-table-column prop="pz" label="品种" align="center" />
            <el-table-column prop="kclb" label="库存材质" align="center" />
            <el-table-column prop="zclb" label="合同材质" align="center" />
            <el-table-column prop="gg" label="规格" align="center" />
            <el-table-column prop="ms" label="米数" align="center" />
            <el-table-column prop="fg" label="钢厂" align="center" />
            <el-table-column prop="ck" label="仓库" align="center" />
            <el-table-column prop="kclc" label="库存可用件数" width="120" align="center" />
            <el-table-column prop="kclz" label="库存可用重量" width="120" align="center" />
            <el-table-column prop="jcr" label="件重" align="center" />
            <el-table-column prop="jsc" label="件数" align="center" />
            <el-table-column prop="zcr" label="重量" align="center" />
            <el-table-column prop="xsckj" label="销售参考单价/元" width="120" align="center" />
            <el-table-column prop="xsckj" label="销售单价/元" width="120" align="center" />
            <el-table-column prop="zj" label="总价/元" width="120" align="center" />
            <el-table-column prop="cgcbdj" label="采购成本单价" width="120" align="center" />
            <el-table-column prop="cgcbzj" label="采购成本总价" width="120" align="center" />
            <el-table-column prop="kcjcdj" label="库存成本单价" width="120" align="center" />
            <el-table-column prop="kcjczj" label="库存成本总价" width="120" align="center" />
            <el-table-column prop="wlsjfjdj" label="物流结算运价单价" width="150" align="center" />
            <el-table-column prop="wlsjfzj" label="运价总金额" width="120" align="center" />
            <el-table-column prop="xsckj" label="销售参考利润单价" width="150" align="center" />
            <el-table-column prop="xscklr" label="销售参考利润" width="150" align="center" />
            <el-table-column prop="ml" label="毛利" align="center" />
            <el-table-column prop="" label="参考区域+钢厂" width="150" align="center" />
            <el-table-column prop="" label="每日400E网价" width="150" align="center" />
            <el-table-column prop="" label="极差" align="center" />
            <el-table-column prop="" label="销售加价" align="center" />
            <el-table-column prop="" label="销售发货运费" width="150" align="center" fixed="right" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
    <div class="form-head mb-20">
      <el-tabs v-model="activeNameNew" @tab-click="handleClickNew">
        <el-tab-pane label="自有库存" name="first">
          <el-button icon="el-icon-plus" type="primary">加入订单</el-button>
          <el-table :data="recordTableData" style="width: 100%" class="mt-10">
            <el-table-column type="selection" align="center" width="50" />
            <el-table-column prop="name" label="本方公司" width="200" align="center" />
            <el-table-column prop="pz" label="品种" align="center" />
            <el-table-column prop="cz" label="材质" align="center" width="150" />
            <el-table-column prop="gg" label="规格" align="center" />
            <el-table-column prop="ms" label="米数" align="center" width="150" />
            <el-table-column prop="gc" label="钢厂" align="center" width="200" />
            <el-table-column prop="ck" label="仓库" align="center" width="200" />
            <el-table-column prop="jz" label="件重（吨/件）" align="center" width="200" />
            <el-table-column prop="kyjs" label="可用件数" align="center" width="200" />
            <el-table-column prop="kyzl" label="可用重量" align="center" width="200" />
            <el-table-column prop="djjs" label="冻结件数" align="center" width="200" />
            <el-table-column prop="djzl" label="冻结重量" align="center" width="200" />
            <el-table-column prop="mrcgcb" label="每日采购成本（单价）" align="center" width="200" />
            <el-table-column prop="ckyfdj" label="参考运费单价" align="center" width="200" />
            <el-table-column prop="zpx" label="总排序" align="center" fixed="right" width="200" />
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="钢厂库存" name="second">
          <el-table :data="infoTableData" style="width: 100%">
            <el-table-column prop="gc" label="钢厂" align="center" width="150" />
            <el-table-column prop="name" label="仓库" align="center" width="200" />
            <el-table-column prop="fzdy" label="品种" align="center" width="170" />
            <el-table-column prop="xmmc" label="材质" align="center" width="150" />
            <el-table-column prop="dztz" label="规格" align="center" width="150" />
            <el-table-column prop="pz" label="米数" align="center" width="150" />
            <el-table-column prop="kccz" label="件重" align="center" width="150" />
            <el-table-column prop="htcz" label="件数" align="center" width="150" />
            <el-table-column prop="fgbh" label="总重量" align="center" width="150" />
            <el-table-column prop="ckbh" label="计划生产日期" align="center" width="150" />
            <el-table-column prop="gg" label="计划生产量" align="center" width="150" />
            <el-table-column prop="ms" label="已生产量" align="center" width="150" />
            <el-table-column prop="jsl" label="未生产量" align="center" width="150" />
            <el-table-column prop="ztsl" label="异常情况说明" fixed="right" width="150" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>

    <div class="form-bottom">
      <el-button type="primary">保存为草稿</el-button>
      <el-button type="primary">保存并提交审核</el-button>
      <el-button>返回</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: '',
  data() {
    return {
      searchForm: {
        company: '',
        projectName: '',
        salesman: '',
        department: '',
        customerName: '',
      },
      companyOptions: [
        { value: '1', label: '本方单位1' },
        { value: '2', label: '本方单位2' },
      ],
      projectOptions: [
        { value: '1', label: '项目名称1' },
        { value: '2', label: '项目名称2' },
      ],
      salesmanOptions: [
        { value: '1', label: '业务员1' },
        { value: '2', label: '业务员2' },
      ],
      departmentOptions: [
        { value: '1', label: '业务部门1' },
        { value: '2', label: '业务部门2' },
      ],
      customerNameOptions: [
        { value: '1', label: '客户名称1' },
        { value: '2', label: '客户名称2' },
      ],
      invoicePersonOptions: [
        { value: '1', label: '开单人1' },
        { value: '2', label: '开单人2' },
      ],
      settlementRouteOptions: [
        { value: '1', label: '路线1' },
        { value: '2', label: '路线2' },
      ],
      guarantorOptions: [
        { value: '1', label: '担保人1' },
        { value: '2', label: '担保人2' },
      ],
      contractOptions: [
        { value: '1', label: '合同1' },
        { value: '2', label: '合同2' },
      ],
      uploadUrl: '/api/upload',
      activeName: 'first',



      feeGroup: [
        { name: '账户余额合计（元）', num: 20493.03 },
        { name: '已付金额合计（元）', num: 20493.03 },
        { name: '已收票金额合计（元）', num: 20493.03 },
        { name: '未收票金额合计（元）', num: 20493.03 },
        { name: '入库金额（元）', num: 20493.03 },
      ],
      recordTableData: [
        { name: '销售单号1', fzdy: '2023-01-01', xmmc: '项目名称1', djsl: '10', dztz: '100', je: '1000', fzsl: '50', ztsl: '50', je: '500', kje: '500', weikje: '0', ywbm: '业务部门1', ywy: '业务员1', kdrq: '2023-01-01', fzjh: '是', zt: '已完成' },
      ],
      feeTableData: [
        { name: '本方公司', jine: 20493.03, yijine: 20493.03, kje: 20493.03, weikje: 20493.03, yijine: 20493.03, jine: 20493.03, yijine: 20493.03 },
        { name: '对方公司', jine: 20493.03, yijine: 20493.03, kje: 20493.03, weikje: 20493.03, yijine: 20493.03, jine: 20493.03, yijine: 20493.03 },
      ],
      yaoqiuTableData: [
        { adress: '地址1', xmmc: '项目名称1', fhrq: '2023-01-01' },
        { adress: '地址2', xmmc: '项目名称2', fhrq: '2023-02-01' },
      ],
      orderTableData: [
        { name: '销售单号1', khmc: '客户名称1', fzdy: '本方单位1', xmmc: '项目名称1', djsl: '10', dztz: '100', je: '1000', fzsl: '50', ztsl: '50', je: '500', kje: '500', weikje: '0', ywbm: '业务部门1', ywy: '业务员1', kdrq: '2023-01-01', fzjh: '是', zt: '已完成' },
        { name: '销售单号2', khmc: '客户名称2', fzdy: '本方单位2', xmmc: '项目名称2', djsl: '20', dztz: '200', je: '2000', fzsl: '100', ztsl: '100', je: '1000', kje: '1000', weikje: '0', ywbm: '业务部门2', ywy: '业务员2', kdrq: '2023-02-01', fzjh: '是', zt: '已完成' },
      ],
      activeName: 'first',
      activeNameNew: 'first',
      infoTableData: [
        { name: '结算单编号1', fzdy: '2023-01-01', xmmc: '项目名称1', dztz: '订单编号1', pz: '品种1', kccz: '库存材质1', htcz: '合同材质1', fgbh: '钢厂1', ckbh: '仓库1', gg: '规格1', ms: '1000', jsl: '50', ztsl: '50', jsdj: '1000', jszje: '50000' },
      ]
    }
  },
  computed: {

  },
  watch: {

  },
  methods: {
    handleClick(tab, event) {
      console.log(tab, event);
    },
    handleAvatarSuccess(res, file) {
      this.avatarUrl = URL.createObjectURL(file.raw);
    },
    handleClickNew(tab, event) {
      console.log(tab, event);
    }
  }
}
</script>

<style scoped>
.form-input {
  width: 220px;
}

.container {
  padding: 10px 15px;
  background-color: #F3F3F3;
}

.form-head {
  border-radius: 10px;
  background-color: #fff;
  padding: 10px;
}

.form-line {
  border-radius: 5px;
  padding: 10px 10px 0;
  background-color: #F3F3F3;
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
}


.mr-20 {
  margin-right: 20px;
}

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

.mt-10 {
  margin-top: 10px;
}


.mb-20 {
  margin-bottom: 20px;
}

.margin-form {
  margin: 0 5% 20px 2%;
}

.form-bottom{
  margin:10px 40%;
  display: flex;
  justify-content:space-around;
}
</style>