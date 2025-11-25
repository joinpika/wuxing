<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="68px">
      <el-form-item label="供应商" prop="steelMillId">
        <el-select v-model="queryParams.steelMillId" placeholder="请选择" class="form-input">
          <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="入库单号" prop="receiptDoc">
        <el-input
          v-model="queryParams.receiptDoc"
          placeholder="请输入入库单号"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>

      <el-form-item label="产品名称" prop="productType">
        <el-select v-model="queryParams.productType" placeholder="请选择" class="form-input">
          <el-option v-for="item in optionsProduct" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </el-form-item>

      <el-form-item label="入库日期">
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

      <el-form-item label="材质">
        <el-select v-model="queryParams.material" placeholder="请选择材质" style="width: 180px;">
          <el-option
            v-for="item in materialOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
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
        >导出</el-button>
      </el-col>
      <!-- <right-toolbar :show-search.sync="showSearch" @queryTable="getList" /> -->
    </el-row>
    <!-- 表格区域 -->
    <el-table :data="inDetailsList" border style="width: 100%">
      <el-table-column type="index" align="center" label="序号" width="50" />
      <el-table-column prop="steelMillName" align="center" label="供应商" width="160" />
      <el-table-column prop="deptName" align="center" label="本方公司" width="200" />
      <el-table-column prop="purchaseOrderNo" align="center" label="入库单号" width="210" />
      <el-table-column prop="createTime" align="center" label="入库时间" width="210" />
      <el-table-column prop="productType" align="center" label="品种" />
      <el-table-column prop="material" align="center" label="材质" width="100" />
      <el-table-column prop="specification" align="center" label="规格" width="130" />
      <el-table-column prop="length" align="center" label="米数" width="100" />
      <el-table-column prop="steelMillName" align="center" label="钢厂" width="130" />
      <el-table-column prop="warehouseName" align="center" label="仓库" />
      <el-table-column prop="pieceWeight" align="center" label="件重" />
      <el-table-column prop="quantity" align="center" label="入库件数" />
      <el-table-column prop="weight" align="center" label="入库重量" />
      <el-table-column prop="unitPrice" align="center" label="入库单价" />
      <el-table-column prop="amount" align="center" label="总金额" width="100" fixed="right" />
    </el-table>
    <pagination
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
import { listInboundDetailIn, getinboundDetailExport } from '@/api/bus/warehouseTransaction.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { listProductType, listProductMaterial } from '@/api/bus/product.js'

export default {
  // 入库明细
  name: 'InDetails',
  data() {
    return {
      materialOptions: [],
      optionsProduct: [],
      optionsSteelMill: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        steelMillId: '',
        receiptDoc: '',
        productType: '',
        material: ''
      },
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
    this.getProductList()
  },
  mounted() {

  },
  methods: {

    // 查询产品材质
    getMaterial() {
      listProductMaterial().then(res => {
        if (res.code === 200) {
          this.materialOptions = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 获取产品品种
    getProductList() {
      listProductType().then(res => {
        console.log(res, '产品全部数据')
        if (res.code === 200 && res.data.length > 0) {
          this.optionsProduct = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 获取钢厂全部数据
    getListSteelMill() {
      listSteelMill().then(res => {
        console.log(res, '钢厂全部数据')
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
      console.log('this.queryParams :>> ', this.queryParams)
      listInboundDetailIn(this.queryParams).then(response => {
        console.log('入库查询列表 :>> ', response)
        this.inDetailsList = response.rows
        this.total = response.total
        // this.loading = false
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
        pageSize: 10,
        steelMillId: '',
        receiptDoc: '',
        productType: '',
        material: ''
      }
      this.getList()
    },
    /** 导出按钮操作 */
    async handleExport() {
      const params = {
        ...this.queryParams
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

</style>
