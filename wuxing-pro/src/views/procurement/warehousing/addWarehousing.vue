<template>
  <div class="app-container">
    <!-- 基本信息区域 -->
    <el-card header="基本信息" style="margin-bottom: 20px">
      <el-form ref="form" :model="form" :rules="rules" label-width="150px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="采购入库编号" prop="warehousingNo">
              <el-input
                v-model="form.warehousingNo"
                placeholder="请输入采购入库编号"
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
                placeholder="请选择供应商名称"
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
            <el-form-item label="是否关联框架合同" prop="relatedContract">
              <el-radio-group
                v-model="form.relatedContract"
                @change="handleContractChange"
              >
                <el-radio label="yes">是</el-radio>
                <el-radio label="no">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="请选择合同"
              prop="contractId"
              v-if="form.relatedContract === 'yes'"
            >
              <el-select
                v-model="form.contractId"
                placeholder="请选择合同"
                style="width: 100%"
              >
                <el-option
                  v-for="item in contractOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="备注" prop="remark">
              <el-input
                v-model="form.remark"
                type="textarea"
                :rows="3"
                placeholder="请输入备注信息"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 产品明细表格 -->
    <el-card header="产品明细">
      <div style="margin-bottom: 15px">
        <el-button type="primary" size="small" @click="addProductItem">
          <i class="el-icon-plus"></i> 新增产品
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
              @change="handleProductChange(scope.row)"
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
        <el-table-column label="规格" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.specification"
              placeholder="请选择规格"
              size="small"
              @change="handleProductChange(scope.row)"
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
              @change="handleProductChange(scope.row)"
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
        <el-table-column label="钢厂" align="center">
          <template #default="scope">
            <el-select
              v-model="scope.row.steelMill"
              placeholder="请选择钢厂"
              size="small"
              @change="handleProductChange(scope.row)"
            >
              <el-option
                v-for="item in steelMillOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="件重" align="center">
          <template #default="scope">
            <el-input v-model="scope.row.pieceWeight" readonly size="small" />
          </template>
        </el-table-column>
        <el-table-column label="入库件数" width="120" align="center">
          <template #default="scope">
            <el-input-number
              v-model="scope.row.warehousingPieces"
              :min="0"
              :precision="0"
              controls-position="right"
              size="small"
              @change="calculateTotalAmount(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="入库重量" align="center">
          <template #default="scope">
            <el-input-number
              v-model="scope.row.warehousingWeight"
              :min="0"
              :precision="2"
              controls-position="right"
              size="small"
              @change="calculateTotalAmount(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="入库总价" align="center">
          <template #default="scope">
            <el-input v-model="scope.row.totalAmount" readonly size="small" />
          </template>
        </el-table-column>
        <el-table-column label="采购参考成本价" align="center">
          <template #default="scope">
            <el-input
              v-model="scope.row.referenceCostPrice"
              readonly
              size="small"
            />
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

      <!-- 合计信息 -->
      <div style="margin-top: 15px; text-align: right">
        <span style="margin-right: 20px">总件数：{{ totalPieces }}</span>
        <span style="margin-right: 20px">总重量：{{ totalWeight }} 吨</span>
        <span>总金额：{{ totalAmount }} 元</span>
      </div>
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
  name: "AddWarehousing",
  data() {
    return {
      // 表单数据
      form: {
        warehousingNo: "",
        ourCompany: "",
        supplierName: "",
        accountBalance: "0.00",
        receivedInvoice: "0.00",
        unreceivedInvoice: "0.00",
        relatedContract: "no",
        contractId: "",
        remark: "",
      },
      // 表单验证规则
      rules: {
        warehousingNo: [
          { required: true, message: "请输入采购入库编号", trigger: "blur" },
        ],
        ourCompany: [
          { required: true, message: "请选择本方公司", trigger: "change" },
        ],
        supplierName: [
          { required: true, message: "请选择供应商名称", trigger: "change" },
        ],
        contractId: [
          { required: true, message: "请选择合同", trigger: "change" },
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
      steelMillOptions: [
        { label: "宝钢", value: "baosteel" },
        { label: "鞍钢", value: "ansteel" },
        { label: "武钢", value: "wusteel" },
        { label: "首钢", value: "shougang" },
        { label: "沙钢", value: "shagang" },
      ],
    };
  },
  computed: {
    // 计算总件数
    totalPieces() {
      return this.productList.reduce(
        (sum, item) => sum + (item.warehousingPieces || 0),
        0
      );
    },
    // 计算总重量
    totalWeight() {
      return this.productList
        .reduce((sum, item) => sum + (item.warehousingWeight || 0), 0)
        .toFixed(2);
    },
    // 计算总金额
    totalAmount() {
      return this.productList
        .reduce((sum, item) => sum + (item.amount || 0), 0)
        .toFixed(2);
    },
  },
  methods: {
    // 新增产品项
    addProductItem() {
      this.productList.push({
        variety: "",
        specification: "",
        meterLength: "",
        steelMill: "",
        pieceWeight: "",
        warehousingPieces: 0,
        warehousingWeight: 0,
        totalAmount: 0,
        referenceCostPrice: "",
      });
    },
    // 删除产品项
    deleteProductItem(index) {
      this.productList.splice(index, 1);
    },
    // 处理产品变化
    handleProductChange(row) {
      // 根据品种、规格、米数、钢厂自动带出件重和采购参考成本价
      if (
        row.variety &&
        row.specification &&
        row.meterLength &&
        row.steelMill
      ) {
        // 模拟自动带出数据
        row.pieceWeight = "2.5"; // 示例件重
        row.referenceCostPrice = "4500.00"; // 示例采购参考成本价
      }
    },
    // 计算入库总价
    calculateTotalAmount(row) {
      // 入库总价 = 入库重量 * 采购参考成本价
      if (row.warehousingWeight && row.referenceCostPrice) {
        row.totalAmount = (
          row.warehousingWeight * parseFloat(row.referenceCostPrice)
        ).toFixed(2);
      }
    },
    // 提交表单
    submitForm() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          // 验证产品明细
          if (this.productList.length === 0) {
            this.$modal.msgError("请至少添加一条产品明细");
            return;
          }

          // 提交逻辑
          this.$modal
            .confirm("确认提交入库申请？")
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
          // 关闭抽屉或返回上一页
          this.$emit("close");
        })
        .catch(() => {});
    },
    // 处理合同选择变化
    handleContractChange(value) {
      if (value === "no") {
        this.form.contractId = "";
      }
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
