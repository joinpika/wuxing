<template>
  <div class="container">
    <!-- 搜索表单 -->
    <div class="form-head mb-10">
      <el-form
        v-show="showSearch"
        ref="queryForm"
        :model="queryParams"
        size="small"
        :inline="true"
        :label-width="labelWidth"
      >
        <el-form-item label="业务员:" prop="salesmanId">
          <el-select
            v-model="queryParams.salesmanId"
            placeholder="请输入查询"
            clearable
            class="form-input"
            filterable
            :remote="true"
            :remote-method="remoteUser"
            :loading="loadingUser"
          >
            <el-option v-for="item in salesmanOptions" :key="item.userId" :label="item.nickName" :value="item.userId" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目:" prop="projectId">
          <el-select
            v-model="queryParams.projectId"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loadingSearch"
          >
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="月份:" prop="ownDate">
          <el-date-picker
            v-model="queryParams.ownDate"
            type="month"
            format="yyyy-MM"
            value-format="yyyy-MM"
            class="form-input"
            placeholder="选择日期"
            clearable
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮 -->
    <div class="form-function btn-group">
      <el-button type="primary" class="form-btn" icon="el-icon-plus" size="mini" @click="handleAdd">新增</el-button>
      <el-button
        type="success"
        class="form-btn"
        icon="el-icon-download"
        size="mini"
        @click="handleExport"
      >导出</el-button>
      <el-button type="info" class="form-btn" icon="el-icon-upload2" size="mini" @click="handleImport">导入</el-button>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table
        show-summary :summary-method="getTableSummaries"
        v-loading="loading"
        :data="tableData"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        @selection-change="handleSelectionChange"
      >
        <el-table-column label="年月" align="center" prop="ownDate" />
        <el-table-column label="业务员姓名" align="center" prop="salesmanName" />
        <el-table-column label="手机号" align="center" prop="phone" />
        <el-table-column label="项目名称" align="center" prop="projectName" width="200px" :show-overflow-tooltip="true" />
        <el-table-column label="材质" align="center" prop="materialCategory" />
        <el-table-column label="提成前期单价" align="center" prop="earlyStagePrice" />
        <el-table-column label="提成后期单价" align="center" prop="lateStagePrice" />
        <el-table-column label="更新时间" align="center" prop="updateTime" width="180" />
        <el-table-column label="更新人" align="center" prop="updateByName" />
        <el-table-column label="操作" align="center" fixed="right" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页 -->
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryParams.pageNum"
        :limit.sync="queryParams.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList"
      />
    </div>

    <!-- 添加或修改提成规则对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="业务姓名:" prop="salesmanId">
          <el-select
            v-model="form.salesmanId"
            placeholder="请输入查询"
            clearable
            class="form-input"
            style="width: 100%"
            filterable
            :remote="true"
            :remote-method="remoteUser"
            :loading="loadingUser"
            @change="onChange($event)"
          >
            <el-option v-for="item in salesmanOptions" :key="item.userId" :label="item.nickName" :value="item.userId" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称:" prop="projectId">
          <el-select
            v-model="form.projectId"
            placeholder="请输入查询"
            style="width: 100%"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loadingSearch"
          >
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="手机号:" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入" />
        </el-form-item>
        <el-form-item label="材质:" prop="materialCategory">
          <el-select v-model="form.materialCategory" placeholder="请选择" style="width: 100%">
            <el-option v-for="item in materialList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="前期提成单价:" prop="earlyStagePrice">
          <el-input v-model="form.earlyStagePrice" placeholder="请输入" style="width: 100%" />
        </el-form-item>
        <el-form-item label="后期提成单价:" prop="lateStagePrice">
          <el-input v-model="form.lateStagePrice" placeholder="请输入" style="width: 100%" />
        </el-form-item>
        <el-form-item label="月份:" prop="ownDate">
          <el-date-picker
            v-model="form.ownDate"
            type="date"
            format="yyyy-MM"
            style="width: 100%"
            value-format="yyyy-MM"
            placeholder="选择日期"
            clearable
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="submitForm">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  listSalesmanCommissionRule,
  addSalesmanCommissionRule,
  updateSalesmanCommissionRule
} from '@/api/bus/salesmanCommissionRule.js'
import { listSalesmanByName } from '@/api/bus/index.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listProductMaterial } from '@/api/bus/product.js'

export default {
  name: 'CommissionRules',
  data() {
    return {
      labelWidth: '120px',
      loadingSearch: false,
      loadingUser: false,
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 提成规则表格数据
      tableData: [],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      salesmanOptions: [],
      projectOptions: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        salesmanId: null,
        projectId: null,
        ownDate: ''
      },
      // 表单参数
      form: {
        salesmanId: null,
        projectId: null,
        materialCategory: null,
        earlyStagePrice: null,
        lateStagePrice: null,
        ownDate: ''
      },
      // 表单校验
      rules: {
        salesmanId: [
          { required: true, message: '业务员不能为空', trigger: 'change' }
        ],
        projectId: [
          { required: true, message: '项目不能为空', trigger: 'change' }
        ],
        materialCategory: [
          { required: true, message: '材质类别不能为空', trigger: 'change' }
        ],
        earlyStagePrice: [
          { required: true, message: '提成前期单价不能为空', trigger: 'blur' }
        ],
        lateStagePrice: [
          { required: true, message: '提成后期单价不能为空', trigger: 'blur' }
        ],
        phone: [
          { required: true, message: '手机号不能为空', trigger: 'blur' }
        ],
        ownDate: [
          { required: true, message: '月份不能为空', trigger: 'change' }
        ]
      },
      value2: '',
      // 项目选项
      projectOptions: [],
      // 材质选项
      materialList: []
    }
  },
  created() {
    this.getList()
    this.getlistProductMaterial()
  },
  methods: {
    /** 查询提成规则列表 */
    getList() {
      this.loading = true
      listSalesmanCommissionRule(this.queryParams)
        .then((res) => {
          console.log(res, '========提成规则列表')
          if (res.code === 200) {
            this.tableData = res.rows
            this.total = res.total
          }
          this.loading = false
        })
        .catch((error) => {
          console.error('获取提成规则列表失败:', error)
          this.loading = false
        })
    },
    onChange(event) {
      this.form.phone = this.salesmanOptions.find(item => item.userId === event)?.phonenumber || ''
    },
    // 获取产品材质
    getlistProductMaterial() {
      listProductMaterial().then(res => {
        console.log(res, '======res材质')
        if (res.code === 200) {
          this.materialList = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesmanCommissionRule/export', {
        ...this.queryParams
      }, `salesmanCommissionRule_${new Date().getTime()}.xlsx`)
    },
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loadingSearch = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        projectName: query
      }).then(res => {
        console.log(res, '========查询项目结果')
        if (res.code == 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(error => {
        this.projectOptions = []
      }).finally(() => {
        this.loadingSearch = false
      })
    },
    remoteUser(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.salesmanOptions = []
        return
      }
      // 设置加载状态
      this.loadingUser = true
      // 调用项目库接口查询数据
      listSalesmanByName({
        userName: query
      }).then(res => {
        console.log(res, '========查询业务员结果')
        if (res.code == 200) {
          this.salesmanOptions = res.rows || []
        } else {
          this.salesmanOptions = []
        }
      }).catch(error => {
        this.salesmanOptions = []
      }).finally(() => {
        this.loadingUser = false
      })
    },
    // 取消按钮
    cancel() {
      this.open = false
      this.reset()
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        salesmanId: null, // 业务员ID
        salesmanName: null, // 业务员姓名
        projectId: null, // 项目ID
        projectName: null, // 项目名称
        material: null,
        commissionElementQty: null,
        commissionElementPrice: null,
        month: null
      }
      this.resetForm('form')
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm')
      this.handleQuery()
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset()
      this.open = true
      this.title = '新增'
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset()
      // 直接使用当前行的数据
      this.form = { ...row }
      this.open = true
      this.title = '修改'
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          const params = {
            salesmanId: this.form.salesmanId,
            projectId: this.form.projectId,
            materialCategory: this.form.materialCategory,
            earlyStagePrice: Number(this.form.earlyStagePrice),
            lateStagePrice: Number(this.form.lateStagePrice),
            phone: this.form.phone,
            ownDate: this.form.ownDate
          }
          if (this.form.id != null) {
            // 修改逻辑
            params.id = this.form.id
            updateSalesmanCommissionRule(params)
              .then((res) => {
                if (res.code === 200) {
                  this.$modal.msgSuccess('修改成功')
                  this.open = false
                  this.getList()
                } else {
                  this.$modal.msgError(res.msg || '修改失败')
                }
              })
              .catch((error) => {
                console.error('修改提成规则失败:', error)
                this.$modal.msgError('修改失败')
              })
          } else {
            addSalesmanCommissionRule(params)
              .then((res) => {
                if (res.code === 200) {
                  this.$modal.msgSuccess('新增成功')
                  this.open = false
                  this.getList()
                } else {
                  this.$modal.msgError(res.msg || '新增失败')
                }
              })
              .catch((error) => {
                console.error('新增提成规则失败:', error)
                this.$modal.msgError('新增失败')
              })
          }
        }
      })
    },
    /** 导入按钮操作 */
    handleImport() {
      this.$message.info('导入功能待开发')
    }
  }
}
</script>

<style scoped>
.mb8 {
  margin-bottom: 8px;
}

.el-table {
  font-size: 14px;
}

.el-form-item {
  margin-bottom: 18px;
}

.dialog-footer {
  text-align: center;
}
</style>
