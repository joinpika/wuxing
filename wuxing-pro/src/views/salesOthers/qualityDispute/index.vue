<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWith">
        <el-form-item label="客户名称：">
          <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option
              v-for="item in customerOptions"
              :key="item.id"
              :label="item.customerName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称：">
          <el-select
            v-model="searchForm.projectName"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loading"
          >
            <el-option
              v-for="item in projectOptions"
              :key="item.id"
              :label="item.projectName"
              style="width:300px"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="供应商：">
          <el-select v-model="searchForm.supplierName" placeholder="请选择" class="form-input" filterable clearable>
            <el-option
              v-for="item in supplierOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="handleSearch">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function btn-group">
      <el-button
        type="primary"
        icon="el-icon-plus"
        class="form-btn-plus"
        plain
        @click="handleAdd"
      >提交质量异议</el-button>
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table ref="mainTable" border :data="tableData" show-summary :summary-method="getTableSummaries" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600">
        <el-table-column
          prop="projectName"
          label="项目名称"
          align="center"
        />
        <el-table-column prop="customerName" label="客户名称" align="center" />
        <el-table-column
          prop="supplierName"
          label="供应商"
          align="center"
        />
        <el-table-column
          prop="auditStatus"
          label="状态"
          align="center"
        >
          <template slot-scope="scope">
            <span v-if="scope.row.auditStatus === 0">未提交</span>
            <span v-if="scope.row.auditStatus === 1">未处理</span>
            <span v-if="scope.row.auditStatus === 2">已处理</span>
            <span v-if="scope.row.auditStatus === 3">审核驳回</span>
          </template>
        </el-table-column>
        <el-table-column prop="problemType" label="问题类型" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.problemType === '1'">母材问题</span>
            <span v-if="scope.row.problemType === '2'">机械连接件问题</span>
            <span v-if="scope.row.problemType === '3'">检测问题</span>
            <span v-if="scope.row.problemType === '4'">其他</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="problemDesc"
          label="问题描述"
          align="center"
        />
        <el-table-column
          prop="siteContact"
          label="工地联系方式"
          align="center"
        />
        <el-table-column prop="attachmentUrl" label="附件查看" align="center">
          <!-- <template slot-scope="scope">
            <el-button type="text" @click="handleAttachment(scope.row.attachmentUrl)">查看</el-button>
          </template> -->
          <template slot-scope="scope">
            <el-link
              v-if="scope.row.attachmentUrl"
              type="primary"
              :href="scope.row.attachmentUrl"
              target="_blank"
              :underline="false"
            >
              查看
            </el-link>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column prop="createByName" label="提交人" align="center" />
        <el-table-column
          prop="createTime"
          label="提交时间"
          align="center"
        />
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
    <el-drawer
      :title="dialogTitle"
      :visible.sync="drawer"
      :direction="direction"
      :before-close="handleClose"
      size="60%"
    >
      <!-- <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="60%" :before-close="handleClose"> -->
      <el-form ref="qualityFormRef" :inline="true" :model="qualityForm" :rules="rules" label-width="120px" style="padding:0 20px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="客户名称：" prop="customerId">
              <el-select v-model="qualityForm.customerId" placeholder="请选择" class="form-input" filterable clearable>
                <el-option
                  v-for="item in customerOptions"
                  :key="item.id"
                  :label="item.customerName"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="项目名称：" prop="projectId">
              <el-select
                v-model="qualityForm.projectId"
                placeholder="请输入查询"
                class="form-input"
                clearable
                filterable
                @clear="handleClear"
                :remote="true"
                :remote-method="remoteMethod"
                :loading="loading"
              >
                <el-option
                  v-for="item in projectOptions"
                  :key="item.id"
                  :label="item.projectName"
                  style="width:300px"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="供应商：" prop="supplierId">
              <el-select
                v-model="qualityForm.supplierId"
                placeholder="请选择"
                class="form-input"
                filterable
                clearable
              >
                <el-option
                  v-for="item in supplierOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="项目地址：" prop="projectAddress">
              <el-input v-model="qualityForm.projectAddress" placeholder="请输入" class="form-input" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="问题类型：" prop="problemType">
              <el-select v-model="qualityForm.problemType" placeholder="请选择" class="form-input" filterable clearable>
                <el-option
                  v-for="item in problemTypeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="问题描述：" prop="problemDesc">
              <el-input
                v-model="qualityForm.problemDesc"
                type="textarea"
                placeholder="请输入"
                class="form-input"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="联系人姓名：" prop="contactName">
              <el-input v-model="qualityForm.contactName" placeholder="请输入" class="form-input" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系方式：" prop="siteContact">
              <el-input v-model="qualityForm.siteContact" placeholder="请输入" class="form-input" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="附件：" prop="attachmentUrl">
              <single-upload v-model="qualityForm.attachmentUrl" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div style="text-align: center;margin-top:50%;">
        <el-button class="form-btn" @click="handleClose">返回</el-button>
        <el-button type="primary" class="form-btn" @click="handleSubmit">保存</el-button>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import { listCustomerAll } from '@/api/bus/index.js'
import { listBusQualityObjection, addBusQualityObjection } from '@/api/bus/BusQualityObjection.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import SingleUpload from '@/components/upload/index.vue'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  name:'QualityDispute',
  mixins: [useColumnAutoWidth],
  components: {
    SingleUpload
  },
  data() {
    return {
      labelWith: '120px',
      customerOptions: [],
      projectOptions: [],
      supplierOptions: [],
      loading: false,
      problemTypeOptions: [
        {
          value: 1,
          label: '母材问题'
        },
        {
          value: 2,
          label: '机械连接件问题'
        },
        {
          value: 3,
          label: '检测问题'
        },
        {
          value: 4,
          label: '其他'
        }
      ],
      labelWithDialog: '130px',
      searchForm: {
        material: null,
        receiveRegion: null,
        pageNum: 1,
        pageSize: 100 // 每页条数
      },
      qualityForm: {
        projectId: null,
        customerId: null,
        supplierId: null,
        problemType: null,
        problemDesc: null,
        siteContact: null,
        attachmentUrl: null,
        projectAddress: null,
        contactName: null
      },
      optionsSteelMill: [],
      tableData: [],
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
      rules: {
        customerId: [
          { required: true, message: '请选择客户', trigger: 'change' }
        ],
        projectId: [
          { required: true, message: '请选择项目', trigger: 'change' }
        ],
        supplierId: [
          { required: true, message: '请选择供应商', trigger: 'change' }
        ],
        projectAddress: [
          { required: true, message: '请输入项目地址', trigger: 'blur' }
        ],
        problemType: [
          { required: true, message: '请选择问题类型', trigger: 'change' }
        ],
        problemDesc: [
          { required: true, message: '请输入问题描述', trigger: 'blur' }
        ],
        contactName: [
          { required: true, message: '请输入联系人姓名', trigger: 'blur' }
        ],
        siteContact: [
          { required: true, message: '请输入联系方式', trigger: 'blur' }
        ]
      },
      optionsSupplier: [],
      dialogTitle: '',
      dialogVisible: false,
      currentProduct: null,
      total: 0,
      drawer: false,
      direction: 'rtl'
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
    this.getCustomer()
    this.getSupplierOptions()
    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    getCustomer() {
      listCustomerAll().then(res => {
        if (res.code === 200) {
          this.customerOptions = res.rows
        }
      })
    },
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loading = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        pageNum: 1,
        pageSize: 100,
        projectName: query
      }).then(res => {
        console.log(res, '========查询项目结果')
        if (res.code === 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(error => {
        console.error('查询项目失败:', error)
        this.projectOptions = []
      }).finally(() => {
        this.loading = false
      })
    },

    handleClear() {
      this.options = []
      this.remoteMethod('') // 可选：如果你希望清空后拉一次默认数据
    },
    getSupplierOptions() {
      listSteelMill({
        // pageNum: 1, pageSize: 1000
      })
        .then((res) => {
          this.supplierOptions = res.rows.map((item) => ({
            label: item.supplierName,
            value: item.id
          }))
        })
        .catch((error) => {
          console.error('获取供应商列表失败:', error)
        })
    },
    handleSearch() {
      this.searchForm.pageNum = 1
      this.getList()
    },
    // 搜索功能
    getList() {
      listBusQualityObjection(this.searchForm).then(res => {
        // console.log(res, '=====777777')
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
        material: null,
        receiveRegion: null,
        pageNum: 1,
        pageSize: 100 // 每页条数
      }
      this.getList()
    },
    handleSubmit() {
      this.$refs.qualityFormRef.validate((valid) => {
        if (valid) {
          const params = {
            ...this.qualityForm
          }
          addBusQualityObjection(params).then(res => {
            if (res.code === 200) {
              this.$message.success('新增成功')
              this.getList()
              this.drawer = false
            }
          })
        }
      })
    },
    handleAdd() {
      this.qualityForm = {
        projectId: null,
        customerId: null,
        supplierId: null,
        problemType: null,
        problemDesc: null,
        siteContact: null,
        attachmentUrl: null,
        projectAddress: null,
        contactName: null
      }
      this.drawer = true
      this.dialogTitle = '新增'
      // this.$refs.qualityForm && this.$refs.qualityForm.resetFields()
      // this.$refs.qualityFormRef && this.$refs.qualityFormRef.clearValidate()
      this.$nextTick(() => {
        if (this.$refs.qualityFormRef) {
          // 使用 resetFields() 重置整个表单（包括验证状态）
          this.$refs.qualityFormRef.resetFields()
        }
      })
    },
    handleClose() {
      this.drawer = false
    },
    handleUpload() {
      this.$message.info('上传功能待实现')
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = val
      this.getList()
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getList()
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

.form-input-all {
    width: 565px;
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

.el-button {
    margin-right: 10px;
}

.upload-button {
    width: 100px;
}
</style>
