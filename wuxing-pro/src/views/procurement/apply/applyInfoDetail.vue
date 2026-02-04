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

    <!-- 第二部分：待采明细 -->
    <div class="pending-section" style="margin-top: 30px">
      <h3>待采明细</h3>
      <div class="section-header">
        <div class="header-actions">
          <el-button
            size="small"
            type="primary"
            @click="exportPurchaseDetail"
          >导出</el-button>
        </div>
      </div>
      <el-table
        ref="pendingTable"
        :data="detailData.items"
        border
        show-summary
        :summary-method="getStockSummaries"
        style="width: 100%; margin-top: 15px"
      >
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

    <!-- 操作按钮 -->
    <div v-if="detailData.auditStatus=== 1" class="action-buttons">
      <!-- <el-button type="danger" class="form-btn" @click="rejectOrder">拒绝</el-button>
      <el-button type="primary" class="form-btn" @click="saveOrder">通过</el-button> -->
      <el-button @click="cancelEdit">返回</el-button>
    </div>
  </div>
</template>

<script>
import { parseTime } from '@/utils/ruoyi'
import { getPurchaseDetailExport } from '@/api/bus/purchaseDetail.js'

export default {
  name: 'ApplyInfoDetail',
  props: {
    detailData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      id: this.detailData.id,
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
      ]
    }
  },
  created() {
    // this.getSupplierOptions()
    console.log('detailData :>> ', this.detailData)
  },
  methods: {
    parseTime(time) {
      if (!time) return ''
      return parseTime(time, '{y}-{m}-{d} {h}:{i}:{s}')
    },
    // 返回
    cancelEdit() {
      console.log('点击返回 :>> ')
      this.$emit('close')
    },
    // 通过
    saveOrder() {
      console.log('保存 :>> ')
      this.$emit('aggree', this.detailData.id)
    },
    // 拒绝
    rejectOrder() {
      console.log('拒绝 :>> ')
      this.$emit('reject', this.detailData.id)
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
    // 根据 axios 返回的 blob + headers 下载文件
    // downloadFile(axiosRes) {
    //   const blob = new Blob([axiosRes.data], { type: axiosRes.data.type || 'application/octet-stream' })
    //   const contentDisposition = axiosRes.headers['content-disposition'] || ''
    //   let fileName = '导出文件.xlsx'
    //   if (contentDisposition) {
    //     const fileNameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/)
    //     if (fileNameMatch && fileNameMatch[1]) {
    //       fileName = decodeURIComponent(fileNameMatch[1].replace(/['"]/g, ''))
    //     }
    //   }
    //   // 下面照旧
    //   if (window.navigator && window.navigator.msSaveOrOpenBlob) {
    //     window.navigator.msSaveOrOpenBlob(blob, fileName)
    //   } else {
    //     const url = window.URL.createObjectURL(blob)
    //     const link = document.createElement('a')
    //     link.style.display = 'none'
    //     link.href = url
    //     link.setAttribute('download', fileName)
    //     document.body.appendChild(link)
    //     link.click()
    //     document.body.removeChild(link)
    //     window.URL.revokeObjectURL(url)
    //   }
    //   this.$message.success('导出成功')
    // }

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
    getStockSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (column.property === 'specification' || 
            column.property === 'length'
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

.upload-demo {
  margin-top: 10px;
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
