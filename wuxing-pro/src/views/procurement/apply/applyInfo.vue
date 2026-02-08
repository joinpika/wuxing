<template>
  <div class="apply-info">
    <!-- 第一部分：详情信息 -->
    <!-- <div class="detail-section">
      <h3>基本信息</h3>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="本方公司">{{
          detailData.deptName
        }}</el-descriptions-item>
        <el-descriptions-item label="客户名称">{{
          detailData.customerName
        }}</el-descriptions-item>
        <el-descriptions-item label="销售订单编号">{{
          detailData.salesOrderNo
        }}</el-descriptions-item>
        <el-descriptions-item label="项目名称">{{
          detailData.projectName
        }}</el-descriptions-item>
        <el-descriptions-item label="创建人">{{
          detailData.createBy
        }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{
          parseTime(detailData.createTime)
        }}</el-descriptions-item>
      </el-descriptions>
    </div> -->

    <!-- 上传采购合同 -->
    <!-- <div class="contract-section" style="margin-top: 20px">
      <h3>采购合同</h3>
      <multiple-upload v-model="fileContract" accept=".jpg,.jpeg,.png,.pdf" />
    </div> -->

    <!-- 第二部分：待采明细 -->
    <div class="pending-section" style="margin-top: 30px">
      <div class="section-header">
        <h3>待采明细</h3>
        <div class="header-actions">
          <el-button
            size="small"
            type="primary"
            @click="exportPurchaseDetail"
          >导出</el-button>
          <el-button
            size="small"
            type="primary"
            @click="addCompletedItem"
          >选择供应商</el-button>
        </div>
      </div>
      <el-table
        ref="pendingTable"
        :data="pendingList"
        border
        show-summary :summary-method="getTableSummaries"
        style="width: 100%; margin-top: 15px"
        @selection-change="handlePendingSelectionChange"
        @row-click="handlePendingRowClick"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column type="index" label="序号" width="60" align="center" />
        <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
        <el-table-column prop="material" label="材质" align="center" />
        <el-table-column prop="specification" label="规格" align="center" />
        <el-table-column prop="length" label="米数" align="center" />
        <el-table-column
          prop="requiredPurchasePieces"
          label="需采购件数"
          align="center"
        />
        <el-table-column
          prop="requiredPurchaseWeight"
          label="需采购重量"
          align="center"
        />
      </el-table>
    </div>

    <!-- 第三部分：已采明细 -->
    <div class="completed-section" style="margin-top: 30px">
      <div class="section-header">
        <h3>已采明细</h3>
        <div class="header-actions" />
      </div>

      <!-- 动态生成的已采明细表格 -->
      <div
        v-for="(completedTable, index) in completedList"
        :key="index"
        class="completed-item"
        style="margin-bottom: 30px"
      >
        <!-- 每个已采明细表格后面的供应商选择 -->
        <div
          class="supplier-selection"
          style="margin-top: 15px; display: flex; align-items: center"
        >
          <span style="margin-right: 10px">选择供应商：</span>
          <el-select
            v-model="completedTable.selectedSupplier"
            filterable
            clearable
            placeholder="选择供应商"
            size="small"
            style="width: 200px"
            @change="handleSupplierChange($event, index)"
          >
            <el-option
              v-for="item in supplierOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <el-button
            size="small"
            type="danger"
            style="margin-left: 10px"
            @click="removeCompletedItem(index)"
          >
            删除
          </el-button>
        </div>
        <el-table
          :data="completedTable.items"
          border
          show-summary :summary-method="getTableSummaries"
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
          <el-table-column
            prop="requiredPurchasePieces"
            label="已采购件数"
            align="center"
          />
          <el-table-column
            prop="requiredPurchaseWeight"
            label="已采购重量"
            align="center"
          />
          <el-table-column prop="costPrice" label="采购价" align="center">
            <template slot-scope="scope">
              <el-input
                v-model="scope.row.costPrice"
                size="mini"
                placeholder="请输入采购价"
                @input="handlePriceEdit(scope.row)"
                @focus="clearZero(scope.row,'costPrice')"
                @blur="fillZero(scope.row,'costPrice')"
              />
              <!-- <div v-if="scope.row.costPrice<=0" class="error-txt">必须大于0</div> -->
            </template>
          </el-table-column>
          <!-- <el-table-column prop="purchaseTotalAmount" label="采购总价" align="center" /> -->
          <el-table-column label="采购总价" align="center" prop="purchaseTotalAmount">
            <template slot-scope="scope">
              {{ scope.row.purchaseTotalAmount }}
            </template>
          </el-table-column>
          <el-table-column
            prop="purchaseCostUnitPrice"
            label="采购成本单价"
            align="center"
          />
          <el-table-column
            prop="referenceRegionMill"
            label="区域+钢厂"
            align="center"
          />
          <el-table-column
            prop="dailyFourEPrice"
            label="钢铁网400E基价"
            align="center"
          />
          <el-table-column prop="priceGap" label="极差" align="center" />
          <el-table-column
            prop="purchaseMarkupAmount"
            label="采购加价"
            align="center"
          />
          <el-table-column prop="tenDaySubsidy" label="旬补差" align="center" />
          <el-table-column prop="monthlyRebate" label="月返" align="center" />
          <el-table-column prop="quarterlyRebate" label="季度返" align="center" />
          <el-table-column prop="yearlyRebate" label="年返" align="center" />
          <el-table-column
            prop="shippingSubsidy"
            label="运补"
            align="center"
          />
          <el-table-column prop="otherAllowance1" label="其他" align="center" />
        </el-table>

      </div>

      <!-- 操作按钮 -->
      <div class="action-buttons">
        <el-button @click="cancelEdit">返回</el-button>
        <el-button type="primary" :loading="pushLoading" @click="saveOrder">下推付款申请</el-button>

      </div>
    </div>
  </div>
</template>

<script>
import { parseTime } from '@/utils/ruoyi'
import { getMarkup } from '@/api/bus/steelMillMarkup.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { addPushPayment, addBatchPushPayment } from '@/api/bus/purchasePayment.js'
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import { getPurchaseDetailExport } from '@/api/bus/purchaseDetail.js'
import { batchPurchasePayApply } from '@/api/bus/purchaseDetail.js'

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
      pushLoading: false, // 新增付款申请加载中
      amountErrors: [],
      fileContract: [],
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
    this.pendingList = this.detailData.items
    console.log('=======:>> ', this.pendingList)
  },
  methods: {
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

      if (this.completedList.length === 0) {
        this.$message.warning('暂无已采明细，无法下推')
        return
      }
      if (this.amountErrors.length) {
        this.$message.error(
          `存在 ${this.amountErrors.length} 条明细采购总价整数超过 11 位，请调整后重新提交！`
        )
        return
      }
      /* ===== 采购价必须 > 0 ===== */
      for (const table of this.completedList) {
        for (const row of table.items) {
          if (Number(row.costPrice) <= 0) {
            this.$message.error('存在采购价≤0 的明细，请检查后再提交！')
            return
          }
        }
      }

      // 1. 按供应商分组
      const groupMap = {}
      this.completedList.forEach(table => {
        const sid = table.selectedSupplier
        console.log('供应商sid :>> ', sid)
        if (!sid) {
          this.$message.warning('存在未选择供应商的表格')
          throw new Error('supplier empty')
        }
        if (!groupMap[sid]) groupMap[sid] = []
        // 把当前表格所有行 push 进去
        table.items.forEach(row => groupMap[sid].push(row))
      })

      /* 加锁 */
      this.pushLoading = true

      // 2. 组装后端要的格式
      const postData = {}
      Object.keys(groupMap).forEach(supplierId => {
        postData[supplierId] = groupMap[supplierId].map(row => {
          console.log('groupMaprow :>> ', row)
          return {
            id: row.id, // 明细id
            applicationId: this.detailData.id, // 采购申请单ID
            productId: row.productId, // 产品ID（页面暂无，传null）
            productType: row.productType, // 产品名称
            material: row.material, // 材质
            specification: row.specification, // 规格
            length: row.length, // 米数
            pieceWeight: null, // 件重（页面暂无，传null）
            steelMillId: row.steelMillId, // 钢厂ID
            steelMillName: row.steelMillName, // 钢厂名称
            requiredPurchasePieces: row.requiredPurchasePieces, // 需采购件数
            requiredPurchaseWeight: row.requiredPurchaseWeight, // 需采购重量
            purchaseCostUnitPrice: row.purchaseCostUnitPrice, // 采购成本单价
            purchaseUnitPrice: row.costPrice, // 采购单价
            purchaseTotalAmount: row.purchaseTotalAmount, // 采购总价
            purchaseStatus: 3, // 采购状态：1-待采购
            remark: '', // 备注
            params: {}
          }
        })
      })
      console.log('postData :>> ', postData)
      // 3. 调接口
      try {
        const res = await addPushPayment(postData, this.detailData.id)
        // this.$message.success('下推付款申请成功')
        this.$emit('aggree', this.detailData.id)
        if (res.data && res.data.length > 0) {
          this.getReview(res.data.join(','))
        }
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
      const price = Number(row.costPrice) || 0
      const weight = Number(row.requiredPurchaseWeight) || 0
      // 实时写回
      row.purchaseTotalAmount = (price * weight).toFixed(2)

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
    }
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
