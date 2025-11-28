<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" label-width="100px" class="demo-form-inline">
        <el-form-item label="物流公司" prop="logisticsCompanyId">
          <el-select v-model="searchForm.logisticsCompanyId" placeholder="请选择物流公司">
            <el-option
              v-for="item in optionsCompany"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="钢厂：">
          <el-select v-model="searchForm.steelMillId" placeholder="请选择">
            <el-option
              v-for="item in optionsSteelMill"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="区域：">
          <el-select v-model="searchForm.receiveRegion" placeholder="请选择">
            <el-option
              v-for="item in receiveRegionList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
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
    <div class="form-function" style="display: flex;">
      <el-button type="primary" @click="handleAdd">新增</el-button>
      <el-button type="primary" style="margin-right: 18px;" icon="el-icon-download" @click="handleExport">导出</el-button>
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
        <el-button type="primary" class="form-btn" icon="el-icon-upload">
          导入
        </el-button>
      </el-upload>
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">

      <el-table :data="productData" style="width: 100%">
        <el-table-column prop="logisticsCompanyName" label="物流公司" align="center" />
        <el-table-column prop="steelMillName" label="钢厂" align="center" />
        <el-table-column prop="receiveRegion" label="收货区域" align="center" />
        <el-table-column prop="shippingFee" label="运费价格" align="center" />
        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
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
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="40%" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" label-width="100px" :rules="formRules">
        <el-row>
          <el-col :span="12">
            <el-form-item label="物流公司" prop="logisticsCompanyId">
              <el-select v-model="formData.logisticsCompanyId" placeholder="请选择物流公司">
                <el-option
                  v-for="item in optionsCompany"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="钢厂：">
              <el-select v-model="formData.steelMillId" placeholder="请选择">
                <el-option
                  v-for="item in optionsSteelMill"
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
            <el-form-item label="收获区域：">
              <el-select v-model="formData.receiveRegion" placeholder="请选择">
                <el-option
                  v-for="item in receiveRegionList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="运费价格：" prop="addre">
              <el-input v-model="formData.shippingFee" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer" style="text-align: center;">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </div>
    </el-dialog>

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
  </div>
</template>

<script>
import { listWarehouse } from '@/api/bus/warehouse.js'
import { listBusSalesShippingFeeRule, listReceiveRegionList, updateBusSalesShippingFeeRule, addBusSalesShippingFeeRule, importBusSalesShippingFeeRule } from '@/api/bus/busSalesShippingFeeRule.js'
import { listBusLogisticsCompany } from '@/api/bus/busLogisticsCompany.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { getToken } from '@/utils/auth'

export default {
  name: 'ProductBasicInfo',
  data() {
    return {
      receiveRegionList: [],
      searchForm: {
        logisticsCompanyId: '',
        steelMill: '',
        receiveRegion: '',
        pageNum: 1,
        pageSize: 10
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
        logisticsCompanyId: '',
        steelMill: '',
        receiveRegion: '',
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
      ],
      // 导入
      uploadLoading: false,
      fileList: [],
      headersObj: {
        Authorization: 'Bearer ' + getToken()
      },
      // 导出相关配置
      showExcelExport: false,
      exportData: [],
      excelFields: {
        '物流公司': 'logisticsCompanyName',
        '钢厂': 'steelMillName',
        '收货区域': 'receiveRegion',
        '运费价格': 'shippingFee'
      }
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
    // productData: {
    //   handler(val) {
    //     this.total = val.length
    //   },
    //   immediate: true
    // }
  },
  created() {
    this.getList()
    this.getWarehouse()
    this.getDestination()
    this.getLogisticsCompany()
    this.getSteel()
  },
  methods: {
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
      const that = this
      const formData = new FormData()
      formData.append('file', file.file)
      if (file.file) {
        const uploadPromise = importBusSalesShippingFeeRule(formData)
        const timeoutPromise = new Promise(
          (_, reject) => setTimeout(() => reject(new Error('请求超时')), 180000) // 180000 毫秒 = 3 分钟
        )
        Promise.race([uploadPromise, timeoutPromise])
          .then((res) => {
            if (res !== undefined) {
              this.getList()
              this.$message.success('导入数据成功！')

              // 导入成功后将返回的数据导出到Excel
              if (res.data && Array.isArray(res.data)) {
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
    // 获取物流公司
    getLogisticsCompany() {
      listBusLogisticsCompany().then(res => {
        console.log('物流公司接口', res)
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsCompany = res.rows.map(item => ({
            label: item.companyName,
            value: item.id
          }))
        }
      })
    },
    // 获取收获区域查询条件
    getDestination() {
      listReceiveRegionList().then(res => {
        console.log('收获区域 :>> ', res)
        if (res.code === 200) {
          this.receiveRegionList = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },

    // 搜索功能
    getList() {
      // 这里可以添加搜索逻辑
      listBusSalesShippingFeeRule(this.searchForm).then(res => {
        console.log('res :>> ', res)
        if (res.code === 200) {
          this.productData = res.rows
          this.total = res.total
        }
      })
    },
    // 获取钢厂全部数据
    getSteel() {
      listSteelMill().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsSteelMill = res.rows.map(item => ({
            label: item.supplierName,
            value: item.id
          }))
        }
      })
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
        logisticsCompanyId: '',
        steelMill: '',
        receiveRegion: '',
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
      this.getList()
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
          logisticsCompanyId: this.formData.logisticsCompanyId,
          steelMillId: this.formData.steelMillId,
          receiveRegion: this.formData.receiveRegion,
          shippingFee: this.formData.shippingFee
        }
        if (valid) {
          if (this.currentProduct) {
            // 编辑模式
            params.id = this.currentProduct.id
            // 编辑模式
            updateBusSalesShippingFeeRule(params).then(res => {
              if (res.code === 200) {
                this.$message.success('编辑成功')
                this.getList()
              }
            })
          } else {
            // 新增模式
            addBusSalesShippingFeeRule(params).then(res => {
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
