<template>
  <div class="app-container">
    <!-- 基本信息区域 -->
    <el-card header="基本信息" style="margin-bottom: 20px">
      <el-form ref="form" :model="form" :rules="rules" label-width="180px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="采购付款申请单号" prop="paymentNo">
              <el-input
                v-model="form.paymentNo"
                placeholder="请输入采购付款申请单号"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="本方公司" prop="ourCompany">
              <el-select
                v-model="form.ourCompany"
                placeholder="请选择本方公司"
                style="width: 100%"
              >
                <el-option
                  v-for="item in ourCompanyOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="供应商名称" prop="supplierName">
              <el-select
                v-model="form.supplierName"
                placeholder="请选择供应商"
                style="width: 100%"
              >
                <el-option
                  v-for="item in supplierOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="8">
            <el-form-item label="账户余额">
              <el-input
                v-model="form.accountBalance"
                readonly
                placeholder="自动计算"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="已收票">
              <el-input
                v-model="form.receivedInvoice"
                readonly
                placeholder="自动计算"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="未收票">
              <el-input
                v-model="form.unreceivedInvoice"
                readonly
                placeholder="自动计算"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="8">
            <el-form-item label="是否选择产品" prop="selectProduct">
              <el-radio-group v-model="form.selectProduct">
                <el-radio label="yes">是</el-radio>
                <el-radio label="no">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="本次付款申请金额" prop="applyAmount">
              <el-input-number
                v-model="form.applyAmount"
                :min="0"
                :precision="2"
                controls-position="right"
                style="width: 100%"
                placeholder="请输入付款金额"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="form.remark" placeholder="请输入备注信息" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 产品明细表格 -->
    <el-card header="产品明细" v-if="form.selectProduct === 'yes'">
      <div style="margin-bottom: 15px">
        <el-button type="primary" size="small" @click="addProductItem">
          <i class="el-icon-plus"></i> 新增一项
        </el-button>
      </div>

      <el-table :data="productList" border stripe>
        <el-table-column type="index" label="序号" align="center" />
        <el-table-column label="品种" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.variety"
              placeholder="请选择品种"
              size="small"
              @change="calculatePrice(scope.row)"
            >
              <el-option
                v-for="item in varietyOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="材质" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.material"
              placeholder="请选择材质"
              size="small"
              @change="calculatePrice(scope.row)"
            >
              <el-option
                v-for="item in materialOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="规格" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.specification"
              placeholder="请选择规格"
              size="small"
              @change="calculatePrice(scope.row)"
            >
              <el-option
                v-for="item in specificationOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="米数" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.meterLength"
              placeholder="请选择米数"
              size="small"
              @change="calculatePrice(scope.row)"
            >
              <el-option
                v-for="item in meterLengthOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="仓库" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.warehouse"
              placeholder="请选择仓库"
              size="small"
            >
              <el-option
                v-for="item in warehouseOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="件重" align="center">
          <template #default="scope">
            <el-input-number
              v-model="scope.row.pieceWeight"
              :min="0"
              :precision="2"
              controls-position="right"
              size="small"
              @change="calculatePrice(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="采购件数" align="center">
          <template #default="scope">
            <el-input-number
              v-model="scope.row.purchasePieces"
              :min="0"
              :precision="0"
              controls-position="right"
              size="small"
              @change="calculatePrice(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="采购重量" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.purchaseWeight"
              placeholder="请选择重量"
              size="small"
              @change="calculatePrice(scope.row)"
            >
              <el-option
                v-for="item in weightOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="采购价" align="center">
          <template #default="scope">
            <el-input v-model="scope.row.purchasePrice" readonly size="small" />
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" fixed="right">
          <template #default="scope">
            <el-button
              type="danger"
              size="mini"
              icon="el-icon-delete"
              @click="deleteProductItem(scope.$index)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 操作按钮 -->
    <div style="text-align: center; margin-top: 20px">
      <el-button type="primary" @click="submitForm">提交</el-button>
      <el-button @click="cancel">取消</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: "AddPaymentInfo",
  data() {
    return {
      // 表单数据
      form: {
        paymentNo: "",
        ourCompany: "",
        supplierName: "",
        accountBalance: 0,
        receivedInvoice: 0,
        unreceivedInvoice: 0,
        selectProduct: "no",
        applyAmount: 0,
        remark: "",
      },
      // 表单验证规则
      rules: {
        paymentNo: [
          {
            required: true,
            message: "请输入采购付款申请单号",
            trigger: "blur",
          },
        ],
        ourCompany: [
          { required: true, message: "请选择本方公司", trigger: "change" },
        ],
        supplierName: [
          { required: true, message: "请选择供应商", trigger: "change" },
        ],
        selectProduct: [
          { required: true, message: "请选择是否选择产品", trigger: "change" },
        ],
        applyAmount: [
          { required: true, message: "请输入付款金额", trigger: "blur" },
          {
            type: "number",
            min: 0,
            message: "付款金额必须大于0",
            trigger: "blur",
          },
        ],
      },
      // 产品明细列表
      productList: [],
      // 下拉选项数据
      ourCompanyOptions: [
        { label: "本公司A", value: "companyA" },
        { label: "本公司B", value: "companyB" },
        { label: "本公司C", value: "companyC" },
      ],
      supplierOptions: [
        { label: "供应商A", value: "supplierA" },
        { label: "供应商B", value: "supplierB" },
        { label: "供应商C", value: "supplierC" },
      ],
      varietyOptions: [
        { label: "螺纹钢", value: "rebar" },
        { label: "线材", value: "wire" },
        { label: "板材", value: "plate" },
        { label: "型材", value: "section" },
      ],
      materialOptions: [
        { label: "Q235", value: "q235" },
        { label: "Q345", value: "q345" },
        { label: "HRB400", value: "hrb400" },
        { label: "HRB500", value: "hrb500" },
      ],
      specificationOptions: [
        { label: "Φ12", value: "12" },
        { label: "Φ14", value: "14" },
        { label: "Φ16", value: "16" },
        { label: "Φ18", value: "18" },
        { label: "Φ20", value: "20" },
      ],
      meterLengthOptions: [
        { label: "6米", value: "6" },
        { label: "9米", value: "9" },
        { label: "12米", value: "12" },
      ],
      warehouseOptions: [
        { label: "仓库A", value: "warehouseA" },
        { label: "仓库B", value: "warehouseB" },
        { label: "仓库C", value: "warehouseC" },
      ],
      weightOptions: [
        { label: "1吨", value: "1" },
        { label: "2吨", value: "2" },
        { label: "5吨", value: "5" },
        { label: "10吨", value: "10" },
      ],
    };
  },
  methods: {
    // 新增产品项
    addProductItem() {
      this.productList.push({
        variety: "",
        material: "",
        specification: "",
        meterLength: "",
        warehouse: "",
        pieceWeight: 0,
        purchasePieces: 0,
        purchaseWeight: "",
        purchasePrice: 0,
      });
    },
    // 删除产品项
    deleteProductItem(index) {
      this.productList.splice(index, 1);
    },
    // 计算采购价
    calculatePrice(row) {
      // 简单的计算逻辑：采购价 = 件重 × 采购件数 × 重量系数
      const weightFactor = row.purchaseWeight
        ? parseFloat(row.purchaseWeight)
        : 0;
      row.purchasePrice = (
        row.pieceWeight *
        row.purchasePieces *
        weightFactor
      ).toFixed(2);
    },
    // 提交表单
    submitForm() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          // 验证产品明细（如果选择了产品）
          if (
            this.form.selectProduct === "yes" &&
            this.productList.length === 0
          ) {
            this.$modal.msgError("请至少添加一条产品明细");
            return;
          }

          // 提交逻辑
          this.$modal
            .confirm("确认提交付款申请？")
            .then(() => {
              this.$modal.msgSuccess("提交成功");
              // 这里可以添加实际的提交逻辑
            })
            .catch(() => {});
        }
      });
    },
    // 取消
    cancel() {
      this.$modal
        .confirm("确定要取消吗？")
        .then(() => {
          this.$router.back();
        })
        .catch(() => {});
    },
  },
};
</script>

<style lang="scss" scoped>
.app-container {
  padding: 20px;
}

.el-card {
  margin-bottom: 20px;
}

.el-table {
  margin-top: 10px;
}
</style>
