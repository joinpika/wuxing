<template>
  <div class="product-info-container">
    <!-- 搜索区域 -->
    <div class="search-section">
      <el-form :inline="true" :model="searchForm" label-width="100px" class="demo-form-inline">
        <el-form-item label="品牌：">
          <el-input v-model="searchForm.companyName" placeholder="请输入" />
        </el-form-item>
        <el-form-item label="仓库：">
          <el-select v-model="searchForm.warehouse" placeholder="请选择">
            <el-option
              v-for="item in optionsWarehouse"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="规格：">
          <el-input v-model="searchForm.receivableAmount" placeholder="请输入" />
        </el-form-item>
        <el-form-item label="区域：">
          <el-select v-model="searchForm.material" placeholder="请选择">
            <el-option label="合同材质" value="合同材质" />
            <el-option label="库存材质" value="库存材质" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getList">搜索</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="action-section">
      <el-button type="primary" @click="handleAdd">新增</el-button>
      <el-button type="primary" @click="handleImport">导入</el-button>
      <el-button type="primary" @click="handleExport">导出</el-button>
    </div>

    <!-- 产品信息表格 -->
    <el-table :data="pagedProductData" style="width: 100%">
      <el-table-column prop="productCode" label="物流公司" align="center" />
      <el-table-column prop="brand" label="钢厂" align="center" />
      <el-table-column prop="address" label="收货区域" align="center" />
      <el-table-column prop="addre" label="运费价格" align="center" />
      <el-table-column label="操作" width="200" fixed="right" align="center">
        <template slot-scope="scope">
          <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination-wrapper">
      <el-pagination
        background
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        :page-size="pageSize"
        :current-page="currentPage"
        :page-sizes="[5, 10, 20, 50]"
        style="margin-top: 20px; text-align: right;"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 编辑/新增对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="60%" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" label-width="100px" :rules="formRules">
        <el-row>
          <el-col :span="12">
            <el-form-item label="物流公司：" prop="productCode">
              <el-input v-model="formData.productCode" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="钢厂：" prop="brand">
              <el-input v-model="formData.brand" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="收货区域：" prop="address">
              <el-input v-model="formData.address" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="运费价格：" prop="addre">
              <el-input v-model="formData.addre" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer" style="text-align: center;">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listWarehouse } from '@/api/bus/warehouse.js'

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
        { value: '2', label: '江阴' }
      ],
      optionsWarehouse: [
        { value: '1', label: '无锡' },
        { value: '2', label: '江阴' }
      ],
      optionsDestination: [
        { value: '1', label: '无锡' },
        { value: '2', label: '江阴' }
      ],
      optionsType: [
        { value: 1, label: '通用' },
        { value: 2, label: '专属' }
      ],
      productData: [
        {
          productCode: '01',
          brand: '江苏',
          address: 'HUB/C',
          addre: 'φ9'

        }
      ],
      dialogVisible: false,
      dialogTitle: '新增客户',
      formData: {
        productCode: '',
        brand: '',
        address: '',
        addre: ''
      },
      optionsInterest: [
        { value: '3', label: '按年' },
        { value: '6', label: '按月' },
        { value: '9', label: '按日（利率）' },
        { value: '10', label: '按日（单价）' }
      ],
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
          { required: true, message: '请输入仓库编码', trigger: 'blur' }
        ],
        steelMill: [
          { required: true, message: '请选择联系人', trigger: 'change' }
        ],
        unitWeight: [
          { required: true, message: '请输入电话', trigger: 'blur' }
        ]
      },
      currentProduct: null,
      currentPage: 1,
      pageSize: 10,
      total: 0,
      tableData: [
        {
          date: '2023-01-01',
          name: '项目1',
          address: '发货要求1'
        },
        {
          date: '2023-01-02',
          name: '项目2',
          address: '发货要求2'
        }
      ]
    }
  },
  computed: {
    pagedProductData() {
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      return this.productData.slice(start, end)
    }
  },
  watch: {
    productData: {
      handler(val) {
        this.total = val.length
      },
      immediate: true
    }
  },
  created() {
    this.getList()
    this.getWarehouse()
  },
  methods: {
    // 搜索功能
    getList() {
      // 这里可以添加搜索逻辑
      // listLogisticsFreightRule(this.searchForm).then(res => {
      //   console.log('res :>> ', res)
      //   if (res.code === 200) {
      //   //   this.productData = res.rows
      //     this.total = res.total
      //   }
      // })
    },
    // 获取仓库全部数据
    getWarehouse() {
      listWarehouse().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          console.log('仓库 :>> ', res.rows)
          this.optionsWarehouse = res.rows.map(item => ({
            label: item.warehouseName,
            value: item.id
          }))
        }
      })
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        companyName: '',
        warehouse: '',
        receivableAmount: '',
        material: '',
        pageSize: 10, // 每页条数
        pageNum: 1 // 当前页码
      }
      this.getList()
    },
    // 新增客户
    handleAdd() {
      this.dialogTitle = '新增客户'
      this.formData = {
        productCode: '',
        brand: '',
        address: '',
        addre: ''
      }
      this.currentProduct = null
      this.dialogVisible = true
    },
    handleCheck(row) {
      this.$message.info('查看功能待实现')
    },
    // 编辑客户
    handleEdit(row) {
      console.log('row :>> ', row)
      this.dialogTitle = '编辑客户'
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
      //  this.download('bus/logisticsFreightRule/export', {
      //   ...this.searchForm
      // }, `shippingRules_${new Date().getTime()}.xlsx`)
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
        const params = {
          productCode: this.formData.productCode,
          brand: this.formData.brand,
          address: this.formData.address,
          addre: this.formData.addre
        }
        if (valid) {
          if (this.currentProduct) {
            // 编辑模式
            params.id = this.currentProduct.id
            // 编辑模式
            // updateLogisticsFreightRule(params).then(res => {
            //   if (res.code === 200) {
            //     this.$message.success('编辑成功')
            //     this.getList()
            //   }
            // })
          } else {
            // 新增模式
            // addLogisticsFreightRule(params).then(res => {
            //   if (res.code === 200) {
            //     this.$message.success('新增成功')
            //     this.getList()
            //   }
            // })
          }
          this.dialogVisible = false
        } else {
          console.log('表单验证失败')
          return false
        }
      })
    },
    handleCurrentChange(page) {
      this.currentPage = page
    },
    handleSizeChange(size) {
      this.pageSize = size
      this.currentPage = 1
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
