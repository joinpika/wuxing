<template>
  <div class="container">
    <div class="form-head mb-10">
      <el-form
        v-show="showSearch"
        ref="queryParams"
        :model="queryParams"
        size="small"
        :inline="true"
        :label-width="labelWidth"
      >
        <el-form-item label="业务员：" prop="salesmanName">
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
        <el-form-item label="项目：" prop="projectName">
          <el-input
            v-model="queryParams.projectName"
            class="form-input"
            placeholder="请输入查询"
            clearable
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="form-function btn-group">
      <el-button
        v-hasPermi="['bus:BusSalesmanTrackingMonthly:export']"
        type="primary"
        class="form-btn"
        plain
        icon="el-icon-upload"
        size="mini"
        @click="handleExport"
      >导出</el-button>
      <el-button
        v-hasPermi="['bus:BusSalesmanTrackingMonthly:remove']"
        type="primary"
        class="form-btn"
        plain
        icon="el-icon-download"
        size="mini"
        @click="handleImport"
      >导入</el-button>
    </div>
    <div class="form-table">
      <el-table
        show-summary :summary-method="getTableSummaries"
        ref="ownTable"
        v-loading="loading"
        :data="BusSalesmanTrackingMonthlyList"
        border
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="月份" align="center" prop="id" />
        <el-table-column label="业务员" align="center" prop="ownMonth" />
        <el-table-column label="手机号" align="center" prop="deptId" />
        <el-table-column label="公司" align="center" prop="deptName" />
        <el-table-column label="项目" align="center" prop="salesmanId" />
        <el-table-column label="发货数量" align="center" prop="salesmanName" />
        <el-table-column label="前期提成" align="center" prop="earlyTracking" />
        <el-table-column label="后期提成" align="center" prop="lateTracking" />
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryParams.pageNum"
        :limit.sync="queryParams.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList"
      />
    </div>
  </div>
</template>

<script>
import { listBusSalesmanTrackingMonthly, getBusSalesmanTrackingMonthly, delBusSalesmanTrackingMonthly, addBusSalesmanTrackingMonthly, updateBusSalesmanTrackingMonthly } from '@/api/bus/BusSalesmanTrackingMonthly.js'

import { listSalesmanByName } from '@/api/bus/index.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  mixins: [useColumnAutoWidth],
  data() {
    return {
      labelWidth: '120px',
      loadingUser: false,
      salesmanOptions: [],
      // 遮罩层
      loading: false,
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
      // BusSalesmanTrackingMonthly表格数据
      BusSalesmanTrackingMonthlyList: [],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100

      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        ownMonth: [
          { required: true, message: '$comment不能为空', trigger: 'blur' }
        ],
        salesmanId: [
          { required: true, message: '$comment不能为空', trigger: 'blur' }
        ],
        salesmanName: [
          { required: true, message: '业务员不能为空', trigger: 'blur' }
        ]
      }
    }
  },
  watch: {
    BusSalesmanTrackingMonthlyList: {
      handler() {
        this.autoFitColumns('ownTable')
      },
      deep: true
    }
  },
  created() {
    // this.getList();
  },
  mounted() {
    this.autoFitColumns('ownTable')
  },
  methods: {
    handleRowClick(row, column, event) {
      this.$refs.ownTable.toggleRowSelection(row)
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
    handleImport() {

    },
    /** 查询BusSalesmanTrackingMonthly列表 */
    getList() {
      this.loading = true
      listBusSalesmanTrackingMonthly(this.queryParams).then(res => {
        console.log(res, '========查询业务员结果')
        this.BusSalesmanTrackingMonthlyList = res.rows
        this.total = res.total
        this.loading = false
        this.autoFitColumns('ownTable')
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
        ownMonth: null,
        deptId: null,
        deptName: null,
        salesmanId: null,
        salesmanName: null,
        phone: null,
        projectId: null,
        projectName: null,
        deliveryWeight: null,
        earlyTracking: null,
        lateTracking: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        delFlag: null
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
      this.resetForm('queryParams')
      this.handleQuery()
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset()
      this.open = true
      this.title = '添加BusSalesmanTrackingMonthly'
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset()
      const id = row.id || this.ids
      getBusSalesmanTrackingMonthly(id).then(res => {
        this.form = res.data
        this.open = true
        this.title = '修改BusSalesmanTrackingMonthly'
      })
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateBusSalesmanTrackingMonthly(this.form).then(res => {
              this.$modal.msgSuccess('修改成功')
              this.open = false
              this.getList()
            })
          } else {
            addBusSalesmanTrackingMonthly(this.form).then(res => {
              this.$modal.msgSuccess('新增成功')
              this.open = false
              this.getList()
            })
          }
        }
      })
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids
      this.$modal.confirm('是否确认删除BusSalesmanTrackingMonthly编号为"' + ids + '"的数据项？').then(function() {
        return delBusSalesmanTrackingMonthly(ids)
      }).then(() => {
        this.getList()
        this.$modal.msgSuccess('删除成功')
      }).catch(() => { })
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/BusSalesmanTrackingMonthly/export', {
        ...this.queryParams
      }, `BusSalesmanTrackingMonthly_${new Date().getTime()}.xlsx`)
    }
  }
}
</script>
<style scoped lang="scss">
.form-input {
  width: 220px;
}
</style>
