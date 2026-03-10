<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" :label-width="labelWidth">
        <el-form-item label="本方公司:" prop="deptId">
          <el-select v-model="queryParams.deptId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="客户名称:" prop="customerId">
          <el-select v-model="queryParams.customerId" class="form-input" placeholder="请选择客户名称" filterable clearable>
            <el-option v-for="item in customerOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称:">
          <el-select
            v-model="queryParams.projectId"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loading"
          >
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="产品名称:" prop="productType">
          <el-select v-model="queryParams.productType" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in optionsProduct" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="材质:">
          <el-select v-model="queryParams.material" placeholder="请选择材质" class="form-input" filterable clearable>
            <el-option v-for="item in materialOptions" :key="item.value" :label="item.label" :value="item.value" />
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
        <el-form-item label="仓库:" prop="warehouseId">
          <el-select v-model="queryParams.warehouseId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in optionsWarehouse" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="规格:" prop="specification">
          <el-select v-model="queryParams.specification" placeholder="请选择规格" class="form-input" filterable clearable>
            <el-option v-for="item in specificationOptions" :key="item.value" :label="item.label" :value="item.value" />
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
        plain
        icon="el-icon-download"
        class="form-btn"
        size="mini"
        @click="handleExport"
      >导出</el-button>
    </div>
    <!-- 表格区域 -->
    <div class="form-table">
      <el-table show-summary :summary-method="getTableSummaries" :data="outDetailsList" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600">
        <el-table-column type="index" align="center" label="序号" width="50" />
        <el-table-column prop="deptName" align="center" label="本方公司" width="200" />
        <el-table-column prop="customerName" align="center" label="客户名称" width="160" />
        <el-table-column prop="projectName" align="center" label="项目名称" width="210" :show-overflow-tooltip="true" />
        <el-table-column prop="salesOrderNo" align="center" label="订单编号" width="210" :show-overflow-tooltip="true" />
        <el-table-column prop="settleNo" align="center" label="结算编号" width="210" />
        <!-- <el-table-column prop="settleDate" align="center" label="结算时间" width="130" /> -->
        <el-table-column label="结算时间" align="center" prop="settleDate" width="160">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.settleDate, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <!-- <el-table-column prop="productType" align="center" label="品种" /> -->
        <el-table-column prop="material" align="center" label="库存材质" width="130" />
        <el-table-column prop="material" align="center" label="合同材质" width="130" />
        <el-table-column prop="specification" align="center" label="规格" width="130" />
        <el-table-column prop="length" align="center" label="米数" width="100" />
        <el-table-column prop="warehouseName" align="center" label="仓库" width="130" />
        <el-table-column prop="quantity" align="center" label="结算件数" />
        <el-table-column prop="weight" align="center" label="结算重量/T" width="130" />
        <el-table-column prop="unitPrice" align="center" label="结算单价" />
        <el-table-column prop="amount" align="center" label="结算总价" />
        <el-table-column prop="createTime" label="创建时间" align="center" width="170" fixed="right" />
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
import { listOutboundDetailIn, getInboundDetailOutExport } from '@/api/bus/warehouseTransaction.js'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { listOurCompanyAll, listCustomerAll, getProductAll } from '@/api/bus/index.js'
import { listProductType, listProductMaterial, listProductSpec } from '@/api/bus/product.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary'

export default {
  // 出库明细
  name: 'OutDetails',
  data() {
    return {
      labelWidth: '120px',
      loading2: false,
      loading: false,
      specificationOptions: [],
      materialOptions: [],
      projectOptions: [],
      customerOptions: [],
      optionsWarehouse: [],
      companyOptions: [],
      optionsProduct: [],
      total: 0,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        deptId: '',
        customerId: '',
        projectId: '',
        productType: '',
        material: '',
        warehouseId: '',
        specification: ''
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
    this.getProductList()
    this.getCompanyList()
    this.getSpecification()
  },
  mounted() {

  },
  methods: {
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
      })
    },
    // 查询产品规格
    getSpecification() {
      listProductSpec().then(res => {
        if (res.code === 200) {
          this.specificationOptions = res.rows.map(item => ({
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
    // 获取项目
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loading2 = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        pageNum: 1,
        pageSize: 100,
        projectName: query
      }).then(res => {
        if (res.code === 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(() => {
        this.projectOptions = []
      }).finally(() => {
        this.loading2 = false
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
      listWarehouseAll().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsWarehouse = res.rows.map(item => ({
            label: item.warehouseName,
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
    // 获取产品品种
    getProductList() {
      listProductType().then(res => {
        if (res.code === 200) {
          this.optionsProduct = res.rows.map(item => ({
            label: item,
            value: item
          }))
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
        projectId: '',
        productType: '',
        material: '',
        warehouseId: '',
        specification: ''
      }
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
        const res = await getInboundDetailOutExport(params)
        this.downloadFile(res) // 复用上面的通用下载方法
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
