<template>
  <div class="container">
    <!-- 搜索表单 -->
    <div class="form-head mb-10">
      <el-form
        v-show="showSearch"
        ref="queryForm"
        :model="queryParams"
        size="small"
        :inline="true"
        :label-width="labelWidth"
      >
        <el-form-item label="业务员姓名:" prop="salesmanId">
          <el-select
            v-model="queryParams.salesmanId"
            placeholder="请输入查询"
            clearable
            class="form-input"
            filterable
            :remote="true"
            :remote-method="remoteUser"
            :loading="loadingUser"
          >
            <el-option v-for="item in salesmanOptions" :key="item.userId" :label="item.nickName" :value="item.userId" />
          </el-select>
        </el-form-item>
        <el-form-item label="客户名称:" prop="customerId">
          <el-select v-model="queryParams.customerId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称:" prop="projectId">
          <el-select
            v-model="queryParams.projectId"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loadingSearch"
          >
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="品种:" prop="productType">
          <el-select v-model="queryParams.productType" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in productTypeList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item> -->
        <el-form-item label="时间段:" prop="settleDateRange">
          <el-date-picker
            v-model="settleDateRange"
            class="form-input"
            value-format="yyyy-MM-dd"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item label="登记状态:" prop="commissionStatus">
          <el-select v-model="queryParams.commissionStatus" placeholder="请选择" clearable class="form-input" filterable>
            <el-option label="未登记" :value="0" />
            <el-option label="已登记" :value="1" />
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="设计费登记:" prop="designFeeStatus">
          <el-select v-model="queryParams.designFeeStatus" placeholder="请选择" clearable class="form-input">
            <el-option label="未登记" :value="0" />
            <el-option label="已登记" :value="1" />
          </el-select>
        </el-form-item> -->
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮 -->
    <div class="form-function btn-group">
      <el-button
        type="primary"
        class="form-btn"
        plain
        icon="el-icon-download"
        size="mini"
        @click="handleExport"
      >导出</el-button>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table
        show-summary :summary-method="getTableSummaries"
        v-loading="loading"
        :data="tableData"
        style="width: 100%"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
      >
        <el-table-column label="业务员姓名" align="center" width="120" prop="salesmanName" />
        <el-table-column label="部门" align="center" prop="departmentName" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="公司" align="center" prop="deptName" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="客户名称" align="center" prop="customerName" />
        <el-table-column label="项目名称" align="center" prop="projectName" width="200" :show-overflow-tooltip="true" />
        <!-- <el-table-column label="品种" align="center" prop="productType" /> -->
        <el-table-column label="结算重量" align="center" prop="settleWeight" />
        <el-table-column label="类型" align="center" prop="settleType">
          <template slot-scope="scope">
            <span v-if="scope.row.settleType === 1" class="success">蓝字</span>
            <span v-else-if="scope.row.settleType === 2" class="danger">红字</span>
            <span v-else>{{ scope.row.settleType }}</span>
          </template>
        </el-table-column>
        <el-table-column label="结算单号" align="center" prop="settleNo" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="结算日期" align="center" prop="settleDate" width="120">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.settleDate, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <el-table-column label="提成登记状态" align="center" prop="commissionStatus" width="100">
          <template slot-scope="scope">
            <span v-if="scope.row.commissionStatus === 1" class="success">已登记</span>
            <span v-else-if="scope.row.commissionStatus === 0" class="warning">未登记</span>
            <el-tag v-else>{{ scope.row.commissionStatus }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="设计费登记状态" align="center" prop="designFeeStatus" width="120">
          <template slot-scope="scope">
            <span v-if="scope.row.designFeeStatus === 1" class="success">已登记</span>
            <span v-else-if="scope.row.designFeeStatus === 0" class="warning">未登记</span>
            <span v-else>{{ scope.row.designFeeStatus }}</span>
          </template>
        </el-table-column>
        <el-table-column label="佣金登记状态" align="center" prop="bonusStatus" width="120">
          <template slot-scope="scope">
            <span v-if="scope.row.bonusStatus === 1" class="success">已登记</span>
            <span v-else-if="scope.row.bonusStatus === 0" class="warning">未登记</span>
            <span v-else class="warning">{{ scope.row.bonusStatus }}</span>
          </template>
        </el-table-column>
        <el-table-column label="其他费用登记状态" align="center" width="180" fixed="right" prop="otherFeeStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.otherFeeStatus === 1" class="success">已登记</span>
            <span v-else-if="scope.row.otherFeeStatus === 0" class="warning">未登记</span>
            <span v-else class="warning">{{ scope.row.otherFeeStatus }}</span>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页 -->
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryParams.pageNum"
        :limit.sync="queryParams.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList"
      />
    </div>
  </div>
</template>

<script>
import { listSalesmanDelivery } from '@/api/bus/salesmanDelivery.js'
import { listCustomerAll, listSalesmanByName } from '@/api/bus/index.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listProductType } from '@/api/bus/product.js'
export default {
  data() {
    return {
      labelWidth: '100px',
      // 遮罩层
      loading: true,
      loadingSearch: false,
      loadingUser: false,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 发货明细表格数据
      tableData: [],
      settleDateRange: [], // 时间段
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        salesmanId: null,
        salesmanId: null,
        customerId: null,
        projectId: null,
        productType: null,
        beginTime: '',
        endTime: ''
      },
      salesmanOptions: [

      ], // 业务员
      dispatchTimeDown: [],
      statusOption: [
        { value: '已结算', label: '已结算' },
        { value: '未结算', label: '未结算' },
        { value: '未确定', label: '未确定' }
      ],
      // 动态选项数据
      customerOptions: [],
      projectOptions: [], // 项目
      productTypeList: []
    }
  },
  created() {
    this.getList()
    this.getCustomerList()
    this.getlistProductType()
  },
  methods: {
    /** 查询发货明细列表 */
    getList() {
      this.loading = true
      this.queryParams.beginTime = this.settleDateRange[0] ? this.settleDateRange[0] : ''
      this.queryParams.endTime = this.settleDateRange[1] ? this.settleDateRange[1] : ''
      listSalesmanDelivery(this.queryParams)
        .then((res) => {
          this.tableData = res.rows
          this.total = res.total
          this.loading = false
        })
        .catch((error) => {
          console.error('获取业务员发货明细列表失败:', error)
          this.loading = false
        })
    },
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loadingSearch = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        projectName: query
      }).then(res => {
        if (res.code === 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(error => {
        this.projectOptions = []
      }).finally(() => {
        this.loadingSearch = false
      })
    },
    remoteUser(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.salesmanOptions = []
        return
      }
      // 设置加载状态
      this.loadingUser = true
      // 调用项目库接口查询数据
      listSalesmanByName({
        userName: query
      }).then(res => {
        if (res.code === 200) {
          this.salesmanOptions = res.rows || []
        } else {
          this.salesmanOptions = []
        }
      }).catch(error => {
        this.salesmanOptions = []
      }).finally(() => {
        this.loadingUser = false
      })
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.settleDateRange = []
      this.resetForm('queryForm')
      this.handleQuery()
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        'bus/salesmanDelivery/export',
        {
          ...this.queryParams
        },
        `shippingDetails_${new Date().getTime()}.xlsx`
      )
    },

    getCustomerList() {
      listCustomerAll().then(res => {
        if (res.code === 200) {
          this.customerOptions = res.rows
        }
      })
    },
    // 获取产品品种
    getlistProductType() {
      listProductType().then(res => {
        if (res.code === 200) {
          this.productTypeList = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    }
  }
}
</script>

<style scoped>
.form-input {
  width: 220px;
}

.mb8 {
  margin-bottom: 8px;
}

.el-table {
  font-size: 12px;
}

.el-table .cell {
  padding: 0 5px;
}

.el-form-item {
  margin-bottom: 10px;
}

.success {
  color: #67c23a;
}

.warning {
  color: #e6a23c;
}

.danger {
  color: #f56c6c;
}
</style>
