<!-- 物流运费规则 -->
<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWidth">
        <el-form-item label="物流公司：">
          <el-select v-model="searchForm.logisticsCompany" placeholder="请选择">
            <el-option
              v-for="item in optionsCompany"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="钢厂：">
          <el-select v-model="searchForm.steelMill" placeholder="请选择">
            <el-option
              v-for="item in optionsSteelMill"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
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
        <el-form-item label="目的地：">
          <el-select v-model="searchForm.destination" placeholder="请选择">
            <el-option
              v-for="item in optionsDestination"
              :key="item.value"
              :label="item.label"
              :value="item.value"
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
    <div class="form-function">
      <el-button type="primary" @click="handleAdd">新增</el-button>
      <el-button type="primary" @click="handleImport">导入</el-button>
      <el-button type="primary" @click="handleExport">导出</el-button>
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table :data="tableData" style="width: 100%">
        <el-table-column prop="logisticsCompany" label="物流公司" align="center" />
        <el-table-column prop="steelMillId" label="钢厂" align="center" />
        <el-table-column prop="warehouseId" label="仓库" align="center" />
        <el-table-column prop="destinationFullAddress" label="结算运费地址（目的地）" align="center" width="200" />
        <el-table-column prop="freightUnitPrice" label="结算运费单价（元/吨）" align="center" width="200" />
        <el-table-column prop="remarks" label="备注" align="center" />
        <el-table-column v-if="false" prop="destinationProvince" label="目的地省份" align="center" />
        <el-table-column v-if="false" prop="destinationCity" label="目的地城市" align="center" />
        <el-table-column v-if="false" prop="createdBy" label="创建人" align="center" />
        <el-table-column label="操作" width="350" fixed="right" align="center">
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
            <el-form-item label="物流公司" prop="logisticsCompanyId">
              <el-select v-model="formData.logisticsCompanyId" placeholder="请选择物流公司" @change="onCompanyChange">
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
            <el-form-item label="钢厂" prop="steelMillId">
              <el-select v-model="formData.steelMillId" placeholder="请选择钢厂">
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
            <el-form-item label="仓库" prop="warehouseId">
              <el-select v-model="formData.warehouseId" placeholder="请选择仓库">
                <el-option
                  v-for="item in optionsWarehouse"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="目的地省份" prop="destinationProvince">
              <el-input v-model="formData.destinationProvince" placeholder="请输入结算运费地址（目的地）" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="目的地城市" prop="destinationCity">
              <el-input v-model="formData.destinationCity" placeholder="请输入结算运费地址（目的地）" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结算运费地址" prop="destinationFullAddress">
              <el-input v-model="formData.destinationFullAddress" placeholder="请输入结算运费地址（目的地）" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="结算运费单价" prop="freightUnitPrice">
              <el-input v-model="formData.freightUnitPrice" placeholder="请输入结算运费单价（元/吨）" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注" prop="remarks">
              <el-input v-model="formData.remarks" placeholder="请输入备注" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="创建人" prop="createdBy">
              <el-input v-model="formData.createdBy" placeholder="请输入创建人" />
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
import { listLogisticsFreightRule, addLogisticsFreightRule, updateLogisticsFreightRule, delLogisticsFreightRule } from '@/api/bus/logisticsFreightRule.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { listWarehouse } from '@/api/bus/warehouse.js'

export default {
  data() {
    return {
      labelWidth: '120px',
      searchForm: {
        productName: '',
        mubanType: '',
        brand: '',
        spec: '',
        steelMill: '',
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
      tableData: [
        {
          logisticsCompany: '顺丰速运',
          steelMillId: '宝钢集团',
          warehouseId: '上海一号仓',
          destinationFullAddress: '星海街168号',
          freightUnitPrice: 350,
          remarks: '易碎品，轻拿轻放',
          destinationProvince: '11',
          destinationCity: '11',
          createdBy: '11'
        }
      ],
      dialogVisible: false,
      dialogTitle: '新增模板',
      formData: {
        logisticsCompany: '',
        logisticsCompanyId: '',
        steelMillId: '',
        warehouseId: '',
        destinationFullAddress: '',
        freightUnitPrice: '',
        destinationProvince: '',
        destinationCity: '',
        createdBy: ''
      },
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
      total: 0
    }
  },
  created() {
    this.getList()
    this.getLogisticsCompany()
    this.getListSteelMill()
    this.getWarehouse()
  },
  methods: {
    // id，value变化
    onCompanyChange(selectedValue) {
      console.log('selectedValue :>> ', selectedValue)
      const selectedCompany = this.optionsCompany.find(item => item.value === selectedValue)
      if (selectedCompany) {
        this.formData.logisticsCompany = selectedCompany.label
      }
    },
    // 获取物流公司
    getLogisticsCompany() {
      listLogisticsFreightRule().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsCompany = res.rows.map(item => ({
            label: item.logisticsCompany,
            value: item.logisticsCompanyId
          }))
        }
      })
    },
    // 获取钢厂全部数据
    getListSteelMill() {
      listSteelMill().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsSteelMill = res.rows.map(item => ({
            label: item.supplierName,
            value: item.supplierCode
          }))
        }
      })
    },
    // 获取仓库全部数据
    getWarehouse() {
      listWarehouse().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          console.log('仓库 :>> ', res.rows)
        //   this.optionsWarehouse = res.rows.map(item => ({
        //     label: item.warehouseName,
        //     value: item.warehouseCode
        //   }))
        }
      })
    },
    // 获取目的地全部数据

    getDestination() {
      listLogisticsFreightRule().then(res => {
        if (res.code === 200) {
          this.optionsDestination = res.rows.map(item => ({
            label: item.logisticsCompany,
            value: item.logisticsCompanyId
          }))
        }
      })
    },
    // 搜索功能
    getList() {
      // 这里可以添加搜索逻辑
      listLogisticsFreightRule(this.searchForm).then(res => {
        console.log('res :>> ', res)
        if (res.code === 200) {
        //   this.tableData = res.rows
          this.total = res.total
        }
      })
      // 实际应用中，这里应该调用API获取数据
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        productName: '',
        mubanType: '',
        brand: '',
        spec: '',
        steelMill: ''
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
    // 新增模板
    handleAdd() {
      this.dialogTitle = '新增模板'
      this.formData = {
        logisticsCompanyId: '',
        logisticsCompany: '',
        steelMillId: '',
        warehouseId: '',
        destinationFullAddress: '',
        freightUnitPrice: '',
        destinationProvince: '',
        destinationCity: '',
        createdBy: ''
      }
      this.currentProduct = null
      this.dialogVisible = true
    },
    // 编辑模板
    handleEdit(row) {
      console.log('编辑 :>> ', row)
      this.dialogTitle = '编辑模板'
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
        delLogisticsFreightRule(row).then(res => {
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
      this.download('bus/logisticsFreightRule/export', {
        ...this.searchForm
      }, `logistics_${new Date().getTime()}.xlsx`)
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
          logisticsCompany: this.formData.logisticsCompany,
          steelMillId: this.formData.steelMillId,
          warehouseId: this.formData.warehouseId,
          destinationFullAddress: this.formData.destinationFullAddress,
          freightUnitPrice: this.formData.freightUnitPrice,
          destinationProvince: this.formData.destinationProvince,
          destinationCity: this.formData.destinationCity,
          createdBy: this.formData.createdBy
        }
        console.log('params', params)
        if (valid) {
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
    width: 300px;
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
