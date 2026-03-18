<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWidth">
        <el-form-item label="模板名称：">
          <el-input v-model="searchForm.templateName" placeholder="请输入" class="form-input" @keyup.enter.native="getList" />
        </el-form-item>
        <el-form-item label="模板类型：">
          <el-select v-model="searchForm.templateType" filterable clearable placeholder="请选择" class="form-input">
            <el-option v-for="item in optionsType" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function">
      <el-button type="primary" icon="el-icon-plus" class="form-btn" plain mini @click="handleAdd">新增</el-button>
      <el-button type="danger" mini plain style="margin-right: 18px;" icon="el-icon-delete"
        @click="handleDelete">批量删除</el-button> 
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table ref="mainTable" :data="productData" border :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600" @selection-change="handleSelectionChange">
        <el-table-column type="selection" align="center" width="55" />
        <el-table-column prop="templateName" label="模板名称" align="center" />
        <el-table-column prop="category" label="分类" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.category === 1">发货单模板</span>
            <span v-else-if="scope.row.category === 2">提货单模板</span>
            <span v-else-if="scope.row.category === 3">报价单模板</span>
          </template>
        </el-table-column>
        <el-table-column prop="templateType" label="模板类型" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.templateType === 1">通用</span>
            <span v-else-if="scope.row.templateType === 2">专属</span>
          </template>
        </el-table-column>
        <el-table-column prop="exclusiveSupplierName" label="专属钢厂供应商" align="center" />
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column prop="createTime" label="创建时间" align="center" />
        <el-table-column label="操作" width="220" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="text" @click="handlePreview(scope.row)">预览</el-button>
            <el-button size="small" type="text" @click="handleDownload(scope.row)">下载模板</el-button>
            <el-button size="small" type="text" style="color: #f56c6c;" @click="handleDelete(scope.row)">删除</el-button>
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
      <el-form ref="formRef" :model="formData" label-width="130px" :rules="formRules">
        <el-row>
          <el-col :span="12">
            <el-form-item label="模板名称：" prop="templateName">
              <el-input v-model="formData.templateName" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="12"><el-form-item label="分类：" prop="category">
            <el-radio-group v-model="formData.category">
              <el-radio :label="1">发货单</el-radio>
              <el-radio :label="2">提货单</el-radio>
            </el-radio-group>
          </el-form-item></el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="模板类型：" prop="templateType">
              <el-radio-group v-model="formData.templateType" :disabled="isTypeDisabled">
                <el-radio :label="1">通用</el-radio>
                <el-radio :label="2">专属</el-radio>
              </el-radio-group>
            </el-form-item></el-col>
          <el-col :span="12">
            <el-form-item v-if="formData.templateType === 2" label="供应商：" prop="exclusiveSupplier">
              <el-select v-model="formData.exclusiveSupplier" filterable clearable placeholder="请选择">
                <el-option v-for="item in optionsSteelMill" :key="item.id" :label="item.supplierName" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="上传模板：" prop="filePath">
              <single-upload v-model="formData.filePath" accept=".doc,.docx,.xlsx,.xls" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm" v-preventReClick>确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listShippingTemplate, addShippingTemplate, updateShippingTemplate, delShippingTemplate } from '@/api/bus/shippingTemplate.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import SingleUpload from '@/components/upload/index.vue'
import { previewFileWithKKFileView } from '@/utils/filePreview.js'

export default {
  name:'Templates',
  components: {
    SingleUpload
  },
  data() {
    return {
      isTypeDisabled: false,
      labelWidth: '120px',
      searchForm: {
        templateName: '',
        templateType: '',
        pageSize: 100,
        pageNum: 1
      },
      total: 0,
      // 模板类型
      optionsCategory: [
        { value: 1, label: '发货单模板' },
        { value: 2, label: '提货单模板' },
        { value: 3, label: '其他' }
      ],
      // 分类
      optionsType: [
        { value: 1, label: '通用' },
        { value: 2, label: '专属' }
      ],
      productData: [],
      selectedIds: [], // 选中的模板ID
      optionsSteelMill: [],
      dialogVisible: false,
      dialogTitle: '新增模板',
      formData: {
        templateName: '',
        category: 2,
        templateType: 2,
        exclusiveSupplier: '',
        filePath: ''
        // createdBy: '',
        // createdTime: this.getCurrentTime()
      },
      formRules: {
        templateName: [
          { required: true, message: '请输入模板名称', trigger: 'blur' }
        ],
        category: [
          { required: true, message: '请选择分类', trigger: 'blur' }
        ],
        templateType: [
          { required: true, message: '请选择模板类型', trigger: 'blur' }
        ],
        exclusiveSupplier: [
          { required: true, message: '请选择供应商', trigger: 'blur' }
        ],
        filePath: [
          { required: true, message: '请上传模板', trigger: 'blur' }
        ]
      },
      currentProduct: null
    }
  },
  watch: {
    productData: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getList()
    this.getListSteelMill()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    // 获取供应商全部数据
    getListSteelMill() {
      listSteelMill().then(res => {
        console.log('res======供应商', res)
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsSteelMill = res.rows
        }
      })
    },
    // 搜索功能
    getList() {
      // 这里可以添加搜索逻辑
      listShippingTemplate(this.searchForm).then(res => {
        console.log('res :>> ', res)
        if (res.code === 200) {
          this.productData = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable')
        }
      })
      console.log('搜索条件:', this.searchForm)
      // 实际应用中，这里应该调用API获取数据
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        templateName: '',
        templateType: ''
      }
      this.getList()
    },
    // 新增一个获取当前时间字符串的方法
    getCurrentTime() {
      const now = new Date()
      const year = now.getFullYear()
      const month = String(now.getMonth() + 1).padStart(2, '0') // 月份补零
      const day = String(now.getDate()).padStart(2, '0') // 日期补零
      return `${year}-${month}-${day}` // 格式化为 yyyy-MM-dd
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = val
      this.getList()
    },
    // 新增模板
    handleAdd() {
      this.dialogTitle = '新增模板'
      this.$refs.formRef && this.$refs.formRef.resetFields()
      this.formData = {
        templateName: '',
        category: 2,
        templateType: 2,
        exclusiveSupplier: '',
        filePath: ''
        // createdBy: '',
        // createdTime: this.getCurrentTime()
      }
      this.currentProduct = null
      this.dialogVisible = true
      this.isTypeDisabled = false
    },
    // 编辑模板
    handleEdit(row) {
      console.log('编辑 :>> ', row)
      this.dialogTitle = '编辑模板'
      this.isTypeDisabled = row.templateType === 2
      this.formData = { ...row }
      this.currentProduct = row
      this.dialogVisible = true
    },
    // 预览模板
    handlePreview(row) {
      console.log(row, '======row')
      const filePath = row.filePath
      if (!filePath) {
        this.$message.warning('该模板没有文件路径')
        return
      }
      previewFileWithKKFileView(filePath)
    },

    // 下载模板
    handleDownload(row) {
      const a = document.createElement('a')
      a.href = row.filePath
      a.download = row.templateName
      a.style.display = 'none'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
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
        this.$message.warning('请先勾选需要删除的数据！')
        return
      }

      const confirmMsg = isBatch ? `确定要删除选中的 ${count} 条模板吗？` : '确定要删除该产品吗？';

      this.$confirm(confirmMsg, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        delShippingTemplate(ids).then(res => {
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
    handleUpload() {
      this.$message.info('上传功能待实现')
    },
    // 提交表单
    submitForm() {
      const params = {
        ...this.formData
        // templateName: this.formData.templateName,
        // category: this.formData.category,
        // templateType: this.formData.templateType,
        // exclusiveSupplier: this.formData.exclusiveSupplier
        // createdBy: this.formData.createdBy,
        // createdTime: this.formData.createdTime
      }
      console.log('params', params)
      this.$refs.formRef.validate((valid) => {
        if (valid) {
          if (this.currentProduct) {
            // 编辑模式
            params.id = this.currentProduct.id
            updateShippingTemplate(params).then(res => {
              if (res.code === 200) {
                this.$message.success('编辑成功')
                this.getList()
              }
            })
          } else {
            // 新增模式
            addShippingTemplate(params).then(res => {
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

.form-input-all {
  width: 565px;
}

.product-info-container {
  padding: 20px;
  background-color: #fff;
}

.search-section {
  padding: 15px;
  border-radius: 4px;
}

.action-section {
  margin-bottom: 20px;
}

.el-button {
  margin-right: 10px;
}

.upload-button {
  width: 100px;
}
</style>
