<template>
  <div class="container">
    <!-- 用于Excel导出的组件，默认隐藏 -->
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="exportData"
      :fields="excelFields"
      :filename="'import_result_' + new Date().getTime()"
      worksheet="导入结果"
      class="hidden"
    />
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWidth">
        <el-form-item label="供应商名称：">
          <el-select
            v-model="searchForm.steelMillId"
            filterable
            clearable
            placeholder="请选择"
            class="form-input"
            @keyup.enter.native="getList"
          >
            <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="本方公司：" prop="deptId" style="margin-bottom: 10px">
          <el-select
            v-model="searchForm.deptId"
            placeholder="请选择本方公司"
            filterable
            clearable
            class="form-input"
          >
            <el-option
              v-for="item in deptOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="入库日期:">
          <el-date-picker
            v-model="dateRange"
            class="form-input"
            value-format="yyyy-MM-dd"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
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
      <!-- <el-button
        class="form-btn"
        type="primary"
        mini
        plain
        style="margin-right: 18px;"
        icon="el-icon-download"
        @click="handleExport"
      >导出</el-button> -->
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table :data="productData" style="width: 100%;" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600">
        <el-table-column prop="productCode" label="合同编号" align="center" width="150" :show-overflow-tooltip="true" />
        <el-table-column prop="material" label="供应商名称" align="center" width="150" :show-overflow-tooltip="true" />
        <el-table-column prop="specification" label="本方公司" align="center" width="150" :show-overflow-tooltip="true" />
        <el-table-column prop="length" label="是否框架合同" align="center">
          <template slot-scope="scope">
            {{ scope.row.isFrameworkContract === 1 ? '是' : '否' }}
          </template>
        </el-table-column>
        <el-table-column prop="length" label="是否有效" align="center">
          <template slot-scope="scope">
            {{ scope.row.isValid === 1 ? '是' : '否' }}
          </template>
        </el-table-column>
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column prop="createTime" label="创建时间" align="center" width="180" />
        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button size="small" type="text" @click="handleView(scope.row)">查看</el-button>
            <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
            <!-- <el-button
              size="small"
              type="text"
              style="color: #f56c6c;"
              @click="handleDelete(scope.row)"
            >删除</el-button> -->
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
      <el-form ref="formRef" :model="formData" :inline="true" label-width="100px" :rules="formRules">
        <el-row>
          <el-col :span="12">
            <el-form-item label="产品编码：" prop="productCode">
              <el-input v-model="formData.productCode" disabled placeholder="请输入产品编码" class="form-input" />
            </el-form-item>
          </el-col>
          <!-- <el-col :span="12">
            <el-form-item label="品种：" prop="productType">
              <el-input v-model="formData.productType" placeholder="请输入品种" class="form-input" />
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="材质：" prop="material">
              <el-select v-model="formData.material" placeholder="请选择" filterable clearable class="form-input" @keyup.enter.native="submitForm">
                <el-option
                  v-for="dict in dict.type.bus_product_material"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="规格：" prop="specification">
              <el-input v-model="formData.specification" placeholder="请输入规格" class="form-input" @keyup.enter.native="submitForm" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="米数：" prop="length">
              <el-input v-model="formData.length" placeholder="请输入米数" class="form-input" @keyup.enter.native="submitForm" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="钢厂：" prop="steelMillId">
              <el-select v-model="formData.steelMillId" filterable clearable placeholder="请选择钢厂" class="form-input" @keyup.enter.native="submitForm">
                <el-option
                  v-for="item in steelMillOptions"
                  :key="item.id"
                  :label="item.supplierName"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="件重(吨/件)" prop="pieceWeight">
              <el-input v-model="formData.pieceWeight" placeholder="请输入件重" class="form-input" @keyup.enter.native="submitForm" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </div>
    </el-dialog>

    <!-- 用于Excel导出的组件，默认隐藏 -->
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="exportData"
      :fields="excelFields"
      :name="'导入结果_' + new Date().getTime() + '.xlsx'"
      worksheet="导入结果"
      class="hidden"
    />
  </div>
  </div></template>

<script>
import { listProduct, addProduct, updateProduct, delProduct, importProduct } from '@/api/bus/product.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import VueJsonExcel from 'vue-json-excel'
import { getToken } from '@/utils/auth'
import { listOurCompanyAll } from '@/api/bus/index.js'

export default {
  dicts: ['bus_product_material'],
  components: {
    VueJsonExcel
  },
  data() {
    return {
      // 日期范围
      dateRange: [],
      // 本方公司选项
      deptOptions: [],
      labelWidth: '120px',
      searchForm: {
        deptId: '',
        steelMillId: '', // 钢厂
        pageSize: 100,
        pageNum: 1
      },
      total: 0,
      productData: [],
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
        '产品编码': 'productCode',
        // '品种': 'productType',
        '米数': 'length',
        '件重(吨/件)': 'pieceWeight',
        '钢厂': 'steelMillName',
        '导入结果': 'importMsg'
      }

    }
  },
  created() {
    this.getList()
    this.getSteel()
    this.getDeptOptions()
  },
  methods: {
    /** 获取本方公司选项 */
    getDeptOptions() {
      listOurCompanyAll()
        .then((response) => {
          this.deptOptions = response.data.map((item) => ({
            label: item.deptName,
            value: item.deptId
          }))
        })
        .catch((error) => {
          console.error('获取本方公司列表失败:', error)
          // 备用模拟数据
          this.deptOptions = [
            { label: '本公司A', value: '1' },
            { label: '本公司B', value: '2' },
            { label: '本公司C', value: '3' }
          ]
        })
    },

    // 获取新增流水号
    getSerialNo() {
      this.formData.productCode = 'CP' + this.generateRandomString5()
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
      // listProduct(this.searchForm).then(res => {
      //   if (res.code === 200) {productData
      //     console.log('res.rows :>> ', res.rows)
      //     this.productData = res.rows
      //     this.total = res.total
      //   }
      // })
    },
    handleImportTemplate() {
      this.download('bus/product/importTemplate', {
      }, `产品导入模板_${new Date().getTime()}.xlsx`)
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        deptId: '',
        steelMillId: '', // 钢厂
        pageSize: 100,
        pageNum: 1
      }
      this.getList()
    },
    beforeUpload(file) {
      const that = this
      this.$nextTick(function() {
        that.uploadLoading = true
      })

      if (file.size >= 10971520) {
        this.$message.warning('文件大小不超过10M')
        this.$nextTick(function() {
          that.uploadLoading = false
        })
        return false
      }
      const typeList = ['xls', 'xlsx']

      if (!typeList.includes(file.name.split('.').pop())) {
        this.$message.warning('请检查上传的文件格式')
        this.$nextTick(function() {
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

              that.$nextTick(function() {
                that.uploadLoading = false
              })
            }
          })
          .catch((error) => {
            that.$nextTick(function() {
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
      this.getSerialNo()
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
      // this.dialogVisible = true
    },
    // 编辑产品
    handleEdit(row) {
      console.log('row :>> ', row)
      this.dialogTitle = '编辑产品'
      this.formData = { ...row }
      this.currentProduct = row
      this.dialogVisible = true
    },
    // 删除产品
    handleDelete(row) {
      this.$confirm('确定要删除该产品吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        delProduct(row.id).then(res => {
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
    handleExport() {
      this.download('bus/product/export', {
        ...this.searchForm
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
    }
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
