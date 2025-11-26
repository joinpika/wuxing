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
        <el-form-item label="品种：">
          <el-input v-model="searchForm.productType" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="材质：">
          <el-input v-model="searchForm.material" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="规格：">
          <el-input v-model="searchForm.specification" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="钢厂：">
          <el-select v-model="searchForm.steelMillId" placeholder="请选择" class="form-input">
            <el-option
              v-for="item in steelMillOptions"
              :key="item.id"
              :label="item.supplierName"
              :value="item.id
              "
            />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" @click="getList">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function btn-group">
      <el-button type="primary" class="form-btn" @click="handleAdd">新增</el-button>
      <el-button type="primary" class="form-btn" style="margin-right: 15px;" icon="el-icon-download" @click="handleExport">导出</el-button>
      <el-upload
        v-loading="uploadLoading"
        action="none"
        :before-upload="beforeUpload"
        :auto-upload="true"
        :show-file-list="false"
        :http-request="upLoadExcel"
        class="inline-block"
        :file-list="fileList"
        :headers="headersObj"
        accept=".xlsx,.xls"
      >
        <el-button class="form-btn" icon="el-icon-upload" type="primary">导入</el-button>
      </el-upload>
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
      <el-form ref="formRef" :model="formData" :inline="true" label-width="100px" :rules="formRules">
        <el-row>
          <el-col :span="12">
            <el-form-item label="产品编码：" prop="productCode">
              <el-input v-model="formData.productCode" disabled placeholder="请输入产品编码" class="form-input" />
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
              <el-input v-model="formData.length" placeholder="请输入米数" type="number" class="form-input" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="钢厂：" prop="steelMillId">
              <el-select v-model="formData.steelMillId" placeholder="请选择钢厂" class="form-input">
                <el-option
                  v-for="item in steelMillOptions"
                  :key="item.id"
                  :label="item.supplierName"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="件重(吨/件)" prop="pieceWeight">
              <el-input v-model="formData.pieceWeight" placeholder="请输入件重" type="number" class="form-input" />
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
import { upload } from '@/api/bus/index.js'
import VueJsonExcel from 'vue-json-excel'
import { getToken } from '@/utils/auth'

export default {
  components: {
    VueJsonExcel
  },
  data() {
    return {
      labelWidth: '100px',
      searchForm: {
        productType: '', // 品种
        material: '', // 材质
        specification: '', // 规格
        steelMillId: '', // 钢厂
        pageSize: 10,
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
        productType: '', // 品种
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
        productType: [
          { required: true, message: '请输入品种', trigger: 'blur' }
        ],
        material: [
          { required: true, message: '请输入材质', trigger: 'blur' }
        ],
        specification: [
          { required: true, message: '请输入规格', trigger: 'blur' }
        ],
        length: [
          { required: true, message: '请输入米数', trigger: 'blur' }
        ],
        steelMillId: [
          { required: true, message: '请选择钢厂', trigger: 'change' }
        ],
        pieceWeight: [
          { required: true, message: '请输入件重', trigger: 'blur' }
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
        '品种': 'productType',
        '米数': 'length',
        '钢厂': 'steelMillId',
        '件重(吨/件)': 'pieceWeight'
      }

    }
  },
  created() {
    this.getList()
    this.getSteel()
  },
  methods: {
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
      listProduct(this.searchForm).then(res => {
        if (res.code === 200) {
          console.log('res.rows :>> ', res.rows)
          this.productData = res.rows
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
        steelMillId: '', // 钢厂
        pageSize: 10, // 每页条数
        pageNum: 1 // 当前页码
      }
      this.getList()
    },
    beforeUpload(file) {
      console.log('🔍 开始文件上传前验证...')
      console.log('📁 验证文件信息:', {
        name: file.name,
        size: file.size,
        type: file.type
      })

      const that = this
      this.$nextTick(function() {
        that.uploadLoading = true
        console.log('⏳ 显示加载状态')
      })

      // 文件大小验证（10MB限制）
      if (file.size >= 10971520) {
        console.log('❌ 文件大小超过限制:', file.size, '字节')
        this.$message.warning('文件大小不超过10M')
        this.$nextTick(function() {
          that.uploadLoading = false
        })
        return false
      }

      // 文件类型验证（只允许Excel文件）
      const typeList = ['xls', 'xlsx']
      const fileExtension = file.name.split('.').pop()
      console.log('📄 文件扩展名:', fileExtension)

      if (!typeList.includes(fileExtension)) {
        console.log('❌ 文件类型不支持:', fileExtension)
        this.$message.warning('请检查上传的文件格式')
        this.$nextTick(function() {
          that.uploadLoading = false
        })
        return false
      }

      console.log('✅ 文件验证通过')
      return true
    },
    upLoadExcel(file) {
      const that = this
      const formData = new FormData()
      formData.append('file', file.file)

      console.log('🚀 开始导入流程 ====================')
      console.log('📁 文件信息:', {
        name: file.file.name,
        size: file.file.size,
        type: file.file.type
      })

      if (file.file) {
        console.log('✅ 文件验证通过，开始上传...')

        const uploadPromise = upload(formData)
        const timeoutPromise = new Promise(
          (_, reject) => setTimeout(() => reject(new Error('请求超时')), 180000)
        )

        Promise.race([uploadPromise, timeoutPromise])
          .then((res) => {
            console.log('📨 服务器响应:', res)

            if (res !== undefined) {
              console.log('✅ 导入API调用成功，状态码:', res.code)
              console.log('📊 响应数据结构:', {
                code: res.code,
                data: res.data,
                message: res.message
              })

              if (res.code === 200) {
                console.log('🔄 开始刷新列表...')
                this.getList()
                this.$message.success('导入数据成功！')

                // 导入成功后将返回的数据导出到Excel
                if (res.data && Array.isArray(res.data)) {
                  console.log('📈 准备导出结果数据，数据条数:', res.data.length)
                  console.log('📋 导出数据样例:', res.data.slice(0, 2)) // 只打印前2条避免过多日志

                  this.exportData = res.data
                  this.showExcelExport = true

                  this.$nextTick(() => {
                    console.log('🔄 Vue更新完成，准备触发导出...')
                    // 触发导出按钮的点击事件
                    if (this.$refs.excelExport) {
                      console.log('✅ 找到导出组件引用，开始导出')
                      this.$refs.excelExport.$el.click()
                    } else {
                      console.log('❌ 未找到导出组件引用，$refs:', this.$refs)
                    }
                    // 重置导出状态
                    setTimeout(() => {
                      console.log('🔄 重置导出状态')
                      this.showExcelExport = false
                      this.exportData = []
                    }, 1000)
                  })
                } else {
                  console.log('⚠️ 响应数据格式不符合预期，res.data:', res.data)
                }

                that.$nextTick(function() {
                  that.uploadLoading = false
                  console.log('✅ 导入流程完成')
                })
              } else {
                console.log('❌ 导入API返回非200状态码:', res.code)
                console.log('📝 错误信息:', res.message || '无错误信息')
                that.$nextTick(function() {
                  that.uploadLoading = false
                })
              }
            } else {
              console.log('❌ 响应结果为undefined')
              that.$nextTick(function() {
                that.uploadLoading = false
              })
            }
          })
          .catch((error) => {
            console.log('❌ 导入过程发生错误:')
            console.error('错误详情:', error)
            console.log('错误类型:', error.constructor.name)
            console.log('错误消息:', error.message)
            console.log('错误堆栈:', error.stack)

            that.$nextTick(function() {
              that.uploadLoading = false
            })

            if (error.message === '请求超时') {
              console.log('⏰ 请求超时错误')
              this.$message.error('导入数据超时，请稍后重试。')
            } else if (error.response) {
              // 服务器响应错误
              console.log('🌐 服务器错误响应:', {
                status: error.response.status,
                statusText: error.response.statusText,
                data: error.response.data
              })
              this.$message.error(`服务器错误: ${error.response.status} ${error.response.statusText}`)
            } else if (error.request) {
              // 网络错误
              console.log('📡 网络错误，请求未发出')
              this.$message.error('网络错误，请检查网络连接')
            } else {
              console.log('⚡ 其他错误')
              this.$message.error('导入失败: ' + error.message)
            }
          })
      } else {
        console.log('❌ 文件对象为空')
        this.$message.error('导入失败：文件为空')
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
      }, `info_${new Date().getTime()}.xlsx`)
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
