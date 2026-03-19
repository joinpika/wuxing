<!-- 订单开票列表 -->
<template>
  <div class="container">
    <div class="form-head">
      <el-form ref="searchFormRef" :model="searchForm" :inline="true" :label-width="labelWidth">
        <el-form-item label="客户名称：" prop="companyId">
          <el-select
            v-model="searchForm.companyId"
            :disabled="isDisabled"
            placeholder="请选择"
            class="form-input"
            filterable
            clearable
          >
            <el-option
              v-for="item in customerOptions"
              :key="item.id"
              :label="item.customerName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="本方公司：" prop="deptId">
          <el-select
            v-model="searchForm.deptId"
            :disabled="isDisabled"
            placeholder="请选择"
            class="form-input"
            filterable
            clearable
          >
            <el-option
              v-for="item in companyOptions"
              :key="item.deptId"
              :label="item.deptName"
              :value="item.deptId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="getList">查询</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="form-table">
      <el-table ref="mainTable" border :data="tableData" show-summary :summary-method="getTableSummaries"  :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600">
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column prop="deptName" align="center" label="本方公司" />
        <el-table-column prop="customerName" align="center" label="客户名称" />
        <el-table-column prop="settleAmount" align="center" label="已结算金额" />
        <el-table-column prop="invoiceAmount" align="center" label="已开票金额" />
        <el-table-column prop="unInvoiceAmount" align="center" label="未开票金额" />
        <el-table-column align="center" label="操作" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" class="font-color" @click="handleDetail(scope.row)">开票登记</el-button>
            <el-button type="text" @click="handleRecord(scope.row)">开票记录</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="text-right mt-10">
        <el-pagination
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :page-size.sync="searchForm.pageSize"
          :current-page.sync="searchForm.pageNum"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <el-drawer
      title="开票记录"
      :visible.sync="drawerRecord"
      :direction="direction"
      :before-close="handleClose"
      size="91%"
    >
      <invoice ref="invoiceRef" :row-data="rowData" />
    </el-drawer>
  </div>
</template>
<script>
import invoice from './components/invoice.vue'
import { salesBillList } from '@/api/bus/salesInvoiceBill.js'
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  name:'OrderInvoicing',
  mixins: [useColumnAutoWidth],
  components: {
    invoice
  },
  data() {
    return {
      labelWidth: '100px',
      searchForm: {
        deptId: '',
        companyId: null,
        pageNum: 1,
        pageSize: 100
      },
      total: 0,
      customerOptions: [],
      companyOptions: [],
      tableData: [],
      direction: 'rtl',
      drawerRecord: false,
      isDisabled: false,
      rowData: {}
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
  // 1. 先拉下拉数据
    Promise.all([this.getCompanyList(), this.getCustomerList()]).then(() => {
    // 2. 数据到位后再处理回显
      if (this.$route.query.deptId || this.$route.query.customerId) {
        this.getOpenData()
        this.getList()
      }
    })
    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    getOpenData() {
      const { deptId, customerId, customerName, deptName } = this.$route.query
      // 补本公司
      if (deptId && !this.companyOptions.some(c => c.deptId === deptId)) {
        this.companyOptions.unshift({ deptId, deptName })
      }
      // 补客户
      if (customerId && !this.customerOptions.some(c => c.id === customerId)) {
        this.customerOptions.unshift({ id: customerId, customerName })
      }
      // 最后再赋值，保证能匹配到 label
      this.searchForm.deptId = deptId || ''
      this.searchForm.companyId = customerId || null
    },
    getCompanyList() {
      listOurCompanyAll().then(res => {
        console.log(res, '========所有本方公司')
        if (res.code == 200) {
          this.companyOptions = res.data
        }
      })
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code == 200) {
          this.customerOptions = res.rows
        }
      })
    },
    getList() {
      salesBillList(this.searchForm).then(res => {
        console.log(res, '========销售开票列表')
        if (res.code == 200) {
          this.tableData = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable')
        }
      })
      console.log(this.searchForm)
    },
    handleReset() {
      this.searchForm = {
        deptId: '',
        companyId: null,
        pageNum: 1,
        pageSize: 100
      }
      this.getList()
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = val
      this.getList()
    },
    handleDetail(row) {
      this.$router.push({
        path: '/salesManagement/registration',
        query: {
          row: JSON.stringify(row)
        }
      })
    },
    handleRecord(row) {
      // 设置新数据，触发子组件watch
      this.rowData = row
      this.drawerRecord = true
      // 使用$nextTick确保子组件更新后重置activeName
      this.$nextTick(() => {
        if (this.$refs.invoiceRef) {
          this.$refs.invoiceRef.activeName = 'first'
        }
      })
    },
    handleClose() {
      this.drawerRecord = false
    }
  }
}
</script>
<style scoped>
  .font-color{
    color:#E4792C;
  }
</style>
