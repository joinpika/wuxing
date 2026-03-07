<!-- 项目库 -->
<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWidth">
        <el-form-item label="公司名称：">
          <el-input v-model="searchForm.companyName" placeholder="请输入" class="form-input" @keyup.enter.native="getList" />
        </el-form-item>

        <el-form-item label="项目编号：">
          <el-select
            v-model="searchForm.projectCode"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod1"
            :loading="loading"
          >
            <el-option
              v-for="(item,index) in projectNumberList"
              :key="index"
              :label="item"
              :value="item"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称：">
          <el-input v-model="searchForm.projectName" placeholder="请输入" class="form-input" @keyup.enter.native="getList" />
        </el-form-item>
        <el-form-item label="项目地址：">
          <el-select
            v-model="searchForm.projectAddress"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod2"
            :loading="loading"
          >
            <el-option
              v-for="(item,index) in projectAddressList"
              :key="index"
              :label="item"
              :value="item"
            />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function">
      <el-button type="primary" icon="el-icon-download" mini plain class="form-btn" @click="handleExport">导出</el-button>
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600">
        <el-table-column prop="companyName" label="公司名称" width="160" align="center" />
        <el-table-column prop="projectCode" label="项目编号" width="160" align="center" />
        <el-table-column prop="projectName" label="项目名称" width="220" align="center" :show-overflow-tooltip="true" />
        <el-table-column prop="projectAlias" label="项目别称" width="180" align="center" :show-overflow-tooltip="true" />
        <el-table-column prop="productType" label="产品" width="160" align="center" />
        <el-table-column prop="projectCategory" label="项目分类" width="150" align="center" />
        <el-table-column prop="projectType" label="项目类型" align="center" />
        <el-table-column prop="projectStatus" label="项目状态" align="center" />
        <el-table-column prop="projectAddress" label="项目地址" width="200" :show-overflow-tooltip="true" align="center" />
        <el-table-column prop="projectAddress" label="详细地址" width="200" :show-overflow-tooltip="true" align="center" />
        <!-- <el-table-column prop="createByName" label="创建人" align="center" /> -->
        <el-table-column prop="createTime" label="创建时间" align="center" width="200" />
        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button size="small" type="text" @click="handleView(scope.row)">查看</el-button>
            <el-button size="small" type="text" @click="handleChange(scope.row)">修改别称</el-button>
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

    <el-dialog title="修改项目别称" :visible.sync="changeDialogVisible" width="50%" :before-close="handleCloseTwo">
      <el-form ref="formRefTwo" :model="formDataTwo" label-width="100px" :rules="formRulesTwo">
        <el-form-item label="项目别称：" prop="projectAlias">
          <el-input v-model="formDataTwo.projectAlias" type="textarea" :rows="3" placeholder="请输入" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="changeDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFormTwo">确定</el-button>
      </div>
    </el-dialog>

    <!-- 编辑/新增对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="35%" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" label-width="100px" :rules="formRules">
        <el-form-item label="模板名称：" prop="productCode">
          <el-input v-model="formData.productCode" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="客户：" prop="brand">
          <el-input v-model="formData.brand" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="模板类型：" prop="material">
          <el-radio-group v-model="formData.material">
            <el-radio :label="3">通用</el-radio>
            <el-radio :label="6">专属</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="上传模板：" prop="spec">
          <el-button type="primary" class="upload-button" @click="handleUpload">上 传</el-button>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <!-- <el-button type="primary" @click="submitForm">确定</el-button> -->
      </div>
    </el-dialog>

    <!-- 查看明细抽屉 -->
    <el-drawer
      title="项目库详情"
      :visible.sync="drawerDetailVisible"
      direction="rtl"
      size="90%"
      :before-close="handleDrawerClose"
    >
      <Details
        v-if="drawerDetailVisible"
        :info="currentDetail"
        @close="drawerDetailVisible = false"
      />
    </el-drawer>
  </div>
</template>

<script>
import { listProjectLibrary, updateProjectLibrary } from '@/api/bus/projectLibrary.js'
import Details from './details.vue'

export default {
  name:'Repository',
  components: {
    Details
  },
  data() {
    return {
      changeDialogVisible: false,
      formDataTwo: {
        projectAlias: '',
        id: ''
      },
      drawerDetailVisible: false,
      labelWidth: '120px',
      searchForm: {
        companyName: '',
        projectCode: '',
        projectName: '',
        projectAddress: '',
        pageNum: 1,
        pageSize: 100
      },
      projectList: [],
      optionsSteelMill: [
        { value: '1', label: '无锡' },
        { value: '2', label: '江阴' }
      ],
      optionsWarehouse: [
        { value: '1', label: '无锡' },
        { value: '2', label: '江阴' }
      ],
      optionsType: [
        { value: 1, label: '通用' },
        { value: 2, label: '专属' }
      ],
      tableData: [
        {
          companyName: '云创科技',
          projectCode: 'PRJ-2025',
          projectName: '智慧园二期',
          productType: '企业软件',
          projectCategory: '数字化转型',
          projectType: '研发类',
          projectStatus: '实施中',
          projectAddress: '浙江杭州',
          detailedAddress: '物联网街2'
        }
      ],
      dialogVisible: false,
      dialogTitle: '新增模板',
      formData: {
        productCode: '',
        brand: '',
        material: '',
        spec: '',
        meters: '',
        steelMill: '',
        unitWeight: ''
      },
      formRulesTwo: {
        projectAlias: [
          { required: true, message: '请输入项目别称', trigger: 'blur' }
        ]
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
      pageSize: 100,
      total: 0,
      projectNumberList: [],
      projectAddressList: [],
      loading: false,
      drawerVisible: false,
      // 当前详情数据
      currentDetail: {}

    }
  },
  computed: {
    // 计算属性，根据当前页和每页显示数量计算总页数
    totalPages() {
      return Math.ceil(this.total / this.pageSize)
    }
  },
  created() {
    this.getList()
    // this.getProject()
  },
  methods: {
    handleCloseTwo() {
      this.formDataTwo = {
        projectAlias: ''
      }
      this.changeDialogVisible = false
    },
    // 修改项目别称
    handleChange(row) {
      this.formDataTwo = {
        projectAlias: row.projectAlias || '',
        id: row.id // 保存项目ID
      }
      this.changeDialogVisible = true
    },

    /** 抽屉关闭事件 */
    handleDrawerClose(done) {
      this.currentDetail = {}
      this.drawerDetailVisible = false
    },
    // 获取项目编号
    remoteMethod1(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectNumberList = []
        return
      }
      // 设置加载状态
      this.loading = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        pageNum: 1,
        pageSize: 100,
        projectCode: query
      }).then(res => {
        if (res.code === 200) {
          this.projectNumberList = res.rows.map(item => item.projectCode) || []
        } else {
          this.projectNumberList = []
        }
      }).catch(() => {
        this.projectNumberList = []
      }).finally(() => {
        this.loading = false
      })
    },
    // 获取项目地址
    remoteMethod2(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectAddressList = []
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
        if (res.code === 200) {
          this.projectAddressList = res.rows.map(item => item.projectAddress) || []
        } else {
          this.projectAddressList = []
        }
      }).catch(() => {
        this.projectAddressList = []
      }).finally(() => {
        this.loading = false
      })
    },

    // 搜索功能
    getList() {
      // 这里可以添加搜索逻辑
      listProjectLibrary(this.searchForm).then(res => {
        console.log('res :>> ', res)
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
        companyName: '',
        projectCode: '',
        projectName: '',
        projectAddress: ''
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
    // handleView(row) {
    //   console.log('row :>> ', row)
    //   this.$router.push({ path: '/basicInfo/repositoryDetails', query: { id: row.id }})
    // },

    /** 查看明细按钮操作 */
    handleView(row) {
      // 模拟获取详情数据
      this.currentDetail = {
        ...row
      }
      this.drawerDetailVisible = true
    },
    // 新增模板
    handleAdd() {
      this.dialogTitle = '新增模板'
      this.formData = {
        productCode: '',
        brand: '',
        material: '',
        spec: '',
        meters: '',
        steelMill: '',
        unitWeight: ''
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
        // 在实际应用中，这里应该调用API删除数据
        const index = this.tableData.findIndex(item => item.productCode === row.productCode)
        if (index > -1) {
          this.tableData.splice(index, 1)
        }
        this.$message.success('删除成功')
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },
    // 导出功能
    handleExport() {
      this.download('bus/projectLibrary/export', {
        ...this.searchForm
      }, `项目库_${new Date().getTime()}.xlsx`)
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
    submitFormTwo() {
      this.$refs.formRefTwo.validate((valid) => {
        if (valid) {
          // 编辑模式
          const params = {
            id: this.formDataTwo.id,
            projectAlias: this.formDataTwo.projectAlias
          }
          updateProjectLibrary(params).then(res => {
            if (res.code === 200) {
              this.$message.success('编辑成功')
              this.getList()
              this.changeDialogVisible = false
            }
          })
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
    width: 565px;
}

.product-info-container {
    padding: 20px;
    background-color: #fff;
}

.el-button {
    margin-right: 10px;
}

.upload-button {
    width: 100px;
}
</style>
