<template>
  <div class="product-info-container">
    <!-- 搜索区域 -->
    <div class="search-section">
      <el-form :inline="true" :model="searchForm" label-width="100px" class="demo-form-inline">
        <el-form-item label="供应商名称：">
          <el-input v-model="searchForm.supplierName" placeholder="请输入" />
        </el-form-item>
        <el-form-item label="仓库：">
          <el-select v-model="searchForm.warehouse" placeholder="请选择">
            <el-option v-for="item in optionsWarehouse" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="规格：">
          <el-input v-model="searchForm.specification" placeholder="请输入" />
        </el-form-item>
        <el-form-item label="区域：">
          <el-select v-model="searchForm.destination" placeholder="请选择">
            <el-option v-for="item in optionsDestination" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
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

    <!-- 操作按钮区域 -->
    <div class="action-section">
      <el-button type="primary" @click="handleImport">导入</el-button>
      <el-button type="primary" @click="handleExport">导出</el-button>
    </div>

    <!-- 产品信息表格 -->
    <el-table :data="pagedProductData" style="width: 100%">
      <el-table-column prop="productCode" label="供应商" align="center"></el-table-column>
      <el-table-column prop="brand" label="材质" align="center"></el-table-column>
      <el-table-column prop="material" label="规格" align="center"></el-table-column>
      <el-table-column prop="spec" label="区域+钢厂" align="center" width="200"></el-table-column>
      <el-table-column prop="meters" label="每日400E网价" align="center" width="200"></el-table-column>
      <el-table-column prop="steelMill" label="下浮" align="center"></el-table-column>
      <el-table-column prop="steelMill" label="采购加价" align="center"></el-table-column>
      <el-table-column prop="steelMill" label="极差" align="center"></el-table-column>
      <el-table-column prop="steelMill" label="运补" align="center"></el-table-column>
      <el-table-column prop="steelMill" label="旬补差" align="center"></el-table-column>
      <el-table-column prop="steelMill" label="月返" align="center"></el-table-column>
      <el-table-column prop="steelMill" label="季度返" align="center"></el-table-column>
      <el-table-column prop="steelMill" label="年返" align="center"></el-table-column>
      <el-table-column prop="steelMill" label="其他" align="center"></el-table-column>
      <el-table-column prop="steelMill" label="其他1" align="center"></el-table-column>
      <el-table-column prop="steelMill" label="采购参考价" align="center"></el-table-column>
      <el-table-column label="操作" width="350" fixed="right" align="center">
        <template slot-scope="scope">
          <el-button size="small" type="text" @click="handleSave(scope.row)">保存</el-button>
          <el-button size="small" type="text" @click="handleCancel(scope.row)">取消</el-button>
          <el-button size="small" type="text" @click="handleDelete(scope.row)">删除</el-button>
          <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination-wrapper">
      <el-pagination background layout="total, sizes, prev, pager, next, jumper" :total="total" :page-size="pageSize"
        :current-page="currentPage" :page-sizes="[5, 10, 20, 50]" @size-change="handleSizeChange"
        @current-change="handleCurrentChange" style="margin-top: 20px; text-align: right;" />
    </div>

    <!-- 编辑/新增对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="35%" :before-close="handleClose">
      <el-form :model="formData" label-width="100px" :rules="formRules" ref="formRef">
        <el-form-item label="模板名称：" prop="productCode">
          <el-input v-model="formData.productCode" placeholder="请输入" class="form-input"></el-input>
        </el-form-item>
        <el-form-item label="客户：" prop="brand">
          <el-input v-model="formData.brand" placeholder="请输入" class="form-input"></el-input>
        </el-form-item>
        <el-form-item label="模板类型：" prop="material">
          <el-radio-group v-model="formData.material">
            <el-radio :label="3">通用</el-radio>
            <el-radio :label="6">专属</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="上传模板：" prop="spec">
          <el-button type="primary" @click="handleUpload" class="upload-button">上 传</el-button>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'ProductBasicInfo',
  data() {
    return {
      searchForm: {
        productName: '',
        mubanType: '',
        brand: '',
        spec: '',
        steelMill: ''
      },
      optionsCompany: [
        { value: '1', label: '中铁快运' },
        { value: '2', label: '中铁物流' },
        { value: '3', label: '中铁货运' }
      ],
      optionsSteelMill: [
        { value: '1', label: '无锡' },
        { value: '2', label: '江阴' },
      ],
      optionsWarehouse: [
        { value: '1', label: '无锡' },
        { value: '2', label: '江阴' },
      ],
      optionsDestination: [
        { value: '1', label: '无锡' },
        { value: '2', label: '江阴' },
      ],
      optionsType: [
        { value: 1, label: '通用' },
        { value: 2, label: '专属' }
      ],
      productData: [
        {
          productCode: '01',
          brand: '江苏',
          material: 'HUB/C',
          spec: 'φ9',
          meters: 9,
          steelMill: '无锡',
          unitWeight: 2.662
        },
        {
          productCode: '02',
          brand: '江苏',
          material: 'H64E/215',
          spec: 'φ12',
          meters: 12,
          steelMill: '无锡',
          unitWeight: 1.742
        }
      ],
      dialogVisible: false,
      dialogTitle: '新增模板',
      formData: {
        productCode: '',
        brand: '',
        material: '',
        spec: '',
        meters: '',
        steelMill: '',
        unitWeight: ''
      },
      formRules: {
        productCode: [
          { required: true, message: '请输入仓库名称', trigger: 'blur' }
        ],
        brand: [
          { required: true, message: '请输入仓库地址', trigger: 'blur' }
        ],
        material: [
          { required: true, message: '请输入仓库类型', trigger: 'blur' }
        ],
        spec: [
          { required: true, message: '请输入种类', trigger: 'blur' }
        ],
        meters: [
          { required: true, message: '请输入仓库编码', trigger: 'blur' },
        ],
        steelMill: [
          { required: true, message: '请选择联系人', trigger: 'change' }
        ],
        unitWeight: [
          { required: true, message: '请输入电话', trigger: 'blur' },
        ]
      },
      currentProduct: null,
      currentPage: 1,
      pageSize: 10,
      total: 0,
    }
  },
  computed: {
    pagedProductData() {
      const start = (this.currentPage - 1) * this.pageSize;
      const end = start + this.pageSize;
      return this.productData.slice(start, end);
    }
  },
  watch: {
    productData: {
      handler(val) {
        this.total = val.length;
      },
      immediate: true
    }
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
.form-input {
  width: 300px;
}

.form-input-full {
  width: 96%;
}

.product-info-container {
  padding: 20px;
  background-color: #fff;
}

.search-section {
  padding: 25px 15px 0 15px;
  margin-bottom: 20px;
  border-radius: 10px;
  background-color: #f8f8f9;
}

.action-section {
  margin: 20px 0;
  padding: 20px;
  background-color: #f8f8f9;
  border-radius: 10px;
}

.el-button {
  margin-right: 10px;
}

.upload-button {
  width: 100px;
}

.form-font {
  font-weight: bold;
  color: #000;
  margin-bottom: 10px;
}
</style>