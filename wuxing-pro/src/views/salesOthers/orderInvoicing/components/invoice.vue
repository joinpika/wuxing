<!-- 订单开票-开票记录 -->
<template>
  <div class="container">
    <div class="form-function">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="开票记录" name="first">
          <!-- <records :rowData="rowData" /> -->
          <el-table ref="mainTable" border :data="tableData">
            <el-table-column prop="companyName" align="center" label="客户名称" />
            <el-table-column prop="invoiceDate" align="center" label="登记时间" />
            <el-table-column prop="invoiceAmount" align="center" label="开票金额" />
            <el-table-column prop="createByName" align="center" label="登记人" />
            <el-table-column align="center" label="开票单据">
              <template slot-scope="scope">
                <el-button
                  v-if="getBillAttachmentId(scope.row)"
                  type="text"
                  icon="el-icon-view"
                  @click="handlePreviewBill(scope.row)"
                >查看</el-button>
                <span v-else>-</span>
              </template>
            </el-table-column>
            <el-table-column align="center" label="操作" fixed="right">
              <template slot-scope="scope">
                <el-button type="text" @click="handleEdit(scope.row)">开票产品明细</el-button>
                <el-button type="text" @click="handleEditDetail(scope.row)">票据明细记录</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="开票产品明细" name="second">
          <!-- <records-detail /> -->
          <div class="form-head mb-10">
            <el-form ref="invoiceFormRef" :model="invoiceForm" :inline="true" :label-width="labelWidth">
              <el-form-item label="项目名称：" prop="projectName">
                <!-- <el-select v-model="invoiceForm.projectName" placeholder="请选择" class="form-input">
                                    <el-option v-for="item in projectOptions" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select> -->
                <el-select
                  v-model="invoiceForm.projectId"
                  placeholder="请输入查询"
                  class="form-input"
                  clearable
                  filterable
                  :remote="true"
                  :remote-method="remoteMethod"
                  :loading="loading"
                >
                  <!-- @change="getProject($event)" -->
                  <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
                </el-select>
              </el-form-item>
              <el-form-item label="结算单编号：" prop="settleNo">
                <el-input
                  v-model="invoiceForm.settleNo"
                  placeholder="请输入"
                  class="form-input"
                  @keyup.enter.native="getList"
                />
              </el-form-item>
              <el-form-item label="开票日期：" prop="invoiceDate">
                <el-date-picker
                  v-model="invoiceDate"
                  type="datetimerange"
                  range-separator="-"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  placeholder="请选择"
                  class="form-input"
                />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="getList">查询</el-button>
                <el-button @click="handleReset">重置</el-button>
              </el-form-item>
            </el-form>
          </div>
          <div class="form-function">
            <el-button type="primary" class="form-btn-function" @click="handleExport">导出</el-button>
          </div>
          <div class="form-table">
            <el-table
              ref="othersTable"
              border
              :data="tableOthersData"
              show-summary :summary-method="getTableSummaries"
              :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            >
              <el-table-column label="序号" type="index" width="50" align="center" />
              <el-table-column prop="settleNo" label="结算单编号" align="center" />
              <el-table-column prop="settleDate" label="结算时间" align="center" />
              <el-table-column
                prop="projectName"
                label="项目名称"
                align="center"
              />
              <el-table-column prop="orderNo" label="订单编号" align="center" />
              <!-- <el-table-column prop="productCategory" label="品种" align="center" /> -->
              <el-table-column prop="inventoryMaterial" label="库存材质" align="center" />
              <el-table-column prop="contractMaterial" label="合同材质" align="center" />
              <el-table-column prop="specification" label="规格" align="center" />
              <el-table-column prop="length" label="米数" align="center" />
              <el-table-column prop="steelMill" label="钢厂" align="center" />
              <el-table-column
                prop="warehouseName"
                label="仓库"
                align="center"
              />
              <el-table-column prop="settleQuantity" label="结算件数" align="center" />
              <el-table-column prop="settleWeight" label="结算重量/T" align="center" />
              <el-table-column prop="settlementAmount" label="结算总金额" align="center" />
              <el-table-column prop="invoiceUnitPrice" label="本次开票单价" align="center" />
              <el-table-column prop="invoiceTotalAmount" label="开票总金额" align="center" />
              <el-table-column prop="saleUnitPrice" label="销售单价" align="center" />
              <el-table-column prop="freightUnitPrice" label="运价单价" align="center" />
              <el-table-column prop="freightTotal" label="运价总价" align="center" />
              <el-table-column prop="invoiceDate" label="开票时间" align="center" fixed="right"/>
            </el-table>
            <div class="text-right mt-10">
              <el-pagination
                layout="total, sizes, prev, pager, next, jumper"
                :total="total"
                :page-size.sync="invoiceForm.pageSize"
                :current-page.sync="invoiceForm.pageNum"
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
              />
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="其他票据的明细记录" name="third">
          <h4>返利单据</h4>
          <el-table
            ref="rebateTable"
            border
            :data="rebateData"
            style="margin:10px 0 80px;"
            :header-cell-style="{ background: '#f5f7fa' }"
          >
            <!-- <el-table-column width="60" align="center" type="selection" /> -->
            <el-table-column label="返利单据编号" align="center" prop="rebateNo" />
            <el-table-column label="客户名称" align="center" prop="companyName" />
            <el-table-column label="开票状态" align="center" prop="invoiceStatus">
              <template slot-scope="scope">
                {{ scope.row.invoiceStatus == 1 ? '已开票' : '未开票' }}
              </template>
            </el-table-column>
            <el-table-column label="返利总金额" align="center" prop="rebateAmount" />
            <el-table-column label="已开票金额" align="center" prop="invoicedAmount" />
            <el-table-column label="未开票金额" align="center" prop="uninvoicedAmount">
              <template slot-scope="scope">
                {{ scope.row.rebateAmount - scope.row.invoicedAmount }}
              </template>
            </el-table-column>
            <el-table-column label="本次开票金额" align="center" prop="invoiceNowAmount">
              <template slot-scope="scope">
                <el-input v-model="scope.row.invoiceNowAmount" placeholder="请输入" />
              </template>
            </el-table-column>
          </el-table>
          <h4>承兑贴息单据</h4>
          <el-table
            ref="acceptTable"
            border
            :data="acceptData"
            style="margin:10px 0 80px;"
            :header-cell-style="{ background: '#f5f7fa' }"
          >
            <!-- <el-table-column width="60" align="center" type="selection" /> -->
            <el-table-column label="承兑贴息单据编号" align="center" prop="discountNo" />
            <el-table-column label="客户名称" align="center" prop="companyName" />
            <el-table-column label="开票状态" align="center" prop="invoiceStatus">
              <template slot-scope="scope">
                {{ scope.row.invoiceStatus == 1 ? '已开票' : '未开票' }}
              </template>
            </el-table-column>
            <el-table-column label="承兑贴息总金额" align="center" prop="discountAmount" />
            <el-table-column label="已开票金额" align="center" prop="invoicedAmount" />
            <el-table-column label="未开票金额" align="center" prop="uninvoicedAmount">
              <template slot-scope="scope">
                {{ scope.row.discountAmount - scope.row.invoicedAmount }}
              </template>
            </el-table-column>
            <el-table-column label="本次开票金额" align="center" prop="invoiceNowAmount">
              <template slot-scope="scope">
                <el-input v-model="scope.row.invoiceNowAmount" placeholder="请输入" />
              </template>
            </el-table-column>
          </el-table>
          <h4>违约金单据</h4>
          <el-table
            ref="breakTable"
            border
            :data="breakData"
            style="margin:10px 0 80px;"
            :header-cell-style="{ background: '#f5f7fa' }"
          >
            <!-- <el-table-column width="60" align="center" type="selection" /> -->
            <el-table-column label="违约金单据编号" align="center" prop="lateFeeNo" />
            <el-table-column label="客户名称" align="center" prop="companyName" />
            <el-table-column label="开票状态" align="center" prop="invoiceStatus">
              <template slot-scope="scope">
                {{ scope.row.invoiceStatus == 1 ? '已开票' : '未开票' }}
              </template>
            </el-table-column>
            <el-table-column label="违约金总金额" align="center" prop="totalAmount" />
            <el-table-column label="已开票金额" align="center" prop="invoicedAmount" />
            <el-table-column label="未开票金额" align="center" prop="uninvoicedAmount">
              <template slot-scope="scope">
                {{ scope.row.totalAmount - scope.row.invoicedAmount }}
              </template>
            </el-table-column>
            <el-table-column label="本次开票金额" align="center" prop="invoiceNowAmount">
              <template slot-scope="scope">
                <el-input v-model="scope.row.invoiceNowAmount" placeholder="请输入" />
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
// import records from './records.vue'
// import recordsDetail from './recordsDetail.vue'
import { listSalesInvoice, listSalesInvoiceDetail } from '@/api/bus/salesInvoice.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listSalesInvoiceOther } from '@/api/bus/salesInvoiceOther.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  mixins: [useColumnAutoWidth],
  props: {
    rowData: {
      type: Object,
      default: () => { }
    }
  },
  // components: {
  //     records,
  //     recordsDetail
  // },
  data() {
    return {
      activeName: 'first',
      tableData: [],
      tableOthersData: [],
      invoiceForm: {
        projectId: null,
        settleNo: '',
        beginTime: '',
        endTime: '',
        pageNum: 1,
        pageSize: 100
      },
      total: 0,
      invoiceDate: [],
      labelWidth: '120px',
      projectOptions: [],
      loading: false,
      rebateData: [],
      acceptData: [],
      breakData: []
    }
  },
  watch: {
    // 监听rowData变化，当变化时重置activeName为'first'
    rowData: {
      handler(newVal, oldVal) {
        // 只有当newVal存在且与oldVal不同时才执行
        if (newVal && Object.keys(newVal).length > 0 && (!oldVal || JSON.stringify(newVal) !== JSON.stringify(oldVal))) {
          this.activeName = 'first'
          this.initData()
        }
      },
      deep: true
    },
    tableData() {
      this.autoFitColumns('mainTable')
    },
    tableOthersData() {
      this.autoFitColumns('othersTable')
    },
    rebateData() {
      this.autoFitColumns('rebateTable')
    },
    acceptData() {
      this.autoFitColumns('acceptTable')
    },
    breakData() {
      this.autoFitColumns('breakTable')
    }
  },
  created() {
    console.log(this.rowData, '========rowData')
    // 在组件创建时，如果rowData已存在，则初始化数据
    if (this.rowData && Object.keys(this.rowData).length > 0) {
      this.initData()
    }
  },
  mounted() {
    this.autoFitColumns(['mainTable', 'othersTable', 'rebateTable', 'acceptTable', 'breakTable'])
  },
  methods: {
    // 开票记录
    initData() {
      listSalesInvoice({ companyId: this.rowData.customerId, deptId: this.rowData.deptId }).then(res => {
        // console.log(res, '========开票记录777')
        if (res.code === 200) {
          this.tableData = res.rows || []
          this.autoFitColumns('mainTable')
        }
      })
    },
    handleClick(tab, event) {
      console.log(tab, event, '=========tab11', tab.name)
      if (tab.name == 'first') {
        if (this.rowData && Object.keys(this.rowData).length > 0) {
          this.initData()
        }
      } else if (tab.name == 'second') {
        this.getList()
      } else if (tab.name == 'third') {
        this.getOthersList()
      }
    },
    // 其他票据的明细记录
    getOthersList() {
      listSalesInvoiceOther({ companyId: this.rowData.customerId, deptId: this.rowData.deptId }).then(res => {
        // console.log(res, '========开票记录777')
        if (res.code === 200) {
          this.rebateData = res.rows || []
          this.acceptData = res.rows || []
          this.breakData = res.rows || []
          this.autoFitColumns(['rebateTable', 'acceptTable', 'breakTable'])
        }
      })
    },
    // 查看 开票产品明细
    handleEdit(row) {
      // console.log(row, '========开票记录详情')
      this.activeName = 'second'
      listSalesInvoiceDetail({ invoiceId: row.id }).then(res => {
        console.log(res, '========开票产品明细==查看跳转')
        if (res.code === 200) {
          // this.$parent.selectedInvoiceRecord.products = res.rows || []
            this.tableOthersData = res.rows.map(item => ({
              ...item,
              freightTotal: item.freightUnitPrice * item.settleQuantity
            })) || []
            this.autoFitColumns('othersTable')
          }
        })
      },
    handleEditDetail(row) {
      this.activeName = 'third'
      listSalesInvoiceOther({ invoiceId: row.id }).then(res => {
        // console.log(res, '========开票记录9999')
        if (res.code === 200) {
          this.rebateData = res.rows || []
          this.acceptData = res.rows || []
          this.breakData = res.rows || []
          this.autoFitColumns(['rebateTable', 'acceptTable', 'breakTable'])
        }
      })
    },
    // 开票产品明细
    getList() {
      const params = {
        customerId: this.rowData.customerId,
        deptId: this.rowData.deptId,
        projectId: this.invoiceForm.projectId,
        settleNo: this.invoiceForm.settleNo,
        beginTime: this.invoiceDate ? this.invoiceDate[0] : '',
        endTime: this.invoiceDate ? this.invoiceDate[1] : '',
        pageNum: this.invoiceForm.pageNum,
        pageSize: this.invoiceForm.pageSize
      }
      listSalesInvoiceDetail(params).then(res => {
        console.log(res, '========开票产品明细===主表')
        if (res.code === 200) {
          // this.$parent.selectedInvoiceRecord.products = res.rows || []
          this.tableOthersData = res.rows || []
          this.total = res.total
          this.autoFitColumns('othersTable')
        }
      })
    },
    handleReset() {
      this.invoiceForm = {
        projectId: null,
        settleNo: '',
        beginTime: '',
        endTime: '',
        pageNum: 1,
        pageSize: 100
      }
      this.invoiceDate = []
      this.getList()
    },
    handleSizeChange(val) {
      this.invoiceForm.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.invoiceForm.pageNum = val
      this.getList()
    },
    getBillAttachmentId(row) {
      const value = row?.bills?.[0]?.attachmentId || ''
      return typeof value === 'object' && value && value.fileUrl ? value.fileUrl : value
    },
    handlePreviewBill(row) {
      const url = this.getBillAttachmentId(row)
      if (!url) {
        this.$message.warning('暂无可查看的开票单据')
        return
      }
      window.open(url, '_blank')
    },
    handleExport() {
      this.download('bus/salesInvoiceProduct/export', {
        ...this.invoiceForm
      }, `开票产品明细_${new Date().getTime()}.xlsx`)
    },
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loading = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        pageNum: 1,
        pageSize: 100,
        projectName: query
      }).then(res => {
        console.log(res, '========查询项目结果')
        if (res.code === 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(error => {
        this.projectOptions = []
      }).finally(() => {
        this.loading = false
      })
    }

  }
}

</script>
<style scoped>
.form-input {
  width: 220px;
}
</style>
