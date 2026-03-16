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
        <el-form-item label="客户名称:" prop="companyId">
          <el-select v-model="queryParams.companyId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="审核状态:" prop="auditStatus">
          <el-select v-model="queryParams.auditStatus" class="form-input" placeholder="全部" filterable clearable>
            <el-option label="全部" value="" />
            <el-option label="待审核" :value="1" />
            <el-option label="审核通过" :value="2" />
            <el-option label="已驳回" :value="3" />
          </el-select>
        </el-form-item>
        <el-form-item label="结算状态:" prop="settleStatus">
          <el-select v-model="queryParams.settleStatus" class="form-input" placeholder="全部" filterable clearable>
            <el-option label="全部" value="" />
            <el-option label="未结算" :value="0" />
            <el-option label="已结算" :value="1" />
            <el-option label="冻结" :value="2" />
          </el-select>
        </el-form-item>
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
        plain
        icon="el-icon-plus"
        size="mini"
        class="form-btn"
        @click="handleAdd('add', '')"
      >新增</el-button>
      <el-button
        type="primary"
        plain
        icon="el-icon-download"
        size="mini"
        class="form-btn"
        @click="handleExport"
      >导出</el-button>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table
        show-summary :summary-method="getTableSummaries"
        ref="ownTable"
        v-loading="loading"
        :data="tableData"
        border
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="客户名称" align="center" prop="companyName" />
        <el-table-column label="本方公司" align="center" prop="deptName" />
        <el-table-column label="业务员名称" align="center" prop="createdBy" />
        <el-table-column label="部门" align="center" prop="departmentName" />
        <el-table-column label="审核状态" align="center" prop="auditStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.auditStatus === 1" type="warning">待审核</span>
            <span v-else-if="scope.row.auditStatus === 2" type="success">审核通过</span>
            <span v-else-if="scope.row.auditStatus === 3" type="danger">已驳回</span>
            <span v-else type="info">{{ scope.row.auditStatus }}</span>
          </template>
        </el-table-column>
        <el-table-column label="滞纳金总额" align="center" prop="lateFee" />
        <el-table-column label="其他扣款" align="center" prop="otherFee" />
        <el-table-column label="备注" align="center" prop="remarks" />
        <el-table-column label="结算状态" align="center" prop="settleStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.settleStatus === 0" type="warning">未结算</span>
            <span v-else-if="scope.row.settleStatus === 1" type="success">已结算</span>
            <span v-else-if="scope.row.settleStatus === 2" type="info">冻结</span>
            <span v-else type="info">{{ scope.row.settleStatus }}</span>
          </template>
        </el-table-column>
        <el-table-column label="创建人" align="center" prop="createByName" />
        <el-table-column label="创建时间" align="center" prop="createTime">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.createTime, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <el-table-column label="审批人" align="center" prop="auditorName" />
        <el-table-column label="审批时间" align="center" prop="auditDate">
          <template slot-scope="scope">
            <span>{{
              parseTime(scope.row.auditDate, "{y}-{m}-{d} {h}:{i}:{s}")
            }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button size="mini" type="text" icon="el-icon-view" @click="handleAdd('check', scope.row)">查看</el-button>
            <el-button
              type="text"
              icon="el-icon-chat-line-square"
              class="form-btn-function"
              @click="handleApproval(scope.row)"
            >审核流程</el-button>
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

    <!-- 提示信息
    <div class="notice-area" style="margin-top: 20px; text-align: center; color: #f56c6c;">
      <p>已结算——业务员确认</p>
      <p>冻结——已经登记到业务员确认的中间状态</p>
    </div> -->

    <!-- 新增滞纳金弹框 -->
    <AddLatefeeDialog ref="addLateFeeRef" @success="getList" />
  </div>
</template>

<script>
import AddLatefeeDialog from './addlatefee.vue'
import { listCustomerAll } from '@/api/bus/index.js'
import { listSalesmanLateFee } from '@/api/bus/salesmanLateFee.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  name: 'SalespersonLatefee',
  mixins: [useColumnAutoWidth],
  components: {
    AddLatefeeDialog
  },
  data() {
    return {
      labelWidth: '120px',
      // 遮罩层
      loading: false,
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
      // 滞纳金表格数据
      tableData: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        companyId: null,
        auditStatus: null,
        settleStatus: null
      },
      // 客户选项数据
      customerOptions: [],
      // 新增弹框显示状态
      openAddDialog: false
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
    this.getList()
    this.getCustomerList()
  },
  mounted() {
    this.autoFitColumns('ownTable')
  },
  methods: {
    handleRowClick(row, column, event) {
      this.$refs.ownTable.toggleRowSelection(row)
    },
    /** 查询滞纳金列表 */
    getList() {
      const params = {
        pageNum: this.queryParams.pageNum,
        pageSize: this.queryParams.pageSize,
        companyId: this.queryParams.companyId,
        auditStatus: this.queryParams.auditStatus,
        settleStatus: this.queryParams.settleStatus
      }
      this.loading = true
      listSalesmanLateFee(params)
        .then((res) => {
          console.log(res, '========滞纳金列表')
          this.tableData = res.rows
          this.total = res.total
          this.loading = false
          this.autoFitColumns('ownTable')
        })
        .catch((error) => {
          console.error('获取客户滞纳金列表失败:', error)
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
    /** 新增按钮操作 */
    handleAdd(type, row) {
      this.$refs.addLateFeeRef.getInit(type, row)
    },
    handleApproval(row) {
      this.$router.push({
        path: '/salesManagement/review/index/' + row.id,
        query: {
          row: JSON.stringify(row)
        }
      })
    },
    /** 修改按钮操作 */
    handleExport() {
      this.download(
        'bus/customerLateFee/export',
        {
          ...this.queryParams
        },
        `latefee_${new Date().getTime()}.xlsx`
      )
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code == 200) {
          this.customerOptions = res.rows
        }
      })
    }
  }
}
</script>

<style scoped>
.notice-area {
  background-color: #fef0f0;
  border: 1px solid #fbc4c4;
  border-radius: 4px;
  padding: 15px;
  margin-top: 20px;
}

.notice-area p {
  margin: 5px 0;
  font-size: 14px;
}
</style>
