<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form
      ref="queryForm"
      :inline="true"
      :model="queryParams"
      size="small"
      label-width="68px"
    >
      <el-form-item label="品种" prop="variety">
        <el-select
          v-model="queryParams.variety"
          placeholder="请选择品种"
          filterable
          clearable
          @keyup.enter.native="handleQuery"
        >
          <el-option
            v-for="item in varietyOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="材质" prop="material">
        <el-select
          v-model="queryParams.material"
          placeholder="请选择材质"
          filterable
          clearable
          @keyup.enter.native="handleQuery"
        >
          <el-option
            v-for="item in materialOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="规格" prop="specification">
        <el-select
          v-model="queryParams.specification"
          placeholder="请选择规格"
          filterable
          clearable
          @keyup.enter.native="handleQuery"
        >
          <el-option
            v-for="item in specificationOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="日期搜索">
        <el-date-picker
          v-model="dateRange"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        />
      </el-form-item>
      <el-form-item label="业务员" prop="salesperson">
        <el-select
          v-model="queryParams.salesperson"
          placeholder="请选择业务员"
          clearable
          style="width: 200px"
        >
          <el-option
            v-for="item in salespersonOptions"
            :key="item.userId"
            :label="item.nickName"
            :value="item.userId"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          icon="el-icon-search"
          size="mini"
          @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
          >重置</el-button
        >
      </el-form-item>
    </el-form>
    <!-- 导出区域 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['system:post:export']"
          type="primary"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          >导出</el-button
        >
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>
    <!-- 表格区域 -->
    <el-table :data="ledgerList" border show-summary style="width: 100%">
      <!-- <el-table-column prop="date" align="center" label="日期" width="130" /> -->
      <el-table-column
        prop="deptName"
        align="center"
        label="本方公司"
        width="180"
      />
      <el-table-column
        prop="customerName"
        align="center"
        label="客户名称"
        width="180"
      />
      <el-table-column
        prop="projectName"
        align="center"
        label="项目"
        width="160"
      />
      <el-table-column prop="salesmanName" align="center" label="业务员" />
      <el-table-column
        prop="deliveryDate"
        align="center"
        label="发货日期"
        width="130"
      />
      <el-table-column
        prop="logisticsCompany"
        align="center"
        label="物流公司"
        width="160"
      />
      <el-table-column
        prop="orderDate"
        align="center"
        label="下单日期"
        width="130"
      />
      <el-table-column
        prop="orderNo"
        align="center"
        label="销售订单编号"
        width="160"
      />
      <el-table-column
        prop="settleNo"
        align="center"
        label="结算单"
        width="160"
      />
      <el-table-column prop="material" align="center" label="品种" />
      <el-table-column
        prop="material"
        align="center"
        label="库存材质"
        width="130"
      />
      <el-table-column
        prop="contractMaterial"
        align="center"
        label="合同材质"
        width="130"
      />
      <el-table-column
        prop="specification"
        align="center"
        label="规格"
        width="130"
      />
      <el-table-column prop="length" align="center" label="米数" />
      <el-table-column
        prop="settleQuantity"
        align="center"
        label="结算件数"
        width="100"
      />
      <el-table-column
        prop="settleWeight"
        align="center"
        label="结算重量"
        width="100"
      />
      <el-table-column
        prop="settleAmout"
        align="center"
        label="结算总金额"
        width="100"
      />
      <el-table-column prop="invoiceWeight" align="center" label="开票重量" />
      <el-table-column
        prop="invoiceUnitPrice"
        align="center"
        label="开票单价"
      />
      <el-table-column
        prop="invoiceAmout"
        align="center"
        label="开票总金额"
        width="130"
      />
      <el-table-column
        prop="freightUnitPrice"
        align="center"
        label="销售运费单价"
        width="100"
      />
      <el-table-column
        prop="freightAmount"
        align="center"
        label="销售运费合计"
        width="100"
      />
      <el-table-column prop="collectionAmount" align="center" label="收款" />
      <el-table-column prop="rebateAmount" align="center" label="滞纳金" />
      <el-table-column prop="rebateAmount" align="center" label="返利" />
      <el-table-column
        prop="acceptanceDiscountAmount"
        align="center"
        label="承兑贴息"
      />
      <el-table-column
        prop="shouldReceive"
        align="center"
        label="应收金额"
        fixed="right"
      />
    </el-table>
  </div>
</template>

<script>
import { listProduct } from "@/api/bus/product.js";
import { listUser } from "@/api/system/user.js";
// import { listLedger } from '@/api/statistics/ledger'
import { listCustomerLedger } from "@/api/statistics/customerLedger.js";

export default {
  // 客户台账
  name: "CustomerLedger",
  data() {
    return {
      // 遮罩层
      loading: false,
      // 品种选项
      varietyOptions: [
        { label: "螺纹钢", value: "螺纹钢" },
        { label: "线材", value: "线材" },
        { label: "型钢", value: "型钢" },
        { label: "钢板", value: "钢板" },
        { label: "圆钢", value: "圆钢" },
        { label: "角钢", value: "角钢" },
        { label: "槽钢", value: "槽钢" },
        { label: "工字钢", value: "工字钢" },
      ],
      // 材质选项
      materialOptions: [
        { label: "HRB400E", value: "HRB400E" },
        { label: "HRB500E", value: "HRB500E" },
        { label: "Q235B", value: "Q235B" },
        { label: "Q345B", value: "Q345B" },
        { label: "45#", value: "45#" },
        { label: "20#", value: "20#" },
        { label: "16Mn", value: "16Mn" },
        { label: "304不锈钢", value: "304不锈钢" },
      ],
      // 规格选项
      specificationOptions: [
        { label: "Φ6-8mm", value: "Φ6-8mm" },
        { label: "Φ10-12mm", value: "Φ10-12mm" },
        { label: "Φ14-16mm", value: "Φ14-16mm" },
        { label: "Φ18-25mm", value: "Φ18-25mm" },
        { label: "Φ28-32mm", value: "Φ28-32mm" },
        { label: "40*40mm", value: "40*40mm" },
        { label: "50*50mm", value: "50*50mm" },
        { label: "100*100mm", value: "100*100mm" },
      ],
      // 业务员选项
      salespersonOptions: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        variety: "",
        material: "",
        specification: "",
        salesperson: null,
        dateSearch: "",
        timePeriod: "",
      },
      // 日期范围
      dateRange: [],
      // 台账表格数据
      ledgerList: [
        {
          date: "2024-10-23",
          ourCompany: "华东钢铁贸易有限公司",
          customerName: "鑫盛机械制造厂",
          project: "XM-2024Q4-001",
          salesperson: "张明",
          deliveryDate: "2024-10-25",
          logisticsCompany: "德邦物流",
          orderDate: "2024-10-20",
          salesOrderNumber: "SO-20241020-085",
          settlementStatement: "JS-20241023-015",
          variety: "螺纹钢",
          inventoryMaterial: "HRB400E",
          contractMaterial: "HRB400E",
          specification: "Φ18-25mm",
          meterCount: 1250.5,
          settlementPieceCount: 150,
          settlementWeight: 36.275,
          totalSettlementAmount: 128560.0,
          invoiceWeight: 36.275,
          invoiceUnitPrice: 3540.0,
          totalInvoiceAmount: 128560.0,
          salesFreightUnitPrice: 120.0,
          totalSalesFreight: 4353.0,
          receipt: 120000.0,
          lateFee: 0.0,
          rebate: 2560.0,
          acceptanceDiscount: 850.0,
          amountReceivable: 4353.0,
        },
      ],
    };
  },
  created() {
    this.getSalespersonOptions();
    this.getList();
  },
  mounted() {},
  methods: {
    /** 查询列表 */
    getList() {
      this.loading = true;
      // 处理日期范围参数
      const params = {
        ...this.queryParams,
        beginTime: this.dateRange && this.dateRange[0] ? this.dateRange[0] : "",
        endTime: this.dateRange && this.dateRange[1] ? this.dateRange[1] : "",
      };
      listCustomerLedger(params).then((response) => {
        this.ledgerList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.queryParams = {
        pageNum: 1,
        pageSize: 10,
        variety: "",
        material: "",
        specification: "",
        salesperson: "",
        dateSearch: "",
        timePeriod: "",
      };
      this.dateRange = [];
      this.handleQuery();
    },
    /** 获取产品选项 */
    getProductOptions() {
      this.loading = true;
      listProduct({
        pageNum: 1,
        pageSize: 1000,
      })
        .then((response) => {
          if (response.code === 200) {
            console.log("产品数据 :>> ", response.rows);
            this.productOptions = response.rows;
          }
          this.loading = false;
        })
        .catch(() => {
          this.loading = false;
          // 模拟数据，用于测试
          this.productOptions = [
            { id: 1, productType: "螺纹钢", productCode: "LSG001" },
            { id: 2, productType: "线材", productCode: "XC001" },
            { id: 3, productType: "型钢", productCode: "XG001" },
            { id: 4, productType: "钢板", productCode: "GB001" },
          ];
        });
    },

    /** 获取业务员选项 */
    getSalespersonOptions() {
      this.loading = true;
      listUser({
        pageNum: 1,
        pageSize: 1000,
      })
        .then((response) => {
          if (response.code === 200) {
            this.salespersonOptions = response.rows.map((user) => ({
              userId: user.userId,
              nickName: user.nickName,
            }));
          }
          this.loading = false;
        })
        .catch((error) => {
          console.error("获取用户列表失败:", error);
          this.loading = false;
          // 模拟数据，用于测试
          this.salespersonOptions = [
            { userId: 1, nickName: "张三" },
            { userId: 2, nickName: "李四" },
            { userId: 3, nickName: "王五" },
            { userId: 4, nickName: "赵六" },
          ];
        });
    },

    /** 导出按钮操作 */
    handleExport() {
      this.download(
        "system/post/export",
        {
          ...this.queryParams,
        },
        `post_${new Date().getTime()}.xlsx`
      );
    },
  },
};
</script>
<style scoped></style>
