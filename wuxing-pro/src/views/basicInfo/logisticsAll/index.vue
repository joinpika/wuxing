<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWith">
        <!-- <el-form-item label="钢厂：">
          <el-select v-model="searchForm.steelMillId" placeholder="请选择" class="form-input">
            <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName" :value="item.id" />
          </el-select>
        </el-form-item> -->
        <el-form-item label="物流公司名称：">
          <el-input v-model="searchForm.companyName" placeholder="请输入" class="form-input" @keyup.enter.native="getList" />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function" style="display: flex;">
      <el-button type="primary" class="form-btn" icon="el-icon-plus" mini plain @click="handleAdd">新增</el-button>
      <el-button type="danger" mini plain style="margin-right: 18px;" icon="el-icon-delete"
        @click="handleDelete">批量删除</el-button> 
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table ref="mainTable" :data="tableData" border :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600" @selection-change="handleSelectionChange">
        <el-table-column type="selection" align="center" width="55" />
        <el-table-column prop="companyName" label="物流公司名称" align="center" />
        <el-table-column prop="contact" label="联系人" align="center" />
        <el-table-column prop="siteContact" label="联系电话" align="center" />
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column prop="createTime" label="创建时间" align="center"/>
        <el-table-column prop="updateByName" label="更新人" align="center" />
        <el-table-column prop="updateTime" label="更新时间" align="center"/>
        <el-table-column label="操作" fixed="right" align="center">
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
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="500px" :before-close="handleClose">
      <!-- <el-form ref="formRef" :model="formData" :inline="true" label-width="100px" :rules="formRules"> -->
      <el-form ref="formRef" :model="formData" label-width="120px" :rules="formRules" style="padding:0 20px">
        <el-form-item label="物流公司名称：" prop="companyName">
          <el-input v-model="formData.companyName" placeholder="请输入" class="form-input-all" />
        </el-form-item>
        <el-form-item label="联系人：" prop="contact">
          <el-input v-model="formData.contact" placeholder="请输入" class="form-input-all" />
        </el-form-item>
        <el-form-item label="联系电话：" prop="siteContact">
          <el-input v-model="formData.siteContact" placeholder="请输入" class="form-input-all" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handClose">取消</el-button>
        <el-button type="primary" @click="submitForm" v-preventReClick>确定</el-button>
      </div>
    </el-dialog>

    <!-- 用于Excel导出的组件，默认隐藏 -->
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="exportData"
      :fields="excelFields"
      :name="'import_result_' + new Date().getTime()+'.xlsx'"
      worksheet="导入结果"
      class="hidden"
    />
  </div>
</template>

<script>
import { listBusLogisticsCompany, addBusLogisticsCompany, updateBusLogisticsCompany, delBusLogisticsCompany } from '@/api/bus/busLogisticsCompany.js'
import { listSteelMillAll } from '@/api/bus/index.js'
import { getToken } from '@/utils/auth'
import VueJsonExcel from 'vue-json-excel'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  name:'LogisticsAll',
  components: {
    VueJsonExcel
  },
   mixins: [useColumnAutoWidth],
  data() {
    return {
      labelWith: '140px',
      searchForm: {
        companyName: '',
        pageNum: 1,
        pageSize: 100
      },
      steelMillOptions: [], // 钢厂
      tableData: [],
      selectedIds: [], // 保存选中的物流公司ID
      dialogVisible: false,
      dialogTitle: '',
      formData: {
        warehouseName: '',
        warehouseAddress: '',
        warehouseType: 1,
        categoryType: 1,
        warehouseCode: '',
        contactPerson: '',
        contactPhone: '',
        remark: ''
      },
      currentTime: this.$moment().format('YYYYMMDDHHmmss'), // 当前时间
      formRules: {
        warehouseName: [
          { required: true, message: '请输入仓库名称', trigger: 'blur' }
        ],
        warehouseAddress: [
          { required: true, message: '请输入仓库地址', trigger: 'blur' }
        ],
        warehouseType: [
          { required: true, message: '请输入仓库类型', trigger: 'blur' }
        ],
        categoryType: [
          { required: true, message: '请输入种类', trigger: 'blur' }
        ],
        contactPerson: [
          { required: false, message: '请选择联系人', trigger: 'change' }
        ],
        contactPhone: [
          { required: false, message: '请输入电话', trigger: 'blur' },
          { pattern: /^1[3456789]\d{9}$/, message: '请输入正确的电话', trigger: 'blur' }
        ]
      },
      currentProduct: null,
      total: 0,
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
        '仓库编码': 'warehouseCode',
        '仓库名称': 'warehouseName',
        '仓库地址': 'warehouseAddress',
        '钢厂名称': 'steelMillName',
        '仓库类型：1-自有库,2-钢厂库': 'warehouseType',
        '仓库种类：1-良品库,2-不良品库': 'categoryType',
        '联系人': 'contactPerson',
        '联系电话': 'contactPhone',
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
    this.getMill()
    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    getMill() {
      listSteelMillAll().then(res => {
        console.log(res, '======res钢厂')
        if (res.code === 200) {
          this.steelMillOptions = res.rows
        }
      })
    },
    getList() {
      listBusLogisticsCompany(this.searchForm).then(res => {
        console.log(res, '======res主表')
        if (res.code === 200) {
          this.tableData = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable')
        }
      })
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        companyName: '',
        pageNum: 1,
        pageSize: 100
      }
      this.getList()
    },
    // 新增仓库
    handleAdd() {
      this.dialogTitle = '新增仓库'

      this.formData = {
        warehouseName: '',
        warehouseAddress: '',
        warehouseType: 1,
        categoryType: 1,
        warehouseCode: 'ck' + this.generateRandomString3(), // 产品编码
        contactPerson: '',
        contactPhone: '',
        remark: ''
      }
      this.currentProduct = null
      this.dialogVisible = true

      this.$nextTick(() => {
        this.$refs.formRef && this.$refs.formRef.clearValidate()
      })
    },
    handleExport() {
      this.download('bus/warehouse/export', {
        ...this.queryParams
      }, `仓库_${new Date().getTime()}.xlsx`)
    },
    handleImportTemplate() {
      this.download('bus/warehouse/importTemplate', {
      }, `仓库导入模板_${new Date().getTime()}.xlsx`)
    },
    // 导入功能
    handleImport() {
      this.$message.info('导入功能待实现')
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
        const uploadPromise = importWarehouse(formData)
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
    // 关闭对话框
    handleClose() {
      this.dialogVisible = false
      this.$refs.formRef && this.$refs.formRef.resetFields()
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = val
      this.getList()
    },
    // 编辑仓库
    handleEdit(row) {
      this.dialogTitle = '编辑仓库'
      this.formData = { ...row }
      this.currentProduct = row
      this.dialogVisible = true
    },
    // 表格多选事件
    handleSelectionChange(selection) {
      this.selectedIds = selection.map(item => item.id)
    },
    // 删除产品
    handleDelete(row) {
      const isBatch = !row || !row.id;
      const ids = isBatch ? this.selectedIds.join(',') : row.id;
      const count = isBatch ? this.selectedIds.length : 1;

      if (!ids) {
        this.$message.warning('请先勾选需要删除的数据！')
        return
      }

      const confirmMsg = isBatch ? `确定要删除选中的 ${count} 条数据吗？` : '确定要删除该数据吗？';

      this.$confirm(confirmMsg, '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 在实际应用中，这里应该调用API删除数据
        delBusLogisticsCompany(ids).then(res => {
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
    handClose() {
      this.dialogVisible = false
      this.formData = {
        warehouseName: '',
        warehouseAddress: '',
        warehouseType: 1,
        categoryType: 1,
        warehouseCode: '',
        contactPerson: '',
        contactPhone: ''
      }
    },
    // 提交表单
    submitForm() {
      this.$refs.formRef.validate((valid) => {
        if (valid) {
          const params = {
            ...this.formData
          }
          if (this.currentProduct) {
            params.id = this.currentProduct.id
            updateBusLogisticsCompany(params).then(res => {
              if (res.code === 200) {
                this.$message.success('编辑成功')
                this.getList()
              }
            })
          } else {
            addBusLogisticsCompany(params).then(res => {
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
  /* width: 565px; */
  /* flex:1 */
  width: 100%;
}

.el-form-item__content {
  width: 100%;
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
</style>
