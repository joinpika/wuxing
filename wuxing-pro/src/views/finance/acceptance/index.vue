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
          <el-select v-model="queryParams.companyId" placeholder="请选择" class="form-input">
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="结算状态:" prop="discountStatus">
          <el-select v-model="queryParams.discountStatus" class="form-input" placeholder="全部" clearable>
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
        v-loading="loading"
        :data="tableData"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="客户名称" align="center" prop="companyName" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="本方公司" align="center" prop="deptName" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="审核状态" align="center" prop="auditStatus">
          <template slot-scope="scope">
            <!-- 0-未审核 1-待审核 2-审核通过 3-审核驳回 -->
            <span v-if="scope.row.auditStatus === 0">未审核</span>
            <span v-if="scope.row.auditStatus === 1" class="primary">待审核</span>
            <span v-if="scope.row.auditStatus === 2" class="success">审核通过</span>
            <span v-if="scope.row.auditStatus === 3" class="danger">审核驳回</span>
          </template>
        </el-table-column>
        <el-table-column label="承兑贴息金额" align="center" prop="discountAmount" width="150" />
        <el-table-column label="备注" align="center" prop="remarks" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="结算状态" align="center" prop="discountStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.discountStatus === 0" class="danger">未结算</span>
            <span v-if="scope.row.discountStatus === 1" class="success">已结算</span>
          </template>
        </el-table-column>
        <el-table-column label="创建人" align="center" prop="createByName" />
        <el-table-column label="创建时间" align="center" prop="createTime" width="180">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.createTime, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <el-table-column label="审批人" align="center" prop="auditorName" />
        <el-table-column label="审批时间" align="center" prop="auditDate" width="180">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.auditDate, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" fixed="right" width="220" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button
              v-hasPermi="['finance:acceptance:query']"
              size="mini"
              type="text"
              icon="el-icon-view"
              @click="handleAdd('check', scope.row)"
            >查看</el-button>
            <!-- v-if="scope.row.auditStatus == 0" -->
            <!-- 0-未审核 状态下可以发起审核 -->
            <el-button
              type="text"
              icon="el-icon-chat-line-square"
              class="form-btn-function"
              @click="handleApproval(scope.row)"
            >发起审核</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页组件 -->
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryParams.pageNum"
        :limit.sync="queryParams.pageSize"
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
              <el-select v-model="form.companyId" :disabled="isType === 'check'" placeholder="请选择" style="width: 90%">
                <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 客户信息提示区域 -->
        <div v-if="form.customerName" style="display: flex; justify-content: right; width: 90%">
          <div class="customer-info-panel">
            <div class="info-row">
              <span class="info-label">已下单未发货：</span>
              <span class="info-value">{{ customerInfo.orderedNotShipped || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">已发货未结算：</span>
              <span class="info-value">{{ customerInfo.shippedNotSettled || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">已结算：</span>
              <span class="info-value">{{ customerInfo.settled || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">账期：</span>
              <span class="info-value">{{ customerInfo.accountPeriod || "0" }}天</span>
            </div>
            <div class="info-row">
              <span class="info-label">已开票：</span>
              <span class="info-value">{{ customerInfo.invoiced || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">未开票：</span>
              <span class="info-value">{{ customerInfo.notInvoiced || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">已收款：</span>
              <span class="info-value">{{ customerInfo.received || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">应收款：</span>
              <span class="info-value">{{ customerInfo.receivable || "0.00" }}元</span>
            </div>
            <div class="info-row">
              <span class="info-label">额度：</span>
              <span class="info-value">{{ customerInfo.creditLimit || "0.00" }}元</span>
            </div>
          </div>
        </div>
        <el-row>
          <el-col :span="24">
            <el-form-item label="承兑贴息金额" prop="discountAmount">
              <el-input
                v-model="form.discountAmount"
                :disabled="isType === 'check'"
                placeholder="请输入"
                style="width: 90%"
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
      <div v-if="isRowData.auditStatus !== 0 && flowRecordList.length > 0" class="form-function">
        <!-- auditStatus 审核状态!==0（未审核）时， 展示审核记录-->
        <h4>审核记录</h4>
        <el-timeline>
          <el-timeline-item
            v-for="(item, index) in flowRecordList"
            :key="index"
            :icon="uiUtil.setIcon(item.finishTime)"
            :color="uiUtil.setColor(item.finishTime)"
          >
            <p style="font-weight: 700">{{ item.taskName }}</p>
            <el-card :body-style="{ padding: '10px' }">
              <el-descriptions class="margin-top" :column="1" size="small" border>
                <el-descriptions-item v-if="item.assigneeName" label-class-name="my-label">
                  <template slot="label"><i class="el-icon-user" />办理人</template>
                  {{ item.assigneeName }}
                  <el-tag type="info" size="mini">{{ item.deptName }}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item v-if="item.candidate" label-class-name="my-label">
                  <template slot="label"><i class="el-icon-user" />候选办理</template>
                  {{ item.candidate }}
                </el-descriptions-item>
                <el-descriptions-item label-class-name="my-label">
                  <template slot="label"><i class="el-icon-date" />接收时间</template>
                  {{ item.createTime }}
                </el-descriptions-item>
                <el-descriptions-item v-if="item.finishTime" label-class-name="my-label">
                  <template slot="label"><i class="el-icon-date" />处理时间</template>
                  {{ item.finishTime }}
                </el-descriptions-item>
                <el-descriptions-item v-if="item.duration" label-class-name="my-label">
                  <template slot="label"><i class="el-icon-time" />耗时</template>
                  {{ item.duration }}
                </el-descriptions-item>
                <el-descriptions-item v-if="item.comment" label-class-name="my-label">
                  <template slot="label"><i class="el-icon-tickets" />
                    处理意见
                    <span v-if="item.comment.type === '1'">(正常意见)</span>
                    <span v-if="item.comment.type === '2'">(退回意见)</span>
                    <span v-if="item.comment.type === '3'">(驳回意见)</span>
                    <span v-if="item.comment.type === '4'">(委派意见)</span>
                    <span v-if="item.comment.type === '5'">(转办意见)</span>
                    <span v-if="item.comment.type === '6'">(终止流程)</span>
                    <!-- NORMAL("1", "正常意见"),
                                        REBACK("2", "退回意见"),
                                        REJECT("3", "驳回意见"),
                                        DELEGATE("4", "委派意见"),
                                        ASSIGN("5", "转办意见"),
                                        STOP("6", "终止流程"); -->
                  </template>
                  {{ item.comment.comment }}
                </el-descriptions-item>
              </el-descriptions>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </div>
      <div v-if="isType === 'check' && isRowData.auditStatus === 1" class="drawer-footer">
        <el-button class="mb-10 mr-10 form-btn" type="danger" @click="onReview('reject')">拒绝</el-button>
        <el-button class="mb-10 mr-10 form-btn" type="primary" @click="onReview('approve')">通过</el-button>
        <el-button class="mb-10 form-btn" @click="handleClose">返回</el-button>
      </div>
      <div v-if="isType === 'add'" class="drawer-footer">
        <el-button type="primary" class="form-btn" @click="submitForm">确 定</el-button>
        <el-button class="form-btn" @click="handleClose">取 消</el-button>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index.js'
import { flowRecord } from '@/api/flowable/finished'
import { listFinanceAcceptanceDiscount, addFinanceAcceptanceDiscount, approvalDiscount } from '@/api/bus/financeAcceptanceDiscount.js'
import { uiUtil } from '@/utils/uiUtil.js'
import { passTask, rejectTask } from '@/api/bus/index.js'
export default {
  name: 'Acceptance',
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
        pageSize: 10,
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
        remarks: '',
        attachmentIds: []
      },
      // 客户信息
      customerInfo: {},
      // 文件列表
      fileList: [],
      // 表单校验
      rules: {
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
      flowRecordList: [],
      uiUtil
    }
  },
  created() {
    this.getList()
    this.getCustomerList()
    this.getCompanyList()
  },
  methods: {
    /** 查询承兑贴息列表 */
    getList() {
      this.loading = true
      // 模拟数据，实际项目中需要调用API
      listFinanceAcceptanceDiscount(this.queryParams).then((res) => {
        console.log(res, '========承兑贴息列表')
        if (res.code == 200) {
          this.tableData = res.rows
          this.total = res.total
          this.loading = false
        }
      })
    },
    onReview(type) {
      // 验证必要参数是否存在
      // if (!this.isRowData.processInstanceId || !this.flowRecordList.length || !this.flowRecordList[0].taskId) {
      //     this.$message.error('审批信息不完整，无法进行审批操作');
      //     return;
      // }
      const approvalType = type === 'approve' ? '通过' : '拒绝'
      this.$prompt(`流程审批 - ${approvalType}`, {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputType: 'textarea',
        inputPlaceholder: '请输入审批意见',
        inputValidator: (value) => {
          if (!value || value.trim() === '') {
            return '审批意见不能为空'
          }
          return true
        }
      }).then(({ value }) => {
        // 构建审批参数
        const params = {
          comment: value.trim(),
          instanceId: this.isRowData.processInstanceId,
          taskId: this.flowRecordList[0]?.taskId || '',
          variables: {
            id: this.isRowData.id
          }
        }
        // 根据审批类型调用不同的处理方法
        if (type === 'approve') {
          this.taskComplete(params)
        } else if (type === 'reject') {
          this.taskReject(params)
        }
      }).catch(() => {
        // 用户取消审批
        this.$message({
          type: 'info',
          message: '已取消审批操作'
        })
      })
    },
    taskComplete(params) {
      // 处理审批通过
      passTask(params)
        .then(res => {
          if (res.code === 200) {
            this.$message.success('审批通过!')
            this.$router.push('/index')
          } else {
            this.$message.error(res.msg || '审批操作失败')
          }
        })
        .catch(error => {
          console.error('审批通过失败:', error)
          this.$message.error('网络错误，请稍后重试')
        })
    },
    taskReject(params) {
      // 处理审批拒绝
      rejectTask(params)
        .then(res => {
          if (res.code === 200) {
            this.$message.success('审批驳回!')
            this.$router.push('/index')
          } else {
            this.$message.error(res.msg || '驳回操作失败')
          }
        })
        .catch(error => {
          console.error('审批驳回失败:', error)
          this.$message.error('网络错误，请稍后重试')
        })
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code == 200) {
          this.customerOptions = res.rows
        }
      })
    },
    getCompanyList() {
      listOurCompanyAll().then(res => {
        // console.log(res, '========所有本方公司')
        if (res.code == 200) {
          this.companyOptions = res.data
        }
      })
    },
    // 标签页切换
    handleTabClick(tab) {
      if (tab.name == 'all') {
        this.queryParams.auditStatus = null
      } else if (tab.name == 'pending') {
        this.queryParams.auditStatus = 1
      } else if (tab.name == 'completed') {
        this.queryParams.auditStatus = 2
      } else if (tab.name == 'rejected') {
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
      this.$confirm('确认对该条数据发起审批吗?', '审批', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        console.log(row, '=======发起审批')
        approvalDiscount({}, row.id).then(res => {
          if (res.code == 200) {
            this.$message.success('发起审批成功!')
            this.getList()
          }
        })
      }).catch(() => {
        this.$message('已取消审批操作')
      })
    },
    handleAdd(type, row) {
      console.log(type, row, '====handle====')
      this.isType = type
      this.isRowData = row
      if (type === 'add') {
        this.title = '新增承兑贴息'
      } else if (type === 'check') {
        if (row.attachmentIds) {
          this.form.attachmentIds = row.attachmentIds.split(',')
        }
        this.form.deptId = row.deptId
        this.form.companyId = row.companyId
        this.form.discountAmount = row.discountAmount
        this.form.remarks = row.remarks
        if (row.auditStatus !== 0 && row.processInstanceId) {
          this.getFlowRecordList(row.processInstanceId)
        }
        console.log(this.form, '========查看')
        this.title = '查看'
      }
      this.drawer = true
    },
    getFlowRecordList(id) {
      const params = { procInsId: id }
      flowRecord(params).then(res => {
        console.log(res, '=====rex')
        if (res.code == 200) {
          this.flowRecordList = res.data.flowList || []
        }
      }).catch((res) => {
        this.$message.error(res.msg)
      })
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        'finance/acceptance/export',
        {
          ...this.queryParams
        },
        `acceptance_${new Date().getTime()}.xlsx`
      )
    },
    handleClose() {
      this.drawer = false
      this.form = {
        deptId: null,
        companyId: null,
        discountAmount: null,
        remarks: '',
        attachmentIds: []
      }
      this.$refs.form.resetFields()
    },
    /** 提交表单 */
    submitForm() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          const params = {
            deptId: this.form.deptId,
            companyId: this.form.companyId,
            discountAmount: this.form.discountAmount,
            remarks: this.form.remarks,
            attachmentIds: this.form.attachmentIds ? this.form.attachmentIds.join(',') : ''
          }
          addFinanceAcceptanceDiscount(params).then(res => {
            console.log(res, '========新增承兑贴息')
            if (res.code == 200) {
              this.$modal.msgSuccess('新增成功')
              this.drawer = false
              this.getList()
            }
          })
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
