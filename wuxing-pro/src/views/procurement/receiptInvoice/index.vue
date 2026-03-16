<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form ref="queryForm" :model="queryParams" :inline="true" :label-width="labelWidth">
        <el-form-item label="本方公司" prop="deptId">
          <el-select
            v-model="queryParams.deptId"
            placeholder="请选择本方公司"
            filterable
            clearable
            size="small"
            style="width: 200px"
          >
            <el-option v-for="item in deptOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="供应商名称" prop="supplierId">
          <el-select
            v-model="queryParams.supplierId"
            placeholder="请选择供应商"
            filterable
            clearable
            size="small"
            style="width: 200px"
          >
            <el-option v-for="item in supplierOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="small" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="small" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table
        ref="mainTable"
        v-loading="loading"
        :data="tableData"
        border
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        show-summary :summary-method="getTableSummaries"
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
      >
        <el-table-column type="selection" align="center" />
        <el-table-column label="本方公司" align="center" prop="deptName" />
        <el-table-column label="供应商" align="center" prop="supplierName" />
        <el-table-column label="入库重量" align="center" prop="storageWeight" />
        <el-table-column label="入库总金额" align="center" prop="storageAmount" />
        <el-table-column label="已收票重量" align="center" prop="invoiceWeight" />
        <el-table-column label="已收票金额" align="center" prop="invoiceAmount" />
        <el-table-column label="未收票重量" align="center" prop="uninvoiceWeight" />
        <el-table-column label="未收票金额" align="center" prop="uninvoiceAmount" />
        <el-table-column label="操作" align="center" width="180" fixed="right">
          <template slot-scope="scope">
            <el-button
              v-hasPermi="['procurement:receiptInvoice:register']"
              size="mini"
              type="text"
              icon="el-icon-edit"
              @click="handleRegister(scope.row)"
            >收票登记</el-button>
            <el-button
              v-hasPermi="['procurement:receiptInvoice:record']"
              size="mini"
              type="text"
              icon="el-icon-document"
              @click="handleRecord(scope.row)"
            >收票记录</el-button>
          </template>
        </el-table-column>
      </el-table>

      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryParams.pageNum"
        :limit.sync="queryParams.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList"
      />
    </div>

    <!-- 收票登记抽屉 -->
    <el-drawer
      v-if="registerDrawer.visible"
      :title="registerDrawer.title"
      :visible.sync="registerDrawer.visible"
      direction="rtl"
      size="90%"
      :before-close="handleRegisterDrawerClose"
    >
      <div style="height: 100%; overflow-y: auto">
        <receipt-register :info="registerDrawer.info" @close="handleRegisterDrawerClose" />
      </div>
    </el-drawer>

    <!-- 收票记录抽屉 -->
    <el-drawer
      :title="recordDrawer.title"
      :visible.sync="recordDrawer.visible"
      direction="rtl"
      size="90%"
      :before-close="handleRecordDrawerClose"
    >
      <div style="height: 100%; overflow-y: auto">
        <receipt-record v-if="recordDrawer.visible" :info="recordDrawer.info" @close="handleRecordDrawerClose" />
      </div>
    </el-drawer>
  </div>
</template>

<script>
import ReceiptRegister from './register.vue'
import ReceiptRecord from './record.vue'
import { listOurCompanyAll } from '@/api/bus/index.js'
import { listStatisticsInvoice, listPurchaseInvoice } from '@/api/bus/purchaseInvoice.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { listPurchaseInvoiceDetail } from '@/api/bus/purchaseInvoiceDetail.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  name: 'ReceiptInvoice',
  components: {
    ReceiptRegister,
    ReceiptRecord
  },
  mixins: [useColumnAutoWidth],
  data() {
    return {
      labelWidth: '120px',
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 采购收票表格数据
      tableData: [],
      // 本方公司选项
      deptOptions: [],
      // 供应商选项
      supplierOptions: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        deptId: null,
        supplierId: null
      },
      // 收票登记抽屉
      registerDrawer: {
        visible: false,
        title: '收票登记',
        info: {}
      },
      // 收票记录抽屉
      recordDrawer: {
        visible: false,
        title: '收票记录',
        info: {}
      }
    }
  },
  watch: {
    tableData: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getList()
    this.getDeptOptions()
    this.getSupplierOptions()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    handleRowClick(row, column, cell, event) {
      this.$refs.mainTable.toggleRowSelection(row)
    },
    /** 获取本方公司选项 */
    getDeptOptions() {
      listOurCompanyAll()
        .then((response) => {
          this.deptOptions = response.data.map((item) => ({
            label: item.deptName,
            value: item.deptId
          }))
        })
        .catch((error) => {
          console.error('获取本方公司列表失败:', error)
          // 备用模拟数据
          this.deptOptions = [
            { value: 1, label: '本公司' },
            { value: 2, label: '分公司A' },
            { value: 3, label: '分公司B' }
          ]
        })
    },
    /** 获取供应商选项 */
    getSupplierOptions() {
      listSteelMill({ pageNum: 1, pageSize: 1000 })
        .then((response) => {
          this.supplierOptions = response.rows.map((item) => ({
            label: item.supplierFullName,
            value: item.id
          }))
        })
        .catch((error) => {
          console.error('获取供应商列表失败:', error)
          // 备用模拟数据
          this.supplierOptions = [
            { value: 'supplier1', label: '供应商A' },
            { value: 'supplier2', label: '供应商B' },
            { value: 'supplier3', label: '供应商C' }
          ]
        })
    },
    /** 查询采购收票列表 */
    getList() {
      this.loading = true
      // 调用采购收票明细API获取数据
      listStatisticsInvoice(this.queryParams)
        .then((response) => {
          if (response.code === 200) {
            this.tableData = response.rows || response.data || []
            this.total = response.total || this.tableData.length
            this.autoFitColumns('mainTable')
          } else {
            this.$modal.msgError('获取收票数据失败')
            // 备用模拟数据
            this.tableData = [
              {
                id: 1,
                deptName: '本公司',
                supplierName: '供应商A',
                warehousingQuantity: 100,
                totalAmount: 500000,
                receivedInvoiceAmount: 300000,
                unreceivedInvoiceQuantity: 40,
                unreceivedInvoiceAmount: 200000
              },
              {
                id: 2,
                deptName: '分公司A',
                supplierName: '供应商B',
                warehousingQuantity: 80,
                totalAmount: 400000,
                receivedInvoiceAmount: 250000,
                unreceivedInvoiceQuantity: 30,
                unreceivedInvoiceAmount: 150000
              },
              {
                id: 3,
                deptName: '分公司B',
                supplierName: '供应商C',
                warehousingQuantity: 120,
                totalAmount: 600000,
                receivedInvoiceAmount: 400000,
                unreceivedInvoiceQuantity: 50,
                unreceivedInvoiceAmount: 200000
              }
            ]
            this.total = this.tableData.length
          }
          this.loading = false
        })
        .catch((error) => {
          console.error('获取采购收票列表失败:', error)
          this.$modal.msgError('获取收票数据失败')
          // 备用模拟数据
          this.tableData = [
            {
              id: 1,
              deptName: '本公司',
              supplierName: '供应商A',
              warehousingQuantity: 100,
              totalAmount: 500000,
              receivedInvoiceAmount: 300000,
              unreceivedInvoiceQuantity: 40,
              unreceivedInvoiceAmount: 200000
            },
            {
              id: 2,
              deptName: '分公司A',
              supplierName: '供应商B',
              warehousingQuantity: 80,
              totalAmount: 400000,
              receivedInvoiceAmount: 250000,
              unreceivedInvoiceQuantity: 30,
              unreceivedInvoiceAmount: 150000
            },
            {
              id: 3,
              deptName: '分公司B',
              supplierName: '供应商C',
              warehousingQuantity: 120,
              totalAmount: 600000,
              receivedInvoiceAmount: 400000,
              unreceivedInvoiceQuantity: 50,
              unreceivedInvoiceAmount: 200000
            }
          ]
          this.total = this.tableData.length
          this.loading = false
        })
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm')
      this.handleQuery()
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    /** 收票登记按钮操作 */
    handleRegister(row) {
      this.registerDrawer.info = { ...row }
      this.registerDrawer.visible = true
    },
    // 获取收票记录
    getInvoiceList(params) {
      return listPurchaseInvoice(params).then((res) => {
        if (res.code === 200) {
          return res.rows
        }
      })
    },
    /** 收票记录按钮操作 */
    async handleRecord(row) {
      // 获取收票记录
      const params = {
        deptId: row.deptId,
        supplierId: row.supplierId
      }
      const invoiceList = await this.getInvoiceList(params)
      this.recordDrawer.info = {
        ...row,
        type: 'receipt',
        invoiceList: invoiceList || []
      }
      console.log(this.recordDrawer.info, 'row', row)
      this.recordDrawer.visible = true
    },
    /** 收票登记抽屉关闭 */
    handleRegisterDrawerClose() {
      this.registerDrawer.visible = false
      this.registerDrawer.info = {}
      this.getList()
    },
    /** 收票记录抽屉关闭 */
    handleRecordDrawerClose() {
      this.recordDrawer.visible = false
      this.recordDrawer.info = {}
    }
  }
}
</script>

<style lang="scss" scoped></style>
