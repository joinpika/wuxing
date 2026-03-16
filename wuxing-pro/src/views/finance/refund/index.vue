<template>
  <div class="container">
    <div class="padding-form" style="margin-top:0;">
      <el-tabs v-model="activeTab" class="rebate-tabs" @tab-click="handleTabClick">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待审核" name="pending" />
        <el-tab-pane label="审核通过" name="completed" />
        <el-tab-pane label="驳回" name="rejected" />
      </el-tabs>
      <el-form v-show="showSearch" ref="queryParams" :model="queryParams" :inline="true" :label-width="labelWidth">
        <!-- <el-form-item label="项目名称:">
          <el-select
            v-model="queryParams.projectId"
            placeholder="请输入查询"
            clearable
            filterable
            :remote="true"
            class="form-input"
            :remote-method="remoteMethod"
            :loading="loadingPro"
          >
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item> -->
        <el-form-item label="时间段:">
          <el-date-picker
            v-model="dateBackRange"
            class="form-input"
            value-format="yyyy-MM-dd HH:mm:ss"
            type="daterange"
            range-separator="-"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            :default-time="['00:00:00', '23:59:59']"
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
        v-hasPermi="['finance:refund:add']"
        type="primary"
        plain
        icon="el-icon-plus"
        class="form-btn"
        size="mini"
        @click="handleAdd('add', '')"
      >新增</el-button>
      <el-button
        v-hasPermi="['finance:refund:export']"
        type="primary"
        plain
        icon="el-icon-download"
        class="form-btn"
        size="mini"
        @click="handleExport"
      >导出</el-button>
      <el-button
        v-hasPermi="['finance:refund:import']"
        type="primary"
        plain
        icon="el-icon-upload2"
        size="mini"
        class="form-btn"
        @click="handleImport"
      >导入</el-button>
    </div>

    <div class="form-table">
      <el-table ref="mainTable" show-summary :summary-method="getTableSummaries" v-loading="loading" :data="tableData" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600" border>
        <el-table-column label="客户名称" align="center" prop="companyName" />
        <el-table-column label="本方公司" align="center" prop="deptName" />
        <el-table-column label="退款金额" align="center" prop="refundAmount">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.refundAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="备注" align="center" prop="remark" />
        <el-table-column label="审批状态" align="center" prop="auditStatus">
          <template slot-scope="scope">
            <!-- 1-待审核 2-审核通过 3-审核驳回 -->
            <span v-if="scope.row.auditStatus === 0">未提交</span>
            <span v-if="scope.row.auditStatus === 1">待审核</span>
            <span v-else-if="scope.row.auditStatus === 2">审核通过</span>
            <span v-else-if="scope.row.auditStatus === 3">审核驳回</span>
          </template>
        </el-table-column>
        <el-table-column label="退款状态" align="center" prop="refundStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.refundStatus === 1">已退款</span>
            <span v-if="scope.row.refundStatus === 2">未退款</span>
          </template>
        </el-table-column>
        <el-table-column label="创建人" align="center" prop="createByName" />
        <el-table-column label="创建时间" align="center" prop="createTime">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button
              v-hasPermi="['finance:refund:view']"
              size="mini"
              type="text"
              icon="el-icon-view"
              @click="handleAdd('check', scope.row)"
            >查看</el-button>
            <el-button
              v-if="scope.row.refundStatus === 2 && scope.row.auditStatus === 2"
              type="text"
              size="mini"
              class="form-btn-function"
              icon="el-icon-money"
              @click="handleRefund(scope.row)"
            >退款</el-button>
            <el-button
              type="text"
              size="mini"
              icon="el-icon-chat-line-square"
              class="form-btn-function"
              @click="handleApproval(scope.row)"
            >审核流程</el-button>
          </template>
        </el-table-column>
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

    <!-- 新增弹窗 -->
    <el-dialog :title="title" :visible.sync="dialogVisible" width="500px" :before-close="handleClose">
      <!-- 弹窗内容 -->
      <el-form ref="addForm" :model="addForm" :rules="rules" label-width="100px">
        <el-form-item label="客户名称：" prop="companyId">
          <el-select v-model="addForm.companyId" :disabled="isType === 'check'" placeholder="请选择" style="width: 100%;">
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="本方公司：" prop="deptId">
          <el-select
            v-model="addForm.deptId"
            :disabled="isType === 'check'"
            placeholder="请选择"
            style="width: 100%;"
            clearable
          >
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="退款金额：" prop="refundAmount">
          <el-input
            v-model="addForm.refundAmount"
            :disabled="isType === 'check'"
            placeholder="请输入"
            style="width: 100%;"
          />
        </el-form-item>
        <el-form-item label="备注：" prop="remark">
          <el-input
            v-model="addForm.remark"
            :disabled="isType === 'check'"
            placeholder="请输入"
            type="textarea"
            style="width: 100%;"
          />
        </el-form-item>
      </el-form>
      <div v-if="isType === 'add'" slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="handleClose">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listProjectLibrary, approvalDiscount } from '@/api/bus/projectLibrary.js'
import { listCustomerAll, listOurCompanyAll } from '@/api/bus/index.js'
import { listBusFinanceRefund, addBusFinanceRefund, updateBusFinanceRefund } from '@/api/bus/financeRefund.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  name: 'Refund',
  mixins: [useColumnAutoWidth],
  data() {
    return {
      // 遮罩层
      loading: false,
      labelWidth: '100px',
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 退款表格数据
      tableData: [],
      // 项目选项
      projectOptions: [],
      dateBackRange: [],
      addForm: {
        companyId: null,
        deptId: null,
        refundAmount: null,
        remark: ''
      },
      activeTab: 'all',
      loadingPro: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        projectId: null,
        auditStatus: null,
        beginTime: '',
        endTime: ''
      },
      dialogVisible: false,
      customerOptions: [],
      companyOptions: [],
      rules: {
        companyId: [{ required: true, message: '请选择客户名称', trigger: 'blur' }],
        deptId: [{ required: true, message: '请选择本方公司', trigger: 'blur' }],
        refundAmount: [{ required: true, message: '请输入退款金额', trigger: 'blur' }],
        remark: [{ required: true, message: '请输入备注', trigger: 'blur' }]
      },
      isType: '',
      title: ''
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
    this.getProjectOptions()
    this.getCustomerList()
    this.getCompanyList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    handleRefund(row) {
      console.log('row', row)
      console.log('row', row.refundAmounts)
      // 金额取 row 里的字段，这里示例用 row.payAmount，按实际改
      const amount = Number(row.refundAmount || 0).toFixed(2)
      console.log('amount', amount)

      this.$confirm(
        `本次退款金额 ${amount}，是否确认已退款？`,
        '确认退款',
        {
          confirmButtonText: '确认',
          cancelButtonText: '返回',
          type: 'warning',
          center: true,
          customClass: 'refund-confirm-box' // 如需自己写样式
        }
      ).then(() => {
        // 点“确认”
        return updateBusFinanceRefund({ id: row.id, refundStatus: 1 }) // 换成你的退款接口
      }).then(res => {
        if (res.code === 200) {
          this.$message.success('退款成功')
          // 刷新列表
          this.getList()
        } else {
          this.$message.error(res.msg || '退款失败')
        }
      }).catch(() => {
        // 点“返回”或右上角 × 都会进这里，什么都不做
      })
    },
    // 标签页切换
    handleTabClick(tab) {
      this.activeTab = tab.name
      this.queryParams.pageNum = 1
      this.getList()
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code === 200) {
          this.customerOptions = res.rows
        }
      })
    },
    getCompanyList() {
      listOurCompanyAll().then(res => {
        console.log(res, '========所有本方公司')
        if (res.code === 200) {
          this.companyOptions = res.data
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
      this.loadingPro = true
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
        this.projectOptions = []
      }).finally(() => {
        this.loadingPro = false
      })
    },
    /** 查询退款列表 */
    getList() {
      this.loading = true
      this.queryParams.auditStatus = null
      switch (this.activeTab) {
        case 'pending': // 待审核
          this.queryParams.auditStatus = 1
          break
        case 'completed': // 已完成
          this.queryParams.auditStatus = 2
          break
        case 'rejected': // 审核驳回
          this.queryParams.auditStatus = 3
          break
        default: // 全部
          break
      }
      const params = {
        ...this.queryParams,
        beginTime: this.dateBackRange?.[0] || '',
        endTime: this.dateBackRange?.[1] || ''
      }
      listBusFinanceRefund(params).then(res => {
        if (res.code === 200) {
          this.tableData = res.rows || []
          this.total = res.total || 0
          this.loading = false
          this.autoFitColumns('mainTable')
        }
      })
    },
    // handleTabClick(tab) {
    //   if (tab.name == 'all') {
    //     this.queryParams.auditStatus = null
    //   } else if (tab.name == 'pending') {
    //     this.queryParams.auditStatus = 1
    //   } else if (tab.name == 'approved') {
    //     this.queryParams.auditStatus = 2
    //   } else if (tab.name == 'rejected') {
    //     this.queryParams.auditStatus = 3
    //   }
    //   this.getList()
    // },
    /** 获取项目选项 */
    getProjectOptions() {
      // 模拟获取项目列表，实际项目中需要调用API
      this.projectOptions = [
        { value: '项目A', label: '项目A' },
        { value: '项目B', label: '项目B' },
        { value: '项目C', label: '项目C' }
      ]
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
    /** 新增按钮操作 */
    handleAdd(type, row) {
      this.isType = type
      if (type === 'add') {
        this.addForm = {
          companyId: null,
          deptId: null,
          refundAmount: null,
          remark: ''
        }
        this.title = '新增'
      } else if (type === 'check') {
        this.addForm = {
          ...row
        }
        this.title = '查看'
      }
      this.dialogVisible = true
    },
    handleApproval(row) {
      this.$router.push({
        path: '/salesManagement/review',
        query: {
          row: JSON.stringify(row)
        }
      })
    },
    handleClose() {
      this.addForm = {
        companyId: null,
        deptId: null,
        refundAmount: null,
        remark: ''
      }
      this.dialogVisible = false
    },
    submitForm() {
      this.$refs['addForm'].validate((valid) => {
        if (valid) {
          const params = {
            companyId: this.addForm.companyId,
            deptId: this.addForm.deptId,
            refundAmount: this.addForm.refundAmount,
            remark: this.addForm.remark
          }
          addBusFinanceRefund(params).then(res => {
            console.log(res, '========新增退款记录')
            if (res.code === 200) {
              this.$message.success('新增退款记录成功')
              if (res.data) {
                this.getReview(res.data)
              }
              this.dialogVisible = false
              this.getList()
            }
          })
        }
      })
    },
    getReview(id) {
      approvalDiscount({}, id).then(res => {
        if (res.code === 200) {
          this.$message.success('已进入审批流程!')
          this.getList()
        }
      })
    },
    /** 导出按钮操作 */
    handleExport() {
      // 导出退款记录逻辑
      this.$message.info('导出退款记录功能待实现')
    },
    /** 导入按钮操作 */
    handleImport() {
      // 导入退款记录逻辑
      this.$message.info('导入退款记录功能待实现')
    },
    /** 格式化金额 */
    formatAmount(amount) {
      if (!amount) return '0.00'
      return new Intl.NumberFormat('zh-CN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(amount)
    }
  }
}
</script>

<style lang="scss" scoped>
.rebate-tabs {
  margin-bottom: 20px;
}

.rebate-tabs .el-tabs__item {
  font-size: 14px;
  padding: 0 20px;
}

.rebate-tabs .el-tabs__item.is-active {
  color: #409eff;
  font-weight: bold;
}
</style>
