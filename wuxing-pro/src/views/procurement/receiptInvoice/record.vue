<template>
  <div class="receipt-record">
    <el-tabs v-model="activeTab" type="card" @tab-click="handleTabClick">
      <!-- 收票记录 -->
      <el-tab-pane label="收票记录" name="receiptList">
        <el-card> 
          <el-table :data="receiptList" border stripe show-summary :summary-method="getTableSummaries" height="600">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column label="收票登记编号" prop="invoiceReceiptNo" align="center" />
            <el-table-column label="本方公司" prop="deptName" align="center" />
            <el-table-column label="供应商" prop="supplierName" align="center" />
            <el-table-column label="收票金额" prop="invoiceAmount" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.invoiceAmount || '0' }} 元</span>
              </template>
            </el-table-column>
            <el-table-column label="创建人" prop="createBy" align="center" />
            <el-table-column label="收票时间" prop="invoiceDate" align="center" />
            <el-table-column label="操作" width="100" align="center" fixed="right">
              <template slot-scope="scope">
                <el-button type="text" size="small" @click="handleDetail(scope.row)">明细</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-tab-pane>

      <!-- 收票产品明细 -->
      <el-tab-pane label="收票产品明细" name="productDetail">
        <el-card> 

          <!-- 搜索组件 -->
          <el-form ref="searchFormRef" :model="searchForm" :inline="true" class="search-form">
            <el-form-item label="入库时间">
              <el-date-picker
                v-model="warehousingDateRange"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="yyyy-MM-dd"
                style="width: 240px;"
              />
            </el-form-item>
            <el-form-item label="入库单号">
              <el-input v-model="searchForm.warehouseTransactionNo" placeholder="请输入入库单号" style="width: 180px;" @keyup.enter.native="handleSearch" />
            </el-form-item>
            <el-form-item label="产品名称">
              <el-select
                v-model="searchForm.productType"
                placeholder="请选择产品名称"
                style="width: 180px;"
                filterable
                clearable
              >
                <el-option
                  v-for="item in productDataList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="材质">
              <el-select
                v-model="searchForm.material"
                placeholder="请选择材质"
                style="width: 180px;"
                filterable
                clearable
              >
                <el-option
                  v-for="item in materialOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="规格">
              <el-select
                v-model="searchForm.specification"
                placeholder="请选择规格"
                style="width: 180px;"
                filterable
                clearable
              >
                <el-option
                  v-for="item in specificationOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSearch">搜索</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-form>
          <!-- 操作按钮 -->
          <div style="margin-bottom: 20px;">
            <el-button type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
          </div>
          <!-- 表格 -->
          <el-table :data="pendingReceiptList" border stripe show-summary :summary-method="getTableSummaries" height="600">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column label="入库单编号" prop="warehouseTransactionNo" align="center" width="200px" />
            <el-table-column label="入库时间" prop="createTime" align="center" width="200px">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.createTime, "{y}-{m}-{d} {h}:{i}:{s}") }}</span>
              </template>
            </el-table-column>
            <!-- <el-table-column label="品种" prop="productType" align="center" /> -->
            <el-table-column label="材质" prop="material" align="center" />
            <el-table-column label="规格" prop="specification" align="center" />
            <el-table-column label="米数" prop="length" align="center" />
            <el-table-column label="件重" prop="pieceWeight" align="center" />
            <el-table-column label="钢厂" prop="steelMillName" align="center" />
            <el-table-column label="仓库" prop="warehouseName" align="center" />
            <el-table-column label="入库数量" prop="quantity" align="center" />
            <el-table-column label="入库重量" prop="weight" align="center" />
            <el-table-column label="入库单价" prop="unitPrice" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.unitPrice || '0' }} 元</span>
              </template>
            </el-table-column>
            <el-table-column label="开票件数" prop="invoicePieces" align="center" />
            <el-table-column label="开票重量" prop="invoiceWeight" align="center" />
            <el-table-column label="开票单价" prop="invoiceUnitPrice" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.invoiceUnitPrice || '0' }} 元</span>
              </template>
            </el-table-column>
            <el-table-column label="开票总金额" prop="invoiceAmount" align="center" fixed="right">
              <template slot-scope="scope">
                <span>{{ scope.row.invoiceAmount || '0' }} 元</span>
              </template>
            </el-table-column>
          </el-table>
          <pagination
            v-show="total > 0"
            :total="total"
            :page.sync="searchForm.pageNum"
            :limit.sync="searchForm.pageSize"
            :page-sizes="[10, 20, 30, 50, 100]"
            @pagination="getPendingReceiptList"
          />
        </el-card>
      </el-tab-pane>
    </el-tabs>

    <div style="text-align: center; margin-top: 20px;">
      <el-button @click="handleClose">关闭</el-button>
    </div>
  </div>
</template>

<script>
import { listProductSpec, listProductType, listProductMaterial } from '@/api/bus/product.js'
import { listPurchaseInvoiceDetail, getPurchaseInvoiceDetailExport } from '@/api/bus/purchaseInvoiceDetail.js'

export default {
  name: 'ReceiptRecord',
  props: {
    info: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      total: 0,
      warehousingDateRange: [],
      materialOptions: [],
      pendingReceiptList: [],
      specificationOptions: [],
      productDataList: [],
      activeTab: 'receiptList',
      // 搜索表单数据
      searchForm: {
        warehouseTransactionNo: '',
        productType: '',
        material: '',
        specification: '',
        receiptId: '',
        pageNum: 1,
        pageSize: 100
      },
      // 收票记录列表数据
      receiptList: [],
      // 收票产品明细数据
      productDetailList: [],
      id: null
    }
  },
  watch: {
    // 监听info属性的变化
    info: {
      deep: true,
      handler(newInfo) {
        // 当info变化时，更新receiptList
        this.receiptList = newInfo.invoiceList || []
      }
    }
  },
  created() {
    // 初始化时设置初始数据
    this.receiptList = this.info.invoiceList || []
    if (this.info.type === '"receipt"') {
      this.activeTab = 'receiptList'
    }
    // this.getSupplierOptions()
    // this.getInvoiceList()
    this.getSpecification()
    this.getProductType()
    this.getMaterial()
    this.getSpecification()
    this.getPendingReceiptList()
  },
  methods: {
    handleTabClick() {
      this.pendingReceiptList = []
      this.warehousingDateRange = []
      this.searchForm.warehouseTransactionNo = ''
      this.searchForm.productType = ''
      this.searchForm.material = ''
      this.searchForm.specification = ''
      this.searchForm.receiptId = ''

      this.getPendingReceiptList()
    },
    // 导出
    async handleExport() {
      const params = {
        ...this.searchForm,
        deptId: this.info.deptId,
        supplierId: this.info.supplierId,
        startTime: this.warehousingDateRange[0],
        endTime: this.warehousingDateRange[1]
      }
      try {
        const res = await getPurchaseInvoiceDetailExport(params)
        this.downloadFile(res) // 复用上面的通用下载方法
      } catch (e) {
        console.error(e)
        this.$message.error('导出失败')
      }
    },
    downloadFile(axiosRes) {
      const blob = axiosRes.data || axiosRes // 兼容只传 Blob
      const fileName = `收票产品明细_${new Date().getTime()}.xlsx` // 后端没给文件名时默认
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
    // 获取收票明细
    getPendingReceiptList() {
      const params = {
        ...this.searchForm,
        deptId: this.info.deptId,
        supplierId: this.info.supplierId,
        startTime: this.warehousingDateRange[0],
        endTime: this.warehousingDateRange[1]
      }
      listPurchaseInvoiceDetail(params).then(res => {
        if (res.code === 200) {
          this.pendingReceiptList = res.rows
          this.total = res.total
        }
      })
    },
    // 查询产品品种
    getProductType() {
      listProductType().then(res => {
        if (res.code === 200) {
          this.productDataList = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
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
    // 获取收票记录列表
    // getInvoiceList() {
    //   return new Promise((resolve) => {
    //     setTimeout(() => {
    //       resolve([
    //         {
    //           invoiceNo: 'IN20240001',
    //           invoiceType: '1',
    //           invoiceAmount: '150000',
    //           invoiceTime: '2024-01-20 10:30:00'
    //         },
    //       ])
    //     })
    //   })
    // },
    getInvoiceTypeText(type) {
      const typeMap = {
        '1': '增值税专用发票',
        '2': '增值税普通发票',
        '3': '电子发票'
      }
      return typeMap[type] || '-'
    },
    // 查看明细
    handleDetail(row) {
      // 切换到产品明细tab页
      this.activeTab = 'productDetail'
      // 这里可以根据收票登记编号筛选对应的产品明细
      this.pendingReceiptList = []
      this.warehousingDateRange = []
      this.searchForm.warehouseTransactionNo = ''
      this.searchForm.productType = ''
      this.searchForm.material = ''
      this.searchForm.specification = ''
      this.searchForm.receiptId = row.id
      this.getPendingReceiptList()
    },
    // 搜索
    handleSearch() {
      // 这里可以调用API进行搜索
      // 模拟搜索逻辑
      this.getPendingReceiptList()
      this.$message.success('搜索成功')
    },
    // 重置
    handleReset() {
      this.$refs.searchFormRef.resetFields()
      this.warehousingDateRange = []
      this.searchForm.warehouseTransactionNo = ''
      this.searchForm.productType = ''
      this.searchForm.material = ''
      this.searchForm.specification = ''

      // 重置后重新加载数据
      this.getPendingReceiptList()
    },
    handleClose() {
      this.activeTab = 'receiptList' // ← 强制回到收票记录
      this.$emit('close')
    }
  }
}
</script>

<style lang="scss" scoped>
.receipt-record {
  padding: 20px;
}
</style>
