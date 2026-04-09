<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" :label-width="labelWidth">
        <el-form-item label="出库类型:" prop="sourceType">
          <el-select v-model="queryParams.sourceType" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in sourceTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="材质:">
          <el-select v-model="queryParams.material" placeholder="请选择材质" class="form-input" filterable clearable @change="handleMaterialChange">
            <el-option v-for="item in materialOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="规格:" prop="specification">
          <el-select v-model="queryParams.specification" placeholder="请选择规格" class="form-input" filterable clearable @change="handleSpecificationChange">
            <el-option v-for="item in specificationOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="米数:" prop="length">
          <el-select v-model="queryParams.length" placeholder="请选择米数" class="form-input" filterable clearable>
            <el-option v-for="item in lengthOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="仓库:" prop="warehouseId">
          <el-select v-model="queryParams.warehouseId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in optionsWarehouse" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="客户:" prop="customerId">
          <el-select v-model="queryParams.customerId" class="form-input" placeholder="请选择客户名称" filterable clearable>
            <el-option v-for="item in customerOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="本方公司:" prop="deptId">
          <el-select v-model="queryParams.deptId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="结算时间:">
          <el-date-picker
            v-model="dateRange"
            class="form-input"
            value-format="yyyy-MM-dd"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 导出区域 -->
    <div class="form-function btn-group">
      <el-button
        v-hasPermi="['system:post:export']"
        type="primary"
        plain
        icon="el-icon-download"
        class="form-btn"
        size="mini"
        @click="handleExport"
      >导出</el-button>
    </div>
    <!-- 表格区域 -->
    <div class="form-table">
      <el-table ref="mainTable" border show-summary :summary-method="getTableSummaries" :data="outDetailsList" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600">

        <!-- <el-table-column prop="settleDate" align="center" label="结算时间" width="130" /> -->
        <!-- <el-table-column label="结算时间" align="center" prop="settleDate" width="160">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.settleDate, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column> -->
        <el-table-column prop="sourceType" align="center" label="出库类型" :formatter="formatSourceType" />
        <!-- <el-table-column prop="productType" align="center" label="品种" /> -->
        <el-table-column prop="material" align="center" label="材质" />
        <!-- <el-table-column prop="material" align="center" label="合同材质" /> -->
        <el-table-column prop="specification" align="center" label="规格" />
        <el-table-column prop="length" align="center" label="米数" />
        <el-table-column prop="warehouseName" align="center" label="仓库" />
        <el-table-column prop="quantity" align="center" label="结算件数" />
        <el-table-column prop="weight" align="center" label="结算重量/T" />
        <el-table-column prop="unitPrice" align="center" label="结算单价" />
        <el-table-column prop="amount" align="center" label="结算总价" />
        <el-table-column prop="pieceWeight" align="center" label="件重" />
        <el-table-column prop="deptName" align="center" label="本方公司" />
        <el-table-column prop="customerName" align="center" label="客户名称" />
        <el-table-column prop="projectName" align="center" label="项目名称" />
        <el-table-column prop="salesOrderNo" align="center" label="订单编号" />
        <el-table-column prop="settleNo" align="center" label="结算编号" />
        <el-table-column prop="createTime" label="创建时间" align="center" />
      </el-table>
      <pagination
        :total="total"
        :page.sync="queryParams.pageNum"
        :limit.sync="queryParams.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList"
      />
    </div>
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="exportData"
      :fields="excelFields"
      :name="exportFileName"
      worksheet="outDetails"
      class="hidden"
    />
  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
import { listOutboundDetailIn } from '@/api/bus/warehouseTransaction.js'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index.js'
import { listProductMaterial, listProductSpec, listProductLength } from '@/api/bus/product.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
import VueJsonExcel from 'vue-json-excel'

export default {
  // 出库明细
  name: 'OutDetails',
  components: {
    VueJsonExcel
  },
  mixins: [useColumnAutoWidth],
  data() {
    return {
      labelWidth: '120px',
      loading2: false,
      loading: false,
      showExcelExport: false,
      exportData: [],
      exportFileName: '',
      excelFields: {
        '出库类型': 'sourceTypeLabel',
        '材质': 'material',
        '规格': 'specification',
        '米数': 'length',
        '仓库': 'warehouseName',
        '结算件数': 'quantity',
        '结算重量/T': 'weight',
        '结算单价': 'unitPrice',
        '结算总价': 'amount',
        '件重': 'pieceWeight',
        '本方公司': 'deptName',
        '客户名称': 'customerName',
        '项目名称': 'projectName',
        '订单编号': 'salesOrderNo',
        '结算编号': 'settleNo',
        '创建时间': 'createTime'
      },
      sourceTypeOptions: [
        { label: '销售出库', value: 3 },
        { label: '采购收票调整', value: 6 }
      ],
      specificationOptions: [],
      materialOptions: [],
      customerOptions: [],
      lengthOptions: [],
      optionsWarehouse: [],
      companyOptions: [],
      total: 0,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        deptId: '',
        customerId: '',
        sourceType: '',
        material: '',
        warehouseId: '',
        specification: '',
        length: ''
      },
      // 日期范围
      dateRange: [],
      // 出库表格数据
      outDetailsList: [{
        serialNumber: 1,
        ourCompany: '示例钢铁集团',
        customerName: '某某建设有限公司',
        projectName: '城市中心项目',
        orderNumber: 'PO20241027001',
        settlementNumber: 'ST20241027001',
        settlementTime: '2024-10-27',
        variety: '螺纹钢',
        inventoryMaterial: 'HRB400E',
        contractMaterial: 'HRB400E',
        specification: 'Φ25mm*12m',
        meterCount: 1200,
        steelMill: '华东钢铁厂',
        warehouse: '一号中心仓库',
        settlementPieceCount: 100,
        settlementWeight: 28.5,
        settlementUnitPrice: 3850.00,
        settlementTotalPrice: 109725.00
      }]
    }
  },
  created() {
    this.getList()
    this.getMaterial()
    this.getCustomer()
    this.getWarehouse()
    this.getCompanyList()
    this.getSpecification()
    this.getLength()
  },
  
  methods: {
    formatSourceType(row, column, cellValue) {
      const val = Number(cellValue)
      const typeMap = {
        3: '销售出库',
        6: '采购收票调整'
      }
      return typeMap[val] || (cellValue == null || cellValue === '' ? '-' : String(cellValue))
    },
    /** 查询列表 */
    getList() {
      this.loading = true
      const params = {
        ...this.queryParams,
        beginCreateTime: this.dateRange[0],
        endCreateTime: this.dateRange[1]
      }
      listOutboundDetailIn(params).then(response => {
        this.outDetailsList = response.rows
        this.total = response.total
        this.loading = false
        this.autoFitColumns('mainTable')
      })
    },
    handleMaterialChange(value) {
      this.queryParams.specification = ''
      this.queryParams.length = ''

      if (!value) {
        this.getSpecification()
        this.getLength()
        return
      }

      this.getSpecification({ material: value })
      this.getLength({ material: value })
    },
    handleSpecificationChange(value) {
      const material = this.queryParams.material
      this.queryParams.length = ''

      if (!material) {
        this.getLength()
        return
      }

      if (!value) {
        this.getLength({ material })
        return
      }

      this.getLength({ material, specification: value })
    },
    // 查询产品规格
    getSpecification(query = {}) {
      listProductSpec(query).then(res => {
        if (res.code === 200) {
          this.specificationOptions = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 查询产品米数
    getLength(query = {}) {
      listProductLength(query).then(res => {
        if (res.code === 200) {
          const list = res.rows || res.data || []
          this.lengthOptions = list.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 查询产品材质
    getMaterial() {
      listProductMaterial().then(res => {
        if (res.code === 200) {
          this.materialOptions = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 获取客户信息
    getCustomer() {
      // 这里可以添加搜索逻辑
      listCustomerAll().then(res => {
        if (res.code === 200) {
          this.customerOptions = res.rows.map(item => ({
            label: item.customerName,
            value: item.id
          }))
        }
      })
    },
    // 获取仓库全部数据
    getWarehouse() {
      listWarehouseAll({ warehouseType: 1 }).then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsWarehouse = res.rows.map(item => ({
            label: item.warehouseName + '(' + (item.categoryType === 1 ? '良品库' : '不良品库') + ')',
            value: item.id
          }))
        }
      })
    },
    // 本方公司
    getCompanyList() {
      listOurCompanyAll().then(res => {
        if (res.code === 200) {
          this.companyOptions = res.data
        }
      })
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryParams')
      this.dateRange = []
      this.queryParams = {
        pageNum: 1,
        pageSize: 100,
        deptId: '',
        customerId: '',
        sourceType: '',
        material: '',
        warehouseId: '',
        specification: '',
        length: ''
      }
      this.getSpecification()
      this.getLength()
      this.getList()
    },
    /** 导出按钮操作 */
    buildExportData(list = []) {
      return list.map(item => ({
        ...item,
        sourceTypeLabel: this.formatSourceType(null, null, item.sourceType)
      }))
    },
    formatExportDate(date) {
      const pad = value => String(value).padStart(2, '0')
      return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`
    },
    async handleExport() {
      const params = {
        ...this.queryParams,
        pageNum: 1,
        pageSize: this.total || this.queryParams.pageSize,
        beginCreateTime: this.dateRange[0],
        endCreateTime: this.dateRange[1]
      }
      try {
        const res = await listOutboundDetailIn(params)
        const rows = res.rows || []
        if (!rows.length) {
          this.$message.warning('暂无数据导出')
          return
        }
        this.exportData = this.buildExportData(rows)
        this.exportFileName = `出库明细_${this.formatExportDate(new Date())}.xls`
        this.showExcelExport = true
        this.$nextTick(() => {
          if (this.$refs.excelExport && this.$refs.excelExport.$el) {
            this.$refs.excelExport.$el.click()
          }
          setTimeout(() => {
            this.showExcelExport = false
            this.exportData = []
            this.exportFileName = ''
          }, 1000)
        })
      } catch (e) {
        console.error(e)
        this.$message.error('导出失败')
      }
    },
    downloadFile(axiosRes) {
      const blob = axiosRes.data || axiosRes // 兼容只传 Blob
      const fileName = `出库明细_${new Date().getTime()}.xlsx` // 后端没给文件名时默认

      if (window.navigator && window.navigator.msSaveOrOpenBlob) {
        // IE/Edge
        window.navigator.msSaveOrOpenBlob(blob, fileName)
      } else {
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.style.display = 'none'
        link.href = url
        link.download = fileName
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
      }
      this.$message.success('导出成功')
    }
  }
}
</script>
<style scoped>
.form-input {
  width: 220px;
}
</style>
