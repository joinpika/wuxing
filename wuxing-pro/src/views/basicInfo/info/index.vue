<template>
  <div class="container">
    <!-- 用于Excel导出的组件，默认隐藏 -->
    <vue-json-excel v-if="showExcelExport" ref="excelExport" :data="exportData" :fields="excelFields"
      :filename="'import_result_' + new Date().getTime()" worksheet="导入结果" class="hidden" />
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWidth">
        <!-- <el-form-item label="品种：">
          <el-input v-model="searchForm.productType" placeholder="请输入" class="form-input"
            @keyup.enter.native="getList" />
        </el-form-item> -->
        <el-form-item label="材质：">
          <el-select
            v-model="searchForm.materials"
            placeholder="请选择"
            filterable
            clearable
            multiple
            class="form-input"
          >
            <el-option v-for="dict in dict.type.bus_product_material" :key="dict.value" :label="dict.label"
              :value="dict.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="规格：">
          <el-input v-model="searchForm.specification" placeholder="请输入" class="form-input"
            @keyup.enter.native="getList" />
        </el-form-item>
        <el-form-item label="钢厂：">
          <el-select v-model="searchForm.steelMillId" filterable clearable placeholder="请选择" class="form-input"
            @keyup.enter.native="getList">
            <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function btn-group">
      <el-button type="primary" class="form-btn" mini plain icon="el-icon-plus" @click="handleAdd">新增</el-button>
      <el-button class="form-btn" type="primary" mini plain style="margin-right: 18px;" icon="el-icon-download"
        @click="handleExport">导出</el-button>
      <el-upload v-loading="uploadLoading" action="none" :before-upload="beforeUpload" :auto-upload="true"
        :show-file-list="false" :http-request="upLoadExcel" class="inline-block" :file-list="fileList"
        :headers="headersObj" accept=".xlsx,.xls">
        <el-button class="form-btn" mini plain type="primary" icon="el-icon-upload">导入</el-button>
      </el-upload>
      <el-button type="warning" icon="el-icon-download" plain @click="handleImportTemplate">导入模板</el-button>
      <el-button type="danger" mini plain style="margin-right: 18px;" icon="el-icon-delete"
        @click="handleDelete">批量删除</el-button> 
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table ref="mainTable" border :data="productData" style="width: 100%;" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600" @selection-change="handleSelectionChange">
          <el-table-column type="selection" align="center" />
          <el-table-column prop="productCode" label="产品编码" align="center" />
          <!-- <el-table-column prop="productType" label="品种" align="center" :show-overflow-tooltip="true" /> -->
          <el-table-column prop="steelMillName" label="钢厂" align="center"> 
          </el-table-column>
          <el-table-column prop="material" label="材质" align="center" />
          <el-table-column prop="specification" label="规格" align="center" />
          <el-table-column prop="length" label="米数" align="center" />
          <el-table-column prop="pieceWeight" label="件重(吨/件)" align="center">
            <template slot-scope="scope">
              {{ formatPieceWeight(scope.row.pieceWeight) }}
            </template>
          </el-table-column>
          <el-table-column prop="createByName" label="创建人" align="center" />
          <el-table-column prop="createTime" label="创建时间" align="center" />
          <el-table-column label="操作" fixed="right" align="center">
            <template slot-scope="scope">
              <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
              <el-button size="small" type="text" style="color: #f56c6c;"
                @click="handleDelete(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <div class="text-right mt-10">
          <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
            :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum"
            @size-change="handleSizeChange" @current-change="handleCurrentChange" />
        </div>
    </div>

    <!-- 编辑/新增对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="50%" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" :inline="true" label-width="100px" :rules="formRules">
        <el-row>
          <!-- <el-col :span="12">
            <el-form-item label="产品编码：" prop="productCode">
              <el-input v-model="formData.productCode" disabled placeholder="请输入产品编码" class="form-input" />
            </el-form-item>
          </el-col> -->
          <!-- <el-col :span="12">
            <el-form-item label="品种：" prop="productType">
              <el-input v-model="formData.productType" placeholder="请输入品种" class="form-input" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="材质：" prop="material">
              <el-select v-model="formData.material" placeholder="请选择" filterable clearable class="form-input" @keyup.enter.native="submitForm">
                <el-option v-for="dict in dict.type.bus_product_material" :key="dict.value" :label="dict.label"
                  :value="dict.value" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="规格：" prop="specification">
              <el-input v-model="formData.specification" placeholder="请输入规格" class="form-input" @keyup.enter.native="submitForm"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="米数：" prop="length">
              <el-input v-model="formData.length" placeholder="请输入米数" class="form-input" @keyup.enter.native="submitForm"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="钢厂：" prop="steelMillId">
              <el-select v-model="formData.steelMillId" filterable clearable placeholder="请选择钢厂" class="form-input" @keyup.enter.native="submitForm">
                <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName"
                  :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="件重(吨/件)" prop="pieceWeight">
              <el-input v-model="formData.pieceWeight" placeholder="请输入件重" class="form-input" @keyup.enter.native="submitForm"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="submitForm" v-preventReClick>确定</el-button>
      </div>
    </el-dialog>

    <!-- 用于Excel导出的组件，默认隐藏 -->
    <vue-json-excel v-if="showExcelExport" ref="excelExport" :data="exportData" :fields="excelFields"
      :name="'导入结果_' + new Date().getTime() + '.xlsx'" worksheet="导入结果" class="hidden" />
  </div>
</template>

<script>
import { listProduct, addProduct, updateProduct, delProduct, importProduct } from '@/api/bus/product.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import VueJsonExcel from 'vue-json-excel'
import { getToken } from '@/utils/auth'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  name:'Info',
  dicts: ['bus_product_material'],
  components: {
    VueJsonExcel
  },
  computed: {
    selectedMaterialLabels() {
      const dictList = this.dict && this.dict.type && this.dict.type.bus_product_material ? this.dict.type.bus_product_material : []
      const materials = Array.isArray(this.searchForm.materials) ? this.searchForm.materials : []
      return materials.map((value) => {
        const found = dictList.find(item => String(item.value) === String(value))
        return found ? found.label : String(value)
      })
    }
  },
  mixins: [useColumnAutoWidth],
  data() {
    return {
      labelWidth: '100px',
      searchForm: {
        // productType: '', // 品种
        materials: [], // 材质
        specification: '', // 规格
        steelMillId: '', // 钢厂
        pageSize: 100,
        pageNum: 1
      },
      total: 0,
      productData: [],
      selectedIds: [], // 保存选中的产品ID
      // 钢厂
      steelMillOptions: [],
      dialogVisible: false,
      dialogTitle: '新增产品',
      formData: {
        productCode: '',
        // productType: '', // 品种
        material: '', // 材质
        specification: '', // 规格
        length: null, // 米数
        steelMillId: null, // 钢厂
        pieceWeight: null // 件重
      },
      formRules: {
        productCode: [
          { required: true, message: '请输入产品编码', trigger: 'blur' }
        ],
        // productType: [
        //   { required: true, message: '请输入品种', trigger: 'blur' }
        // ],
        material: [
          { required: true, message: '请输入材质', trigger: 'blur' }
        ],
        specification: [
          { required: true, message: '请输入规格', trigger: 'blur' }
        ],
        length: [
          { required: true, message: '请输入米数', trigger: 'blur' },
          { pattern: /^\d+$/, message: '米数必须为整数', trigger: 'blur' }
        ],
        steelMillId: [
          { required: true, message: '请选择钢厂', trigger: 'change' }
        ],
        pieceWeight: [
          { required: true, message: '请输入件重', trigger: 'blur' },
          { pattern: /^-?\d+(\.\d{1,3})?$/, message: '件重最多保留三位小数', trigger: 'blur' }
        ]
      },
      currentProduct: null,
      uploadLoading: false,
      fileList: [],
      headersObj: {
        Authorization: 'Bearer ' + getToken()
      },
      // 导出相关配置
      showExcelExport: false,
      exportData: [],
      currentTime: this.$moment().format('YYYYMMDDHHmmss'), // 当前时间
      excelFields: {
        '材质': 'material',
        '规格': 'specification',
        '米数': 'length',
        '件重(吨/件)': 'pieceWeight',
        '钢厂': 'steelMillName',
        '导入结果': 'importMsg'
      }

    }
  },
  watch: {
    productData: {
      handler() {
        this.autoFitColumns('mainTable', 'productData')
      },
      deep: true
    }
  },
  created() {
    this.getList()
    this.getSteel()
  },
  mounted() {
    this.autoFitColumns('mainTable', 'productData')
  },
  methods: {
    getQueryParams() {
      const materials = Array.isArray(this.searchForm.materials) ? this.searchForm.materials : []
      return {
        ...this.searchForm,
        materials: materials.length ? materials.join(',') : undefined
      }
    },

    formatPieceWeight(value) {
      if (value === '' || value === null || value === undefined) return ''
      const num = Number(value)
      return Number.isNaN(num) ? '' : num.toFixed(3)
    },

 
    // 下拉单选数据转换
    getSteelMillLabel(value) {
      const item = this.steelMillOptions.find(o => o.id === value)
      return item ? item.supplierName : ''
    },
    // 查询钢厂全部信息
    getSteel() {
      listSteelMill().then(res => {
        if (res.code === 200) {
          console.log('钢厂数据 :>> ', res.rows)
          this.steelMillOptions = res.rows
        }
      })
    },
    // 搜索功能
    getList() {
      listProduct(this.getQueryParams()).then(res => {
        if (res.code === 200) {
          console.log('res.rows :>> ', res.rows)
          this.productData = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable', 'productData')
        }
      })
    },
    handleImportTemplate() {
      this.download('bus/product/importTemplate', {
      }, `产品导入模板_${new Date().getTime()}.xlsx`)
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        // productType: '', // 品种
        materials: [], // 材质
        specification: '', // 规格
        steelMillId: '', // 钢厂
        pageSize: 100, // 每页条数
        pageNum: 1 // 当前页码
      }
      this.getList()
    },
    beforeUpload(file) {
      const that = this
      this.$nextTick(function () {
        that.uploadLoading = true
      })

      if (file.size >= 10971520) {
        this.$message.warning('文件大小不超过10M')
        this.$nextTick(function () {
          that.uploadLoading = false
        })
        return false
      }
      const typeList = ['xls', 'xlsx']

      if (!typeList.includes(file.name.split('.').pop())) {
        this.$message.warning('请检查上传的文件格式')
        this.$nextTick(function () {
          that.uploadLoading = false
        })
        return false
      }
    },
    upLoadExcel(file) {
      console.log('upLoadExcel 方法被调用', file)
      const that = this
      const formData = new FormData()
      formData.append('file', file.file)
      if (file.file) {
        console.log('formData', formData)
        const uploadPromise = importProduct(formData)
        const timeoutPromise = new Promise(
          (_, reject) => setTimeout(() => reject(new Error('请求超时')), 180000) // 180000 毫秒 = 3 分钟
        )
        Promise.race([uploadPromise, timeoutPromise])
          .then((res) => {
            if (res !== undefined) {
              this.getList()

              // 导入成功后将返回的数据导出到Excel
              if (res.data && Array.isArray(res.data)) {
                this.$message.error(res.msg || '导入数据失败')
                this.exportData = res.data
                this.showExcelExport = true
                this.$nextTick(() => {
                  // 触发导出按钮的点击事件
                  if (this.$refs.excelExport) {
                    this.$refs.excelExport.$el.click()
                  }
                  // 重置导出状态
                  setTimeout(() => {
                    this.showExcelExport = false
                    this.exportData = []
                  }, 1000)
                })
              } else {
                this.$message.success('导入数据成功！')
              }

              that.$nextTick(function () {
                that.uploadLoading = false
              })
            }
          })
          .catch((error) => {
            that.$nextTick(function () {
              that.uploadLoading = false
            })
            if (error.message === '请求超时') {
              this.$message.error('导入数据超时，请稍后重试。')
            } else {
              this.$message.error('导入失败')
            }
          })
      } else {
        this.$message.error('导入失败')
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
      this.dialogTitle = '新增产品'
      // this.$refs.formRef && this.$refs.formRef.resetFields()
      this.$nextTick(() => {
        this.$refs.formRef && this.$refs.formRef.clearValidate()
      })
      this.formData = {
        productCode: 'CP' + this.generateRandomString3(),
        // productType: '', // 品种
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
      this.dialogTitle = '编辑产品'
      this.formData = { ...row }
      this.currentProduct = row
      this.dialogVisible = true
    },
    // 表格多选事件
    handleSelectionChange(selection) {
      this.selectedIds = selection.map(item => item.id)
    },
    // 删除产品 (支持单个和批量)
    handleDelete(row) {
      const isBatch = !row || !row.id;
      const ids = isBatch ? this.selectedIds.join(',') : row.id;
      const count = isBatch ? this.selectedIds.length : 1;

      if (!ids) {
        this.$message.warning('请先勾选需要删除的产品！')
        return
      }

      const confirmMsg = isBatch ? `确定要删除选中的 ${count} 个产品吗？` : '确定要删除该产品吗？';

      this.$confirm(confirmMsg, '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        delProduct(ids).then(res => {
          if (res.code === 200) {
            this.$message.success('删除成功')
            this.getList()
            if (isBatch) {
              this.selectedIds = []
            }
          }
        })
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },
    // 标记功能
    handleExport() {
      this.download('bus/product/export', {
        ...this.getQueryParams()
      }, `产品_${new Date().getTime()}.xlsx`)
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
          // productType: this.formData.productType, // 品种
          material: this.formData.material, // 材质
          specification: this.formData.specification, // 规格
          length: this.formData.length, // 米数
          steelMillId: this.formData.steelMillId, // 钢厂
          pieceWeight: this.formData.pieceWeight // 件重
        }
        if (valid) {
          if (this.currentProduct) {
            params.id = this.currentProduct.id
            // 编辑模式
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
    },
  }
}
</script>

<style scoped>
.btn-group {
  display: flex;
}

.form-input {
  width: 220px;
}

.selected-materials {
  margin-top: 6px;
  max-width: 360px;
}

.selected-material-tag {
  margin: 0 6px 6px 0;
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
