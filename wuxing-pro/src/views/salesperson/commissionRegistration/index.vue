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
        <el-form-item label="时间段:" prop="registrationMonth">
          <el-date-picker
            v-model="queryParams.registrationMonth"
            class="form-input"
            type="month"
            placeholder="选择月份"
            clearable
            value-format="yyyy-MM"
          />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮 -->
    <div class="form-function btn-group">
      <el-button type="primary" icon="el-icon-plus" plain size="mini" @click="handleBatchRegister">业务员提成登记</el-button>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table
        show-summary :summary-method="getTableSummaries"
        v-loading="loading"
        :data="tableData"
        border
        style="width: 100%"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
      >
        <el-table-column label="登记月份" align="center" prop="registrationMonth" />
        <el-table-column label="单据编号" align="center" prop="registrationNo" />
        <el-table-column label="状态" align="center" prop="registrationStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.registrationStatus === 0" class="warning">未确认</span>
            <span v-else-if="scope.row.registrationStatus === 1" class="success">已确认</span>
            <span v-else-if="scope.row.registrationStatus === 2" class="danger">已取消</span>
            <span v-else>{{ scope.row.registrationStatus }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作时间" align="center" prop="createTime" />
        <el-table-column label="操作人" align="center" prop="createByName" />
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button size="mini" type="text" icon="el-icon-view" @click="handleView(scope.row)">查看</el-button>
            <el-button size="mini" type="text" icon="el-icon-s-order" @click="handleCalc(scope.row)">重计算</el-button>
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

    <!-- 新增提成登记对话框 -->
    <AddCommissionRegDialog ref="openAddCommissionDialog" :is-row-data="isRowData" @success="getList" />

    <!-- 确认提成登记对话框 -->
    <el-dialog
      title="请确认是否发起提成登记"
      :visible.sync="confirmDialogVisible"
      width="500px"
      append-to-body
      :before-close="handleCancel"
      class="confirm-dialog"
    >
      <el-form ref="confirmForm" :model="confirmForm" label-width="80px" class="confirm-form" :rules="rules">
        <el-form-item label="公司:" prop="deptId">
          <el-tree
            ref="tree"
            :data="deptOptions"
            :props="defaultProps"
            :default-expanded-keys="[]"
            :expand-on-click-node="false"
            :filter-node-method="filterNode"
            node-key="id"
            highlight-current
            @node-click="handleNodeClick"
          />
        </el-form-item>
        <el-form-item label="业务员:" prop="salesmanIds">
          <el-select
            v-model="confirmForm.salesmanIds"
            placeholder="请输入查询"
            clearable
            style="width: 100%"
            filterable
            multiple
            :remote="true"
            :remote-method="remoteUser"
            :loading="loadingUser"
          >
            <el-option v-for="item in salesmanOptions" :key="item.userId" :label="item.nickName" :value="item.userId" />
          </el-select>
        </el-form-item>
        <el-form-item label="月份:" prop="registrationMonth">
          <el-date-picker
            v-model="confirmForm.registrationMonth"
            type="month"
            placeholder="选择月"
            format="yyyy-MM"
            value-format="yyyy-MM"
            style="width: 100%"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleConfirmSubmit">提交</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { deptTreeSelect } from '@/api/system/user'
import AddCommissionRegDialog from '@/views/salesperson/commissionRegistration/addCommissionReg.vue'
import { listSalesmanCommissionRegist, addSalesmanCommissionRegist, reCalcSalesmanRegist } from '@/api/bus/salesmanCommissionRegist.js'
import { listSalesmanByName } from '@/api/bus/index.js'

export default {
  name: 'CommissionRegistration',
  components: {
    AddCommissionRegDialog
  },
  data() {
    return {
      labelWidth: '120px',
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 提成登记表格数据
      tableData: [],
      loadingUser: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        deptName: null,
        registrationMonth: null,
        registrationStatus: null
      },
      salesmanOptions: [],
      // 批量登记表单验证
      rules: {
        deptId: [{ required: true, message: '请选择公司', trigger: 'change' }],
        salesmanIds: [{ required: true, message: '请选择业务员', trigger: 'change' }],
        registrationMonth: [{ required: true, message: '请选择月份', trigger: 'change' }]
      },
      dateRangeTime: [],
      // 确认对话框显示状态
      confirmDialogVisible: false,
      // 确认表单数据
      confirmForm: {
        deptId: null,
        salesmanIds: [],
        registrationMonth: ''
      },
      deptOptions: undefined,
      defaultProps: {
        children: 'children',
        label: 'label'
      },
      // 用户选项数据
      userOptions: [],
      // 公司选项数据
      companyOptions: [],
      isRowData: {}
    }
  },
  created() {
    this.getList()
  },
  methods: {
    /** 查询提成登记列表 */
    getList() {
      this.loading = true
      listSalesmanCommissionRegist(this.queryParams)
        .then(res => {
          console.log(res, '======提成登记列表')
          this.tableData = res.rows
          this.total = res.total
          this.loading = false
        })
        .catch((error) => {
          console.error('获取提成登记列表失败:', error)
          this.$message.error('获取提成登记列表失败')
          this.loading = false
        })
    },
    getDeptTree() {
      deptTreeSelect().then(res => {
        this.deptOptions = res.data
        this.enabledDeptOptions = this.filterDisabledDept(JSON.parse(JSON.stringify(res.data)))
      })
    },
    // 筛选节点
    filterNode(value, data) {
      if (!value) return true
      return data.label.indexOf(value) !== -1
    },
    // 过滤禁用的部门
    filterDisabledDept(deptList) {
      return deptList.filter(dept => {
        if (dept.disabled) {
          return false
        }
        if (dept.children && dept.children.length) {
          dept.children = this.filterDisabledDept(dept.children)
        }
        return true
      })
    },
    // 节点单击事件
    handleNodeClick(data) {
      // this.queryParams.deptId = data.id;
      // this.handleQuery();
      this.confirmForm.deptId = data.id
    },
    handleCancel() {
      this.confirmDialogVisible = false
      this.confirmForm = {
        deptId: null,
        salesmanIds: [],
        registrationMonth: ''
      }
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
    /** 发起业务员提成 */
    handleBatchRegister() {
      this.getDeptTree()
      this.confirmDialogVisible = true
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
    /** 查看按钮操作 */
    handleView(row) {
      this.$refs.openAddCommissionDialog.dialogVisible = true
      this.isRowData = row
    },
    handleCalc(row) {
      this.$confirm('是否确定重新计算拒绝状态的提成登记?', '重计算', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        reCalcSalesmanRegist({}, row.id).then(res => {
          if (res.code == 200) {
            this.$message.success(res.msg)
            this.getList()
          } else {
            this.$message.error(res.msg)
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消该操作'
        })
      })
    },
    /** 确认提交提成登记 */
    handleConfirmSubmit() {
      if (!this.confirmForm.deptId) {
        this.$message.error('请选择公司！')
        return
      }
      this.$refs['confirmForm'].validate((valid) => {
        if (valid) {
          const params = {
            deptId: this.confirmForm.deptId,
            salesmanIds: this.confirmForm.salesmanIds,
            registrationMonth: this.confirmForm.registrationMonth
          }
          console.log(params, '======确认提交提成登记参数')
          // 调用新增接口
          addSalesmanCommissionRegist(params)
            .then(res => {
              if (res.code == 200) {
                this.$message.success('提成登记发起成功')
                this.confirmDialogVisible = false
                this.getList()
                this.handleCancel()
              }
            })
            .catch(error => {
              console.error('提成登记发起失败:', error)
              this.$message.error('提成登记发起失败')
            })
        }
      })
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

.el-descriptions {
  margin-top: 20px;
}

.success {
  color: #67c23a;
}

.warning {
  color: #e6a23c;
}

.danger {
  color: #f56c6c;
}

/* 确认对话框样式 */
.confirm-dialog .el-dialog__body {
  padding: 20px 25px;
  position: relative;
}

.confirm-form {
  margin-bottom: 20px;
}

.confirm-form .el-form-item {
  margin-bottom: 20px;
}

.dialog-footer {
  text-align: center;
  padding: 20px 0;
}

.confirm-dialog .el-dialog__header {
  padding: 20px 20px 10px;
}

.confirm-dialog .el-dialog__title {
  font-size: 16px;
  font-weight: bold;
}
</style>
