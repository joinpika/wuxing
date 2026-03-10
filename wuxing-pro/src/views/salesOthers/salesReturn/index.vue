<!-- 销售退货 -->
<template>
  <div class="container">
    <div class="form-function">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="全部" name="first" />
        <el-tab-pane label="待审核" name="second" />
        <el-tab-pane label="审核通过" name="third" />
        <el-tab-pane label="审核驳回" name="fourth" />
      </el-tabs>
      <div v-if="activeName == 'first' || activeName == 'third'" class="mt-10 mb-20">
        <el-row :gutter="12">
          <el-col :span="8">
            <el-card shadow="hover" class="text-center pointer">
              <div class="mb-10">退货重量合计（吨）</div>
              <div>{{ sumData.totalWeight }}</div>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card shadow="hover" class="text-center pointer">
              <div class="mb-10">退货金额合计（元）</div>
              <div>{{ sumData.totalReturnAmount }}</div>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card shadow="hover" class="text-center pointer">
              <div class="mb-10">退货运费合计（元）</div>
              <div>{{ sumData.totalFreightAmount }}</div>
            </el-card>
          </el-col>
        </el-row>
      </div>
      <div class="mt-10 mb-10">
        <el-form :inline="true" :model="searchForm" :label-width="labelWith">
          <el-form-item label="客户名称：">
            <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input" clearable filterable>
              <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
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
              <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="退货单号：">
            <el-input
              v-model="searchForm.returnNo"
              placeholder="请输入"
              class="form-input"
              @keyup.enter.native="getList"
            />
          </el-form-item>
          <el-form-item label="结算单号：">
            <el-input
              v-model="searchForm.settleNo"
              placeholder="请输入"
              class="form-input"
              @keyup.enter.native="getList"
            />
          </el-form-item>
          <el-form-item label=" ">
            <el-button type="primary" icon="el-icon-search" @click="getList">查询</el-button>
            <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>

        <div class="mb-10">
          <el-button type="primary" icon="el-icon-plus" class="form-btn-function" @click="handleReturn">发起退货</el-button>
        </div>
        <div>
          <el-table
            v-loading="loadingTable"
            show-summary :summary-method="getTableSummaries"
            :data="tableData"
            style="width: 100%"
            :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            max-height="600"
            @selection-change="handleSelectionChange"
          >
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column prop="deptName" label="本方公司" width="180" :show-overflow-tooltip="true" align="center" />
            <el-table-column
              prop="customerName"
              label="客户名称"
              width="150"
              align="center"
              :show-overflow-tooltip="true"
            />
            <el-table-column prop="projectName" label="项目名称" width="180" :show-overflow-tooltip="true" align="center" />
            <el-table-column prop="auditStatus" label="状态" width="100" align="center">
              <template slot-scope="scope">
                <span v-if="scope.row.auditStatus == 0" class="status-text status-not-audit">未审核</span>
                <span v-if="scope.row.auditStatus == 1" class="status-text status-pending">待审核</span>
                <span v-if="scope.row.auditStatus == 2" class="status-text status-approved">审核通过</span>
                <span v-if="scope.row.auditStatus == 3" class="status-text status-rejected">审核驳回</span>
              </template>
            </el-table-column>
             <el-table-column prop="totalQuantity" label="退货件数" width="120" align="center" />
            <el-table-column prop="totalWeight" label="退货重量" width="120" align="center" />
            <el-table-column prop="totalReturnAmount" label="退货总金额" width="120" align="center" />
            <el-table-column prop="totalFreightAmount" label="运费金额" width="120" align="center" />
            <el-table-column prop="returnReason" label="原因备注" width="140" align="center" />
            <el-table-column prop="returnNo" label="退货申请单号" width="200" align="center" :show-overflow-tooltip="true" />
            <el-table-column prop="settleNo" label="关联结算单号" width="200" align="center" :show-overflow-tooltip="true" />
            <el-table-column prop="createByName" label="发起人" width="120" align="center" />
            <el-table-column prop="createTime" label="发起时间" width="170" align="center" :show-overflow-tooltip="true" />
            <el-table-column label="操作" width="300" fixed="right" align="center">
              <template slot-scope="scope">
                <el-button type="text" size="mini" icon="el-icon-view" @click="handleView(scope.row)">查看</el-button>
                <el-button
                  type="text"
                  icon="el-icon-chat-line-square"
                  @click="handleApproval(scope.row)"
                >审核流程</el-button>
              </template>
            </el-table-column>
          </el-table>
          <div class="mt-10">
            <el-pagination
              background
              layout="total, sizes, prev, pager, next, jumper"
              :total="total"
              :page-size="searchForm.pageSize"
              :current-page="searchForm.pageNum"
              :page-sizes="[10, 20, 30, 50, 100]"
              style="margin-top: 20px; text-align: right;"
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { listCustomerAll } from '@/api/bus/index.js'
import { listSalesReturn, getSalesReturnSum } from '@/api/bus/salesReturn.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary'

export default {
  name:'SalesReturn',
  data() {
    return {
      activeName: 'first',
      labelWith: '120px',
      loading: false,
      loadingTable: true,
      customerOptions: [],
      projectOptions: [],
      searchForm: {
        customerId: null,
        projectId: null,
        returnNo: '',
        settleNo: '',
        pageNum: 1,
        pageSize: 100
      },
      sumData: {},
      total: 0,
      tableData: [],
      selectList: []
    }
  },
  activated() {
    if (this.$route.query.refresh === '1') {
      console.log('===========刷新了')
      this.getList() // 重新拉接口
      this.$router.replace({
        // 清掉标记，防止后退再刷新
        query: { ...this.$route.query, refresh: undefined }
      })
    }
  },
  created() {
    this.getCustomerList()
    this.getList()
    this.getSum()
  },
  methods: {
    handleClick(tab, event) {
      // console.log(tab, '=======', event);
      console.log(tab.label, '=======', this.activeName)
      this.getList(tab.label)
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code === 200) {
          this.customerOptions = res.rows
        }
      })
    },
    getList(val) {
      if (val === '全部') {
        this.searchForm.auditStatus = ''
      } else if (val === '待审核') {
        this.searchForm.auditStatus = 1
      } else if (val === '审核通过') {
        this.searchForm.auditStatus = 2
      } else if (val === '审核驳回') {
        this.searchForm.auditStatus = 3
      }
      listSalesReturn(this.searchForm).then(res => {
        console.log(res, '=======查询退货列表')
        if (res.code === 200) {
          this.tableData = res.rows || []
          this.total = res.total || 0
          this.loadingTable = false
        } else {
          this.loadingTable = false
        }
      })
    },
    getSum() {
      getSalesReturnSum(this.searchForm).then(res => {
        console.log(res, '=======退货统计')
        if (res.code == 200) {
          this.sumData = res.data || 0
        }
      })
    },
    handleReset() {
      this.searchForm = {
        customerId: null,
        projectId: null,
        returnNo: '',
        settlementNo: '',
        pageNum: 1,
        pageSize: 100
      }
      this.getList()
    },
    // 发起退货
    handleReturn() {
      this.$router.push({
        path: '/salesOthers/initiateReturn'
        // query: {
        //   selectList: 1111
        // }
      })
    },
    handleSelectionChange(val) {
      this.selectList = val
      console.log(this.selectList, '=======选择的行')
    },
    // 发起审批
    handleApproval(row) {
      this.$router.push({
        path: '/salesManagement/review',
        query: {
          row: JSON.stringify(row)
        }
      })
    },
    // 查看详情
    handleView(row) {
      console.log(row, '=======查看详情')
      this.$router.push({
        path: '/salesOthers/returnApproval',
        query: {
          id: row.id,
          // customerId: row.customerId, 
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
    },
    getStockSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (column.property === 'auditStatus' || column.property === 'returnReason') {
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

<style scoped>
.form-input {
  width: 220px;
}

/* 状态文本样式 */
.status-text {
  /* padding: 2px 8px; */
  /* border-radius: 4px; */
  font-size: 12px;
  font-weight: 500;
}

/* 未审核状态 - 灰色 */
.status-not-audit {
  color: #909399;
}

/* 待审核状态 - 蓝色 */
.status-pending {
  color: #409eff;
}

/* 审核通过状态 - 绿色 */
.status-approved {
  color: #67c23a;
}

/* 审核驳回状态 - 红色 */
.status-rejected {
  color: #f56c6c;
}
</style>
