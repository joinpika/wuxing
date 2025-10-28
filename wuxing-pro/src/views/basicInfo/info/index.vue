<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWith">
        <el-form-item label="品种：">
          <el-input v-model="searchForm.productType" placeholder="请输入" style="width: 150px;" />
        </el-form-item>
        <el-form-item label="材质：">
          <el-input v-model="searchForm.material" placeholder="请输入" style="width: 150px;" />
        </el-form-item>
        <el-form-item label="规格：">
          <el-input v-model="searchForm.specification" placeholder="请输入" style="width: 150px;" />
        </el-form-item>
        <el-form-item label="钢厂：">
          <el-select v-model="searchForm.steelMillId" placeholder="请选择" style="width: 150px;">
            <el-option
              v-for="item in steelMillOptions"
              :key="item.value"
              :label="item.supplierName"
              :value="item.supplierCode"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getList">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function">
      <el-button type="primary" @click="handleAdd">新增</el-button>
      <el-button type="primary" @click="handleMark">导出</el-button>
      <el-button type="primary" @click="handleImport">导入</el-button>
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table :data="productData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column prop="productCode" label="产品编码" align="center" />
        <el-table-column prop="productType" label="品种" align="center" />
        <el-table-column prop="material" label="材质" align="center" />
        <el-table-column prop="specification" label="规格" align="center" />
        <el-table-column prop="length" label="米数" align="center" />
        <el-table-column prop="steelMillId" label="钢厂" align="center">
          <template slot-scope="scope">
            {{ getSteelMillLabel(scope.row.steelMillId) }}
          </template>
        </el-table-column>
        <el-table-column prop="pieceWeight" label="件重(吨/件)" align="center" />
        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="text" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="text-right mt-10">
        <el-pagination
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :page-size.sync="searchForm.pageSize"
          :current-page.sync="searchForm.pageNum"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!-- 编辑/新增对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="50%" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" inline="true" label-width="100px" :rules="formRules">
        <el-row>
          <el-col :span="12">
            <el-form-item label="产品编码：" prop="productCode">
              <el-input
                v-model="formData.productCode"
                placeholder="请输入产品编码"
                class="form-input"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="品种：" prop="productType">
              <el-input v-model="formData.productType" placeholder="请输入品种" class="form-input" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="材质：" prop="material">
              <el-input v-model="formData.material" placeholder="请输入材质" class="form-input" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="规格：" prop="specification">
              <el-input v-model="formData.specification" placeholder="请输入规格" class="form-input" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="米数：" prop="length">
              <el-input
                v-model="formData.length"
                placeholder="请输入米数"
                type="number"
                class="form-input"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="钢厂：" prop="steelMillId">
              <el-select v-model="formData.steelMillId" placeholder="请选择钢厂" class="form-input">
                <el-option
                  v-for="item in steelMillOptions"
                  :key="item.value"
                  :label="item.supplierName"
                  :value="item.supplierCode"
                />

              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="件重(吨/件)" prop="pieceWeight">
              <el-input
                v-model="formData.pieceWeight"
                placeholder="请输入件重"
                type="number"
                step="0.001"
                class="form-input"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listProduct, addProduct, updateProduct, delProduct } from '@/api/bus/product.js'
import { listSteelMill } from '@/api/bus/steelMill.js'

export default {
  data() {
    return {
      labelWith: '100px',
      searchForm: {
        productType: '', // 品种
        material: '', // 材质
        specification: '', // 规格
        steelMillId: '', // 钢厂
        pageSize: 10,
        pageNum: 1
      },
      total: 0,
      productData: [
        {
          productCode: '01',
          productType: '梅奴', // 品种
          material: 'HUB/C', // 材质
          specification: 'φ9', // 规格
          length: 9, // 米数
          steelMillId: '无锡', // 钢厂
          pieceWeight: 2.662 // 件重

        },
        {
          productCode: '02',
          productType: '梅奴', // 品种
          material: 'HUB/C', // 材质
          specification: 'φ9', // 规格
          length: 9, // 米数
          steelMillId: '无锡', // 钢厂
          pieceWeight: 2.662 // 件重
        }
      ],
      // 钢厂
      steelMillOptions: [
        { supplierName: '全部', supplierCode: 1 }
      ],
      dialogVisible: false,
      dialogTitle: '新增产品',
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
          { required: true, message: '请输入产品编码', trigger: 'blur' }
        ],
        brand: [
          { required: true, message: '请输入品牌', trigger: 'blur' }
        ],
        material: [
          { required: true, message: '请输入材质', trigger: 'blur' }
        ],
        spec: [
          { required: true, message: '请输入规格', trigger: 'blur' }
        ],
        meters: [
          { required: true, message: '请输入米数', trigger: 'blur' },
          { type: 'number', message: '米数必须为数字', trigger: 'blur' }
        ],
        steelMill: [
          { required: true, message: '请选择钢厂', trigger: 'change' }
        ],
        unitWeight: [
          { required: true, message: '请输入单重', trigger: 'blur' },
          { type: 'number', message: '单重必须为数字', trigger: 'blur' }
        ]
      },
      currentProduct: null

    }
  },
  created() {
    console.log('this.searchForm :>> ', this.searchForm)
    this.getList()
    this.getSteel()
  },
  methods: {
    // 下拉单选数据转换
    getSteelMillLabel(value) {
      const item = this.steelMillOptions.find(o => o.supplierCode === value)
      return item ? item.supplierName : ''
    },
    // 查询钢厂全部信息
    getSteel() {
      listSteelMill().then(res => {
        if (res.code === 200) {
          console.log('res.rows :>> ', res.rows)
          this.steelMillOptions = res.rows
        }
      })
    },
    // 搜索功能
    getList() {
      listProduct(this.searchForm).then(res => {
        console.log('res :>> ', res)
        if (res.code === 200) {
          this.productData = res.rows
          console.log('productData', this.productData)
          this.total = res.total
        }
      })
    },

    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        productType: '', // 品种
        material: '', // 材质
        specification: '', // 规格
        steelMillId: '' // 钢厂
      }
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = val
      this.getList()
    },
    // 新增产品
    handleAdd() {
      console.log('新增打开时', this.formData.steelMillId, this.steelMillOptions)
      this.dialogTitle = '新增产品'
      this.formData = {
        productCode: '',
        productType: '', // 品种
        material: '', // 材质
        specification: '', // 规格
        length: null, // 米数
        steelMillId: null, // 钢厂
        pieceWeight: null // 件重
      }
      this.currentProduct = null
      this.dialogVisible = true
    },
    // 编辑产品
    handleEdit(row) {
      console.log('row :>> ', row)
      console.log('steelMillId 类型:', typeof row.steelMillId, row.steelMillId)
      this.dialogTitle = '编辑产品'
      this.formData = { ...row }
      this.currentProduct = row
      this.dialogVisible = true
    },
    // 删除产品
    handleDelete(row) {
      console.log('删除row :>> ', row)
      this.$confirm('确定要删除该产品吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        delProduct(row).then(res => {
          if (res.code === 200) {
            this.$message.success('删除成功')
            this.getList()
          }
        })
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },
    // 标记功能
    handleMark() {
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
    // 提交表单
    submitForm() {
      this.$refs.formRef.validate((valid) => {
        const params = {
          productCode: this.formData.productCode,
          productType: this.formData.productType, // 品种
          material: this.formData.material, // 材质
          specification: this.formData.specification, // 规格
          length: this.formData.length, // 米数
          steelMillId: this.formData.steelMillId, // 钢厂
          pieceWeight: this.formData.pieceWeight // 件重
        }
        console.log('params :>> ', params)
        if (valid) {
          if (this.currentProduct) {
            params.id = this.currentProduct.id
            // 编辑模式
            const index = this.productData.findIndex(item => item.productCode === this.currentProduct.productCode)
            if (index > -1) {
              this.productData[index] = { ...this.formData }
            }
            updateProduct(params).then(res => {
              if (res.code === 200) {
                this.$message.success('编辑成功')
                this.getList()
              }
            })
          } else {
            // 新增模式
            addProduct(params).then(res => {
              if (res.code === 200) {
                this.$message.success('新增成功')
                this.getList()
              }
            })
          }
          this.dialogVisible = false
        } else {
          console.log('表单验证失败')
          return false
        }
      })
    }
  }
}
</script>

<style scoped>
.form-input {
    width: 220px;
}

.product-info-container {
    padding: 20px;
    background-color: #fff;
}

.search-section {
    padding: 15px;
    border-radius: 4px;
}

.el-button {
    margin-right: 10px;
}
</style>
