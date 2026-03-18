<!-- 物流运费规则 -->
<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWidth">
        <el-form-item label="物流公司：">
          <!-- <el-input
            v-model="searchForm.logisticsCompany"
            class="form-input"
            placeholder="请输入"
            @keyup.enter.native="handleQuery"
          /> -->
          <el-select v-model="searchForm.logisticsCompanyId" filterable clearable class="form-input" placeholder="请选择">
            <el-option v-for="item in optionsCompany" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="钢厂：">
          <el-select v-model="searchForm.steelMillId" filterable clearable class="form-input" placeholder="请选择">
            <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item> -->
        <el-form-item label="仓库：">
          <el-select v-model="searchForm.warehouseId" filterable clearable class="form-input" placeholder="请选择">
            <el-option v-for="item in optionsWarehouse" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="结算运费地址：">
          <el-select
            v-model="searchForm.destinationFullAddress"
            placeholder="请选择"
            filterable
            clearable
            style="width: 100%"
          >
            <el-option
              v-for="dict in dict.type.bus_receive_region"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function" style="display: flex;">
      <el-button type="primary" icon="el-icon-plus" plain mini class="form-btn" @click="handleAdd">新增</el-button>
      <el-button
        type="primary"
        icon="el-icon-download"
        style="margin-right: 18px;"
        plain
        mini
        class="form-btn"
        @click="handleExport"
      >导出</el-button>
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
      <el-table ref="mainTable" border :data="tableData" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column prop="logisticsCompany" label="物流公司" align="center"/>
        <!-- <el-table-column prop="steelMillId" label="钢厂" align="center">
          <template slot-scope="scope">
            {{ getSteelMillLabel(scope.row.steelMillId) }}
          </template>
</el-table-column> -->
        <el-table-column prop="warehouseId" label="仓库" align="center" >
          <template slot-scope="scope">
            {{ getWareHouseLabel(scope.row.warehouseId) }}
          </template>
        </el-table-column>
        <el-table-column
          prop="destinationFullAddress"
          label="结算运费地址（目的地）"
          align="center"
          width="170"
        >
          <template slot-scope="scope">
            {{ scope.row.destinationFullAddress.replace(/,/g, "") }}
          </template>
        </el-table-column>
        <el-table-column prop="freightUnitPrice" type="number" label="结算运费单价（元/吨）" width="170" align="center" />
        <el-table-column prop="remarks" label="备注" align="center" />
        <el-table-column prop="contactPerson" label="联系人" align="center" />
        <el-table-column prop="contactPhone" label="联系方式" align="center" />
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column prop="createTime" label="创建时间" width="180" align="center" />
        <!-- <el-table-column v-if="false" prop="createdBy" label="创建人" align="center" /> -->
        <el-table-column label="操作" width="110" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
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
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="40%" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" label-width="120px" :rules="formRules" style="padding:0 30px">
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="物流公司" prop="logisticsCompanyId">
              <el-select v-model="formData.logisticsCompanyId" filterable clearable style="width: 100%" placeholder="请选择">
                <el-option v-for="item in optionsCompany" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>

          <!-- <el-col :span="24">
            <el-form-item label="钢厂" prop="steelMillId">
              <el-select v-model="formData.steelMillId" filterable clearable placeholder="请选择" style="width: 100%">
                <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col> -->

          <el-col :span="24">
            <el-form-item label="仓库" prop="warehouseId">
              <el-select v-model="formData.warehouseId" filterable clearable placeholder="请选择" style="width: 100%">
                <el-option v-for="item in optionsWarehouse" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="运费结算路线：" prop="settlementRoute">
              <el-select v-model="formData.settlementRoute" placeholder="请选择" filterable clearable style="width: 100%">
                <el-option
                  v-for="dict in dict.type.bus_receive_region"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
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
          </el-col>

          <el-col :span="24">
            <el-form-item label="运费单价" prop="freightUnitPrice">
              <el-input v-model="formData.freightUnitPrice" placeholder="请输入" />
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="备注" prop="remarks">
              <el-input v-model="formData.remarks" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="联系人" prop="contactPerson">
              <el-input v-model="formData.contactPerson" placeholder="请输入联系人" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="联系方式" prop="contactPhone">
              <el-input v-model="formData.contactPhone" placeholder="请输入联系方式" />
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
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="exportData"
      :fields="excelFields"
      :name="'import_result_' + new Date().getTime() + '.xlsx'"
      worksheet="导入结果"
      class="hidden"
    />
  </div>
</template>

<script>
import { listLogisticsFreightRule, addLogisticsFreightRule, updateLogisticsFreightRule, delLogisticsFreightRule, importLogisticsFreightRule } from '@/api/bus/logisticsFreightRule.js'
import { listBusLogisticsCompany } from '@/api/bus/busLogisticsCompany.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { getToken } from '@/utils/auth'
import { regionData } from 'element-china-area-data'
import VueJsonExcel from 'vue-json-excel'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'


export default {
  name:'Logistics',
  components: {
    VueJsonExcel
  },
  dicts: ['bus_receive_region'],
  mixins: [useColumnAutoWidth],
  data() {
    return {
      areaData: [], // 地区数据
      options: regionData,
      labelWidth: '120px',
      searchForm: {
        logisticsCompanyId: '',
        steelMillId: null,
        warehouseId: null,
        destination: '',
        pageNum: 1,
        pageSize: 100
      },
      optionsCompany: [],
      optionsSteelMill: [],
      optionsWarehouse: [],
      optionsDestination: [],
      tableData: [],
      dialogVisible: false,
      dialogTitle: '新增模板',
      formData: {
        settlementRoute: '', // 运费结算路线
        // logisticsCompany: '',
        logisticsCompanyId: '',
        steelMillId: '',
        warehouseId: '',
        destinationFullAddress: '',
        destinationDistrict: '',
        freightUnitPrice: '',
        destinationCity: '',
        remarks: '',
        contactPerson: '',
        contactPhone: ''
        // createdBy: ''
      },
      formRules: {
        logisticsCompanyId: [
          { required: true, message: '请输入物流公司', trigger: 'change' }
        ],
        steelMillId: [
          { required: true, message: '请选择钢厂', trigger: 'change' }
        ],
        warehouseId: [
          { required: true, message: '请选择仓库', trigger: 'change' }
        ],
        settlementRoute: [
          { required: true, message: '请选择运费结算路线', trigger: 'blur' }
        ],
        destinationCity: [
          { required: true, message: '请输入目的地城市', trigger: 'blur' }
        ],
        destinationDistrict: [
          { message: '请输入目的地区县', trigger: 'blur' }
        ],
        destinationFullAddress: [
          { required: true, message: '请输入完整目的地地址', trigger: 'blur' }
        ],
        freightUnitPrice: [
          { required: true, message: '请输入运费单价', trigger: 'blur' },
          { pattern: /^\d+(\.\d{1,2})?$/, message: '运费价格最多保留两位小数', trigger: 'blur' }
        ],
        remarks: [
          { max: 200, message: '备注最多 200 个字符', trigger: 'blur' }
        ]
      },
      currentProduct: null,
      currentPage: 1,
      pageSize: 100,
      total: 0,
      loading: false,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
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
        '物流公司': 'logisticsCompany',
        '钢厂名称': 'steelMillName',
        '仓库名称': 'warehouseName',
        '结算运费地址（目的地）': 'destinationFullAddress',
        '结算运费单价（元/吨）': 'freightUnitPrice',
        '备注': 'remarks',
        '导入结果': 'importMsg'
      },
      // 省、市、区 文字 → code 的映射
      provinceMap: {},
      cityMap: {},
      areaMap: {},
      cascaderKey: 0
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
    this.getLogisticsCompany()
    this.getSteel()
    this.getWarehouse()
    // this.getDestination()
  },
  mounted() {
    this.autoFitColumns('mainTable')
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
        this.formData.settlementRoute = this.$refs['cascader'].getCheckedNodes()[0].pathLabels.join(',')
        // this.searchFormData.destinationFullAddress = this.searchForm.settlementRoute

        // this.getList()
      })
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
      const that = this
      const formData = new FormData()
      formData.append('file', file.file)
      if (file.file) {
        const uploadPromise = importLogisticsFreightRule(formData)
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
    // id，value变化
    onCompanyChange(selectedValue) {
      const selectedCompany = this.optionsCompany.find(item => item.value === selectedValue)
      if (selectedCompany) {
        this.formData.logisticsCompany = selectedCompany.label
      }
    },
    // 获取物流公司
    getLogisticsCompany() {
      listBusLogisticsCompany().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsCompany = res.rows.map(item => ({
            label: item.companyName,
            value: item.id
          }))
        }
      })
    },
    // 下拉单选数据转换
    getSteelMillLabel(value) {
      const item = this.optionsSteelMill.find(o => o.value === value)
      return item ? item.label : ''
    },
    getWareHouseLabel(value) {
      const item = this.optionsWarehouse.find(o => o.value === value)
      return item ? item.label : ''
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
          this.optionsWarehouse = res.rows.map(item => ({
            label: item.warehouseName,
            value: item.id
          }))
        }
      })
    },
    // 获取目的地全部数据
    remoteMethod1(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.optionsDestination = []
        return
      }
      // 设置加载状态
      this.loading = true
      // 调用项目库接口查询数据
      listLogisticsFreightRule({
        pageNum: 1,
        pageSize: 100,
        destinationFullAddress: query
      }).then(res => {
        console.log('目的地res', res)
        if (res.code === 200) {
          this.optionsDestination = res.rows.map(item => ({
            label: item.destinationFullAddress,
            value: item.destinationFullAddress
          }))
        } else {
          this.optionsDestination = []
        }
      }).catch(() => {
        this.optionsDestination = []
      }).finally(() => {
        this.loading = false
      })
    },

    getDestination() {
      listLogisticsFreightRule().then(res => {
        if (res.code === 200) {
          console.log(res, '=====rowssss')
          this.optionsDestination = res.rows
        }
      })
    },
    // 搜索功能
    getList() {
      // 这里可以添加搜索逻辑
      listLogisticsFreightRule(this.searchForm).then(res => {
        if (res.code === 200) {
          this.tableData = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable')
        }
      })
    },
    handleQuery() {
      this.searchForm.pageNum = 1
      this.getList()
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        logisticsCompanyId: '',
        steelMillId: null,
        warehouseId: null,
        destination: '',
        pageNum: 1,
        pageSize: 100
      }
      this.handleQuery()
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
        settlementRoute: '', // 运费结算路线
        logisticsCompanyId: '',
        logisticsCompany: '',
        steelMillId: '',
        warehouseId: '',
        destinationFullAddress: '',
        destinationDistrict: '',
        freightUnitPrice: '',
        destinationCity: '',
        remarks: '',
        contactPerson: '',
        contactPhone: ''
        // createdBy: ''
      }
      this.areaData = []
      this.currentProduct = null
      this.dialogVisible = true
    },
    // 编辑模板
    handleEdit(row) {
      this.dialogTitle = '编辑模板'
      this.formData = {
        ...row,
        settlementRoute: row.destinationFullAddress
      }
      this.currentProduct = row
      this.dialogVisible = true

      // 关键：清空 → 重建 → 赋值
      this.areaData = []
      this.cascaderKey += 1 // 强制重建
      this.$nextTick(() => {
        const codes = this.pathToCodes(row.destinationFullAddress)
        this.areaData = codes
        console.log('【验证】路径:', row.destinationFullAddress, '反解 codes:', codes)
        console.log('【验证】级联显示文字:', this.$refs.cascader?.inputValue)
      })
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
        return delLogisticsFreightRule(ids)
      }).then(() => {
        this.getList()
        this.$message.success('删除成功')
      }).catch(() => {})
    },
    // 导出功能
    handleExport() {
      this.download('bus/logisticsFreightRule/export', {
        ...this.searchForm
      }, `物流运费规则_${new Date().getTime()}.xlsx`)
    },
    // 导入功能
    handleImport() {
      this.$message.info('导入功能待实现')
    },
    handleImportTemplate() {
      this.download('bus/logisticsFreightRule/importTemplate', {
      }, `物流运费规则导入模板_${new Date().getTime()}.xlsx`)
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
    async submitForm() {
      // this.$refs.formRef.validate((valid) => {
      const valid = await this.$refs.formRef.validate().catch(() => false)
      if (!valid) return
      // 调用物流公司接口
      // const param = {
      //   companyName: this.formData.logisticsCompany
      // }
      // const data = await getbus(param)
      // 新增物流模板
      const params = {
        // logisticsCompanyId: data.data,
        logisticsCompanyId: this.formData.logisticsCompanyId,
        destinationFullAddress: this.formData.settlementRoute,
        // steelMillId: this.formData.steelMillId,
        warehouseId: this.formData.warehouseId,
        // destinationFullAddress: this.formData.destinationFullAddress,
        // destinationDistrict: this.formData.destinationDistrict,
        freightUnitPrice: Number(this.formData.freightUnitPrice) || null,
        // destinationCity: this.formData.destinationCity,
        remarks: this.formData.remarks,
        contactPerson: this.formData.contactPerson,
        contactPhone: this.formData.contactPhone
      }
      // if (valid) {
      if (this.currentProduct) {
        // 编辑模式
        params.id = this.currentProduct.id
        // 编辑模式
        updateLogisticsFreightRule(params).then(res => {
          if (res.code === 200) {
            this.$message.success('编辑成功')
            this.getList()
          }
        })
      } else {
        // 新增模式
        addLogisticsFreightRule(params).then(res => {
          if (res.code === 200) {
            this.$message.success('新增成功')
            this.getList()
          }
        })
      }
      this.dialogVisible = false
      // } else {
      //   console.log('表单验证失败')
      //   return false
      // }
      // })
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

.el-button {
  margin-right: 10px;
}

.upload-button {
  width: 100px;
}
</style>
