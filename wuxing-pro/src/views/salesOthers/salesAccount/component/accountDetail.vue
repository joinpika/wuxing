<!-- 订单结算-结算明细查看 -->
<template>
  <div class="container">
    <!-- <h4>结算明细</h4> -->
    <div class="form-head">
      <el-form ref="searchFormRef" :model="settleForm" :inline="true" :label-width="labelWidth">
        <el-form-item label="本方公司：" prop="deptId">
          <el-select v-model="settleForm.deptId" disabled placeholder="请选择" class="form-input" clearable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="客户名称：" prop="customerId">
          <el-select v-model="settleForm.customerId" disabled placeholder="请选择" class="form-input">
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称：" prop="projectName">
          <!-- <el-select v-model="settleForm.projectId" :disabled="isDisabled" placeholder="请输入查询"
                        class="form-input" clearable filterable :remote="true" :remote-method="remoteMethod"
                        :loading="loading">
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            :value="item.id" />
                    </el-select> -->
          <!-- <el-select v-model="settleForm.projectId" disabled placeholder="请输入查询"
                        class="form-input" clearable filterable>
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            :value="item.id" />
                    </el-select> -->
          <el-input v-model="settleForm.projectName" disabled placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="销售单号：" prop="salesOrderNo">
          <el-input v-model="settleForm.salesOrderNo" disabled placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="回单信息：">
          <!-- {{ receiptList }} -->
          <div v-if="receiptList.length">
            <div
              v-for="(url, idx) in receiptList"
              :key="idx"
              class="receipt-item"
              @click="openReceipt(url)"
            >
              <i :class="isImageUrl(url) ? 'el-icon-picture-outline' : 'el-icon-document'" class="receipt-icon" />
              <span class="receipt-name">{{ getFileName(url) }}</span>
            </div>
          </div>
          <span v-else class="text-placeholder">暂无回单</span>
        </el-form-item>
      </el-form>
    </div>
    <div class="form-function">
      <el-button type="primary" icon="el-icon-download" class="form-btn" @click="handleExport">导出</el-button>
    </div>
    <div class="form-table">
      <el-table ref="mainTable" border :data="tableData" show-summary style="width: 100%" :summary-method="getTableSummaries" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column prop="deliveryNo" align="center" label="发货编号" />
        <el-table-column prop="deliveryTime" align="center" label="发货时间" />
        <!-- <el-table-column prop="productType" align="center" label="品种" width="120" /> -->
        <el-table-column prop="material" align="center" label="库存材质" />
        <el-table-column prop="contractMaterial" align="center" label="合同材质" />
        <el-table-column prop="specification" align="center" label="规格" />
        <el-table-column prop="length" align="center" label="米数" />
        <el-table-column prop="steelMill" align="center" label="钢厂" />
        <el-table-column prop="warehouse" align="center" label="仓库" />
        <el-table-column prop="deliveryQuantity" align="center" label="发货件数" />
        <el-table-column prop="deliveryWeight" align="center" label="发货重量/T" />
        <el-table-column prop="settleQuantity" align="center" label="本次结算件数" />
        <el-table-column prop="settleWeight" align="center" label="本次结算重量/T" />
        <el-table-column prop="settleUnitPrice" align="center" label="结算单价" />
        <el-table-column prop="settlementAmount" align="center" label="结算总价" fixed="right"/>
        <el-table-column prop="abnormalSettleType" align="center" label="异常结算类型">
          <template slot-scope="{ row }">
            <span>{{ row.abnormalSettleType === 2 ? '损耗结算' : '正常结算' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="remark" align="center" label="损耗结算原因" />
        <!-- <el-table-column prop="salesUnitPrice" align="center" fixed="right" label="销售单价" width="120" /> -->
      </el-table>
    </div>

    <!-- 用于Excel导出的组件，默认隐藏 -->
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="tableData"
      :fields="excelFields"
      :name="excelFileName"
      worksheet="sheet1"
      class="hidden"
    />

  </div>
</template>
<script>
import { listDetailBySettleId } from '@/api/bus/salesSettleDetail.js'
import { getSalesSettle } from '@/api/bus/salesSettle.js'
import { listOurCompanyAll, listCustomerAll, listProjectAll } from '@/api/bus/index.js'
import SingleUpload from '@/components/upload/index.vue'
import VueJsonExcel from 'vue-json-excel'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  components: {
    SingleUpload,
    VueJsonExcel
  },
  mixins: [useColumnAutoWidth],
  props: {
    id: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      labelWidth: '120px',
      settleForm: {
        deptId: null,
        customerId: null,
        projectId: null,
        salesOrderNo: '',
        deliveryReceipt: ''
      },
      companyOptions: [],
      customerOptions: [],
      projectOptions: [],
      tableData: [],
      total: 0,
      showExcelExport: false,
      excelFileName: 'temp',
      excelFields: {
        '发货编号': 'deliveryNo',
        '发货时间': 'deliveryTime',
        // '品种': 'productType',
        '库存材质': 'material',
        '合同材质': 'contractMaterial',
        '规格': 'specification',
        '米数': 'length',
        '钢厂': 'steelMill',
        '仓库': 'warehouse',
        '发货件数': 'deliveryQuantity',
        '发货重量/T': 'deliveryWeight',
        '本次结算件数': 'settleQuantity',
        '本次结算重量/T': 'settleWeight',
        '结算单价': 'settleUnitPrice',
        '结算总价': 'settlementAmount'
      }
    }
  },
  computed: {
    // 将 deliveryReceipt（字符串或数组）统一转为 url 数组
    receiptList() {
      const val = this.settleForm.deliveryReceipt
      if (!val) return []
      if (Array.isArray(val)) return val.filter(Boolean)
      // 旧版：逗号分隔的字符串
      return val.split(',').map(s => s.trim()).filter(Boolean)
    }
  },
  watch: {
    id: {
      handler(newId, oldId) {
        if (newId) {
          this.getMainJs()
          this.getSubJs()
        }
      },
      immediate: true
    },
    tableData: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  created() {
    this.getCompanyList()
    this.getCustomerList()
    // 移除created钩子中的数据加载方法，由watch统一处理
    // this.getMainJs()
    // this.getSubJs()
  },
  methods: {
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        // 剔除无需合计的字段: 结算运费单价
        if (index === 3 || index === 4 || index === 5 || index === 6 || index === 7 || index === 13 || index === 15) {
          sums[index] = ''
          return
        }
        const values = data.map(item => Number(item[column.property]))
        if (!values.every(value => isNaN(value))) {
          sums[index] = values.reduce((prev, curr) => {
            const value = Number(curr)
            if (!isNaN(value)) {
              return prev + curr
            } else {
              return prev
            }
          }, 0)
          // sums[index]++
        } else {
          sums[index] = ''
        }
      })
      return sums
    },
    getCompanyList() {
      listOurCompanyAll().then(res => {
        // console.log(res, '========所有本方公司')
        if (res.code === 200) {
          this.companyOptions = res.data
        }
      })
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code === 200) {
          this.customerOptions = res.rows
        }
      })
    },
    // getProjectList() {
    //     listProjectAll().then(res => {
    //         console.log(res, '========所有项目')
    //         if (res.code == 200) {
    //             this.projectOptions = res.rows
    //         }
    //     })
    // },
    getMainJs() {
      getSalesSettle(this.id).then(res => {
        console.log(res, '========结算明细主详情')
        if (res.code === 200) {
          this.settleForm = res.data
        }
      })
    },
    getSubJs() {
      const params = {
        id: this.id
      }
      listDetailBySettleId(params).then(res => {
        console.log(res, '========结算明细副详情')
        if (res.code === 200) {
          this.tableData = res.rows
          this.$nextTick(() => {
            this.autoFitColumns('mainTable')
          })
        }
      })
    },
    handleReset() {
      this.settleForm = {
        deptId: null,
        customerId: null,
        projectName: null,
        salesOrderNo: '',
        deliveryReceipt: ''
      }
    },
    handleExport() {
      if (this.tableData.length === 0) {
        this.$message({
          message: '暂无数据导出!',
          type: 'warning'
        })
        return
      }

      this.excelFileName = this.settleForm.settlNo + (this.settleForm.settleType === 1 ? '蓝字' : '红字') + '结算明细.xlsx'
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
    },
    // 判断 url 是否为图片类型
    isImageUrl(url) {
      if (!url) return false
      return /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(url.split('?')[0])
    },
    // 获取文件名
    getFileName(url) {
      if (!url) return ''
      const parts = url.split('/')
      return decodeURIComponent(parts[parts.length - 1].split('?')[0])
    },
    // 点击回单：图片新开标签预览 / 压缩包下载
    openReceipt(url) {
      if (!url) return
      if (this.isImageUrl(url)) {
        // 图片：新开浏览器标签预览
        window.open(url, '_blank')
      } else {
        // 压缩包等：触发下载
        const a = document.createElement('a')
        a.href = url
        a.download = this.getFileName(url)
        a.target = '_blank'
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
      }
    }
  }
}
</script>
<style scoped>
.form-input {
  width: 220px;
}

/* 回单文件列表 */
.receipt-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 4px 8px 4px 0;
  padding: 3px 10px;
  border: 1px solid #d9ecff;
  border-radius: 4px;
  background: #ecf5ff;
  color: #409eff;
  cursor: pointer;
  font-size: 13px;
  transition: background 0.2s;
}

.receipt-item:hover {
  background: #d9ecff;
}

.receipt-icon {
  font-size: 15px;
}

.receipt-name {
  max-width: 260px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.text-placeholder {
  color: #909399;
  font-size: 13px;
}
</style>
