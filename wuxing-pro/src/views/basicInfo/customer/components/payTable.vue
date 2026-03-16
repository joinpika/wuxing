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
    <el-table border show-summary :summary-method="getTableSummaries" :data="recordsableData" style="width: 100%">
      <el-table-column prop="collectionNo" label="收款单号" />
      <el-table-column prop="deptName" label="收款单位" />
      <el-table-column prop="collectionAmount" label="收款金额" />
      <el-table-column prop="createByName" label="创建人" align="center" />
      <el-table-column prop="createTime" label="创建时间" align="center" fixed="right" />
    </el-table>
  </div>
</template>
<script>
import { listSalesCollection } from '@/api/bus/salesCollection'
export default {
  props: {
    id: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      recordsableData: [],
      searchForm: {
        companyId: this.id,
        pageNum: 1,
        pageSize: 100
      }
    }
  },
  created() {
    this.getPay()
  },
  methods: {
    // 标记功能
    handleExport() {
      this.download('bus/salesCollection/export', {
        ...this.searchForm
      }, `收款记录_${new Date().getTime()}.xlsx`)
    },
    getPay() {
      listSalesCollection(this.searchForm).then(res => {
        console.log(res, '========收款主列表')
        if (res.code === 200) {
          this.recordsableData = res.rows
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
