<template>
  <div class="receipt-register">
    <!-- 第一部分：基本信息 -->
    <el-card header="基本信息" style="margin-bottom: 20px;">
      <el-form ref="baseInfoRef" :model="baseInfo" label-width="120px">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="本方公司：" prop="deptName">{{ baseInfo.deptName }}
              <!-- <el-input v-model="baseInfo.deptName" readonly /> -->
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="供应商名称：" prop="supplierName">{{ baseInfo.supplierName }}
              <!-- <el-input v-model="baseInfo.supplierName" readonly /> -->
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="开票日期：" prop="invoiceDate">
              <el-date-picker
                v-model="baseInfo.invoiceDate"
                type="date"
                placeholder="选择开票日期"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="票号：" prop="invoiceNo">
              <el-input
                v-model="baseInfo.invoiceNo"
                placeholder="请输入票号"
                controls-position="right"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 第二部分：票据明细
    <el-card header="票据明细" style="margin-bottom: 20px;">
      <div style="margin-bottom: 20px;">
        <el-button type="primary" icon="el-icon-plus" size="mini" @click="handleAddInvoice">新增票据</el-button>
      </div>

      <el-table :data="invoiceList" border stripe show-summary :summary-method="getTableSummaries">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column label="发票号" prop="invoiceNo" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.invoiceNo" placeholder="请输入发票号" />
          </template>
        </el-table-column>
        <el-table-column label="发票金额" prop="invoiceAmount" align="center">
          <template slot-scope="scope">
            <el-input
              v-model="scope.row.invoiceAmount"
              placeholder="请输入发票金额"
              type="number"
              :min="0"
              :precision="0"
              controls-position="right"
              size="small"
            />
          </template>
        </el-table-column>
        <el-table-column label="附件" prop="attachment" align="center" width="200">
          <template slot-scope="scope">
            <single-upload v-model="scope.row.attachment" accept=".jpg,.jpeg,.png,.pdf" />
            <el-upload
              class="upload-demo"
              action="#"
              :on-remove="(file) => handleRemoveAttachment(scope.row, file)"
              :file-list="scope.row.attachmentList"
              :auto-upload="false"
            >
              <el-button size="mini" type="primary">点击上传</el-button>
            </el-upload>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" width="120" fixed="right">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              icon="el-icon-delete"
              style="color: #f56c6c;"
              @click="handleDeleteInvoice(scope.$index)"
            >删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card> -->

    <!-- 第三部分：待收票明细 -->
    <el-card header="待收票明细">
      <!-- 搜索区域 -->
      <el-form ref="searchForm" :model="searchParams" :inline="true" label-width="100px" style="margin-bottom: 20px;">
        <el-form-item label="入库时间">
          <el-date-picker
            v-model="warehousingTimeRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
          />
        </el-form-item>
        <el-form-item label="入库单号">
          <el-input v-model="searchParams.purchaseOrderNo" placeholder="请输入入库单号" @keyup.enter.native="handleSearch" />
        </el-form-item>
        <el-form-item label="产品名称">
          <el-select
            v-model="searchParams.productType"
            placeholder="请选择产品名称"
            filterable
            clearable
            size="small"
            style="width: 200px"
          >
            <el-option
              v-for="item in productDataList"
              :key="item"
              :label="item"
              :value="item"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="仓库">
          <el-select
            v-model="searchParams.warehouseId"
            placeholder="请选择仓库"
            filterable
            clearable
            size="small"
            style="width: 200px"
          >
            <el-option
              v-for="item in warehouseList"
              :key="item.id"
              :label="item.warehouseName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="材质">
          <el-select
            v-model="searchParams.material"
            placeholder="请选择材质"
            filterable
            clearable
            size="small"
            style="width: 200px"
          >
            <el-option
              v-for="item in materialOptions"
              :key="item"
              :label="item"
              :value="item"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="el-icon-search" @click="handleSearch">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 操作按钮 -->
      <div style="margin-bottom: 20px; display: flex; gap: 10px;">
        <el-button type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
        <el-upload
          v-loading="uploadLoading"
          action="none"
          :before-upload="beforeUpload"
          :auto-upload="true"
          :show-file-list="false"
          :http-request="upLoadExcel"
          class="inline-block"
          :file-list="fileList"
          :headers="headersObj"
          accept=".xlsx,.xls"
        >
          <el-button type="success" icon="el-icon-upload2">导入收票信息</el-button>
          <!-- <el-button type="warning" icon="el-icon-download" @click="handleImportTemplate">导入模板</el-button> -->
        </el-upload></div>

      <!-- 待收票明细表格 -->
      <el-table
        ref="pendingReceiptTable"
        :data="pendingReceiptList"
        border
        stripe
        show-summary
        :summary-method="getTableSummaries"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
      >
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column label="入库单编号" prop="purchaseOrderNo" align="center" />
        <el-table-column label="钢厂编号" prop="supplierNo" align="center" />
        <el-table-column label="订单地址" prop="orderAddress" align="center" />
        <el-table-column
          label="入库时间"
          align="center"
          prop="createTime"
        >
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.createTime, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <!-- <el-table-column label="品种" prop="productType" align="center" /> -->
        <el-table-column label="材质" prop="material" align="center"  />
        <el-table-column label="规格" prop="specification" align="center" />
        <el-table-column label="米数" prop="length" align="center" />
        <el-table-column label="钢厂" prop="steelMillName" align="center" />
        <el-table-column label="仓库" prop="warehouseName" align="center" />
        <el-table-column label="入库件数" prop="quantity" align="center" />
        <el-table-column label="开票件数" prop="invoicePieces" align="center">
          <template slot-scope="scope">
            <el-input
              v-model.number="scope.row.invoicePieces"
              type="number"
              placeholder="请输入件数"
              :min="0"
              @input="onPiecesChange(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="入库重量" prop="weight" align="center" />
        <el-table-column label="开票重量" prop="invoiceWeight" align="center">
          <template slot-scope="scope">
            <el-input
              v-model.number="scope.row.invoiceWeight"
              type="number"
              placeholder="请输入重量"
              :min="0"
              @input="onWeightChange(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="开票单价" prop="invoiceUnitPrice" align="center">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.invoiceUnitPrice" placeholder="请输入开票单价" @input="onUnitPriceChange(scope.row)" />
          </template>
        </el-table-column>
        <el-table-column label="开票总金额" prop="invoiceAmount" align="center">
          <template slot-scope="scope">
            {{ calculateInvoiceTotalAmount(scope.row) }}
          </template>
        </el-table-column>
        <el-table-column label="备注" prop="remark" align="center" >
          <template slot-scope="scope">
            <el-input v-model="scope.row.remark" placeholder="请输入备注" />
          </template>
        </el-table-column>
        <el-table-column label="件重" prop="pieceWeight" align="center" />
        <el-table-column label="入库单价" prop="unitPrice" align="center" fixed="right" />
        <el-table-column label="操作" align="center" width="80" fixed="right">
          <template slot-scope="scope">
            <el-button
              type="text"
              icon="el-icon-delete"
              style="color: #f56c6c;"
              @click="handleDeletePendingReceipt(scope.$index)"
            />
          </template>
        </el-table-column>
      </el-table>

      <pagination
        :total="total"
        :page.sync="searchParams.pageNum"
        :limit.sync="searchParams.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getPendingReceiptListTwo"
      />
    </el-card>

    <div style="text-align: center; margin-top: 20px;">
      <el-button type="primary" @click="handleSubmit">登记收票</el-button>
      <el-button @click="handleClose">返回</el-button>
    </div>

    <!-- 用于Excel导出的组件，默认隐藏 -->
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="exportData"
      :fields="excelFields"
      :name="'import_result_' + new Date().getTime()"
      worksheet="导入结果"
      class="hidden"
    />
  </div>
</template>

<script>
import { listProductType, listProductMaterial } from '@/api/bus/product.js'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { addPurchaseInvoice } from '@/api/bus/purchaseInvoice.js'
import { importBusWarehouseTransaction, getImportTemplate } from '@/api/bus/warehouseTransaction.js'
import { listPurchaseInvoiceDetail } from '@/api/bus/purchaseInvoiceDetail.js'
import { listInvoiceList, getWarehouseTransactionExport } from '@/api/bus/warehouseTransaction.js'
import { getToken } from '@/utils/auth'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  name: 'ReceiptRegister',
  mixins: [useColumnAutoWidth],
  components: {
  },
  props: {
    info: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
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
        '供应商': 'steelMillName',
        '材质': 'material',
        '规格': 'specification',
        '区域+钢厂': 'referenceRegionMill',
        '每日400E网价': 'dailyFourEPrice',
        '下浮': 'discountRate',
        '采购加价': 'purchaseMarkupAmount',
        '极差': 'priceGap',
        '运补': 'shippingSubsidy',
        '旬补差': 'tenDaySubsidy',
        '月返': 'monthlyRebate',
        '季度返': 'quarterlyRebate',
        '年返': 'yearlyRebate',
        '其他': 'otherAllowance1',
        '其他1': 'otherAllowance2',
        '采购参考价': 'totalMarkup'
      },
      warehousingTimeRange: [],
      total: 0,
      productDataList: [], // 产品名称下拉选项
      warehouseList: [], // 仓库下拉选项
      materialOptions: [], // 材质下拉选项
      // 基本信息
      baseInfo: {
        deptName: '',
        supplierName: '',
        invoiceDate: new Date()
      },
      // 票据明细列表
      invoiceList: [
        {
          invoiceNo: '',
          invoiceAmount: '',
          attachmentList: [],
          attachment: ''
        }
      ],
      // 搜索参数
      searchParams: {
        pageNum: 1,
        pageSize: 100,
        purchaseOrderNo: '',
        productType: '',
        warehouseId: '',
        material: ''
      },
      // 待收票明细列表
      pendingReceiptList: []
    }
  },
  watch: {
    info: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.baseInfo.deptName = newVal.deptName || ''
          this.baseInfo.supplierName = newVal.supplierName || ''
        }
      }
    },
    pendingReceiptList: {
      handler() {
        this.autoFitColumns('pendingReceiptTable')
      },
      deep: true
    }
  },
  created() {
    this.getProductType()
    this.getWarehouse()
    this.getMaterial()
    // this.getPendingReceiptList()
    this.getPendingReceiptListTwo()
    console.log('info :>> ', this.info)
  },
  mounted() {
    this.autoFitColumns('pendingReceiptTable')
  },
  methods: {
    async upLoadExcel(file) {
      console.log('upLoadExcel 方法被调用', file)
      const formData = new FormData()
      formData.append('file', file.file)
      formData.append('deptId', this.info.deptId) // ⬅额外参数
      if (file.file) {
        console.log('formData', formData)
        const res = await importBusWarehouseTransaction(formData)
        this.pendingReceiptList = res.data
        this.$message.success('导入成功')
        this.$nextTick(function() {
          this.uploadLoading = false
        })
      } else {
        this.$message.error('导入失败')
        this.uploadLoading = true
      }
    },
    beforeUpload(file) {
      const that = this
      this.$nextTick(function() {
        that.uploadLoading = true
      })

      if (file.size >= 10971520) {
        this.$message.warning('文件大小不超过10M')
        this.$nextTick(function() {
          that.uploadLoading = false
        })
        return false
      }
      const typeList = ['xls', 'xlsx']

      if (!typeList.includes(file.name.split('.').pop())) {
        this.$message.warning('请检查上传的文件格式')
        this.$nextTick(function() {
          that.uploadLoading = false
        })
        return false
      }
    },
    // 获取待收票明细2
    getPendingReceiptListTwo() {
      const params = {
        ...this.searchParams,
        deptId: this.info.deptId,
        steelMillId: this.info.supplierId,
        beginCreateTime: this.warehousingTimeRange[0],
        endCreateTime: this.warehousingTimeRange[1]
      }
      listInvoiceList(params).then(res => {
        console.log('待收票列表', res)
        if (res.code === 200) {
          // this.pendingReceiptList = res.rows
          this.total = res.total
          this.pendingReceiptList = res.rows.map(item => ({
            ...item,
            invoiceUnitPrice: item.unitPrice || 0, // ✅ 默认开票单价 = 入库单价
            invoiceAmount: (item.weight * item.unitPrice).toFixed(2) || 0 // 你也可以默认算好： (item.weight * item.unitPrice).toFixed(2)
          }))
          this.autoFitColumns('pendingReceiptTable')
          console.log('this.pendingReceiptList', this.pendingReceiptList)
        }
      })
    },
    // 获取待收票明细
    getPendingReceiptList() {
      const params = {
        deptId: this.info.deptId,
        supplierId: this.info.supplierId
      }
      listPurchaseInvoiceDetail(params).then(res => {
        if (res.code === 200) {
          this.pendingReceiptList = res.rows
        }
      })
    },
    // 计算开票总金额
    // 查询产品材质
    getMaterial() {
      listProductMaterial().then(res => {
        console.log('材质res :>> ', res)
        if (res.code === 200) {
          this.materialOptions = res.rows || []
        }
      })
    },
    // 查询产品品种
    getProductType() {
      listProductType().then(res => {
        if (res.code === 200) {
          this.productDataList = res.rows || []
        }
      })
    },
    // 查询仓库信息
    getWarehouse() {
      listWarehouseAll().then(res => {
        console.log('仓库信息 :>> ', res)
        if (res.code === 200) {
          this.warehouseList = res.rows || []
        }
      })
    },
    /** 新增票据 */
    handleAddInvoice() {
      this.invoiceList.push({
        invoiceNo: '',
        invoiceAmount: '',
        attachmentList: [],
        attachment: ''
      })
    },
    /** 删除票据 */
    handleDeleteInvoice(index) {
      if (this.invoiceList.length > 1) {
        this.invoiceList.splice(index, 1)
      } else {
        this.$modal.msgWarning('至少保留一条票据记录')
      }
    },
    /** 删除待收票明细(本地删除，不调用接口) */
    handleDeletePendingReceipt(index) {
      if (index === undefined || index === null) return
      if (index < 0 || index >= this.pendingReceiptList.length) return
      this.pendingReceiptList.splice(index, 1)
    },
    /** 处理附件删除 */
    handleRemoveAttachment(row, file) {
      const index = row.attachmentList.findIndex(item => item.uid === file.uid)
      if (index !== -1) {
        row.attachmentList.splice(index, 1)
      }
    },
    /** 搜索 */
    handleSearch() {
      // this.queryParams.pageNum = 1
      this.getPendingReceiptListTwo()
    },
    /** 重置搜索 */
    handleReset() {
      this.warehousingTimeRange = []

      this.searchParams = {
        pageNum: 1,
        pageSize: 100,
        // warehousingTimeRange: [],
        purchaseOrderNo: '',
        productType: '',
        warehouseId: '',
        material: ''
      }
      this.getPendingReceiptListTwo()
    },
    // /** 导出 */
    // async handleImportTemplate() {
    //   try {
    //     const res = await getImportTemplate()
    //     this.downloadFile2(res) // 复用上面的通用下载方法
    //   } catch (e) {
    //     console.error(e)
    //     this.$message.error('导出模板失败')
    //   }
    // },
    /** 导出 */
    async handleExport() {
      try {
        const params = {
          ...this.searchParams,
          deptId: this.info.deptId,
          steelMillId: this.info.supplierId,
          beginCreateTime: this.warehousingTimeRange[0],
          endCreateTime: this.warehousingTimeRange[1]
        }
        const res = await getWarehouseTransactionExport(params)
        this.downloadFile(res) // 复用上面的通用下载方法
      } catch (e) {
        console.error(e)
        this.$message.error('导出失败')
      }
    },
    downloadFile2(axiosRes) {
      const blob = axiosRes.data || axiosRes // 兼容只传 Blob
      const fileName = `待收票明细导入模板_${new Date().getTime()}.xlsx` // 后端没给文件名时默认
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
      this.$message.success('导出模板成功')
    },
    downloadFile(axiosRes) {
      const blob = axiosRes.data || axiosRes // 兼容只传 Blob
      const fileName = `待收票明细_${new Date().getTime()}.xlsx` // 后端没给文件名时默认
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
    /** 导入 */
    handleImport() {
      // this.$modal.msgSuccess('导入功能待实现')
    },
    /** 行内联动：件数变更 -> 重量 = 件数 * 件重(3位) -> 金额(2位) */
    onPiecesChange(row) {
      const qty = Number(row.invoicePieces) || 0
      const pieceWeight = Number(row.pieceWeight) || 0
      row.invoiceWeight = Number((qty * pieceWeight).toFixed(3))
      this.recalcRowAmount(row)
    },
    /** 行内联动：重量变更 -> 规范为3位 -> 金额(2位) */
    onWeightChange(row) {
      row.invoiceWeight = Number((Number(row.invoiceWeight) || 0).toFixed(3))
      this.recalcRowAmount(row)
    },
    /** 行内联动：单价变更 -> 金额(2位) */
    onUnitPriceChange(row) {
      this.recalcRowAmount(row)
    },
    /** 统一行金额重算：金额 = 重量 * 单价，保留2位 */
    recalcRowAmount(row) {
      const w = Number(row.invoiceWeight) || 0
      const p = Number(row.invoiceUnitPrice) || 0
      row.amount = Number((w * p).toFixed(2))
    },
    /** 计算开票总金额：开票重量(row.weight) * 开票单价(row.invoiceUnitPrice) */
    calculateInvoiceTotalAmount(row) {
      const weight = parseFloat(row.invoiceWeight) || 0
      const unitPrice = parseFloat(row.invoiceUnitPrice) || 0
      return (weight * unitPrice).toFixed(2) || 0
    },
    /** 提交 */
    handleSubmit() {
      // 验证基本信息
      if (!this.baseInfo.invoiceDate) {
        this.$modal.msgError('请选择开票日期')
        return
      }
      // if (this.invoiceList.length === 0) {
      //   this.$modal.msgError('请添加票据明细')
      //   return
      // }
      // 验证票据明细
      // for (let i = 0; i < this.invoiceList.length; i++) {
      //   const invoice = this.invoiceList[i]
      //   if (!invoice.invoiceNo) {
      //     this.$modal.msgError(`第${i + 1}条票据记录，发票号不能为空`)
      //     return
      //   }
      //   if (!invoice.invoiceAmount) {
      //     this.$modal.msgError(`第${i + 1}条票据记录，发票金额不能为空`)
      //     return
      //   }
      //   if (invoice.invoiceAmount <= 0) {
      //     this.$modal.msgError(`第${i + 1}条票据记录，发票金额必须大于0`)
      //     return
      //   }
      // }

      // const items = this.invoiceList.map(item => {
      //   return {
      //     invoiceNumber: item.invoiceNo, // 发票号
      //     invoiceAmount: item.invoiceAmount, // 发票金额
      //     attachmentId: item.attachment// 附件ID
      //   }
      // })
      const items2 = this.pendingReceiptList.map(item => {
        return {
          warehouseTransactionId: item.id, // 入库单id
          warehouseTransactionNo: item.purchaseOrderNo, // 入库单编号
          invoicePieces: item.invoicePieces, // 开票件数
          invoiceUnitPrice: item.invoiceUnitPrice, // 开票单价
          invoiceWeight: item.invoiceWeight, // 开票重量
          // 开票金额 = 开票重量 * 开票单价（以用户修改后的实时值计算）
          invoiceAmount: Number(((Number(item.weight) || 0) * (Number(item.invoiceUnitPrice) || 0)).toFixed(2)),
          remark: item.remark, // 备注
        }
      })
      const params = {
        deptId: this.info.deptId, // 本方公司ID
        deptName: this.info.deptName, // 本方公司名称
        supplierId: this.info.supplierId, // 供应商ID
        supplierName: this.info.supplierName, // 供应商名称
        invoiceNo: this.baseInfo.invoiceNo, // 发票号
        invoiceDate: this.formatToYearMonth(this.baseInfo.invoiceDate), // 开票日期
        // busPurchaseInvoiceBills: items,
        busPurchaseInvoiceDetails: items2
      }
      console.log('params', params)
      addPurchaseInvoice(params).then(res => {
        if (res.code === 200) {
          this.$modal.msgSuccess('收票登记成功')
          this.handleClose()
        }
      })
    },

    // 专门格式化为 YYYY-MM 的方法
    formatToYearMonth(date) {
      if (!date) return ''

      // 方法1: 使用 moment.js（推荐）
      if (this.$moment) {
        return this.$moment(date).format('YYYY-MM')
      }
    },
    /** 关闭 */
    handleClose() {
      this.$emit('close')
    }
  }
}
</script>

<style lang="scss" scoped>
.receipt-register {
  padding: 20px;
}
</style>
