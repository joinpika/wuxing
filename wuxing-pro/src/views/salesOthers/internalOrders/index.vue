<!-- 内部销售订单 -->
<template>
  <div class="container">
    <div class="padding-form">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="全部" name="first" />
        <el-tab-pane label="待审核" name="second" />
        <el-tab-pane label="审核通过" name="third" />
        <el-tab-pane label="审核驳回" name="fourth" />
        <el-tab-pane label="作废" name="fifth" />
      </el-tabs>
      <div>
        <el-form :inline="true" :model="searchForm" :label-width="labelWith">
          <el-form-item label="销售方：">
            <el-select v-model="searchForm.salesDeptId" placeholder="请选择" class="form-input" filterable clearable>
              <el-option v-for="item in buyUnitList" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
            </el-select>
          </el-form-item>
          <el-form-item label="购买方：">
            <el-select v-model="searchForm.buyerDeptId" placeholder="请选择" class="form-input" filterable clearable>
              <el-option v-for="item in buyUnitList" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
            </el-select>
          </el-form-item>
          <el-form-item label="订单编号：">
            <el-input v-model="searchForm.orderNo" placeholder="请输入" class="form-input" @keyup.enter.native="getList" />
          </el-form-item>
          <el-form-item label="创建日期：">
            <el-date-picker
              v-model="createDateRange"
              type="daterange"
              value-format="yyyy-MM-dd"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              class="form-input"
            />
          </el-form-item>
          <el-form-item label=" ">
            <el-button icon="el-icon-search" type="primary" @click="getList">查询</el-button>
            <el-button icon="el-icon-refresh" @click="onReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function">
      <!-- <el-button type="primary" icon="el-icon-plus" class="form-btn" @click="handleAdd('add', '')">新增</el-button> -->
      <el-button type="primary" icon="el-icon-plus" class="form-btn" @click="handleAdd">新增</el-button>
      <el-button type="primary" icon="el-icon-download" class="form-btn" @click="handleExport">导出</el-button>
      <el-button icon="el-icon-delete" class="form-btn" @click="handleCancel">作废</el-button>
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table ref="ownTable" :data="tableData" show-summary :summary-method="getTableSummaries" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600" @row-click="handleRowClick">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column prop="orderNo" label="内部订单编号" align="center" width="200" :show-overflow-tooltip="true" />
        <el-table-column prop="auditStatus" label="状态" align="center" width="150">
          <template slot-scope="scope">
            <span v-if="scope.row.auditStatus === 1">待审核</span>
            <span v-else-if="scope.row.auditStatus === 2">审核通过</span>
            <span v-else-if="scope.row.auditStatus === 3">审核驳回</span>
            <span v-else-if="scope.row.auditStatus === 4">作废</span>
            <span v-else-if="scope.row.auditStatus === 0">未发起审批</span>
          </template>
        </el-table-column>
        <el-table-column prop="salesDeptName" label="销售方" align="center" width="200" :show-overflow-tooltip="true" />
        <el-table-column prop="buyerDeptName" label="购买方" align="center" :show-overflow-tooltip="true" />
        <el-table-column prop="salesPieces" label="销售件数" align="center" width="150" :show-overflow-tooltip="true" />
        <el-table-column prop="salesWeight" label="销售重量(吨)" align="center" width="150" :show-overflow-tooltip="true" />
        <el-table-column prop="totalAmount" label="销售总金额(元)" align="center" width="200" :show-overflow-tooltip="true" />
        <el-table-column
          prop="invoicedAmount"
          label="已开票金额(元)"
          align="center"
          width="200"
          :show-overflow-tooltip="true"
        />
        <el-table-column
          prop="uninvoicedAmount"
          label="未开票金额(元)"
          align="center"
          width="200"
          :show-overflow-tooltip="true"
        />
        <el-table-column prop="createByName" label="创建人" align="center" width="180" />
        <el-table-column prop="createTime" label="创建时间" align="center" width="180" />
        <el-table-column label="操作" align="center" fixed="right" width="250">
          <template slot-scope="scope">
            <el-button type="text" @click="handleView(scope.row)">查看详情</el-button>
            <el-button type="text" @click="handleInvoice(scope.row)">开票记录</el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="searchForm.pageNum"
        :limit.sync="searchForm.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList"
      />
    </div>
  </div>
</template>

<script>
import { listProjectLibrary } from '@/api/bus/projectLibrary'
import { listOurCompanyAll } from '@/api/bus/index'
import { listSalesOrder } from '@/api/bus/salesInvoice'

export default {
  name:'InternalOrders',
  data() {
    return {
      buyUnitList: [],
      projectOptions: [],
      loading: false,
      activeName: 'first',
      labelWith: '120px',
      searchForm: {
        salesDeptId: null,
        buyerDeptId: null,
        auditStatus: '',
        orderNo: '',
        beginTime: '',
        endTime: '',
        pageNum: 1,
        pageSize: 100
      },
      total: 0,
      createDateRange: [],
      tableData: [],
      activeTab: '全部'

    }
  },
  created() {
    this.getCompanyList()
    this.getList()
    console.log('=====909090')
  },
  methods: {
    handleRowClick(row, column, cell, event) {
      this.$refs.ownTable.toggleRowSelection(row)
    },
    handleClick(tab, event) {
      console.log(tab, event)
      this.activeTab = tab.label
      // this.getList(tab.label)
      this.getList()
    },
    getList(val) {
      this.searchForm.auditStatus = ''

      console.log('val', val)
      if (this.activeTab === '全部') {
        this.searchForm.auditStatus = ''
      } else if (this.activeTab === '待审核') {
        this.searchForm.auditStatus = 1
      } else if (this.activeTab === '审核通过') {
        this.searchForm.auditStatus = 2
      } else if (this.activeTab === '审核驳回') {
        this.searchForm.auditStatus = 3
      } else if (this.activeTab === '作废') {
        this.searchForm.auditStatus = 4
      }
      console.log('=======getList')
      const params = {
        salesDeptId: this.searchForm.salesDeptId,
        buyerDeptId: this.searchForm.buyerDeptId,
        auditStatus: this.searchForm.auditStatus,
        orderNo: this.searchForm.orderNo,
        beginTime: this.createDateRange?.[0] || '',
        endTime: this.createDateRange?.[1] || '',
        pageNum: this.searchForm.pageNum,
        pageSize: this.searchForm.pageSize
      }
      listSalesOrder(params).then(res => {
        console.log(res, '=======内部销售订单主表')
        if (res.code === 200) {
          this.tableData = res.rows || []
          this.total = res.total || 0
        }
      })
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = val
      this.getList()
    },
    handleView(row) {
      console.log('查看详情 :>> ', row)
      if (row.auditStatus === 2) {
        this.$router.push({ path: '/salesOthers/internalDetails', query: { id: row.id, type: 1 }})
      } else if (row.auditStatus === 1) {
        this.$router.push({
          path: '/salesOthers/internalDetail',
          query: {
            id: row.id,
            row: JSON.stringify(row)
          }
        })
      }
    },
    handleInvoice(row) {
      this.$router.push({ path: '/salesOthers/internalDetails', query: { id: row.id, type: 2 }})
    },

    // 获取本方单位
    getCompanyList() {
      listOurCompanyAll().then(res => {
        if (res.code === 200) {
          this.buyUnitList = res.data || []
        }
      })
    },
    // 获取项目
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
        if (res.code === 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(() => {
        this.projectOptions = []
      }).finally(() => {
        this.loading = false
      })
    },
    onReset() {
      this.searchForm = {
        contractNo: '',
        // auditStatus: '',
        projectName: '',
        saleUnit: '',
        buyUnit: '',
        createTime: ''
      }
      this.createDateRange = []
      this.getList()
    },

    handleAdd() {
      this.$router.push({ path: '/salesOthers/addInternal' })
    },

    handleEdit(type, row) {
      console.log(type, row)
      this.$router.push({
        path: '/salesOthers/internalAdd',
        query: {
          type,
          ...row
        }
      })
    },
    handleExport() {
      this.download('/bus/BusSalesOrderInternal/export', {
        ...this.searchForm
      }, `内部销售订单_${new Date().getTime()}.xlsx`)
    },
    handleCancel() {
      console.log('作废')
    },
    handleChack(row) {
      console.log(row)
    }
  }
}
</script>
<style scoped>
.form-input {
  width: 220px;
}
</style>
