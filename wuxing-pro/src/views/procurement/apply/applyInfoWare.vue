<template>
  <div class="apply-info">
    <!-- 第二部分：待采明细 -->

    <!-- 第三部分：已采明细 -->
    <div class="completed-section" style="margin-top: 30px">
      <!-- 动态生成的已采明细表格 -->
      <div
        class="completed-item"
        style="margin-bottom: 30px"
      >
        <el-table
          :data="pendingList"
          border
          show-summary
          :summary-method="getStockSummaries"
          style="width: 100%; margin-top: 15px"
        >
          <el-table-column
            type="index"
            label="序号"
            width="60"
            align="center"
          />
          <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
          <el-table-column prop="material" label="材质" align="center" />
          <el-table-column prop="specification" label="规格" align="center" />
          <el-table-column prop="length" label="米数" align="center" />
          <el-table-column prop="steelMillName" label="钢厂" align="center" width="120" :show-overflow-tooltip="true" />
          <el-table-column prop="warehouseName" label="仓库" align="center" width="120" :show-overflow-tooltip="true" />
          <el-table-column prop="warehouseId" label="仓库ID" align="center" width="120" :show-overflow-tooltip="true" />
          <el-table-column prop="requiredPurchasePieces" label="需采购件数" align="center" width="120">
            <template slot-scope="scope">
              <el-input
                v-model.number="scope.row.requiredPurchasePieces"
                size="mini"
                type="number"
                :min="0"
                :precision="1"
                placeholder="请输入需采购件数"
                @input="limitDecimalPrecision(scope.row, 'requiredPurchasePieces', 1); calcWeight(scope.row)"
                @focus="clearZero(scope.row,'requiredPurchasePieces')"
                @blur="fillZero(scope.row,'requiredPurchasePieces')"
              />
            </template>
          </el-table-column>
          <el-table-column prop="requiredPurchaseWeight" label="需采购重量" align="center" width="120">
            <template slot-scope="scope">
              <el-input
                v-model="scope.row.requiredPurchaseWeight"
                size="mini"
                type="number"
                :min="0"
                :precision="3"
                placeholder="请输入需采购重量"
                @input="limitDecimalPrecision(scope.row, 'requiredPurchaseWeight', 3); handlePriceEdit(scope.row)"
                @focus="clearZero(scope.row,'requiredPurchaseWeight')"
                @blur="fillZero(scope.row,'requiredPurchaseWeight')"
              />
            </template>
          </el-table-column>
          <el-table-column prop="purchaseCostUnitPrice" label="采购单价" align="center" width="120">
            <template slot-scope="scope">
              <el-input
                v-model="scope.row.purchaseCostUnitPrice"
                size="mini"
                placeholder="请输入采购单价"
                type="number"
                :min="0"
                :precision="3"
                @input="limitDecimalPrecision(scope.row, 'purchaseCostUnitPrice', 3); handlePriceEdit(scope.row)"
                @focus="clearZero(scope.row,'purchaseCostUnitPrice')"
                @blur="fillZero(scope.row,'purchaseCostUnitPrice')"
              />
              <!-- <div v-if="scope.row.costPrice<=0" class="error-txt">必须大于0</div> -->
            </template>
          </el-table-column>
          <!-- <el-table-column prop="purchaseTotalAmount" label="采购总价" align="center" /> -->
          <el-table-column label="采购总金额" align="center" prop="purchaseTotalAmount" width="130">
            <template slot-scope="scope">
              {{ scope.row.purchaseTotalAmount ? Number(scope.row.purchaseTotalAmount).toFixed(2) : '0.00' }}
            </template>
          </el-table-column>
          <!-- <el-table-column
            prop="purchaseCostUnitPriceBasic"
            label="采购成本单价"
            align="center"
            width="120"
          /> -->
          <!-- 钢厂下拉 - 根据产品ID动态加载 -->
          <el-table-column
            prop="steelMillIdOut"
            label="钢厂"
            align="center"
            width="180"
          >
            <template slot-scope="scope">
              <el-select
                v-model="scope.row.steelMillIdOut"
                placeholder="请选择钢厂"
                filterable
                clearable
                @change="handleSteelMillChange(scope.row)"
              >
                <el-option
                  v-for="item in getSteelMillOptions(scope.row)"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </template>
          </el-table-column>
          <!-- 仓库下拉 - 根据产品ID和钢厂ID动态加载 -->
          <el-table-column
            prop="warehouseIdOut"
            label="仓库（钢厂库）"
            align="center"
            width="180"
          >
            <template slot-scope="scope">
              <el-select
                v-model="scope.row.warehouseIdOut"
                placeholder="请选择仓库"
                filterable
                clearable
                :disabled="!scope.row.steelMillIdOut"
                @change="fetchMarkupForRow(scope.row)"
              >
                <el-option
                  v-for="item in getWarehouseOptions(scope.row)"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column
            prop="quantity"
            label="总件数"
            align="center"
          />
          <el-table-column prop="weight" label="总重量" align="center" />
          <el-table-column
            prop="pieceWeight"
            label="件重"
            align="center"
            fixed="right"
          />
        </el-table>

      </div>

      <!-- 操作按钮 -->
      <div class="action-buttons">
        <el-button @click="cancelEdit">返回</el-button>
        <el-button type="primary" :loading="pushLoading" @click="saveOrder">下推入库申请</el-button>

      </div>
    </div>
  </div>
</template>

<script>
import { parseTime } from '@/utils/ruoyi'
import { getMarkup } from '@/api/bus/steelMillMarkup.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { addPushPayment, addBatchPushPayment, addPushInventory } from '@/api/bus/purchasePayment.js'
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import { getPurchaseDetailExport } from '@/api/bus/purchaseDetail.js'
import { batchPurchasePayApply } from '@/api/bus/purchaseDetail.js'
import { listWarehouse } from '@/api/bus/warehouse.js'
import { listStockProduct, listStockWarehouseList, listGetStock } from '@/api/bus/stock.js'

export default {
  name: 'ApplyInfo',
  components: {
    MultipleUpload
  },
  props: {
    detailData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      // 行级选项缓存
      steelMillOptionsMap: {},
      warehouseOptionsMap: {},
      tableData: [],
      pushLoading: false, // 新增付款申请加载中
      amountErrors: [],
      optionsWarehouse: [],
      fileContract: [],
      optionsSteelMill: [],
      // 基本信息
      basicInfo: {},
      // 待采明细列表
      pendingList: [],
      // 已采明细列表
      completedList: [],
      // 选中的供应商（全局）
      selectedSupplier: null,
      // 供应商选项
      supplierOptions: [
        { label: '供应商A', value: '1' },
        { label: '供应商B', value: '2' },
        { label: '供应商C', value: '3' }
      ],
      // 选中的待采明细行
      selectedPendingRows: []
    }
  },
  created() {
    console.log('detailData :>>', this.detailData)
    this.getSupplierOptions()
    item => {

    }
    this.pendingList = this.detailData.items.map(item => {
      console.log('item123 :>> ', item)
      return {
        ...item,
        purchaseCostUnitPriceBasic: item.purchaseCostUnitPrice,
        purchaseTotalAmount: item.purchaseCostUnitPrice * item.requiredPurchaseWeight || 0
      }
    })

    console.log('=======:>> ', this.pendingList)
    this.getListSteelMill()
    this.getWarehouse()
    this.initOptions()
  },
  methods: {
    // 根据件数 * 件重 自动算出总重量
    calcWeight(row) {
      const qty = Number(row.requiredPurchasePieces) || 0
      const unit = Number(row.pieceWeight) || 0
      // 保持数字类型，不格式化，让输入框可编辑
      row.requiredPurchaseWeight = Math.round(qty * unit * 1000) / 1000 // 保留3位精度但不转字符串
      this.handlePriceEdit(row)
    },
    async fetchMarkupForRow(row) {
      // 1. 直接取出页面字段（保持原名）
      const warehouseId = row.warehouseIdOut
      const steelMillId = row.steelMillIdOut

      // 3. 五要素齐全再查
      if (!warehouseId || !steelMillId) return
      // 4. 调接口
      try {
        const res = await listGetStock({
          warehouseId,
          steelMillId
        })
        const m = res.data || {}
        // 1. 加价字段
        // ✅ 使用 this.$set 确保响应式更新
        this.$set(row, 'quantity', m.quantity ?? 0) // 总件数
        this.$set(row, 'weight', m.weight ?? 0) // 总重量
        // 2. 自动算重量、总价（根据你们规则来）
        // this.calcWeightAndTotal(row)
      } catch (e) {
        console.error('查询加价失败:', e)
      }
    },
    // 获取钢厂选项（同步返回，从缓存取）
    getSteelMillOptions(row) {
      const key = String(row.productId)
      // 如果缓存没有，触发加载（异步，下次渲染时会有数据）
      // if (!this.steelMillOptionsMap[key]) {
      //   this.loadSteelMillOptions(row.productId)
      //   return []
      // }
      return this.steelMillOptionsMap[key]
    },
    // 获取仓库选项（同步返回，从缓存取）
    getWarehouseOptions(row) {
      const key = `${row.productId}_${row.steelMillId}`
      if (!row.steelMillId) return []

      // if (!this.warehouseOptionsMap[key]) {
      // this.loadWarehouseOptions(row.productId, row.steelMillId)
      // 如果有默认值，先返回默认选项
      // if (row.warehouseIdOut && row.warehouseName) {
      //   this.fetchMarkupForRow(row)
      //   return [{ label: row.warehouseName, value: row.warehouseId }]
      // }
      //   return []
      // }
      return this.warehouseOptionsMap[key]
    },
    // 页面加载时预加载所有选项
    async initOptions() {
      const productIds = [...new Set(this.pendingList.map(row => row.productId))]
      console.log('productIds', productIds)
      // 并行加载所有钢厂选项
      await Promise.all(productIds.map(id => this.loadSteelMillOptions(id)))

      // 并行加载所有仓库选项（需要等钢厂加载完，因为需要 steelMillId）
      const warehousePromises = []
      const warehouseKeys = new Set()
      this.pendingList.forEach(row => {
        if (row.steelMillIdOut) {
          // warehousePromises.push(this.loadWarehouseOptions(row.productId, row.steelMillIdOut))
          const key = `${row.productId}_${row.steelMillIdOut}`
          if (!warehouseKeys.has(key)) {
            warehouseKeys.add(key)
            warehousePromises.push(this.loadWarehouseOptions(row.productId, row.steelMillIdOut))
          }
        }
      })
      const results = await Promise.all(warehousePromises)
      console.log('仓库加载完成:', results)
    },
    // ========== 异步加载数据到缓存 ==========

    // 加载钢厂选项
    async loadSteelMillOptions(productId) {
      if (!productId) return
      const key = String(productId)

      // 避免重复加载
      if (this.steelMillOptionsMap[key]) return

      try {
        const res = await listStockProduct({ productId })
        if (res.code === 200 && res.data) {
          const options = res.data.map(item => ({
            label: item.steelMillName,
            value: item.steelMillId
          }))
          console.log('钢厂下拉选择 :>> ', options)
          // 使用 Vue.set 确保响应式
          this.$set(this.steelMillOptionsMap, key, options)

          if (options.length > 0) {
          // 应该只给当前 productId 对应的行赋值
            this.pendingList
              .filter(row => String(row.productId) === key)
              .forEach(row => {
                this.$set(row, 'steelMillIdOut', options[0].value)
                this.handleSteelMillChange(row)
              })
          }
        }
      } catch (error) {
        console.error('加载钢厂失败:', error)
      }
    },

    // 加载仓库选项
    async loadWarehouseOptions(productId, steelMillId) {
      if (!productId || !steelMillId) return
      const key = `${productId}_${steelMillId}`

      if (this.warehouseOptionsMap[key]) return

      try {
        const res = await listStockWarehouseList({ productId, steelMillId })
        if (res.code === 200 && res.data) {
          const options = res.data.map(item => ({
            label: item.warehouseName,
            value: item.warehouseId
          }))
          console.log('仓库下拉选择 :>> ', options)
          this.$set(this.warehouseOptionsMap, key, options)
          // 自动填充默认值：只给当前组合且未赋值的行
          this.pendingList
            .filter(row =>
              String(row.productId) === String(productId) &&
            String(row.steelMillIdOut) === String(steelMillId) &&
            !row.warehouseIdOut
            )
            .forEach(row => {
              this.$set(row, 'warehouseIdOut', options[0].value)
              // 只有真正赋值后才查询库存
              this.fetchMarkupForRow(row)
            })
        }
      } catch (error) {
        console.error('加载仓库失败:', error)
      }
    },

    // 钢厂变化时清空仓库并加载仓库数据
    async handleSteelMillChange(row) {
      console.log('钢厂编号 :>> ', row)
      // 清空仓库选择，但保留原来的仓库ID
      row.warehouseIdOut = ''
      // 清空仓库选项缓存
      this.$set(this.rowWarehouseOptions, row.id, [])

      // if (!row.steelMillIdOut || !row.productId) return

      // 自动加载仓库数据
      await this.loadWarehouseData(row)
      this.fetchMarkupForRow(row)
    },

    // 加载仓库数据
    async loadWarehouseData(row) {
      try {
        const params = {
          productId: row.productId,
          steelMillId: row.steelMillId
        }
        const res = await listStockWarehouseList(params)
        if (res.code === 200 && res.rows.length > 0) {
          const options = res.rows.map(item => ({
            label: item.warehouseName,
            value: item.warehouseId
          }))
          this.$set(this.rowWarehouseOptions, row.id, options)

          if (options.length > 0) {
            this.pendingList.forEach(row => {
              this.$set(row, 'warehouseIdOut', options[0].value)
              // 触发仓库变更事件，获取库存信息
              this.fetchMarkupForRow(row)
            })
          }
        } else {
          this.$set(this.rowWarehouseOptions, row.id, [])
        }
      } catch (error) {
        console.error('加载仓库数据失败:', error)
        this.$message.error('加载仓库数据失败')
      }
    },

    // 限制小数位数
    limitDecimalPrecision(row, fieldName, precision) {
      const value = row[fieldName]
      if (value !== undefined && value !== null && value !== '') {
        // 将值转换为数字
        const numericValue = Number(value)
        if (!isNaN(numericValue)) {
          // 根据指定精度进行四舍五入
          const multiplier = Math.pow(10, precision)
          const roundedValue = Math.round(numericValue * multiplier) / multiplier
          // 更新字段值
          row[fieldName] = roundedValue
        }
      }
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
    // 根据产品id获取钢厂数据
    getSteelMillByProductId(row) {
      if (!row.productId) {
        this.$message.warning('产品ID不存在')
        return
      }
      const params = { productId: row.productId }
      listStockProduct(params).then(res => {
        console.log('first', res)
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsSteelMill = res.data.map(item => ({
            label: item.steelMillName,
            value: item.steelMillId
          }))
        }
      })
    },
    // 根据产品id和钢厂id获取仓库列表
    getkWarehouseBy(row) {
      if (!row.steelMillId) {
        this.$message.warning('请先选择钢厂')
        this.optionsWarehouse = []
        return
      }
      const params = { productId: row.productId, steelMillId: row.steelMillId }
      listStockWarehouseList(params).then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsWarehouse = res.rows.map(item => ({
            label: item.warehouseName,
            value: item.warehouseId
          }))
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
    handlePendingRowClick(row, column, cell, event) {
      this.$refs.pendingTable.toggleRowSelection(row)
    },

    // 聚焦时清掉 0
    clearZero(row, key) {
      if (Number(row[key]) === 0) row[key] = ''
    },
    // 失焦时补回 0
    fillZero(row, key) {
      // 1. 空值兜底
      if (row[key] === '' || row[key] == null) row[key] = 0

      // 2. 负数/0 拦截
      const val = Number(row[key])
      if (val < 0) {
        row[key] = 0 // 静默重置
        row.purchaseTotalAmount = 0 // 静默重置
      }
    },
    // 导出待采明细
    async exportPurchaseDetail() {
      try {
        const res = await getPurchaseDetailExport(this.detailData.id)
        this.downloadFile(res) // 复用上面的通用下载方法
      } catch (e) {
        console.error(e)
        this.$message.error('导出失败')
      }
    },
    downloadFile(axiosRes) {
      const blob = axiosRes.data || axiosRes // 兼容只传 Blob
      const fileName = `待采明细_${new Date().getTime()}.xlsx` // 后端没给文件名时默认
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
    // 选择供应商
    handleSupplierChange(supplierId, tableIndex) {
      console.log('选择供应商value :>> ', supplierId)
      console.log('选择供应商tableIndex :>> ', tableIndex)

      const table = this.completedList[tableIndex]
      if (!table || !supplierId) return

      console.log('table :>> ', table)

      // 遍历当前表格的每一项
      table.items.forEach(async(item) => {
        const params = {
          material: item.material,
          specification: item.specification,
          steelMillId: supplierId
        }

        try {
          const res = await getMarkup(params)
          const markup = res.data || {}
          console.log('markup :>> ', markup)
          // ✅ 合并查到的数据到当前行
          Object.assign(item, {
            referenceRegionMill: markup.referenceRegionMill ?? '',
            dailyFourEPrice: markup.dailyFourEPrice ?? '',
            priceGap: markup.priceGap ?? '',
            purchaseMarkupAmount: markup.purchaseMarkupAmount ?? '',
            tenDaySubsidy: markup.tenDaySubsidy ?? '',
            monthlyRebate: markup.monthlyRebate ?? '',
            yearRebate: markup.yearRebate ?? '',
            quarterlyRebate: markup.quarterlyRebate ?? '',
            yearlyRebate: markup.yearlyRebate ?? '',
            shippingSubsidy: markup.shippingSubsidy ?? '',
            otherAllowance1: markup.otherAllowance1 ?? ''
          })
        } catch (err) {
          console.error('查询加价失败:', err)
        }
      })

      this.$message.success('已采明细加价信息已更新')
    },
    cancelEdit() {
      this.$emit('close')
    },
    // 根据3要素获取采购加价表
    getSteelMillMarkup(params) {
      return getMarkup(params).then(res => {
        console.log('采购加价表 :>> ', res)
        return res.data
      })
    },
    // 下推付款申请
    async saveOrder() {
      /* 已经有一条请求在飞，直接 return */
      if (this.pushLoading) return

      if (this.amountErrors.length) {
        this.$message.error(
          `存在 ${this.amountErrors.length} 条明细采购总价整数超过 11 位，请调整后重新提交！`
        )
        return
      }
      /* ===== 采购价必须 > 0 ===== */
      for (const table of this.completedList) {
        for (const row of table.items) {
          if (Number(row.purchaseCostUnitPrice) < 0) {
            this.$message.error('存在采购价<0 的明细，请检查后再提交！')
            return
          }
        }
      }

      /* 加锁 */
      this.pushLoading = true

      const postData = this.pendingList.map(row => {
        console.log('first343434', row)
        return {
          'salesOrderItemId': row.salesOrderDetailId,
          'productId': row.productId,
          'material': row.material,
          'steelMillId': row.steelMillId,
          'warehouseId': row.warehouseId,
          'quantity': row.requiredPurchasePieces,
          'weight': row.requiredPurchaseWeight,
          'purchaseUnitPrice': row.purchaseCostUnitPrice,
          'outboundSteelMillId': row.steelMillIdOut,
          'outboundWarehouseId': row.warehouseIdOut,
          'purchaseOrderItemId': row.id
        }
      })
      console.log('postData', postData)
      // 3. 调接口
      try {
        await addPushInventory(postData)
        this.$message.success('下推入库申请成功')
        this.$emit('aggree')
        // if (res.data && res.data.length > 0) {
        // this.getReview(res.data.join(','))
        // }
        // 成功后可选择关闭标签页或刷新
        // this.$tab.closeOpenPage({ path: '/purchase/apply' })
      } catch (error) {
        console.error('下推失败:', error)
        this.$message.error('下推付款申请失败：' + (error.msg || error.message))
      } finally {
        /* 无论成功失败都解锁 */
        this.pushLoading = false
      }
    },
    getReview(data) {
      // let params = {
      //   purchasePaymentId: data
      // }
      addBatchPushPayment(data, {}).then(res => {
        if (res.code === 200) {
          this.$message.success('已进入审批流程!')
        }
      })
    },
    parseTime(time) {
      if (!time) return ''
      return parseTime(time, '{y}-{m}-{d} {h}:{i}:{s}')
    },

    // 导出待采明细
    async exportPending() {
      try {
        const res = await getPurchaseDetailExport(this.detailData.id)
        this.downloadFile(res) // 复用上面的通用下载方法
      } catch (e) {
        console.error(e)
        this.$message.error('导出失败')
      }
    },
    downloadFile(axiosRes) {
      const blob = axiosRes.data || axiosRes // 兼容只传 Blob
      const fileName = `待采明细_${new Date().getTime()}.xlsx` // 后端没给文件名时默认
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
    // 处理采购价编辑
    handlePriceEdit(row) {
      // 强制数字
      const price = Number(row.purchaseCostUnitPrice) || 0
      const weight = Number(row.requiredPurchaseWeight) || 0
      // 实时写回
      row.purchaseTotalAmount = Math.round(price * weight * 100) / 100 // 保留2位精度

      // 2. 立即校验整数位数
      const intPart = String(Math.floor(Number(row.purchaseTotalAmount)))
      if (intPart.length > 11) {
        // 超了 -> 记错
        if (!this.amountErrors.includes(row.id)) {
          this.amountErrors.push(row.id)
        }
      } else {
        // 没超 -> 清错
        const idx = this.amountErrors.indexOf(row.id)
        if (idx > -1) this.amountErrors.splice(idx, 1)
      }
    },
    // 添加已采明细表格
    async addCompletedItem() {
      if (this.selectedPendingRows.length === 0) {
        this.$message.warning('请先选择待采明细行')
        return
      }

      // 将选中的多条待采明细数据作为一个已采明细表格的数据
      // ✅ 使用 Promise.all 处理异步 map
      const completedItems = this.selectedPendingRows.map((pendingItem) => {
        console.log('pendingItem :>> ', pendingItem)
        return {
          ...pendingItem,
          // id: pendingItem.id, // 待采明细id
          costPrice: pendingItem.purchaseCostUnitPrice,
          referenceRegionMill: '',
          dailyFourEPrice: '',
          priceGap: '',
          purchaseTotalAmount: pendingItem.purchaseCostUnitPrice * pendingItem.requiredPurchaseWeight, // ✅ 假设你要用这个值
          tenDaySubsidy: '',
          monthlyRebate: '',
          quarterlyRebate: '',
          yearlyRebate: '',
          shippingSubsidy: '',
          otherAllowance1: ''
        }
      })
      setTimeout(() => {
        console.log('completedItems :>> ', completedItems)
      }, 500)

      // 创建一个新的已采明细表格，包含多条数据
      const newCompletedTable = {
        items: completedItems,
        selectedSupplier: '' // 整个表格共用一个供应商选择
      }
      console.log('newCompletedTable :>> ', newCompletedTable)

      this.completedList.push(newCompletedTable)

      console.log('this.completedList :>> ', this.completedList)

      /* 3. 从待采明细里删除这些被选中的记录 */
      this.selectedPendingRows.forEach(sel => {
        const idx = this.pendingList.findIndex(it => it === sel)
        if (idx > -1) {
          this.pendingList.splice(idx, 1)
        }
      })

      // 清空选中状态
      this.$refs.pendingTable.clearSelection()
      this.selectedPendingRows = []

      this.$message.success(`成功添加 ${completedItems.length} 条已采明细到新表格`)
    },
    // 删除已采明细表格
    removeCompletedItem(index) {
      this.completedList.splice(index, 1)
    },
    // 处理待采明细选择变化
    handlePendingSelectionChange(selection) {
      console.log('selection :>> ', selection)
      this.selectedPendingRows = selection
    },
    /** 获取供应商名称选项 */
    getSupplierOptions() {
      listSteelMill({ pageNum: 1, pageSize: 1000 })
        .then((response) => {
          this.supplierOptions = response.rows.map((item) => ({
            label: item.supplierName,
            value: item.id
          }))
        })
        .catch((error) => {
          console.error('获取供应商列表失败:', error)
          // 备用模拟数据
          this.supplierOptions = [
            { label: '马钢', value: '1' },
            { label: '宝钢', value: '2' },
            { label: '鞍钢', value: '3' }
          ]
        })
    },
    getStockSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (column.property === 'specification' || 
            column.property === 'length' ||
            column.property === 'warehouseId' ||
            column.property === 'purchaseCostUnitPriceBasic' ||
            column.property === 'steelMillIdOut' ||
            column.property === 'warehouseIdOut'
        ) {
          sums[index] = ''
          return
        }
        // 数值类型的列进行求和
        const values = data.map(item => Number(item[column.property] || 0))
        if (!values.every(value => isNaN(value))) {
          sums[index] = values.reduce((prev, curr) => {
            const value = Number(curr)
            if (!isNaN(value)) {
              return prev + curr
            } else {
              return prev
            }
          }, 0)
          // 保留两位小数
          sums[index] = sums[index].toFixed(2)
        } else {
          sums[index] = ''
        }
      })
      // 设置合计行的标题
      sums[0] = '合计'
      return sums
    },
  }
}
</script>

<style lang="scss" scoped>
.apply-info {
  padding: 20px;
}

.detail-section,
.contract-section,
.pending-section,
.completed-section {
  h3 {
    margin-bottom: 15px;
    color: #303133;
    font-size: 16px;
    font-weight: 600;
  }
}

.section-header {
  display: flex;
  justify-content: left;
  align-items: center;
}

.header-actions {
  display: flex;
  align-items: center;
  margin-left: 10px;
}

.el-upload__tip {
  margin-top: 10px;
  color: #909399;
  font-size: 12px;
}
.action-buttons {
  margin-top: 30px;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  gap: 15px; /* 按钮间距 */
  padding: 20px 0;
}
.input-error .el-input__inner {
  border-color: #f56c6c !important;
}
.error-txt {
color: #f56c6c;
font-size: 12px;
line-height: 1.2;
margin-top: 2px;
}
</style>
