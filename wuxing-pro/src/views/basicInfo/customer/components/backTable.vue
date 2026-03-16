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
    <el-table show-summary border :summary-method="getTableSummaries" ref="ownTable" :data="tableData" style="width: 100%" @row-click="handleRowClick">
      <!-- <el-table-column type="selection" width="55" align="center" /> -->
      <el-table-column
        prop="returnNo"
        label="退货申请单号"
        width="200"
        align="center"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        prop="settleNo"
        label="关联结算单号"
        width="200"
        align="center"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        prop="deptName"
        label="本方公司"
        width="180"
        :show-overflow-tooltip="true"
        align="center"
      />
      <el-table-column prop="customerName" label="客户名称" width="120" align="center" />
      <el-table-column
        prop="projectName"
        label="项目名称"
        width="180"
        :show-overflow-tooltip="true"
        align="center"
      />
      <el-table-column prop="auditStatus" label="状态" align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.auditStatus == 0">未审核</span>
          <span v-if="scope.row.auditStatus == 1">待审核</span>
          <span v-if="scope.row.auditStatus == 2">审核通过</span>
          <span v-if="scope.row.auditStatus == 3">审核驳回</span>
        </template>
      </el-table-column>
      <el-table-column prop="totalReturnAmount" label="退货总金额" width="120" align="center" />
      <el-table-column prop="totalFreightAmount" label="运费金额" align="center" />
      <el-table-column prop="returnReason" label="原因备注" width="140" align="center" />
      <el-table-column prop="createByName" label="发起人" align="center" />
      <el-table-column prop="createTime" label="发起时间" width="170" align="center" />
      <el-table-column label="操作" width="130" fixed="right" align="center">
        <template slot-scope="scope">
          <el-button
            type="text"
            size="mini"
            icon="el-icon-view"
            @click="handleView(scope.row)"
          >查看</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="searchForm.pageNum"
      :limit.sync="searchForm.pageSize"
      :page-sizes="[10, 20, 30, 50, 100]"
      @pagination="getList"
    />
  </div>
</template>

<script>
import { listSalesReturn } from '@/api/bus/salesReturn.js'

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
      searchForm: {
        customerId: this.id,
        pageNum: 1,
        pageSize: 100
      }
    }
  },
  created() {
    this.getList()
  },
  methods: {
    // 标记功能
    handleExport() {
      this.download('bus/salesReturn/export', {
        ...this.searchForm
      }, `退货信息_${new Date().getTime()}.xlsx`)
    },
    handleRowClick(row, column, event) {
      // 通过ref获取表格实例，切换当前行的选中状态
      this.$refs.ownTable.toggleRowSelection(row)
    },
    getList() {
      listSalesReturn(this.searchForm).then(res => {
        if (res.code === 200) {
          this.tableData = res.rows || []
          this.total = res.total || 0
        }
      })
    },
    // 查看详情
    handleView(row) {
      this.$router.push({
        path: '/salesOthers/returnApproval',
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
