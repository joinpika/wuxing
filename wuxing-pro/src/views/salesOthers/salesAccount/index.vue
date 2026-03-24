<!-- 销售-其他 订单结算-列表 -->
<template>
  <div class="container">
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWith">
        <el-form-item label="客户名称：">
          <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input" clearable filterable>
            <el-option
              v-for="item in customerOptions"
              :key="item.id"
              :label="item.customerName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称：">
          <el-select
            v-model="searchForm.projectId"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loading"
          >
            <el-option
              v-for="item in projectOptions"
              :key="item.id"
              :label="item.projectName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="结算时间：">
          <el-date-picker
            v-model="searchForm.settleDate"
            type="date"
            value-format="yyyy-MM-dd"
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
      <el-button type="primary" icon="el-icon-plus" @click="handleSettlement">发起结算</el-button>
      <el-button type="primary" :disabled="selectList.length !== 1" @click="handleRedSettlement">登记红字结算单</el-button>
      <el-button type="primary" :disabled="selectList.length !== 1" @click="handleReturn">发起退货</el-button>
    </div>
    <div class="form-table">
      <el-table
        ref="ownTable"
        border
        :data="tableData"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        show-summary 
        :summary-method="getTableSummaries"
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column prop="settlNo" align="center" label="结算单编号" />
        <el-table-column prop="customerName" align="center" label="客户名称" />
        <el-table-column prop="projectName" align="center" label="项目名称" />
        <el-table-column prop="deptName" align="center" label="本方公司" />
        <el-table-column prop="settleDate" align="center" label="结算时间" />
        <el-table-column prop="settleWeight" align="center" label="结算重量" />
        <el-table-column prop="settleAmount" align="center" label="结算总金额" />
        <el-table-column prop="settleType" align="center" label="类型">
          <template slot-scope="scope">
            <span v-if="scope.row.settleType === 1">蓝字结算</span>
            <span v-else style="color:#f56c6c">红字结算</span>
          </template>
        </el-table-column>
        <el-table-column prop="relatedSettleNo" align="center" label="关联单据" />
        <el-table-column prop="initiatorName" align="center" label="结算发起人" />
        <el-table-column prop="createTime" align="center" label="发起时间" />
        <el-table-column prop="salesOrderNo" align="center" label="订单编号" />
        <el-table-column label="操作" align="center" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="handleDetail(scope.row)">查看</el-button>
            <!-- <el-button type="text" @click="handleChange(scope.row)">变更</el-button>
            <el-button type="text" @click="handleRecord(scope.row)">修改记录</el-button> -->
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

    <el-drawer title="结算明细" :visible.sync="drawer" :direction="direction" :before-close="handleClose" size="91%">
      <account-detail :id="detailId" />
    </el-drawer>

    <el-drawer
      title="结算编辑"
      :visible.sync="drawerEdit"
      :direction="direction"
      :before-close="handleCloseEdit"
      size="91%"
    >
      <account-edit :id="detailId" />
    </el-drawer>

    <!-- 登记红字结算单 -->
    <red-sheet ref="redSheetRef" @success="getList" />
  </div>
</template>
<script>
import accountDetail from './component/accountDetail.vue'
import accountEdit from './component/accountEdit.vue'
import redSheet from './component/redSheet.vue'
import { listCustomerAll } from '@/api/bus/index.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listSalesSettle } from '@/api/bus/salesSettle.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  name:'SalesAccount',
  mixins: [useColumnAutoWidth],
  components: {
    accountDetail,
    accountEdit,
    redSheet
  },
  data() {
    return {
      labelWith: '100px',
      searchForm: {
        customerId: null,
        projectId: null,
        settleDate: '',
        pageNum: 1,
        pageSize: 100
      },
      detailId: null,
      customerOptions: [],
      projectOptions: [],
      loading: false,
      tableData: [],
      total: 0,
      selectList: [],
      drawer: false,
      drawerEdit: false,
      direction: 'rtl' // 从右往左开
    }
  },
  watch: {
    tableData: {
      handler() {
        this.autoFitColumns('ownTable')
      },
      deep: true
    }
  },
  created() {
    // 1. 先拉下拉数据
    Promise.all([this.getCustomerList()]).then(() => {
    // 2. 数据到位后再处理回显
      if (this.$route.query.projectId || this.$route.query.customerId) {
        this.getOpenData()
        this.getList()
      }
    })
    this.getList()
  },
  activated() {
    this.getList()
  },
  mounted() {
    this.autoFitColumns('ownTable')
  },
  methods: {
    handleRowClick(row, column, cell, event) {
      this.$refs.ownTable.toggleRowSelection(row)
    },
    getOpenData() {
      const { projectId, customerId, customerName, projectName } = this.$route.query
      // 补项目
      if (projectId && !this.projectOptions.some(c => c.deptId === projectId)) {
        this.projectOptions.unshift({ id: projectId, projectName })
      }
      // 补客户
      if (customerId && !this.customerOptions.some(c => c.id === customerId)) {
        this.customerOptions.unshift({ id: customerId, customerName })
      }
      // 最后再赋值，保证能匹配到 label
      this.searchForm.projectId = projectId || null
      this.searchForm.customerId = customerId || null
    },

    getList() {
      listSalesSettle(this.searchForm).then(res => {
        console.log(res, '========订单结算单主列表')
        if (res.code === 200) {
          this.tableData = res.rows || []
          this.total = res.total || 0
          this.autoFitColumns('ownTable')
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
        console.error('查询项目失败:', error)
        this.projectOptions = []
      }).finally(() => {
        this.loading = false
      })
    },
    handleReset() {
      this.searchForm = {
        customerId: null,
        projectId: null,
        settleDate: '',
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
    handleSelectionChange(selection) {
      this.selectList = selection
    },
    // 发起结算逻辑
    handleSettlement() {
      const now = new Date().getTime()
      this.$router.push({
        path: '/salesOthers/accountInfo/index/add-' + now,
        query: { type: 'add' }
      })
    },
    handleClose(done) {
      this.drawer = false
    },
    handleCloseEdit(done) {
      this.drawerEdit = false
    },
    // 登记红字结算单逻辑
    handleRedSettlement() {
      if (this.selectList.length === 0) {
        this.$message({
          message: '请先选择结算单',
          type: 'warning'
        })
        return
      }
      const ids = this.selectList.map(item => item.id).filter(Boolean)
      this.$refs.redSheetRef.openDialog(ids)
    },
    // 发起退货逻辑
    handleReturn() {
      if (this.selectList.length === 0) {
        this.$message({
          message: '请先选择结算单',
          type: 'warning'
        })
        return
      }
      this.$router.push({
        path: '/salesOthers/initiateReturn',
        query: {
          selectList: JSON.stringify(this.selectList)
        }
      })
    },
    // 查看详情逻辑
    handleDetail(row) {
      console.log(row)
      this.detailId = row.id
      this.drawer = true
    },
    // 变更逻辑
    handleChange(row) {
      console.log(row)
      this.detailId = row.id
      this.drawerEdit = true
    },
    // 修改记录逻辑
    handleRecord(row) {
      console.log(row)
    }
  }
}
</script>
<style scoped></style>
