<template>
  <div>
    <div class="first-text">
      <el-button
        type="primary"
        class="form-btn"
        icon="el-icon-download"
        mini
        plain
        @click="handleExport"
      >导出</el-button>
    </div>
    <div class="form-table">
      <el-table
        show-summary border :summary-method="getTableSummaries"
        :data="tableData"
        style="width: 100%"
      >
        <el-table-column label="客户名称" align="center" prop="companyName" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="本方公司" align="center" prop="deptName" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="滞纳金金额" align="center" prop="totalPenaltyAmount" width="150" />
        <el-table-column label="审核状态" align="center" prop="penaltyStatus">
          <template slot-scope="scope">
            <!-- 0-未审核 1-待审核 2-审核通过 3-审核驳回 -->
            <span v-if="scope.row.penaltyStatus === 0">未审核</span>
            <span v-if="scope.row.penaltyStatus === 1" class="primary">待审核</span>
            <span v-if="scope.row.penaltyStatus === 2" class="success">审核通过</span>
            <span v-if="scope.row.penaltyStatus === 3" class="danger">审核驳回</span>
          </template>
        </el-table-column>
        <el-table-column label="备注" align="center" prop="remarks" :show-overflow-tooltip="true" width="200" />
        <el-table-column label="结算状态" align="center" prop="settleStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.settleStatus == 0">未结算</span>
            <span v-else-if="scope.row.settleStatus == 1">已结算</span>
            <span v-else-if="scope.row.settleStatus == 2">冻结</span>
          </template>
        </el-table-column>
        <el-table-column label="附件" align="center" prop="attachmentIds" width="150" :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-button
              v-if="scope.row.attachmentIds"
              type="text"
              size="mini"
              @click="handleDownload(scope.row.attachmentIds)"
            >下载</el-button>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column label="创建人" align="center" prop="createByName" width="120" />
        <el-table-column label="创建时间" align="center" prop="createTime" width="180" />
        <el-table-column label="审批人" align="center" prop="auditorName" />
        <el-table-column label="审批时间" align="center" prop="auditDate" width="180">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.auditDate, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" fixed="right" width="200" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              icon="el-icon-view"
              @click="handleView(scope.row)"
            >查看</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页组件 -->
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
import { listCustomerLateFee } from '@/api/bus/customerLateFee.js'

export default {
  props: {
    id: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      total: 0,
      tableData: [],
      queryParams: {
        // customerId: this.id,
        companyId: this.id,
        pageNum: 1,
        pageSize: 100
      }
    }
  },
  created() {
    this.getList()
  },
  methods: {
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        'bus/customerLateFee/export',
        {
          ...this.queryParams
        },
        `滞纳金记录_${new Date().getTime()}.xlsx`
      )
    },
    /** 查询滞纳金列表 */
    getList() {
      // 模拟数据，实际项目中需要调用API
      listCustomerLateFee(this.queryParams).then(res => {
        console.log(res, '========滞纳金列表')
        if (res.code === 200) {
          this.tableData = res.rows
          this.total = res.total
        }
      })
    },
    // 查看详情
    handleView(row) {
      this.$router.push({
        path: '/finance/lateFeeDetails',
        query: {
          id: row.id,
          customerId: this.id
        }
      })
    }
  }
}
</script>
<style scoped>
.first-text{
  margin: 5px 0;
}
</style>
