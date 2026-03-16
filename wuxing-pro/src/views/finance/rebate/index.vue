<template>
  <div class="container">
    <div class="padding-form">
      <!-- 标签页 -->
      <el-tabs v-model="activeTab" class="rebate-tabs" @tab-click="handleTabClick">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待审核" name="pending" />
        <el-tab-pane label="审核通过" name="approved" />
        <el-tab-pane label="审核驳回" name="rejected" />
      </el-tabs>
      <!-- 搜索表单 -->
      <el-form v-show="showSearch" ref="queryParams" :model="queryParams" size="small" :inline="true" label-width="80px">
        <el-form-item label="客户名称:" prop="companyId">
          <el-select v-model="queryParams.companyId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="结算状态:" prop="rebateStatus">
          <el-select v-model="queryParams.rebateStatus" placeholder="全部" clearable class="form-input" filterable>
            <el-option label=" 全部" value="" />
            <el-option label="未结算" value="0" />
            <el-option label="已结算" value="1" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮 -->
    <div class="form-function">
      <el-button
        type="primary"
        plain
        icon="el-icon-plus"
        class="form-btn"
        size="mini"
        @click="handleAdd('add', '')"
      >新增</el-button>
      <el-button
        type="primary"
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
        :data="rebateList"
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
        <el-table-column label="返利金额" align="center" prop="rebateAmount" />
        <el-table-column label="审核状态" align="center" prop="auditStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.auditStatus === 0" class="primary">未审核</span>
            <span v-if="scope.row.auditStatus === 1" class="primary">待审核</span>
            <span v-else-if="scope.row.auditStatus === 2" class="success">审核通过</span>
            <span v-else-if="scope.row.auditStatus === 3" class="danger">审核驳回</span>
            <span v-else class="warning">{{ scope.row.auditStatus }}</span>
          </template>
        </el-table-column>
        <el-table-column label="备注" align="center" prop="remarks" />
        <el-table-column label="结算状态" align="center" prop="rebateStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.rebateStatus === 0" class="warning">未结算</span>
            <span v-else-if="scope.row.rebateStatus === 1" class="success">已结算</span>
            <span v-else class="warning">{{ scope.row.rebateStatus }}</span>
          </template>
        </el-table-column>
        <el-table-column label="创建人" align="center" prop="createByName" />
        <el-table-column label="创建时间" align="center" prop="createTime" />
        <el-table-column label="审批人" align="center" prop="auditorName" />
        <el-table-column label="审核时间" align="center" prop="auditDate" />
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button size="mini" type="text" icon="el-icon-view" @click="handleAdd('check', scope.row)">查看</el-button>
            <!-- v-if="scope.row.auditStatus == 0" -->
            <!-- 0-未审核 状态下可以发起审核 -->
            <el-button
              type="text"
              icon="el-icon-chat-line-square"
              class="form-btn-function"
              @click="handleApproval(scope.row)"
            >审核流程</el-button>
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

    <!-- 新增查看返利对话框 -->
    <el-drawer :title="title" :visible.sync="open" :direction="direction" size="50%" :before-close="handleClose">
      <el-form ref="form" :model="form" :rules="rules" label-width="100px" class="dialog-form">
        <el-row>
          <el-col :span="12">
            <el-form-item label="本方公司:" prop="deptId">
              <el-select
                v-model="form.deptId"
                placeholder="请选择"
                :disabled="isType === 'check'"
                style="width: 100%"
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
          <el-col :span="12">
            <el-form-item label="客户:" prop="companyId">
              <el-select
                v-model="form.companyId"
                placeholder="请选择"
                :disabled="isType === 'check'"
                style="width: 100%"
                clearable
                filterable
                @change="handleCustomerChange"
              >
                <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 金额信息显示区域 -->
        <div class="amount-info-section">
          <div class="amount-item">
            <span class="amount-label">应收款:</span>
            <span class="amount-value red">{{ infoStatic.shouldReceiveAmount || 0 }}</span>
          </div>
          <div class="amount-item">
            <span class="amount-label">已收款:</span>
            <span class="amount-value">{{ infoStatic.receivedAmount || 0 }}</span>
          </div>
          <div class="amount-item">
            <span class="amount-label">已开票:</span>
            <span class="amount-value">{{ infoStatic.invoicedAmount || 0 }}</span>
          </div>
          <div class="amount-item">
            <span class="amount-label">未开票:</span>
            <span class="amount-value">{{ infoStatic.unInvoicedAmount || 0 }}</span>
          </div>
        </div>
        <el-row>
          <!-- <el-col :span="12">
            <el-form-item label="项目名称：" prop="projectName">
              <el-select
                v-model="form.projectName"
                :disabled="isType === 'check'"
                placeholder="请输入查询"
                style="width: 100%"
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
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="返利金额:" prop="rebateAmount">
              <div class="rebate-amount-container">
                <el-input
                  v-model="form.rebateAmount"
                  type="number"
                  :disabled="isType === 'check'"
                  placeholder="请输入"
                  style="width: 100%"
                  :min="0"
                  :precision="0"
                  controls-position="right"
                  size="small"
                  @focus="clearZero()"
                  @blur="fillZero()"
                />
                <!-- <div class="rebate-tooltip">
              <div class="tooltip-number">2</div>
              <div class="tooltip-content">
                <div class="tooltip-title">带出的内容包括计算保证金一致</div>
                <div class="tooltip-detail">详情</div>
              </div>
            </div> -->
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="月份:" prop="rebateMonth">
              <el-date-picker
                v-model="form.rebateMonth"
                :disabled="isType === 'check'"
                style="width: 100%"
                value-format="yyyy-MM"
                type="month"
                placeholder="选择月"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 备注 -->
        <el-form-item label="备注:" prop="remarks">
          <el-input
            v-model="form.remarks"
            type="textarea"
            :disabled="isType === 'check'"
            placeholder="请输入"
            :rows="4"
            style="width: 100%"
          />
        </el-form-item>

        <!-- 附件 -->
        <el-form-item label="附件:" prop="attachmentIds">
          <!-- <el-upload
            class="upload-demo"
            action="#"
            :on-preview="handlePreview"
            :on-remove="handleRemove"
            :file-list="fileList"
            :auto-upload="false"
          >
            <el-button size="small" type="primary">上传</el-button>
            <div slot="tip" class="el-upload__tip">支持上传jpg,jpeg,png,pdf</div>
          </el-upload> -->
          <!-- <CustomUpload v-model="form.attachment" /> -->
          <!-- <custom-upload v-model="form.attachmentIds" :max-size="10" accept=".jpg,.jpeg,.png,.pdf" /> -->
          <!-- <span>支持上传jpeg,jpg,png,pdf格式文件</span> -->
          <div :class="{ 'disabled-upload': isType === 'check' }">
            <multiple-upload v-model="form.attachmentIds" />
          </div>
        </el-form-item>
      </el-form>
      <div v-if="isType === 'add'" class="drawer-footer">
        <el-button type="primary" class="form-btn" @click="submitForm">提交</el-button>
        <el-button class="form-btn" @click="handleClose">取消</el-button>
      </div>

    </el-drawer>

    <!-- 查看详情对话框 -->
    <!-- <el-dialog title="返利详情" :visible.sync="detailVisible" width="800px" append-to-body>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="客户名称">{{ detailData.customerName }}</el-descriptions-item>
        <el-descriptions-item label="本方公司">{{ detailData.ourCompany }}</el-descriptions-item>
        <el-descriptions-item label="项目名称">{{ detailData.projectName }}</el-descriptions-item>
        <el-descriptions-item label="审核状态">
          <el-tag v-if="detailData.auditStatus === '审核通过'" type="success">审核通过</el-tag>
          <el-tag v-else-if="detailData.auditStatus === '待审核'" type="warning">待审核</el-tag>
          <el-tag v-else-if="detailData.auditStatus === '审核驳回'" type="danger">审核驳回</el-tag>
          <el-tag v-else type="info">{{ detailData.auditStatus }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="经营状况">
          <el-tag v-if="detailData.businessStatus === '已结算'" type="success">已结算</el-tag>
          <el-tag v-else-if="detailData.businessStatus === '未结算'" type="warning">未结算</el-tag>
          <el-tag v-else type="info">{{ detailData.businessStatus }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="登记人">{{ detailData.registrar }}</el-descriptions-item>
        <el-descriptions-item label="登记时间">{{ detailData.registrationTime }}</el-descriptions-item>
        <el-descriptions-item label="申请人">{{ detailData.applicant }}</el-descriptions-item>
        <el-descriptions-item label="申请时间">{{ detailData.applyTime }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ detailData.remark || '无' }}</el-descriptions-item>
      </el-descriptions>
      <div slot="footer" class="dialog-footer">
        <el-button @click="detailVisible = false">关 闭</el-button>
      </div>
    </el-dialog> -->
  </div>
</template>

<script>
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import CustomUpload from '@/components/upload/upload.vue'
import { listFinanceRebate, addFinanceRebate, approvalRebate } from '@/api/bus/financeRebate.js'
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index.js'
import { getCustomerFinanceStatus } from '@/api/bus/customer.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  name: 'FinanceRebate',
  mixins: [useColumnAutoWidth],
  components: {
    CustomUpload,
    MultipleUpload
  },
  data() {
    return {
      projectOptions: [],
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
      // 返利表格数据
      rebateList: [],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      // 详情对话框显示状态
      // detailVisible: false,
      // 详情数据
      detailData: {},
      // 当前激活的标签页
      activeTab: 'all',
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        customerName: null,
        rebateStatus: null,
        auditStatus: null
      },
      // 表单参数
      form: {},
      // 文件列表
      fileList: [],
      // 表单校验
      rules: {
        projectName: [{ required: true, message: '请选择项目', trigger: 'change' }],
        deptId: [{ required: true, message: '请选择本方公司', trigger: 'change' }],
        companyId: [{ required: true, message: '请选择客户名称', trigger: 'change' }],
        rebateAmount: [{ required: true, message: '请输入返利金额', trigger: 'blur' }],
        rebateMonth: [{ required: true, message: '请选择月份', trigger: 'blur' }]
      },
      fileUrl: [],
      customerOptions: [],
      companyOptions: [],
      isType: '',
      isRowData: {},
      direction: 'rtl',
      infoStatic: {}
    }
  },
  watch: {
    rebateList: {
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
      if (this.form.rebateAmount === 0) this.form.rebateAmount = ''
    },
    // 失焦时补回 0
    fillZero() {
      if (this.form.rebateAmount === '' || this.form.rebateAmount == null) this.form.rebateAmount = 0
      // 2. 负数/0 拦截
      const val = Number(this.form.rebateAmount)
      if (val < 0) this.form.rebateAmount = 0 // 静默重置
    },
    handleCustomerChange(value) {
      if (value) {
        this.getDetailInfo(value)
      } else {
        this.infoStatic = {}
      }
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
    /** 查询返利列表 */
    getList() {
      this.loading = true
      listFinanceRebate(this.queryParams).then(res => {
        console.log(res, '========返利列表')
        if (res.code === 200) {
          this.loading = false
          this.rebateList = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable')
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
      // this.queryParams.auditStatus = tab.name === 'all' ? null : tab.name;
      //  1-待审核 2-审核通过 3-审核驳回
      if (tab.name === 'all') {
        this.queryParams.auditStatus = null
      } else if (tab.name === 'pending') {
        this.queryParams.auditStatus = 1
      } else if (tab.name === 'approved') {
        this.queryParams.auditStatus = 2
      } else if (tab.name === 'rejected') {
        this.queryParams.auditStatus = 3
      }
      this.getList()
    },
    // 取消按钮
    handleClose() {
      this.open = false
      this.form = {
        deptId: null,
        companyId: null,
        rebateAmount: null,
        rebateMonth: '',
        remarks: '',
        attachmentIds: []
      }
      this.$refs.form.resetFields()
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
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code === 200) {
          this.customerOptions = res.rows
        }
      })
    },
    /** 新增按钮操作 */
    handleAdd(type, row) {
      console.log(type, row, '========新增')
      this.isType = type
      this.isRowData = row
      if (type === 'add') {
        this.title = '新增返利'
      } else if (type === 'check') {
        if (row.attachmentIds) {
          this.form.attachmentIds = row.attachmentIds.split(',')
        }
        this.form.deptId = row.deptId
        this.form.projectName = row.projectName
        this.form.companyId = row.companyId
        this.form.rebateAmount = row.rebateAmount
        this.form.rebateMonth = row.rebateMonth
        this.form.remarks = row.remarks
        this.title = '查看'
        console.log(this.form, '========查看')
        this.title = '查看'
        this.getDetailInfo(row.companyId)
      }
      this.open = true
    },
    getDetailInfo(id) {
      getCustomerFinanceStatus(id).then(res => {
        if (res.code === 200) {
          this.infoStatic = res.data || {}
        }
      })
    },
    handleApproval(row) {
      this.$router.push({
        path: '/salesManagement/review',
        query: {
          row: JSON.stringify(row)
        }
      })
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          if (this.form.rebateAmount <= 0) {
            this.$message.error('返利金额必须大于0')
            return
          }
          const params = {
            deptId: this.form.deptId,
            projectId: this.form.projectName,
            companyId: this.form.companyId,
            rebateAmount: Number(this.form.rebateAmount),
            rebateMonth: this.form.rebateMonth,
            remarks: this.form.remarks,
            attachmentIds: this.form.attachmentIds?.join(',') || ''
          }
          addFinanceRebate(params).then(res => {
            console.log(res, '========新增返利')
            if (res.code === 200) {
              this.$message.success('新增成功')
              if (res.data) {
                this.getReview(res.data)
              }
              this.open = false
              this.getList()
            }
          })
        }
      })
    },
    getReview(id) {
      approvalRebate({}, id).then(res => {
        if (res.code === 200) {
          this.$message.success('已进入审批流程!')
          this.getList()
        }
      })
    },
    /** 查看按钮操作 */
    handleView(row) {
      // this.detailData = { ...row };
      // this.detailVisible = true;
      this.open = true
      this.title = '查看'
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/financeRebate/export', {
        ...this.queryParams
      }, `返利登记_${new Date().getTime()}.xlsx`)
    },
    /** 公司变更处理 */
    handleCompanyChange(value) {
      console.log('公司变更:', value)
      // 这里可以根据公司变更加载对应的客户列表
    },

    /** 文件预览 */
    handlePreview(file) {
      console.log('预览文件:', file)
    },
    /** 文件删除 */
    handleRemove(file, fileList) {
      console.log('删除文件:', file)
      this.fileList = fileList
    }
  }
}
</script>

<style scoped>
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

.disabled-upload {
  pointer-events: none;
  opacity: 0.6;
}

.el-link {
  font-weight: normal;
}

/* 新增返利对话框样式 */
.rebate-dialog .el-dialog__body {
  padding: 20px 25px;
}
.dialog-form{
  padding:0 20px;
}
.amount-info-section {
  display: flex;
  gap:20px;
  /* justify-content: space-between; */
  background-color: #f5f5f5;
  padding: 10px;
  margin: 0 15px 15px 30px;
  border-radius: 4px;
  border: 1px solid #e4e7ed;
}

.amount-item {
  text-align: center;
}

.amount-label {
  font-weight: bold;
  margin-right: 8px;
  color: #606266;
}

.amount-value {
  font-weight: bold;
  font-size: 16px;
  color: #606266;
}

.amount-value.red {
  color: #f56c6c;
}

.rebate-amount-container {
  display: flex;
  align-items: flex-start;
  position: relative;
}

/* .rebate-tooltip {
  margin-left: 10px;
  position: relative;
}

.tooltip-number {
  width: 20px;
  height: 20px;
  background-color: #ffd04b;
  color: #333;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  cursor: pointer;
}

.tooltip-content {
  position: absolute;
  top: 25px;
  left: -100px;
  width: 200px;
  background-color: #ffd04b;
  border: 1px solid #e6a23c;
  border-radius: 4px;
  padding: 10px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.tooltip-title {
  font-size: 12px;
  color: #333;
  margin-bottom: 5px;
  font-weight: bold;
}

.tooltip-detail {
  font-size: 11px;
  color: #666;
} */

.el-upload__tip {
  color: #999;
  font-size: 12px;
  margin-top: 5px;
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

.primary {
  color: #409eff;
}
</style>
