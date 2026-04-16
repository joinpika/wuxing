<template>
  <div class="container">
    <div class="form-head mb-10">
      <!-- 搜索区域 -->
      <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" :label-width="labelWidth">
        <el-form-item label="入库类型:" prop="sourceType">
          <el-select v-model="queryParams.sourceType" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in sourceTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="供应商:" prop="steelMillId">
          <el-select v-model="queryParams.steelMillId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="材质:">
          <el-select v-model="queryParams.material" class="form-input" placeholder="请选择材质" filterable clearable @change="handleMaterialChange">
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
        <el-form-item label="入库日期:">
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
        <el-form-item label="入库单号:" prop="purchaseOrderNo">
          <el-input
            v-model="queryParams.purchaseOrderNo"
            class="form-input"
            placeholder="请输入入库单号"
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="本方公司:" prop="deptId">
          <el-select v-model="queryParams.deptId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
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
        class="form-btn"
        plain
        icon="el-icon-download"
        size="mini"
        @click="handleExport"
      >导出</el-button>
    </div>
    <!-- 表格区域 -->
    <div class="form-table">
      <el-table ref="mainTable" border show-summary :summary-method="getTableSummaries" :data="inDetailsList" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600" @body-scroll="onScroll">
        <!-- <el-table-column type="index" align="center" label="序号" width="50" /> -->
        <el-table-column prop="sourceType" align="center" label="入库类型" :formatter="formatSourceType" />
        <el-table-column prop="steelMillName" align="center" label="供应商" />
        
        <!-- <el-table-column prop="createTime" align="center" label="入库时间" /> -->
        <!-- <el-table-column prop="productType" align="center" label="品种" /> -->
        <el-table-column prop="material" align="center" label="材质" />
        <el-table-column prop="specification" align="center" label="规格" />
        <el-table-column prop="length" align="center" label="米数" />
        <el-table-column prop="warehouseName" align="center" label="仓库" />
        <el-table-column prop="quantity" align="center" label="入库件数">
          <template slot-scope="scope">
            <span :style="{ color: Number(scope.row.quantity) < 0 ? '#f56c6c' : '' }">
              {{ scope.row.quantity == null || scope.row.quantity === '' ? '-' : scope.row.quantity }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="weight" align="center" label="入库重量">
          <template slot-scope="scope">
            <span :style="{ color: Number(scope.row.weight) < 0 ? '#f56c6c' : '' }">
              {{ scope.row.weight == null || scope.row.weight === '' ? '-' : scope.row.weight }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="unitPrice" align="center" label="入库单价" />
        <el-table-column prop="amount" align="center" label="总金额" />
         <el-table-column prop="pieceWeight" align="center" label="件重" />
        <el-table-column prop="deptName" align="center" label="本方公司" />
        <el-table-column prop="purchaseOrderNo" align="center" label="入库单号" />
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
  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
import { listInboundDetailIn, getinboundDetailExport } from '@/api/bus/warehouseTransaction.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { listProductSpec, listProductMaterial, listProductLength } from '@/api/bus/product.js'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { listOurCompanyAll } from '@/api/bus/index.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  // 入库明细
  name: 'InDetails',
  mixins: [useColumnAutoWidth],
  data() {
    return {
      sourceTypeOptions: [
        { label: '采购', value: 1 },
        { label: '退货', value: 2 },
        { label: '召回', value: 5 },
        { label: '采购收票调整', value: 6 }
      ],
      materialOptions: [],
      specificationOptions: [],
      lengthOptions: [],
      optionsSteelMill: [],
      optionsWarehouse: [],
      companyOptions: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        sourceType: '',
        steelMillId: '',
        deptId: '',
        warehouseId: '',
        specification: '',
        length: '',
        purchaseOrderNo: '',
        material: ''
      },
      labelWidth: '120px',
      total: 0,
      // 日期范围
      dateRange: [],
      // 台账表格数据
      inDetailsList: [{
        serialNumber: '1',
        supplier: '钢材有限公司',
        ourCompany: '鑫旺制造集团',
        warehouseEntryNumber: 'RK202410240001',
        warehouseEntryTime: '2024-10-24',
        variety: '不锈钢卷',
        material: '304不锈钢',
        specification: '1.0mm×1250mm',
        meterCount: 350.5,
        steelMill: '马钢',
        warehouse: '总仓',
        pieceWeight: 25.8,
        inboundPieceCount: 50,
        inboundWeight: 1290.0,
        inboundUnitPrice: 15.8,
        totalAmount: 20382.00
      }]
    }
  },
  created() {
    this.getList()
    this.getListSteelMill()
    this.getMaterial()
    this.getSpecification()
    this.getLength()
    this.getWarehouse()
    this.getCompanyList()
  },
  mounted() {

  },
  methods: {
    formatSourceType(row, column, cellValue) {
      const val = Number(cellValue)
      const typeMap = {
        1: '采购',
        2: '退货',
        3: '销售出库',
        4: '调拨',
        5: '召回',
        6: '采购收票调整'
      }
      return typeMap[val] || (cellValue == null || cellValue === '' ? '-' : String(cellValue))
    },
    onScroll() {
      this.$nextTick(() => {
        this.$refs.myTable.doLayout() // 强制重新计算列位置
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
          this.lengthOptions = res.data.map(item => ({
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
    // 获取钢厂全部数据
    getListSteelMill() {
      listSteelMill().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsSteelMill = res.rows.map(item => ({
            label: item.supplierName,
            value: item.id
          }))
        }
      })
    },
    /** 查询列表 */
    getList() {
      // this.loading = true
      const params = {
        ...this.queryParams,
        beginCreateTime: this.dateRange[0],
        endCreateTime: this.dateRange[1]
      }
      listInboundDetailIn(params).then(response => {
        this.inDetailsList = response.rows
        this.total = response.total
        // this.loading = false
        this.autoFitColumns('mainTable')
      })
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm')
      this.dateRange = []
      this.queryParams = {
        pageNum: 1,
        pageSize: 100,
        sourceType: '',
        steelMillId: '',
        deptId: '',
        warehouseId: '',
        specification: '',
        length: '',
        purchaseOrderNo: '',
        material: ''
      }
      this.getSpecification()
      this.getLength()
      this.getList()
    },
    /** 导出按钮操作 */
    async handleExport() {
      const params = {
        ...this.queryParams,
        beginCreateTime: this.dateRange[0],
        endCreateTime: this.dateRange[1]
      }
      try {
        const res = await getinboundDetailExport(params)
        this.downloadFile(res) // 复用上面的通用下载方法
      } catch (e) {
        console.error(e)
        this.$message.error('导出失败')
      }
    },
    downloadFile(axiosRes) {
      const blob = axiosRes.data || axiosRes // 兼容只传 Blob
      const fileName = `入库明细_${new Date().getTime()}.xlsx` // 后端没给文件名时默认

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
