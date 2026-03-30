<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" label-width="100px" class="demo-form-inline">
        <!-- <el-form-item label="物流公司：" prop="logisticsCompanyId">
          <el-select v-model="searchForm.logisticsCompanyId" filterable clearable class="form-input"
            placeholder="请选择物流公司">
            <el-option v-for="item in optionsCompany" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item> -->
        <!-- <el-form-item label="钢厂：">
          <el-select v-model="searchForm.steelMillId" class="form-input" filterable clearable placeholder="请选择">
            <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item> -->

        <!-- <el-form-item label="区域：">
          <el-select v-model="searchForm.receiveRegion" class="form-input" filterable clearable placeholder="请选择">
            <el-option v-for="item in receiveRegionList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item> -->
        <el-form-item label="仓库:" prop="warehouseId">
          <el-select v-model="searchForm.warehouseId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in optionsWarehouse" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="收货区域：">
          <el-select v-model="searchForm.receiveRegion" placeholder="请选择" filterable clearable class="form-input">
            <el-option v-for="dict in dict.type.bus_receive_region" :key="dict.value" :label="dict.label"
              :value="dict.value" />
          </el-select>
        </el-form-item>

        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function" style="display: flex;">
      <el-button type="primary" class="form-btn" mini plain icon="el-icon-plus" @click="handleAdd">新增</el-button>
      <el-button type="primary" style="margin-right: 18px;" class="form-btn" plain mini icon="el-icon-download"
        @click="handleExport">导出</el-button>
      <el-upload v-loading="uploadLoading" action="none" :before-upload="beforeUpload" :auto-upload="true"
        :show-file-list="false" :http-request="upLoadExcel" class="inline-block" :file-list="fileList"
        :headers="headersObj" accept=".xlsx,.xls">
        <el-button type="primary" class="form-btn" plain mini icon="el-icon-upload">
          导入
        </el-button>
      </el-upload>
      <el-button type="warning" icon="el-icon-download" plain mini @click="handleImportTemplate">导入模板</el-button>
      <el-button
        type="danger"
        plain
        icon="el-icon-delete"
        mini
        :disabled="multiple"
        @click="handleDelete"
      >批量删除</el-button>

    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table ref="mainTable" :data="productData" border :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" align="center" />
        <!-- <el-table-column prop="logisticsCompanyName" label="物流公司" align="center" fixed/> -->
        <el-table-column prop="warehouseName" label="仓库" align="center" fixed
          :show-overflow-tooltip="true" />
        <!-- <el-table-column prop="steelMillName" label="钢厂" align="center" fixed/> -->
        <el-table-column prop="receiveRegion" label="收货区域" align="center" fixed />
        <el-table-column prop="shippingFee" label="运费价格" align="center" />
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column prop="createTime" label="创建时间" align="center" />
        <el-table-column label="操作" width="120" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="text" style="color: #f56c6c;" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="text-right mt-10">
        <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
          :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum" @size-change="handleSizeChange"
          @current-change="handleCurrentChange" />
      </div>
    </div>

    <!-- 编辑/新增对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="30%" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" label-width="100px" :rules="formRules" style="padding: 0 20px 0 20px">
        <!-- <el-form-item label="物流公司" prop="logisticsCompanyId">
          <el-select v-model="formData.logisticsCompanyId" class="dialog-width" placeholder="请选择">
            <el-option v-for="item in optionsCompany" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item> -->
        <!-- <el-form-item label="物流公司" prop="logisticsCompanyName">
          <el-input v-model="formData.logisticsCompanyName" placeholder="请输入" />
        </el-form-item> -->
        <el-form-item label="仓库" prop="warehouseId">
          <el-select v-model="formData.warehouseId" filterable clearable placeholder="请选择" class="dialog-width">
            <el-option v-for="item in optionsWarehouse" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="钢厂：" prop="steelMillId">
          <el-select v-model="formData.steelMillId" filterable clearable class="dialog-width" placeholder="请选择">
            <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item> -->
        <!-- <el-form-item label="收货区域：" prop="receiveRegion">
          <el-select v-model="formData.receiveRegion" class="dialog-width" placeholder="请选择">
            <el-option v-for="item in receiveRegionList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item> -->
        <el-form-item label="收货区域：" prop="settlementRoute">
          <el-select v-model="formData.settlementRoute" placeholder="请选择" clearable filterable class="dialog-width">
            <el-option v-for="dict in dict.type.bus_receive_region" :key="dict.value" :label="dict.label"
              :value="dict.value" />
          </el-select>
          <!-- <el-cascader
            :key="cascaderKey"
            ref="cascader"
            v-model="areaData"
            :options="options"
            style="width: 100%"
            filterable
            clearable
            :props="{ multiple: false, checkStrictly: true }"
            :show-all-levels="true"
            placeholder="请选择省市区"
            @change="handleChange($event)"
          /> -->
        </el-form-item>
        <el-form-item label="运费价格：" prop="shippingFee">
          <el-input v-model="formData.shippingFee" class="dialog-width" placeholder="请输入" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer" style="text-align: center;">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="submitForm" v-preventReClick>确定</el-button>
      </div>
    </el-dialog>

    <!-- 用于Excel导出的组件，默认隐藏 -->
    <vue-json-excel v-if="showExcelExport" ref="excelExport" :data="exportData" :fields="excelFields"
      :name="'import_result_' + new Date().getTime() + '.xlsx'" worksheet="导入结果" class="hidden" />
  </div>
</template>

<script>
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { listBusSalesShippingFeeRule, listReceiveRegionList, updateBusSalesShippingFeeRule, addBusSalesShippingFeeRule, importBusSalesShippingFeeRule, delBusSalesShippingFeeRule } from '@/api/bus/busSalesShippingFeeRule.js'
import { listBusLogisticsCompany } from '@/api/bus/busLogisticsCompany.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { getToken } from '@/utils/auth'
import { regionData } from 'element-china-area-data'
import VueJsonExcel from 'vue-json-excel'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'



export default {
  name: 'ShippingRules',
  components: {
    VueJsonExcel
  },
  dicts: ['bus_receive_region'],
  mixins: [useColumnAutoWidth],
  data() {
    return {
      options: regionData,
      areaData: [], // 地区数据
      areaData2: [], // 地区数据
      receiveRegionList: [],
      searchForm: {
        logisticsCompanyId: '',
        steelMill: '',
        receiveRegion: '',
        pageNum: 1,
        pageSize: 100
      },
      optionsCompany: [],
      optionsSteelMill: [],
      optionsWarehouse: [],
      productData: [],
      dialogVisible: false,
      dialogTitle: '新增客户',
      formData: {
        settlementRoute: '', // 运费结算路线
        logisticsCompanyName: '',
        warehouseId: '',
        warehouseName: '',
        logisticsCompanyId: '',
        steelMillId: '',
        steelMill: '',
        receiveRegion: '',
        shippingFee: ''
      },
      formRules: {
        logisticsCompanyId: [{ required: true, message: '请选择物流公司', trigger: 'change' }],
        // steelMillId: [{ required: true, message: '请选择钢厂', trigger: 'change' }],
        settlementRoute: [{ required: true, message: '请选择收货区域', trigger: 'change' }],
        receiveRegion: [{ required: true, message: '请选择收货区域', trigger: 'change' }],
        shippingFee: [
          { required: true, message: '请输入运费价格', trigger: 'blur' },
          { pattern: /^\d+(\.\d{1,2})?$/, message: '运费价格最多保留两位小数', trigger: 'blur' },
        ],
        warehouseName: [{ required: true, message: '请选择仓库', trigger: 'change' }]
      },
      currentProduct: null,
      currentPage: 1,
      pageSize: 100,
      total: 0,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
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
        // '钢厂': 'steelMillName',
        // '物流公司': 'logisticsCompanyName',
        '仓库': 'warehouseName',
        '收货区域': 'receiveRegion',
        '运费价格': 'shippingFee',
        '导入结果': 'importMsg'
      },
      // 省、市、区 文字 → code 的映射
      provinceMap: {},
      cityMap: {},
      areaMap: {},
      cascaderKey: 0,
      cascaderKey2: 0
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
    productData: {
      handler() {
        this.autoFitColumns('mainTable',this.productData)
      },
      deep: true
    }
  },
  created() {
    this.getList()
    this.getWarehouse()
    this.getDestination()
    this.getLogisticsCompany()
    this.getSteel()
  },
  mounted() {
    this.autoFitColumns('mainTable',this.productData)
  },
  methods: {
    // 根据 element-china-area-data 生成 文字→code 映射
    pathToCodes(pathStr) {
      if (!pathStr) return []
      const names = pathStr.split(',').map(s => s.trim())
      const codes = []

      // 1. 省
      const pv = regionData.find(n => n.label === names[0])
      if (!pv) return []
      codes.push(pv.value)

      // 2. 市
      const cv = pv.children?.find(n => n.label === names[1])
      if (!cv) return codes
      codes.push(cv.value)

      // 3. 区
      const av = cv.children?.find(n => n.label === names[2])
      if (!av) return codes
      codes.push(av.value)

      return codes
    },
    handleChange(data) {
      this.$nextTick(() => {
        this.formData.settlementRoute = this.$refs['cascader'].getCheckedNodes()[0].pathLabels.join('')
        // this.searchFormData.destinationFullAddress = this.searchForm.settlementRoute
        // this.getList()
      })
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
              if (res.data && Array.isArray(res.data)) {
                this.$message.error(res.msg || '导入数据失败')
                this.exportData = res.data
                this.showExcelExport = true
                this.$nextTick(() => {
                  if (this.$refs.excelExport) {
                    this.$refs.excelExport.$el.click()
                  }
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
      console.log('first :>> ', this.searchForm)
      // 这里可以添加搜索逻辑
      listBusSalesShippingFeeRule(this.searchForm).then(res => {
        if (res.code === 200) {
          this.productData = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable',this.productData)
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
      listWarehouseAll({ warehouseType: 1, categoryType: 1 }).then(res => {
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
        warehouseId: '',
        logisticsCompanyId: '',
        steelMill: '',
        receiveRegion: '',
        pageSize: 100, // 每页条数
        pageNum: 1 // 当前页码
      }
      this.areaData2 = []
      this.getList()
    },
    // 新增客户
    handleAdd() {
      this.dialogTitle = '新增物流发货运费规则'
      this.$refs.formRef && this.$refs.formRef.resetFields()
      this.formData = {
        settlementRoute: '', // 运费结算路线
        logisticsCompanyName: '',
        warehouseName: '',
        logisticsCompanyId: '',
        steelMillId: '',
        steelMill: '',
        receiveRegion: '',
        shippingFee: ''
      }
      this.areaData = []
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
      this.formData = {
        ...row,
        settlementRoute: row.receiveRegion
      }
      this.currentProduct = row
      this.dialogVisible = true

      // 关键：清空 → 重建 → 赋值
      // this.areaData = []
      // this.cascaderKey += 1 // 强制重建
      // this.$nextTick(() => {
      //   const codes = this.pathToCodes(row.receiveRegion)
      //   this.areaData = codes
      //   console.log('【验证】路径:', row.receiveRegion, '反解 codes:', codes)
      //   console.log('【验证】级联显示文字:', this.$refs.cascader?.inputValue)
      // })
    },
    handlePreview(row) {
      this.$message.info('预览功能待实现')
    },
    handleDownload(row) {
      this.$message.info('下载模板功能待实现')
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    // 删除产品
    handleDelete(row) {
      const ids = row.id || this.ids
      this.$confirm('是否确认删除所选数据项？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        return delBusSalesShippingFeeRule(ids)
      }).then(() => {
        this.getList()
        this.$message.success('删除成功')
      }).catch(() => {})
    },
    // 标记功能
    handleExport() {
      this.download('bus/busSalesShippingFeeRule/export', {
        ...this.searchForm
      }, `销售发货运费规则_${new Date().getTime()}.xlsx`)
    },
    // 导入功能
    handleImport() {
      this.$message.info('导入功能待实现')
    },
    handleImportTemplate() {
      this.download('bus/busSalesShippingFeeRule/importTemplate', {
      }, `销售发货运费规则导入模板_${new Date().getTime()}.xlsx`)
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
      this.$refs["formRef"].validate(valid => {
        if (valid) {
          const params = {
            logisticsCompanyName: this.formData.logisticsCompanyName,
            warehouseName: this.formData.warehouseName,
            // logisticsCompanyId: this.formData.logisticsCompanyId,
            // destinationFullAddress: this.formData.settlementRoute,
            warehouseId: this.formData.warehouseId,
            steelMillId: this.formData.steelMillId,
            receiveRegion: this.formData.settlementRoute,
            shippingFee: this.formData.shippingFee
          }
          if (this.currentProduct) {
            // 编辑模式
            params.id = this.currentProduct.id
            // 编辑模式
            updateBusSalesShippingFeeRule(params).then(res => {
              if (res.code === 200) {
                this.$message.success('编辑成功')
                const id = this.currentProduct.id
                const idx = this.productData.findIndex(i => i.id === id)
                if (idx !== -1) {
                  const wh = this.optionsWarehouse.find(w => w.value === this.formData.warehouseId)
                  const warehouseName = wh ? wh.label : (this.currentProduct.warehouseName || '')
                  const updatedRow = {
                    ...this.currentProduct,
                    warehouseId: this.formData.warehouseId,
                    warehouseName,
                    receiveRegion: this.formData.settlementRoute,
                    shippingFee: this.formData.shippingFee
                  }
                  this.$set(this.productData, idx, updatedRow) 
                }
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
    }
  }
}
</script>

<style scoped>
.form-input {
  width: 220px;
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
