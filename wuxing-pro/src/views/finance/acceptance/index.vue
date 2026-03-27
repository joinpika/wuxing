<template>
  <div class="container">
    <div class="padding-form">
      <!-- Tab页签 -->
      <el-tabs v-model="activeTab" class="acceptance-tabs" @tab-click="handleTabClick">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待审核" name="pending" />
        <el-tab-pane label="已完成" name="completed" />
        <el-tab-pane label="审核驳回" name="rejected" />
      </el-tabs>

      <!-- 搜索组件 -->
      <el-form v-show="showSearch" ref="queryForm" :model="queryParams" size="small" :inline="true" label-width="80px">
        <el-form-item label="客户名称:" prop="companyId">
          <el-select v-model="queryParams.companyId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="结算状态:" prop="discountStatus">
          <el-select v-model="queryParams.discountStatus" class="form-input" placeholder="全部" filterable clearable>
            <el-option label="全部" value="" />
            <el-option label="已结算" value="1" />
            <el-option label="未结算" value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 表格上方按钮 -->
    <div class="form-function">
      <el-button
        v-hasPermi="['finance:acceptance:add']"
        type="primary"
        plain
        icon="el-icon-plus"
        class="form-btn"
        size="mini"
        @click="handleAdd('add', '')"
      >新增</el-button>
      <el-button
        v-hasPermi="['finance:acceptance:export']"
        type="warning"
        plain
        icon="el-icon-download"
        class="form-btn"
        size="mini"
        @click="handleExport"
      >导出</el-button>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table
        ref="mainTable"
        show-summary :summary-method="getTableSummaries"
        v-loading="loading"
        :data="tableData"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        border
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="客户名称" align="center" prop="companyName" />
        <el-table-column label="本方公司" align="center" prop="deptName" />
        <el-table-column label="项目名称" align="center" prop="projectName" />
        <el-table-column label="审核状态" align="center" prop="auditStatus">
          <template slot-scope="scope">
            <!-- 0-未审核 1-待审核 2-审核通过 3-审核驳回 -->
            <span v-if="scope.row.auditStatus === 0">未审核</span>
            <span v-if="scope.row.auditStatus === 1" class="primary">待审核</span>
            <span v-if="scope.row.auditStatus === 2" class="success">审核通过</span>
            <span v-if="scope.row.auditStatus === 3" class="danger">审核驳回</span>
          </template>
        </el-table-column>
        <el-table-column label="承兑贴息金额" align="center" prop="discountAmount" />
        <el-table-column label="备注" align="center" prop="remarks" />
        <el-table-column label="结算状态" align="center" prop="discountStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.discountStatus === 0" class="danger">未结算</span>
            <span v-if="scope.row.discountStatus === 1" class="success">已结算</span>
          </template>
        </el-table-column>
        <el-table-column label="创建人" align="center" prop="createByName" />
        <el-table-column label="创建时间" align="center" prop="createTime">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.createTime, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <el-table-column label="审批人" align="center" prop="auditorName" />
        <el-table-column label="审批时间" align="center" prop="auditDate">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.auditDate, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button
              v-hasPermi="['finance:acceptance:query']"
              size="mini"
              type="text"
              icon="el-icon-view"
              @click="handleAdd('check', scope.row)"
            >查看</el-button>
            <el-button
              type="text"
              icon="el-icon-chat-line-square"
              class="form-btn-function"
              @click="handleApproval(scope.row)"
            >审核流程</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页组件 -->
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryParams.pageNum"
        :limit.sync="queryParams.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList"
      />
    </div>

    <el-drawer :title="title" :visible.sync="drawer" :direction="direction" size="50%" :before-close="handleClose">
      <el-form ref="form" :model="form" :rules="rules" label-width="130px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="本方公司" prop="deptId">
              <el-select
                v-model="form.deptId"
                :disabled="isType === 'check'"
                placeholder="请选择"
                style="width: 90%"
                clearable
                filterable
              >
                <el-option
                  v-for="item in companyOptions"
                  :key="item.deptId"
                  :label="item.deptName"
                  :value="item.deptId"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="客户" prop="companyId">
              <el-select
                v-model="form.companyId"
                :disabled="isType === 'check'"
                placeholder="请选择"
                style="width: 90%"
                clearable
                filterable
                @change="onCustomerChange"
              >
                <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 客户信息提示区域 -->
        <!-- <div v-if="form.customerName" style="display: flex; justify-content: right; width: 90%"> -->
        <div style="display: flex; justify-content: center; width: 90%">
          <div class="customer-info-panel">
            <div class="info-row">
              <span class="info-label">已下单未发货：</span>
              <span class="info-value">{{ customerInfo.orderNoDeliveryAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">已发货未结算：</span>
              <span class="info-value">{{ customerInfo.deliveredUnsettledAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">已结算：</span>
              <span class="info-value">{{ customerInfo.settledAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">账期：</span>
              <span class="info-value">{{ customerInfo.accountPeriod || "0" }}天</span>
            </div>
            <div class="info-row">
              <span class="info-label">已开票：</span>
              <span class="info-value">{{ customerInfo.invoicedAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">未开票：</span>
              <span class="info-value">{{ customerInfo.unInvoicedAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">已收款：</span>
              <span class="info-value">{{ customerInfo.receivedAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">应收款：</span>
              <span class="info-value">{{ customerInfo.shouldReceiveAmount || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">额度：</span>
              <span class="info-value">{{ customerInfo.financingLimit || "0.00" }} 万元</span>
            </div>
          </div>
        </div>
        <el-row>
          <el-col :span="24">
            <el-form-item label="项目名称：" prop="projectName">
              <el-select
                v-model="form.projectName"
                :disabled="isType === 'check'"
                placeholder="请输入查询"
                style="width: 90%"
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
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="承兑贴息金额" prop="discountAmount">
              <el-input
                v-model="form.discountAmount"
                type="number"
                :disabled="isType === 'check'"
                placeholder="请输入"
                style="width: 90%"
                :min="0"
                :precision="0"
                controls-position="right"
                size="small"
                @focus="clearZero()"
                @blur="fillZero()"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remarks">
              <el-input
                v-model="form.remarks"
                :disabled="isType === 'check'"
                type="textarea"
                placeholder="请输入"
                :rows="3"
                style="width: 90%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="附件" prop="attachmentIds">
              <div :class="{ 'disabled-upload': isType === 'check' }">
                <multiple-upload v-model="form.attachmentIds" />
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div v-if="isType === 'add'" class="drawer-footer">
        <el-button type="primary" class="form-btn" @click="submitForm">确 定</el-button>
        <el-button class="form-btn" @click="handleClose">取 消</el-button>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import { listCustomer, getCustomer, getCustomerFinanceStatus } from '@/api/bus/customer.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index.js'
import { listFinanceAcceptanceDiscount, addFinanceAcceptanceDiscount, approvalDiscount } from '@/api/bus/financeAcceptanceDiscount.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  name: 'Acceptance',
  mixins: [useColumnAutoWidth],
  components: {
    MultipleUpload
  },
  data() {
    return {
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
      // 承兑贴息表格数据
      tableData: [],
      // 弹出层标题
      title: '',
      // 当前激活的Tab
      activeTab: 'all',
      // 客户选项
      customerOptions: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        customerName: null,
        discountStatus: null,
        auditStatus: null
      },
      companyOptions: [],
      // 表单参数
      form: {
        deptId: null,
        companyId: null,
        discountAmount: null,
        projectName: null,
        remarks: '',
        attachmentIds: []
      },
      // 客户信息
      customerInfo: {},
      // 文件列表
      fileList: [],
      // 表单校验
      rules: {
        projectName: [{ required: true, message: '请选择项目', trigger: 'change' }],
        deptId: [
          { required: true, message: '请选择本方公司', trigger: 'change' }
        ],
        companyId: [
          { required: true, message: '请选择客户', trigger: 'change' }
        ],
        discountAmount: [
          { required: true, message: '承兑贴息金额不能为空', trigger: 'blur' },
          {
            pattern: /^\d+(\.\d{1,2})?$/,
            message: '请输入正确的金额格式',
            trigger: 'blur'
          }
        ]
      },
      isType: '',
      isRowData: {},
      drawer: false,
      direction: 'rtl',
      projectOptions: [],
      financialRaw: {}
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
    this.getCustomerList()
    this.getCompanyList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    handleRowClick(row, column, cell, event) {
      this.$refs.ownTable.toggleRowSelection(row)
    },
    // 聚焦时清掉 0
    clearZero() {
      if (this.form.discountAmount === 0) this.form.discountAmount = ''
    },
    // 失焦时补回 0
    fillZero() {
      if (this.form.discountAmount === '' || this.form.discountAmount == null) this.form.discountAmount = 0
      // 2. 负数/0 拦截
      const val = Number(this.form.discountAmount)
      if (val < 0) this.form.discountAmount = 0 // 静默重置
    },
    onCustomerChange(customerId) {
      if (!customerId) return
      this.getCustomerFinance(customerId)
      this.getCustomerTerms(customerId)
    },

    getCustomerTerms(customerId) {
      getCustomer(customerId).then(res => {
        if (res.code === 200) {
          const { accountPeriod, financingLimit } = res.data
          // ① 写进原始对象
          this.financialRaw.accountPeriod = accountPeriod // 账期
          this.financialRaw.financingLimit = financingLimit // 额度
          this.buildFinancialSummary()
        }
      })
    },

    getCustomerFinance(customerId) {
      getCustomerFinanceStatus(customerId).then(res => {
        if (res.code === 200) {
          // 1. 先保存财务主数据
          this.financialRaw = { ...this.financialRaw, ...res.data }
          this.buildFinancialSummary()
        }
      })
    },
    buildFinancialSummary() {
      this.customerInfo = this.financialRaw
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
        console.log('error', error)
        this.projectOptions = []
      }).finally(() => {
        this.loading = false
      })
    },
    /** 查询承兑贴息列表 */
    getList() {
      this.loading = true
      // 模拟数据，实际项目中需要调用API
      listFinanceAcceptanceDiscount(this.queryParams).then((res) => {
        console.log(res, '========承兑贴息列表')
        if (res.code === 200) {
          this.tableData = res.rows
          this.total = res.total
          this.loading = false
          this.autoFitColumns('mainTable')
        }
      })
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
        // console.log(res, '========所有本方公司')
        if (res.code === 200) {
          this.companyOptions = res.data
        }
      })
    },
    // 标签页切换
    handleTabClick(tab) {
      if (tab.name === 'all') {
        this.queryParams.auditStatus = null
      } else if (tab.name === 'pending') {
        this.queryParams.auditStatus = 1
      } else if (tab.name === 'completed') {
        this.queryParams.auditStatus = 2
      } else if (tab.name === 'rejected') {
        this.queryParams.auditStatus = 3
      }
      console.log(tab.name, '========标签页切换', this.queryParams.auditStatus)
      this.getList()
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
    handleApproval(row) {
      this.$router.push({
        path: '/salesManagement/review',
        query: {
          row: JSON.stringify(row)
        }
      })
    },
    handleAdd(type, row) {
      console.log(type, row, '====handle====')
      // 1. 先清空客户信息
      this.customerInfo = {}
      this.financialRaw = {}
      this.isType = type
      this.isRowData = row
      if (type === 'add') {
        this.title = '新增承兑贴息'
      } else if (type === 'check') {
        if (row.attachmentIds) {
          this.form.attachmentIds = row.attachmentIds.split(',')
        }
        this.form.deptId = row.deptId
        this.form.projectName = row.projectId
        this.form.companyId = row.companyId
        this.form.discountAmount = row.discountAmount
        this.form.remarks = row.remarks
        console.log(this.form, '========查看')
        this.title = '查看'

        if (!row.companyId) return
        this.getCustomerFinance(row.companyId)
        this.getCustomerTerms(row.companyId)
      }
      this.drawer = true
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        'bus/financeAcceptanceDiscount/export',
        {
          ...this.queryParams
        },
        `承兑贴息_${new Date().getTime()}.xlsx`
      )
    },
    handleClose() {
      this.drawer = false
      this.form = {
        deptId: null,
        companyId: null,
        discountAmount: null,
        projectName: null,
        remarks: '',
        attachmentIds: []
      }
      this.customerInfo = {}
      this.financialRaw = {}
      this.$refs.form.resetFields()
    },
    /** 提交表单 */
    submitForm() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          if (this.form.discountAmount <= 0) {
            this.$message.error('承兑贴息金额必须大于0')
            return
          }
          const params = {
            deptId: this.form.deptId,
            companyId: this.form.companyId,
            discountAmount: this.form.discountAmount,
            projectId: this.form.projectName,
            remarks: this.form.remarks,
            attachmentIds: this.form.attachmentIds ? this.form.attachmentIds.join(',') : ''
          }
          addFinanceAcceptanceDiscount(params).then(res => {
            console.log(res, '========新增承兑贴息')
            if (res.code === 200) {
              this.$modal.msgSuccess('新增成功')
              if (res.data) {
                this.getReview(res.data)
              }
              this.drawer = false
              this.getList()
            }
          })
        }
      })
    },
    getReview(id) {
      approvalDiscount({}, id).then(res => {
        if (res.code == 200) {
          this.$message.success('已进入审批流程!')
          this.getList()
        }
      })
    },
    /** 文件上传相关方法 */
    handleRemove(file, fileList) {
      console.log(file, fileList)
    },
    handlePreview(file) {
      console.log(file)
    },
    handleExceed(files, fileList) {
      this.$message.warning(
        `当前限制选择 5 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length
        } 个文件`
      )
    },
    beforeRemove(file, fileList) {
      return this.$confirm(`确定移除 ${file.name}？`)
    }
  }
}
</script>

<style lang="scss" scoped>
.acceptance-tabs {
  margin-bottom: 20px;
}

.disabled-upload {
  pointer-events: none;
  opacity: 0.6;
}

.dialog-footer {
  text-align: center;
}

.customer-info-panel {
  background-color: #f0f0f0;
  border-radius: 4px;
  padding: 15px;
  margin-bottom: 20px;
  border: 1px solid #e0e0e0;
  width: 450px;
  box-sizing: border-box;

  .info-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
    font-size: 14px;

    &:last-child {
      margin-bottom: 0;
    }

    .info-label {
      color: #333;
      font-weight: 500;
    }

    .info-value {
      color: #666;
    }
  }
}

.upload-demo {
  width: 100%;
}

.el-upload__tip {
  font-size: 12px;
  color: #909399;
  margin-top: 7px;
}
</style>
