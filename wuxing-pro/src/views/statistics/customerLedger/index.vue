<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-form :inline="true" :model="queryParams" size="small" label-width="68px">
      <el-form-item label="产品名称">
        <el-input
          v-model="queryParams.productName"
          placeholder="请输入产品名称"
        />
      </el-form-item>
      <el-form-item label="品牌">
        <el-input
          v-model="queryParams.brand"
          placeholder="请输入品牌"
        />
      </el-form-item>
      <el-form-item label="产品型号">
        <el-input
          v-model="queryParams.productModel"
          placeholder="请输入产品型号"
        />
      </el-form-item>
      <el-form-item label="日期搜索">
        <el-date-picker
          v-model="dateRange"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        />
      </el-form-item>
      <el-form-item label="业务员">
        <el-select v-model="queryParams.salesperson" placeholder="请选择业务员">
          <el-option label="1号" value="one" />
          <el-option label="2号" value="two" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSubmit">搜索</el-button>
        <el-button @click="resetForm('ruleForm')">重置</el-button>
      </el-form-item>

    </el-form>

    <!-- 表格区域 -->
    <el-table
      :data="tableData"
      border
      show-summary
      style="width: 100%"
    >
      <el-table-column
        prop="id"
        label="ID"
        width="180"
      />
      <el-table-column
        prop="name"
        label="姓名"
      />
      <el-table-column
        prop="amount1"
        sortable
        label="数值 1"
      />
      <el-table-column
        prop="amount2"
        sortable
        label="数值 2"
      />
      <el-table-column
        prop="amount3"
        sortable
        label="数值 3"
      />
    </el-table>

  </div>
</template>

<script>
export default {
  name: '',
  data() {
    return {
      // 查询参数
      queryParams: {
        productName: '',
        brand: '',
        productModel: '',
        salesperson: '',
        dateSearch: '',
        timePeriod: ''
      },
      // 日期范围
      dateRange: []
    }
  },
  created() {

  },
  mounted() {

  },
  methods: {

  }
}
</script>
<style scoped>

</style>
