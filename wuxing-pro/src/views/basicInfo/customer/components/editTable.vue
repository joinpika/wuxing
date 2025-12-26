<template>
  <el-table :data="recordsableData" style="width: 100%">
    <el-table-column prop="" label="修改人" align="center" />
    <el-table-column prop="" label="修改时间" align="center" />
    <el-table-column prop="" label="修改内容" align="center" />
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
