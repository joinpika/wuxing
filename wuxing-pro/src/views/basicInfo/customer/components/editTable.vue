<template>
  <div>
    <el-table :data="tableData" border style="width: 100%" show-summary :summary-method="getTableSummaries">
      <el-table-column prop="createByName" label="修改人" align="center" />
      <el-table-column prop="createTime" label="修改时间" align="center" />
      <el-table-column prop="changeContent" label="修改内容" align="center" />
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
import { listBusCustomerHistory } from '@/api/bus/customer'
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
    getList() {
      listBusCustomerHistory(this.searchForm).then(res => {
        if (res.code === 200) {
          this.tableData = res.rows || []
          this.total = res.total || 0
        }
      })
    }
  }
}
</script>
<style scoped>

</style>
