<template>
  <div class="warehousing-info">
    <el-card header="基本信息" style="margin-bottom: 20px">
      <el-descriptions :column="3" border>
        <el-descriptions-item label="采购入库单号">
          <el-tooltip :content="info.inboundNo || '-'" placement="top">
            <span class="ellipsis-text">{{ info.inboundNo || "-" }}</span>
          </el-tooltip>
        </el-descriptions-item>
        <el-descriptions-item label="本方公司">
          <el-tooltip :content="info.deptName || '-'" placement="top">
            <span class="ellipsis-text">{{ info.deptName || "-" }}</span>
          </el-tooltip>
        </el-descriptions-item>
        <el-descriptions-item label="供应商">{{
          info.supplierName || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="账户余额">{{ finaData.accountBalance || 0 }}元</el-descriptions-item>
        <el-descriptions-item label="已收票">{{ finaData.receivedInvoiceAmount || 0 }}元</el-descriptions-item>
        <el-descriptions-item label="未收票">{{ finaData.unReceivedInvoiceAmount || 0 }}元</el-descriptions-item>
        <el-descriptions-item label="是否是框架合同">
          <span v-if="info.isFrameworkContract === 1">是</span>
          <span v-else>否</span>
        </el-descriptions-item>
        <el-descriptions-item label="合同">
          <!-- <span v-if="info.isFrameworkContract === 1 && info.contractId">
            {{ info.contractTemplate.templateName || "-" }}
          </span> -->
          <!-- <span v-else-if="info.isFrameworkContract === 0 && info.contractUrl">{{ info.contractUrl || "-" }}</span> -->
          <template v-if="info.isFrameworkContract === 1 && info.contractId">
            <a
              href="javascript:void(0)"
              @click="handlePreview(info.contractTemplate.filePath)"
              style="color: #409EFF; text-decoration: underline;"
            >
              {{ info.contractTemplate.contractName || "-" }}
            </a>
          </template>

          <template v-else-if="info.isFrameworkContract === 0 && info.contractUrl">
            <a
              :href="info.contractUrl"
              target="_blank"
              rel="noopener noreferrer"
              style="color: #409EFF; text-decoration: underline;"
            >
              {{ info.contractName || "-" }}
            </a>
          </template>
          <span v-else>-</span>

        </el-descriptions-item>
        <el-descriptions-item
          label="备注"
        >{{ info.remark || "0" }} </el-descriptions-item>
        <el-descriptions-item label="入库创建人">{{
          info.createBy || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="入库时间">{{
          info.inboundDate || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="钢厂编号">{{
          info.supplierNo || "-"
        }}</el-descriptions-item>
         <el-descriptions-item label="销售订单地址">{{
          info.orderAddress || "-"
        }}</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card header="产品明细">
      <el-table :data="info.productList || []" border stripe show-summary :summary-method="getTableSummaries">
        <el-table-column type="index" label="序号" align="center" />
        <!-- <el-table-column label="品种" prop="productType" align="center" /> -->
        <el-table-column label="材质" prop="material" align="center" />
        <el-table-column label="规格" prop="specification" align="center" />
        <el-table-column label="米数" prop="length" align="center" />
        <el-table-column
          label="入库件数"
          prop="quantity"
          align="center"
        />
        <el-table-column
          label="入库重量"
          prop="weight"
          align="center"
        />
        <el-table-column label="钢厂" prop="steelMillName" align="center" />
        <el-table-column label="仓库" prop="warehouseName" align="center" />
        <el-table-column label="入库单价" prop="unitPrice" align="center" />
        <el-table-column label="入库总价" prop="amount" align="center" />
        <el-table-column label="件重" prop="pieceWeight" align="center" />

        <!-- <el-table-column
          label="采购参考成本价"
          prop="unitPrice"
          align="center"
        /> -->
      </el-table>

      <!-- 合计信息 -->
      <!-- <div style="margin-top: 20px; padding: 20px; border-radius: 4px">
        <el-descriptions :column="3">
          <el-descriptions-item
            label="总件数"
          >{{ totalPieces || 0 }} 件</el-descriptions-item>
          <el-descriptions-item
            label="总重量"
          >{{ totalWeight || 0 }} 吨</el-descriptions-item>
          <el-descriptions-item
            label="入库总金额"
          >{{ totalAmount || 0 }} 元</el-descriptions-item>
        </el-descriptions>
      </div> -->
    </el-card>

    <div style="text-align: center; margin-top: 20px">
      <el-button @click="handleClose">关闭</el-button>
    </div>
  </div>
</template>

<script>
import { getSteelMillFinance } from '@/api/bus/steelMill.js'
import { getBusPurchaseContract } from '@/api/bus/busPurchaseContract.js'
import { previewFileWithKKFileView } from '@/utils/filePreview.js'

export default {
  // props: {
  //   info: {
  //     type: Object,
  //     default: () => ({})
  //   }
  // },
  data() {
    return {
      info: this.$route.query.info ? JSON.parse(this.$route.query.info) : {},
      finaData: {
        accountBalance: '0.00',
        receivedInvoiceAmount: '0.00',
        unReceivedInvoiceAmount: '0.00'
      }
    }
  },
  computed: {
    /** 计算总件数 */
    totalPieces() {
      if (!this.info.productList || this.info.productList.length === 0) {
        return 0
      }
      return this.info.productList.reduce((sum, item) => {
        return sum + (parseInt(item.quantity) || 0)
      }, 0)
    },
    /** 计算总重量 */
    totalWeight() {
      if (!this.info.productList || this.info.productList.length === 0) {
        return 0
      }
      return this.info.productList.reduce((sum, item) => {
        return Number((sum + (parseFloat(item.weight) || 0)).toFixed(3))
      }, 0)
    },
    /** 计算入库总金额 */
    totalAmount() {
      if (!this.info.productList || this.info.productList.length === 0) {
        return 0
      }
      return this.info.productList.reduce((sum, item) => {
        return sum + (parseFloat(item.amount) || 0)
      }, 0)
    }
  },
  created() {
    console.log('this.info :>> ', this.info)
    this.getSupplierFinance(this.info.supplierId)
    // 如果是框架合同，获取合同文件
    if (this.info.isFrameworkContract === 1 && this.info.contractId) {
      this.getFrameworkContractFile()
    }
  },
  methods: {
    // 获取框架合同文件
    getFrameworkContractFile() {
      getBusPurchaseContract(this.info.contractId).then(res => {
        if (res.code === 200) {
          if (!this.info.contractTemplate) {
            this.$set(this.info, 'contractTemplate', {})
          }
          // 取返回值的fileName 赋值给info.contractTemplate.filePath
          this.$set(this.info.contractTemplate, 'filePath', res.data.fileName)
          this.info.contractTemplate.contractName = res.data.contractName
        }
      })
    },
    // 预览文件
    handlePreview(url) {
      if (!url) {
        this.$message.warning('文件路径不存在')
        return
      }
      previewFileWithKKFileView(url)
    },
    // 查询供应商财务信息
    getSupplierFinance(id) {
      getSteelMillFinance(id).then(res => {
        if (res.code === 200) {
          this.finaData = res.data.list[0] || {}
        }
      })
    },
    handleClose() { 
      this.$store.dispatch('tagsView/delView', this.$route)
      this.$router.push({ path: '/procurement/warehousing'})
    },
    getStockSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (column.property === 'specification' ||
          column.property === 'length' ||
          column.property === 'unitPrice' ||
          column.property === 'pieceWeight' 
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
.warehousing-info {
  padding: 20px;

  ::v-deep .el-descriptions {
    .el-descriptions-item__label {
      width: 120px;
    }
    .el-descriptions-item__content {
      width: 220px;
    }
  }

  .ellipsis-text {
    width: 200px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: inline-block;
    vertical-align: middle;
  }
}
</style>
