<template>
  <div class="container">
    <el-tabs v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="全部" name="first"></el-tab-pane>
      <el-tab-pane label="草稿" name="second"></el-tab-pane>
      <el-tab-pane label="待审核" name="third"></el-tab-pane>
      <el-tab-pane label="执行中" name="fourth"></el-tab-pane>
      <el-tab-pane label="已完结" name="five"></el-tab-pane>
      <el-tab-pane label="审核驳回" name="six"></el-tab-pane>
      <el-tab-pane label="作废" name="seven"></el-tab-pane>
    </el-tabs>
    <div class="mt-20 card-list">
      <div v-for="item in feeGroup">
        <el-card shadow="hover" class="card-font">
          <div class="font-gray mb-10">{{ item.name }}</div>
          <div class="font-blue">{{ item.num }}</div>
        </el-card>
      </div>
    </div>
    <div class="search-section">
      <el-form :inline="true" :model="searchForm" label-width="110px" class="demo-form-inline">
        <el-form-item label="销售单号：">
          <el-input v-model="searchForm.productName" placeholder="请输入" class="form-input"></el-input>
        </el-form-item>
        <el-form-item label="客户名称：">
          <el-select v-model="searchForm.customerName" placeholder="请选择" class="form-input">
            <el-option v-for="item in customerNameList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="本方单位：">
          <el-select v-model="searchForm.ownUnit" placeholder="请选择" class="form-input">
            <el-option v-for="item in ownUnitList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称：">
          <el-select v-model="searchForm.projectName" placeholder="请选择" class="form-input">
            <el-option v-for="item in projectNameList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="开单日期：">
          <el-date-picker v-model="searchForm.createTime" type="daterange" value-format="yyyy-MM-dd" range-separator="至"
            start-placeholder="开始日期" end-placeholder="结束日期" class="form-input"></el-date-picker>
        </el-form-item>
        <el-form-item label="业务员：">
          <el-select v-model="searchForm.salesman" placeholder="请选择" class="form-input">
            <el-option v-for="item in salesmanList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="action-section">
      <el-button type="primary" @click="handleAdd">新增销售订单</el-button>
      <el-button type="primary" @click="handleExport">导出</el-button>
      <el-button @click="handleCancel">订单作废</el-button>
      <el-button @click="handleFinish">订单完结</el-button>
    </div>
    <el-table :data="tableData" style="width: 100%">
      <el-table-column type="selection" width="55" />
      <el-table-column prop="date" label="销售单号" width="180" />
      <el-table-column prop="name" label="客户名称" width="180" />
      <el-table-column prop="address" label="本方单位" width="200" />
      <el-table-column prop="projectName" label="项目名称" width="180" />
      <el-table-column prop="weight" label="订单件数" width="120" />
      <el-table-column prop="amount" label="订单总重量/T" width="120" />
      <el-table-column prop="settlementWeight" label="销售订单总金额" width="120" />
      <el-table-column prop="settlementAmount" label="发货重量/T" width="120" />
      <el-table-column prop="invoicedAmount" label="未发货重量/T" width="120" />
      <el-table-column prop="invoicedAmount" label="结算总重量/T" width="120" />
      <el-table-column prop="invoicedAmount" label="结算总金额" width="120" />
      <el-table-column prop="invoicedAmount" label="已开票金额" width="120" />
      <el-table-column prop="invoicedAmount" label="未开票金额" width="120" />
      <el-table-column prop="invoicedAmount" label="业务部门" width="120" />
      <el-table-column prop="invoicedAmount" label="业务员" width="120" />
      <el-table-column prop="invoicedAmount" label="开单日期" width="120" />
      <el-table-column prop="invoicedAmount" label="是否关联框架合同" width="120" />
      <el-table-column prop="invoicedAmount" label="订单状态" width="120" />
      <el-table-column prop="invoicedAmount" label="操作" width="120">
        <template slot-scope="scope">
          <el-button type="text" @click="handleView(scope.row)">查看</el-button>
          <el-button type="text" @click="handleGenerateContract(scope.row)">生成合同</el-button>
          <el-button type="text" @click="handlePurchase(scope.row)">转采购</el-button>
          <el-button type="text" @click="handleDelivery(scope.row)">发货</el-button>
          <el-button type="text" @click="handleSettlement(scope.row)">结算</el-button>
          <el-button type="text" @click="handleInvoice(scope.row)">开票</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
<script>
export default {
  name: '',
  data() {
    return {
      activeName: 'first',
      feeGroup: [
        { name: '重量合计（吨）', num: 20493.03 },
        { name: '订单金额合计（元）', num: 20493.03 },
        { name: '结算重量合计（吨）', num: 20493.03 },
        { name: '结算金额合计（元）', num: 20493.03 },
        { name: '已开票金额合计（元）', num: 20493.03 },
        { name: '未开票金额合计（元）', num: 20493.03 },
        { name: '逾期未收违约金合计（元）', num: 20493.03 },
      ],
      searchForm: {
        productName: '',
        brand: '',
        spec: '',
        steelMill: ''
      },
      customerNameList: [
        { label: '客户A', value: '客户A' },
        { label: '客户B', value: '客户B' },
        { label: '客户C', value: '客户C' },
      ],
      ownUnitList: [
        { label: '单位A', value: '单位A' },
        { label: '单位B', value: '单位B' },
        { label: '单位C', value: '单位C' },
      ],
      projectNameList: [
        { label: '项目A', value: '项目A' },
        { label: '项目B', value: '项目B' },
        { label: '项目C', value: '项目C' },
      ],
      salesmanList: [
        { label: '业务员A', value: '业务员A' },
        { label: '业务员B', value: '业务员B' },
        { label: '业务员C', value: '业务员C' },
      ],
      tableData: [
        {
          date: '2023-01-01',
          name: '客户A',
          address: '单位A',
          projectName: '项目A',
          weight: 20493.03,
          amount: 20493.03,
          settlementWeight: 20493.03,
          settlementAmount: 20493.03,
          invoicedAmount: 20493.03,
        },
      ],
    }
  },
  computed: {

  },
  watch: {

  },
  methods: {
    // 搜索功能
    handleSearch() {
      // 这里可以添加搜索逻辑
      console.log('搜索条件:', this.searchForm)
      // 实际应用中，这里应该调用API获取数据
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        productName: '',
        mubanType: '',
        brand: '',
        spec: '',
        steelMill: ''
      }
    },
    // 新增模板
    handleAdd() {
      this.dialogTitle = '新增模板'
      this.formData = {
        productCode: '',
        brand: '',
        material: '',
        spec: '',
        meters: '',
        steelMill: '',
        unitWeight: ''
      }
      this.currentProduct = null
      this.dialogVisible = true
    },
    // 编辑模板
    handleEdit(row) {
      this.dialogTitle = '编辑模板'
      this.formData = { ...row }
      this.currentProduct = row
      this.dialogVisible = true
    },
    handlePreview(row) {
      this.$message.info('预览功能待实现')
    },
    handleDownload(row) {
      this.$message.info('下载模板功能待实现')
    },
    // 删除产品
    handleDelete(row) {
      this.$confirm('确定要删除该产品吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 在实际应用中，这里应该调用API删除数据
        const index = this.productData.findIndex(item => item.productCode === row.productCode)
        if (index > -1) {
          this.productData.splice(index, 1)
        }
        this.$message.success('删除成功')
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },
    // 标记功能
    handleExport() {
      this.$message.info('标记功能待实现')
    },
    // 导入功能
    handleImport() {
      this.$message.info('导入功能待实现')
    },
    // 关闭对话框
    handleClose() {
      this.dialogVisible = false
      this.$refs.formRef && this.$refs.formRef.resetFields()
    },
    handleUpload() {
      this.$message.info('上传功能待实现')
    },
    // 提交表单
    submitForm() {
      this.$refs.formRef.validate((valid) => {
        if (valid) {
          if (this.currentProduct) {
            // 编辑模式
            const index = this.productData.findIndex(item => item.productCode === this.currentProduct.productCode)
            if (index > -1) {
              this.productData[index] = { ...this.formData }
            }
            this.$message.success('编辑成功')
          } else {
            // 新增模式
            this.productData.push({ ...this.formData })
            this.$message.success('新增成功')
          }
          this.dialogVisible = false
        } else {
          console.log('表单验证失败')
          return false
        }
      })
    },
    handleCurrentChange(page) {
      this.currentPage = page;
    },
    handleSizeChange(size) {
      this.pageSize = size;
      this.currentPage = 1;
    }
  }
}
</script>

<style scoped>
.container {
  padding: 20px;
}

.font-gray {
  color: #909399;
}

.font-blue {
  color: #409eff;
}

.card-font {
  text-align: center;
  margin: 0 15px 15px 0;
  width: 250px;
}

.card-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  cursor: pointer;
}

.font-bold {
  font-weight: bold;
  font-size: 16px;
}

.mt-20 {
  margin-top: 20px;
}

.mb-10 {
  margin-bottom: 10px;
}


.mb-20 {
  margin-bottom: 20px;
}

.search-section {
  padding: 15px;
  border-radius: 4px;
}

.action-section {
  margin-bottom: 20px;
}

.form-input {
  width: 220px;
}
</style>