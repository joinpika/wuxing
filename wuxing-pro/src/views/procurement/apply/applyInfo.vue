<template>
  <div class="apply-info">
    <!-- 第一部分：详情信息 -->
    <div class="detail-section">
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
    </div>

    <!-- 上传采购合同 -->
    <div class="contract-section" style="margin-top: 20px">
      <h3>采购合同</h3>
      <multiple-upload v-model="fileContract" accept=".jpg,.jpeg,.png,.pdf" />
    </div>

    <!-- 第二部分：待采明细 -->
    <div class="pending-section" style="margin-top: 30px">
      <div class="section-header">
        <h3>待采明细</h3>
        <div class="header-actions">
          <el-button
            size="small"
            type="primary"
            @click="exportPending"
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
        style="width: 100%; margin-top: 15px"
        @selection-change="handlePendingSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="productType" label="品种" align="center" />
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
        <el-table
          :data="completedTable.items"
          border
          style="width: 100%; margin-top: 15px"
        >
          <el-table-column
            type="index"
            label="序号"
            width="60"
            align="center"
          />
          <el-table-column prop="variety" label="品种" align="center" />
          <el-table-column prop="material" label="材质" align="center" />
          <el-table-column prop="specification" label="规格" align="center" />
          <el-table-column prop="length" label="米数" align="center" />
          <el-table-column
            prop="requiredPieces"
            label="已采购件数"
            align="center"
          />
          <el-table-column
            prop="requiredWeight"
            label="已采购重量"
            align="center"
          />
          <el-table-column prop="purchasePrice" label="采购价" align="center">
            <template slot-scope="scope">
              <el-input
                v-model="scope.row.purchasePrice"
                size="mini"
                placeholder="请输入采购价"
                @blur="handlePriceEdit(scope.row)"
              />
            </template>
          </el-table-column>
          <el-table-column prop="totalPrice" label="采购总价" align="center" />
          <el-table-column
            prop="costPrice"
            label="采购成本单价"
            align="center"
          />
          <el-table-column
            prop="areaSteelMill"
            label="区域+钢厂"
            align="center"
          />
          <el-table-column
            prop="basePrice"
            label="钢铁网400E基价"
            align="center"
          />
          <el-table-column prop="difference" label="极差" align="center" />
          <el-table-column
            prop="purchaseMarkup"
            label="采购加价"
            align="center"
          />
          <el-table-column prop="tenDayRebate" label="旬补差" align="center" />
          <el-table-column prop="monthRebate" label="月返" align="center" />
          <el-table-column prop="quarterRebate" label="季度返" align="center" />
          <el-table-column prop="yearRebate" label="年返" align="center" />
          <el-table-column
            prop="transportSubsidy"
            label="运补"
            align="center"
          />
          <el-table-column prop="other" label="其他" align="center" />
        </el-table>

        <!-- 每个已采明细表格后面的供应商选择 -->
        <div
          class="supplier-selection"
          style="margin-top: 15px; display: flex; align-items: center"
        >
          <span style="margin-right: 10px">选择供应商：</span>
          <el-select
            v-model="completedTable.selectedSupplier"
            placeholder="选择供应商"
            size="small"
            style="width: 200px"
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
      </div>

      <!-- 操作按钮 -->
      <div class="action-buttons">
        <el-button @click="cancelEdit">返回</el-button>
        <el-button type="primary" @click="saveOrder">下推付款申请</el-button>

      </div>
    </div>
  </div>
</template>

<script>
import { parseTime } from '@/utils/ruoyi'
import { getMarkup } from '@/api/bus/steelMillMarkup.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import MultipleUpload from '@/components/upload/multipleUpload.vue'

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
      fileContract: [],
      // 基本信息
      basicInfo: {},
      // 待采明细列表
      pendingList: [
        {
          variety: '螺纹钢',
          material: 'HRB400E',
          specification: 'Φ12',
          length: '12',
          requiredPieces: 100,
          requiredWeight: 12.5,
          costPrice: 3800,
          totalPrice: 47500
        },
        {
          variety: '螺纹钢',
          material: 'HRB400E',
          specification: 'Φ16',
          length: '12',
          requiredPieces: 80,
          requiredWeight: 15.2,
          costPrice: 3750,
          totalPrice: 57000
        }
      ],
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
    console.log('detailData :>> ', this.detailData)
    this.getSupplierOptions()
    this.pendingList = this.detailData.items
  },
  methods: {
    cancelEdit() {
      console.log('返回 :>> ')
    },
    // 根据3要素获取采购加价表
    getSteelMillMarkup(params) {
      return getMarkup(params).then(res => {
        console.log('采购加价表 :>> ', res)
        return res.data
      })
    },
    // 下推付款申请
    saveOrder() {
      console.log('保存 :>> ')
      this.$emit('aggree', this.id)
    },
    parseTime(time) {
      if (!time) return ''
      return parseTime(time, '{y}-{m}-{d} {h}:{i}:{s}')
    },

    // 导出待采明细
    exportPending() {
      this.$message.success('导出功能待实现')
    },
    // 处理采购价编辑
    handlePriceEdit(row) {
      console.log('编辑采购价:', row)
      // 这里可以添加保存逻辑
    },
    // 添加已采明细表格
    async addCompletedItem() {
      if (this.selectedPendingRows.length === 0) {
        this.$message.warning('请先选择待采明细行')
        return
      }

      // 将选中的多条待采明细数据作为一个已采明细表格的数据
      // ✅ 使用 Promise.all 处理异步 map
      const completedItems = await Promise.all(
        this.selectedPendingRows.map(async(pendingItem) => {
          const param = {
            specification: pendingItem.specification,
            material: pendingItem.material,
            steelMillId: pendingItem.steelMillId
          }
          console.log('param :>> ', param)
          const markup = await this.getSteelMillMarkup(param)
          console.log('markup :>> ', markup)

          return {
            variety: pendingItem.variety,
            material: pendingItem.material,
            specification: pendingItem.specification,
            length: pendingItem.length,
            requiredPieces: pendingItem.requiredPieces,
            requiredWeight: pendingItem.requiredWeight,
            costPrice: pendingItem.costPrice,
            totalPrice: pendingItem.totalPrice,
            purchasePrice: pendingItem.costPrice,
            areaSteelMill: '',
            basePrice: 0,
            difference: 0,
            purchaseMarkup: markup ?? 0, // ✅ 假设你要用这个值
            tenDayRebate: 0,
            monthRebate: 0,
            quarterRebate: 0,
            yearRebate: 0,
            transportSubsidy: 0,
            other: 0
          }
        })
      )

      // 创建一个新的已采明细表格，包含多条数据
      const newCompletedTable = {
        items: completedItems,
        selectedSupplier: '' // 整个表格共用一个供应商选择
      }

      this.completedList.push(newCompletedTable)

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
</style>
