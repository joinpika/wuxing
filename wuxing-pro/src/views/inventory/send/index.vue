<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" :label-width="labelWidth">
        <el-form-item label="本方公司：" prop="deptId">
          <el-select v-model="queryParams.deptId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="客户名称：" prop="customerId">
          <el-select v-model="queryParams.customerId" class="form-input" placeholder="请选择客户名称" filterable clearable>
            <el-option v-for="item in customerOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称：">
          <el-select v-model="queryParams.projectId" placeholder="请输入查询" class="form-input" clearable filterable
            :remote="true" :remote-method="remoteMethod" :loading="loading">
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="品种：" prop="productType">
          <el-select v-model="queryParams.productType" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in optionsProduct" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item> -->
        <!-- <el-form-item label="材质：">
          <el-select v-model="queryParams.material" placeholder="请选择材质" class="form-input" filterable clearable>
            <el-option v-for="item in materialOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item> -->
        <el-form-item label="库存材质：">
          <el-select v-model="queryParams.material" placeholder="请选择材质" class="form-input" filterable clearable>
            <el-option v-for="dict in dict.type.bus_product_material" :key="dict.value" :label="dict.label"
              :value="dict.value" /></el-select>
        </el-form-item>
        <el-form-item label="合同材质：">
          <el-select v-model="queryParams.contractMaterial" placeholder="请选择材质" class="form-input" filterable clearable>
            <el-option v-for="dict in dict.type.bus_product_material" :key="dict.value" :label="dict.label"
              :value="dict.value" /> </el-select>
        </el-form-item>
        <el-form-item label="仓库：" prop="warehouseId">
          <el-select v-model="queryParams.warehouseId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in optionsWarehouse" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="规格：" prop="specification">
          <el-select v-model="queryParams.specification" placeholder="请选择规格" class="form-input" filterable clearable>
            <el-option v-for="item in specificationOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="发货时间：">
          <el-date-picker v-model="dateRange" class="form-input" value-format=" yyyy-MM-dd" type="daterange"
            range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="getList">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 导出区域 -->
    <div class="form-function btn-group">
      <el-button v-hasPermi="['system:post:export']" type="primary" class="form-btn" plain icon="el-icon-download"
        size="mini" @click="handleExport">导出</el-button>
    </div>

    <!-- 表格区域 -->
    <div class="form-table">
      <el-table ref="mainTable" border show-summary :summary-method="getTableSummaries" :data="sendList" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600">
        <el-table-column type="index" align="center" label="序号" />
        <el-table-column prop="deptName" align="center" label="本方公司" />
        <el-table-column prop="customerName" align="center" label="客户" />
        <el-table-column prop="projectName" align="center" label="项目" />
        <el-table-column prop="createTime" align="center" label="发货时间" />
        <!-- <el-table-column prop="productType" align="center" label="品种" /> -->
        <el-table-column prop="material" align="center" label="库存材质" />
        <el-table-column prop="contractMaterial" align="center" label="合同材质" />
        <el-table-column prop="specification" align="center" label="规格" />
        <el-table-column prop="length" align="center" label="米数" />
        <el-table-column prop="steelMillName" align="center" label="钢厂" />
        <el-table-column prop="warehouse" align="center" label="仓库" />
        <el-table-column prop="deliveryQuantity" align="center" label="发货件数" />
        <el-table-column prop="deliveryWeight" align="center" label="发货重量/T" />
        <el-table-column prop="deliveryNo" align="center" label="发货编号" />
        <el-table-column prop="createTime" label="创建时间" align="center" />
      </el-table>
      <pagination :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]" @pagination="getList" />
    </div>

    <!-- 用于Excel导出的组件，默认隐藏 -->
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="exportData"
      :fields="excelFields"
      :name="'发货明细_' + getExportDate() + '.xlsx'"
      worksheet="发货明细"
      class="hidden"
    />
  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
import { listSalesDeliveryDetail } from '@/api/bus/salesDeliveryDetail.js'
import { importWarehouse, listWarehouse } from '@/api/bus/warehouse.js'
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index.js'
import { listProductType, listProductMaterial, listProductSpec } from '@/api/bus/product.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary'
import { getToken } from '@/utils/auth'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
import VueJsonExcel from 'vue-json-excel'

export default {
  // 发库明细
  name: 'Send',
  components: {
    VueJsonExcel
  },
  mixins: [useColumnAutoWidth],
  dicts: [
    'bus_product_material'
  ],
  data() {
    return {
      specificationOptions: [],
      materialOptions: [],
      projectOptions: [],
      customerOptions: [],
      optionsWarehouse: [],
      companyOptions: [],
      optionsProduct: [],
      loading: false,
      loading2: false,
      total: 0,
      labelWidth: '120px',
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        deptId: undefined, // 本方公司
        customerId: undefined, // 客户
        projectId: undefined, // 项目
        // productType: undefined, // 品种
        material: undefined, // 材质
        contractMaterial: undefined, // 合同材质
        warehouseId: undefined, // 仓库
        specification: undefined // 规格
        // beginTime: undefined,       // 发货开始时间
        // endTime: undefined          // 发货结束时间
      },
      // 日期范围
      dateRange: [],
      // 出库表格数据
      sendList: [{
        serialNumber: 1,
        ourCompany: '示例钢铁集团',
        customerName: '某某建设有限公司',
        projectName: '城市中心项目',
        sendTime: '2024-10-27',
        variety: '螺纹钢',
        inventoryMaterial: 'HRB400E',
        contractMaterial: 'HRB400E',
        specification: 'Φ25mm*12m',
        meterCount: 1200,
        steelMill: '华东钢铁厂',
        warehouse: '一号中心仓库',
        sendPieceCount: 100,
        sendWeight: 28.5,
        sendNum: 3850.00
      }],
      // 导入
      uploadLoading: false,
      fileList: [],
      headersObj: {
        Authorization: 'Bearer ' + getToken()
      },
      // 导出相关配置
      showExcelExport: false,
      exportData: [],
      excelFields: {
        '本方公司': 'deptName',
        '客户': 'customerName',
        '项目': 'projectName',
        '发货时间': 'createTime',
        '库存材质': 'material',
        '合同材质': 'contractMaterial',
        '规格': 'specification',
        '米数': 'length',
        '钢厂': 'steelMillName',
        '仓库': 'warehouse',
        '发货件数': 'deliveryQuantity',
        '发货重量/T': 'deliveryWeight',
        '发货编号': 'deliveryNo',
        '创建时间': 'createTime'
      }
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
    beforeUpload(file) {
      const that = this
      this.$nextTick(function () {
        that.uploadLoading = true
      })

      if (file.size >= 10971520) {
        this.$message.warning('文件大小不超过10M')
        this.$nextTick(function () {
          that.uploadLoading = false
        })
        return false
      }
      const typeList = ['xls', 'xlsx']

      if (!typeList.includes(file.name.split('.').pop())) {
        this.$message.warning('请检查上传的文件格式')
        this.$nextTick(function () {
          that.uploadLoading = false
        })
        return false
      }
    },
    upLoadExcel(file) {
      const that = this
      const formData = new FormData()
      formData.append('file', file.file)
      if (file.file) {
        const uploadPromise = importWarehouse(formData)
        const timeoutPromise = new Promise(
          (_, reject) => setTimeout(() => reject(new Error('请求超时')), 180000) // 180000 毫秒 = 3 分钟
        )
        Promise.race([uploadPromise, timeoutPromise])
          .then((res) => {
            if (res !== undefined) {
              this.getList()
              this.$message.success('导入数据成功！')

              // 导入成功后将返回的数据导出到Excel
              if (res.data && Array.isArray(res.data)) {
                this.exportData = res.data
                this.showExcelExport = true
                this.$nextTick(() => {
                  // 触发导出按钮的点击事件
                  if (this.$refs.excelExport) {
                    this.$refs.excelExport.$el.click()
                  }
                  // 重置导出状态
                  setTimeout(() => {
                    this.showExcelExport = false
                    this.exportData = []
                  }, 1000)
                })
              }

              that.$nextTick(function () {
                that.uploadLoading = false
              })
            }
          })
          .catch((error) => {
            that.$nextTick(function () {
              that.uploadLoading = false
            })
            if (error.message === '请求超时') {
              this.$message.error('导入数据超时，请稍后重试。')
            } else {
              this.$message.error('导入失败')
            }
          })
      } else {
        this.$message.error('导入失败')
      }
    },
    /** 查询列表 */
    getList() {
      this.loading = true
      const params = {
        ...this.queryParams,
        beginTime: this.dateRange[0],
        endTime: this.dateRange[1]
      }
      listSalesDeliveryDetail(params).then(response => {
        this.sendList = response.rows
        this.total = response.total
        this.loading = false
        this.autoFitColumns('mainTable')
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
      listWarehouse().then(res => {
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
      this.dateRange = []
      this.queryParams = {
        pageNum: 1,
        pageSize: 100,
        deptId: undefined,
        customerId: undefined,
        projectId: undefined,
        productType: undefined,
        material: undefined,
        contractMaterial: undefined,
        warehouseId: undefined,
        specification: undefined
      }
      this.$nextTick(() => {
        this.getList()
      })
    },
    /** 导出按钮操作 */
    async handleExport() {
      const params = {
        ...this.queryParams,
        pageNum: 1,
        pageSize: this.total || this.queryParams.pageSize,
        beginTime: this.dateRange[0],
        endTime: this.dateRange[1]
      }
      try {
        const res = await listSalesDeliveryDetail(params)
        const rows = res.rows || []
        if (!rows.length) {
          this.$message.warning('暂无可导出的数据')
          return
        }
        this.exportData = rows
        this.showExcelExport = true
        this.$nextTick(() => {
          if (this.$refs.excelExport && this.$refs.excelExport.$el) {
            this.$refs.excelExport.$el.click()
          }
          setTimeout(() => {
            this.showExcelExport = false
            this.exportData = []
          }, 1000)
        })
      } catch (e) {
        console.error(e)
        this.$message.error('导出失败')
      }
    },
    getExportDate() {
      const date = new Date()
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      return `${year}${month}${day}`
    }

  }
}
</script>
<style scoped>
.form-input {
  width: 220px;
}
</style>
