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
        <el-table-column prop="steelMillId" label="钢厂" align="center">
          <template slot-scope="scope">
            {{ getSteelMillLabel(scope.row.steelMillId) }}
          </template>
        </el-table-column>
        <el-table-column prop="warehouseId" label="仓库" align="center">
          <template slot-scope="scope">
            {{ getWareHouseLabel(scope.row.warehouseId) }}
          </template>
        </el-table-column>
        <el-table-column prop="destinationFullAddress" label="结算运费地址（目的地）" align="center" width="200" />
        <el-table-column prop="freightUnitPrice" type="number" label="结算运费单价（元/吨）" align="center" width="200" />
        <el-table-column prop="remarks" label="备注" align="center" />
        <el-table-column v-if="false" prop="destinationProvince" label="目的地省份" align="center" />
        <el-table-column v-if="false" prop="destinationCity" label="目的地城市" align="center" />
        <el-table-column v-if="false" prop="destinationDistrict" label="目的地区县" align="center" />
        <!-- <el-table-column v-if="false" prop="createdBy" label="创建人" align="center" /> -->
        <el-table-column label="操作" width="250" fixed="right" align="center">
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
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="60%" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" :inline="true" label-width="120px" :rules="formRules">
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
              <el-input v-model="formData.destinationProvince" placeholder="请输入目的地省份" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="目的地城市" prop="destinationCity">
              <el-input v-model="formData.destinationCity" placeholder="请输入目的地城市" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="目的地区县" prop="destinationDistrict">
              <el-input v-model="formData.destinationDistrict" placeholder="请输入目的地区县" />
            </el-form-item>
          </el-col>

        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="结算运费地址" prop="destinationFullAddress">
              <el-input v-model="formData.destinationFullAddress" placeholder="请输入结算运费地址" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结算运费单价" prop="freightUnitPrice">
              <el-input v-model="formData.freightUnitPrice" placeholder="请输入结算运费单价（元/吨）" />
            </el-form-item>
          </el-col>

        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="备注" prop="remarks">
              <el-input v-model="formData.remarks" placeholder="请输入备注" />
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
import { listBusLogisticsCompany } from '@/api/bus/busLogisticsCompany.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { listWarehouse } from '@/api/bus/warehouse.js'

export default {
  data() {
    return {
      labelWidth: '120px',
      searchForm: {
        logisticsCompany: '',
        steelMill: '',
        warehouse: '',
        destination: '',
        pageNum: 1,
        pageSize: 10
      },
      optionsCompany: [
        { value: '1', label: '中铁快运' },
        { value: '2', label: '中铁物流' },
        { value: '3', label: '中铁货运' }
      ],
      optionsSteelMill: [
        { value: 1, label: '无锡' },
        { value: 2, label: '江阴' }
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
          destinationDistrict: '白水县',
          freightUnitPrice: 350,
          remarks: '易碎品，轻拿轻放',
          destinationProvince: '11',
          destinationCity: '11'
          // createdBy: '11'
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
        destinationDistrict: '',
        freightUnitPrice: '',
        destinationProvince: '',
        destinationCity: '',
        remarks: ''
        // createdBy: ''
      },
      formRules: {
        logisticsCompanyId: [
          { required: true, message: '请选择物流公司', trigger: 'change' }
        ],
        steelMillId: [
          { required: true, message: '请选择钢厂', trigger: 'change' }
        ],
        warehouseId: [
          { required: true, message: '请选择仓库', trigger: 'change' }
        ],
        destinationProvince: [
          { required: true, message: '请输入目的地省份', trigger: 'blur' }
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
          { required: true, message: '请输入运费单价', trigger: 'blur' }
        ],
        remarks: [
          { max: 200, message: '备注最多 200 个字符', trigger: 'blur' }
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
    this.getSteel()
    this.getWarehouse()
    this.getDestination()
  },
  methods: {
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
        console.log('物流公司接口', res)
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
      listWarehouse().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsWarehouse = res.rows.map(item => ({
            label: item.warehouseName,
            value: item.id
          }))
        }
      })
    },
    // 获取目的地全部数据

    getDestination() {
      listLogisticsFreightRule().then(res => {
        console.log('目的地接口 :>> ', res)
        if (res.code === 200) {
          this.optionsDestination = res.rows.map(item => ({
            label: item.destinationFullAddress,
            value: item.id
          }))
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
        }
      })
      // 实际应用中，这里应该调用API获取数据
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        logisticsCompany: '',
        steelMill: '',
        warehouse: '',
        destination: '',
        pageNum: 1,
        pageSize: 10
      }
      this.getList()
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
        logisticsCompanyId: '',
        logisticsCompany: '',
        steelMillId: '',
        warehouseId: '',
        destinationFullAddress: '',
        destinationDistrict: '',
        freightUnitPrice: '',
        destinationProvince: '',
        destinationCity: '',
        remarks: ''
        // createdBy: ''
      }
      this.currentProduct = null
      this.dialogVisible = true
    },
    // 编辑模板
    handleEdit(row) {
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
        delLogisticsFreightRule(row.id).then(res => {
          if (res.code === 200) {
            this.$message.success('删除成功')
            this.getList()
          }
        })
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },
    // 导出功能
    handleExport() {
      console.log('this.tableData :>> ', this.tableData)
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
          destinationDistrict: this.formData.destinationDistrict,
          freightUnitPrice: Number(this.formData.freightUnitPrice) || null,
          destinationProvince: this.formData.destinationProvince,
          destinationCity: this.formData.destinationCity,
          remarks: this.formData.remarks
        }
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
