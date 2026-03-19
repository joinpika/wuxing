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
            v-model="searchForm.supplierId"
            filterable
            clearable
            placeholder="请选择"
            class="form-input"
            @change="handleSearchSupplierChange"
            @keyup.enter.native="getList"
          >
            <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierFullName" :value="item.id" />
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
         <el-form-item label="合同名称：">
          <el-input
            v-model="searchForm.contractName"
            placeholder="请输入合同名称"
            clearable
            class="form-input"
            @keyup.enter.native="getList"
          />
        </el-form-item>
        <el-form-item label="创建时间:">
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
      <el-table ref="mainTable" :data="tableData" border :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600">
        <el-table-column prop="contractNo" label="合同编号" align="center" />
        <el-table-column prop="supplierName" label="供应商名称" align="center" />
        <el-table-column prop="deptName" label="本方公司" align="center" />
         <el-table-column prop="contractName" label="合同名称" align="center" />
        <el-table-column prop="frameContract" label="是否框架合同" align="center">
          <template slot-scope="scope">
            {{ scope.row.frameContract === 1 ? '是' : '否' }}
          </template>
        </el-table-column>
        <el-table-column prop="effectiveStatus" label="是否有效" align="center">
          <template slot-scope="scope">
            {{ scope.row.effectiveStatus === 1 ? '是' : '否' }}
          </template>
        </el-table-column>
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column prop="createTime" label="创建时间" align="center" />
        <el-table-column label="操作" align="center" fixed="right">
          <template slot-scope="scope">
            <el-button size="small" type="text" @click="handleView(scope.row)" v-hasPermi="['procurement:contract:check']">查看</el-button>
            <el-button size="small" type="text" @click="handleEdit(scope.row)" v-hasPermi="['procurement:contract:edit']">编辑</el-button>
            <el-button
              size="small"
              type="text"
              style="color: #f56c6c;"
              v-hasPermi="['bus:busPurchaseContract:remove']"
              @click="handleDelete(scope.row)"
            >删除</el-button>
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
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="800px" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" label-width="120px" :rules="formRules">
        <el-row>
          <el-col :span="12">
            <el-form-item label="合同编号：" prop="contractNo">
              <el-input v-model="formData.contractNo" placeholder="请输入合同编号" class="form-input" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="供应商：" prop="supplierId">
              <el-select
                v-model="formData.supplierId"
                filterable
                clearable
                placeholder="请选择"
                class="form-input"
                @change="handleSupplierChange"
              >
                <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierFullName" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="合同名称" prop="contractName">
               <el-input v-model="formData.contractName" placeholder="请输入合同名称" class="form-input" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="本方公司：" prop="deptId" style="margin-bottom: 10px">
              <el-select
                v-model="formData.deptId"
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
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="合同开始日期:" prop="effectiveDate">
              <el-date-picker
                v-model="formData.effectiveDate"
                class="form-input"
                value-format="yyyy-MM-dd"
                type="date"
                placeholder="选择日期"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="合同结束日期:" prop="expirationDate">
              <el-date-picker
                v-model="formData.expirationDate"
                class="form-input"
                value-format="yyyy-MM-dd"
                type="date"
                placeholder="选择日期"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
           <el-col :span="12">
            <el-form-item label="是否框架合同：" prop="frameContract">
              <el-radio-group v-model="formData.frameContract" class="form-input" @keyup.enter.native="submitForm">
                <el-radio :label="1">是</el-radio>
                <el-radio :label="0">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="合同附件：" prop="fileName">
              <single-upload v-model="formData.fileName" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="合同简介：" prop="introduction">
              <el-input v-model="formData.introduction" placeholder="请输入合同简介" type="textarea" :rows="3" style="width: 600px" @keyup.enter.native="submitForm" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
         <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" :loading="loading" @click="submitForm">确定</el-button>
      </div>
    </el-dialog>

    <!-- 查看对话框 -->
    <el-dialog :title="viewDialogTitle" :visible.sync="viewDialogVisible" width="800px" :before-close="closeViewDialog">
      <el-form label-width="120px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="合同编号：">
              <span>{{ viewData.contractNo }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="本方公司：">
              <span>{{ viewData.deptName }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="供应商全称：">
              <span>{{ viewData.supplierFullName }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="是否框架合同：">
              <span>{{ viewData.frameContract === 1 ? '是' : '否' }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="合同开始日期:">
              <span>{{ viewData.effectiveDate }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="合同结束日期:">
              <span>{{ viewData.expirationDate }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="合同附件：">
              <a v-if="viewData.fileName" :href="viewData.fileName" target="_blank" download style="color: #409EFF; text-decoration: underline;">{{ viewData.contractName }}</a>
              <span v-else>无附件</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="合同简介：">
              <span>{{ viewData.introduction }}</span>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="closeViewDialog">关闭</el-button>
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
</template>

<script>
import { importProduct } from '@/api/bus/product.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { listBusPurchaseContract, addBusPurchaseContract, updateBusPurchaseContract, delBusPurchaseContract } from '@/api/bus/busPurchaseContract.js'
import VueJsonExcel from 'vue-json-excel'
import { getToken } from '@/utils/auth'
import { listOurCompanyAll } from '@/api/bus/index.js'
import { listDeptByIds } from '@/api/system/dept.js'
import SingleUpload from '@/components/upload/index.vue'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  name: 'Contract',
  mixins: [useColumnAutoWidth],
  dicts: ['bus_product_material'],
  components: {
    VueJsonExcel,
    SingleUpload
  },
  data() {
    return {
      // 日期范围
      dateRange: [],
      // 本方公司选项
      deptOptions: [],
      labelWidth: '120px',
      searchForm: {
        contractName: '',
        deptId: '',
        supplierId: '',
        pageSize: 100,
        pageNum: 1
      },
      total: 0,
      tableData: [],
      // 钢厂
      steelMillOptions: [],
      dialogVisible: false,
      loading: false,
      dialogTitle: '新增产品',
      formData: {
        contractNo: '',
        deptId: '',
        effectiveDate: null,
        expirationDate: '',
        frameContract: 1,
        introduction: '',
        fileName: '',
        supplierId: ''
      },
      formRules: {
        contractNo: [
          { required: true, message: '请输入合同编号', trigger: 'blur' }
        ],
        contractName: [
          { required: true, message: '请输入合同名称', trigger: 'blur' }
        ],
        deptId: [
          { required: true, message: '请选择本方公司', trigger: 'change' }
        ],
        supplierId: [
          { required: true, message: '请选择供应商', trigger: 'change' }
        ],
        frameContract: [
          { required: true, message: '请选择是否框架合同', trigger: 'change' }
        ],
        effectiveDate: [
          { required: true, message: '请选择合同开始日期', trigger: 'change' }
        ],
        expirationDate: [
          { required: true, message: '请选择合同结束日期', trigger: 'change' }
        ],
        fileName: [
          { required: true, message: '请上传合同附件', trigger: 'change' }
        ]
      },
      currentProduct: null,
      uploadLoading: false,
      fileList: [],
      headersObj: {
        Authorization: 'Bearer ' + getToken()
      },
      // 查看对话框相关
      viewDialogVisible: false,
      viewDialogTitle: '查看合同',
      viewData: {},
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
  watch: {
    tableData: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getList()
    this.getSteel()
    this.getDeptOptions()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    handleSupplierChange(value) {
      if (!value) {
        this.formData.deptId = null
        this.getDeptOptions()
        return
      }
      this.formData.deptId = null
      const selectedSupplier = this.steelMillOptions.find(item => item.id === value)
      console.log(selectedSupplier, '=======value')
      if (selectedSupplier && selectedSupplier.companyIds) {
        listDeptByIds(selectedSupplier.companyIds).then(res => {
          if (res.code === 200) {
            this.deptOptions = res.data.map(item => ({
              label: item.deptName,
              value: item.deptId
            }))
          }
        })
      }
    },
    handleSearchSupplierChange(value) {
      if (!value) {
        this.searchForm.deptId = null
        this.getDeptOptions()
        return
      }
      this.searchForm.deptId = null
      const selectedSupplier = this.steelMillOptions.find(item => item.id === value)
      if (selectedSupplier && selectedSupplier.companyIds) {
        listDeptByIds(selectedSupplier.companyIds).then(res => {
          if (res.code === 200) {
            this.deptOptions = res.data.map(item => ({
              label: item.deptName,
              value: item.deptId
            }))
          }
        })
      }
    },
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
      const params = {
        ...this.searchForm,
        startTime: this.dateRange[0],
        endTime: this.dateRange[1]
      }
      listBusPurchaseContract(params).then(res => {
        if (res.code === 200) {
          console.log('res.rows :>> ', res.rows)
          this.tableData = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable')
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
        contractName: '',
        deptId: '',
        supplierId: '',
        pageSize: 100,
        pageNum: 1
      }
      this.dateRange = []
      this.getDeptOptions()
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
      this.dialogTitle = '新增合同'
      this.$nextTick(() => {
        this.$refs.formRef && this.$refs.formRef.clearValidate()
      })
      this.formData = {
        // contractNo: 'CGHT' + this.generateRandomString3(),
        contractNo: '',
        deptId: '',
        effectiveDate: null,
        expirationDate: '',
        frameContract: 1,
        introduction: '',
        fileName: '',
        supplierId: ''
      }
      this.currentProduct = null
      this.dialogVisible = true
    },
    // 编辑产品
    handleEdit(row) {
      console.log('row :>> ', row)
      this.dialogTitle = '编辑合同'
      this.formData = {
        ...row
      }
      this.currentProduct = row
      this.dialogVisible = true
    },
    // 查看合同
    handleView(row) {
      this.viewDialogTitle = '查看合同'
      this.viewData = { ...row }
      this.viewDialogVisible = true
    },
    // 关闭查看对话框
    closeViewDialog() {
      this.viewDialogVisible = false
      this.viewData = {}
    },
    // 删除产品
    handleDelete(row) {
      this.$confirm('确定要删除该合同吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        delBusPurchaseContract(row.id).then(res => {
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
          ...this.formData
        }
        if (valid) {
          this.loading = true
          if (this.currentProduct) {
            params.id = this.currentProduct.id
            // 编辑模式
            updateBusPurchaseContract(params).then(res => {
              if (res.code === 200) {
                this.$message.success('编辑成功')
                this.dialogVisible = false
                this.getList()
              }
            }).finally(() => {
              this.loading = false
            })
          } else {
            // 新增模式
            addBusPurchaseContract(params).then(res => {
              if (res.code === 200) {
                this.$message.success('新增成功')
                this.dialogVisible = false
                this.getList()
              }
            }).finally(() => {
              this.loading = false
            })
          }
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
