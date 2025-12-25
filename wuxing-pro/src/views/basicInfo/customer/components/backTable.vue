<template>
  <el-table :data="recordsableData" style="width: 100%">
    <el-table-column prop="" label="本方公司" />
    <el-table-column prop="" label="收款金额" />
    <el-table-column prop="" label="收款时间" />
    <el-table-column prop="createByName" label="创建人" align="center" />
    <el-table-column prop="createTime" label="创建时间" align="center" fixed="right" />
  </el-table>
</template>
<script>
export default {
  data() {
    return {
      recordsableData: []

    }
  },
  methods: {

  }
}
</script>
<style scoped>

</style>
