<template>
  <div class="container">
    <div class="padding-form">
      <!-- 标签页 -->
      <el-tabs v-model="activeTab" @tab-click="handleTabClick" class="rebate-tabs">
        <el-tab-pane label="全部" name="all"></el-tab-pane>
        <el-tab-pane label="待审核" name="pending"></el-tab-pane>
        <el-tab-pane label="审核通过" name="approved"></el-tab-pane>
        <el-tab-pane label="审核驳回" name="rejected"></el-tab-pane>
      </el-tabs>
      <!-- 搜索表单 -->
      <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="80px">
        <el-form-item label="客户名称:" prop="companyId">
          <el-select v-model="queryParams.companyId" placeholder="请选择" class="form-input">
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="结算状态:" prop="rebateStatus">
          <el-select v-model="queryParams.rebateStatus" placeholder="全部" clearable class="form-input">
            <el-option label=" 全部" value=""></el-option>
            <el-option label="未结算" value="0"></el-option>
            <el-option label="已结算" value="1"></el-option>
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
      <el-button type="primary" plain icon="el-icon-plus" class="form-btn" size="mini"
        @click="handleAdd('add', '')">新增</el-button>
      <el-button type="success" plain icon="el-icon-download" class="form-btn" size="mini"
        @click="handleExport">导出</el-button>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table v-loading="loading" :data="rebateList" @selection-change="handleSelectionChange"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="客户名称" align="center" prop="companyName" width="120" />
        <el-table-column label="本方公司" align="center" prop="deptName" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="返利金额" align="center" prop="rebateAmount" width="150" />
        <el-table-column label="审核状态" align="center" prop="auditStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.auditStatus === 0" class="primary">未审核</span>
            <span v-if="scope.row.auditStatus === 1" class="primary">待审核</span>
            <span v-else-if="scope.row.auditStatus === 2" class="success">审核通过</span>
            <span v-else-if="scope.row.auditStatus === 3" class="danger">审核驳回</span>
            <span v-else class="warning">{{ scope.row.auditStatus }}</span>
          </template>
        </el-table-column>
        <el-table-column label="备注" align="center" prop="remarks" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="结算状态" align="center" prop="rebateStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.rebateStatus === 0" class="warning">未结算</span>
            <span v-else-if="scope.row.rebateStatus === 1" class="success">已结算</span>
            <span v-else class="warning">{{ scope.row.rebateStatus }}</span>
          </template>
        </el-table-column>
        <el-table-column label="创建人" align="center" prop="createdBy" width="120" />
        <el-table-column label="创建时间" align="center" prop="createdTime" width="180">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.registrationTime, '{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="审批人" align="center" prop="auditorName" width="150" />
        <el-table-column label="审核时间" align="center" prop="auditDate" width="180">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.auditDate, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" fixed="right" class-name="small-padding fixed-width" width="200">
          <template slot-scope="scope">
            <el-button size="mini" type="text" icon="el-icon-view" @click="handleAdd('check', scope.row)">查看</el-button>
            <!-- v-if="scope.row.auditStatus == 0" -->
            <!-- 0-未审核 状态下可以发起审核 -->
            <el-button type="text" icon="el-icon-chat-line-square" @click="handleApproval(scope.row)"
              class="form-btn-function">发起审核</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页 -->
      <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
        @pagination="getList" />
    </div>


    <!-- 新增查看返利对话框 -->
    <el-drawer :title="title" :visible.sync="open" :direction="direction" size="50%" :before-close="handleClose">
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="本方公司:" prop="deptId">
              <el-select v-model="form.deptId" placeholder="请选择" :disabled="isType === 'check'" style="width: 100%"
                clearable>
                <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="客户:" prop="companyId">
              <el-select v-model="form.companyId" placeholder="请选择" :disabled="isType === 'check'" style="width: 100%"
                clearable>
                <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 金额信息显示区域 -->
        <div class="amount-info-section ml-20 mr-20">
          <div class="amount-item">
            <span class="amount-label">应收款:</span>
            <span class="amount-value red">200,000.00</span>
          </div>
          <div class="amount-item">
            <span class="amount-label">已收款:</span>
            <span class="amount-value">49,000.00</span>
          </div>
          <div class="amount-item">
            <span class="amount-label">已开票:</span>
            <span class="amount-value">49,000.00</span>
          </div>
          <div class="amount-item">
            <span class="amount-label">未开票:</span>
            <span class="amount-value">49,000.00</span>
          </div>
        </div>

        <el-row>
          <el-col :span="12">
            <el-form-item label="返利金额:" prop="rebateAmount">
              <div class="rebate-amount-container">
                <el-input v-model="form.rebateAmount" :disabled="isType === 'check'" placeholder="请输入"
                  style="width: 100%" />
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
            <el-form-item label="月份:" prop="rebaterebateMonth">
              <el-date-picker v-model="form.rebateMonth" :disabled="isType === 'check'" style="width: 100%"
                value-format="yyyy-MM" type="month" placeholder="选择月">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 备注 -->
        <el-form-item label="备注:" prop="remarks">
          <el-input v-model="form.remarks" type="textarea" :disabled="isType === 'check'" placeholder="请输入" :rows="4"
            style="width: 100%" />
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
      <div class="form-function" v-if="isRowData.auditStatus !== 0 && flowRecordList.length > 0">
        <!-- auditStatus 审核状态!==0（未审核）时， 展示审核记录-->
        <h4>审核记录</h4>
        <el-timeline>
          <el-timeline-item v-for="(item, index) in flowRecordList" :key="index" :icon="uiUtil.setIcon(item.finishTime)"
            :color="uiUtil.setColor(item.finishTime)">
            <p style="font-weight: 700">{{ item.taskName }}</p>
            <el-card :body-style="{ padding: '10px' }">
              <el-descriptions class="margin-top" :column="1" size="small" border>
                <el-descriptions-item v-if="item.assigneeName" label-class-name="my-label">
                  <template slot="label"><i class="el-icon-user"></i>办理人</template>
                  {{ item.assigneeName }}
                  <el-tag type="info" size="mini">{{ item.deptName }}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item v-if="item.candidate" label-class-name="my-label">
                  <template slot="label"><i class="el-icon-user"></i>候选办理</template>
                  {{ item.candidate }}
                </el-descriptions-item>
                <el-descriptions-item label-class-name="my-label">
                  <template slot="label"><i class="el-icon-date"></i>接收时间</template>
                  {{ item.createTime }}
                </el-descriptions-item>
                <el-descriptions-item v-if="item.finishTime" label-class-name="my-label">
                  <template slot="label"><i class="el-icon-date"></i>处理时间</template>
                  {{ item.finishTime }}
                </el-descriptions-item>
                <el-descriptions-item v-if="item.duration" label-class-name="my-label">
                  <template slot="label"><i class="el-icon-time"></i>耗时</template>
                  {{ item.duration }}
                </el-descriptions-item>
                <el-descriptions-item v-if="item.comment" label-class-name="my-label">
                  <template slot="label"><i class="el-icon-tickets"></i>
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
      <div class="drawer-footer" v-if="isType === 'check' && isRowData.auditStatus === 1">
        <el-button class="mb-10 mr-10 form-btn" type="danger" @click="onReview('reject')">拒绝</el-button>
        <el-button class="mb-10 mr-10 form-btn" type="primary" @click="onReview('approve')">通过</el-button>
        <el-button class="mb-10 form-btn" @click="handleClose">返回</el-button>
      </div>
      <div class="drawer-footer" v-if="isType === 'add'">
        <el-button type="primary" class="form-btn" @click="submitForm">提交</el-button>
        <el-button @click="handleClose" class="form-btn">取消</el-button>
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
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import CustomUpload from '@/components/upload/upload.vue';
import { listFinanceRebate, addFinanceRebate, approvalRebate } from '@/api/bus/financeRebate.js'
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index.js'
import { flowRecord } from "@/api/flowable/finished";
import { uiUtil } from '@/utils/uiUtil.js'
import { passTask, rejectTask } from '@/api/bus/index.js'
export default {
  name: 'FinanceRebate',
  components: {
    CustomUpload,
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
        pageSize: 10,
        customerName: null,
        rebateStatus: null,
        auditStatus: null,
      },
      // 表单参数
      form: {},
      // 文件列表
      fileList: [],
      // 表单校验
      rules: {
        deptId: [{ required: true, message: '请选择本方公司', trigger: 'change' }],
        companyId: [{ required: true, message: '请选择客户名称', trigger: 'change' }],
        rebateAmount: [{ required: true, message: '请输入返利金额', trigger: 'blur' }],
        rebaterebateMonth: [{ required: true, message: '请选择月份', trigger: 'blur' }],
      },
      fileUrl: [],
      title: '',
      customerOptions: [],
      companyOptions: [],
      isType: '',
      isRowData: {},
      direction: 'rtl',
      flowRecordList: [],
      uiUtil,
    };
  },
  created() {
    this.getList();
    this.getCustomerList();
    this.getCompanyList()
  },
  methods: {
    /** 查询返利列表 */
    getList() {
      this.loading = true;
      listFinanceRebate(this.queryParams).then(res => {
        console.log(res, '========返利列表')
        if (res.code == 200) {
          this.loading = false;
          this.rebateList = res.rows
          this.total = res.total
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
      // this.queryParams.auditStatus = tab.name === 'all' ? null : tab.name;
      //  1-待审核 2-审核通过 3-审核驳回 
      if (tab.name == 'all') {
        this.queryParams.auditStatus = null
      } else if (tab.name == 'pending') {
        this.queryParams.auditStatus = 1
      } else if (tab.name == 'approved') {
        this.queryParams.auditStatus = 2
      } else if (tab.name == 'rejected') {
        this.queryParams.auditStatus = 3
      }
      this.getList();
    },
    // 取消按钮
    handleClose() {
      this.open = false;
      this.form = {
        deptId: null,
        companyId: null,
        rebateAmount: null,
        rebaterebateMonth: '',
        remarks: '',
        attachmentIds: [],
      };
      this.$refs.form.resetFields();
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm');
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code == 200) {
          this.customerOptions = res.rows
        }
      })
    },
    /** 新增按钮操作 */
    handleAdd(type, row) {
      console.log(type, row, '========新增')
      this.isType = type;
      this.isRowData = row;
      if (type === 'add') {
        this.title = '新增返利';
      } else if (type === 'check') {
        if (row.attachmentIds) {
          this.form.attachmentIds = row.attachmentIds.split(',')
        }
        this.form.deptId = row.deptId
        this.form.companyId = row.companyId
        this.form.rebateAmount = row.rebateAmount
        this.form.rebateMonth = row.rebateMonth
        this.form.remarks = row.remarks
        this.title = '查看';
        if (row.auditStatus !== 0 && row.processInstanceId) {
          this.getFlowRecordList(row.processInstanceId)
        }
        console.log(this.form, '========查看')
        this.title = '查看';
      }
      this.open = true;
    },
    getFlowRecordList(id) {
      const params = { procInsId: id, }
      flowRecord(params).then(res => {
        console.log(res, '=====rex')
        if (res.code == 200) {
          this.flowRecordList = res.data.flowList || [];
        }
      }).catch((res) => {
        this.$message.error(res.msg)
      })
    },
    onReview(type) {
      // 验证必要参数是否存在
      // if (!this.isRowData.processInstanceId || !this.flowRecordList.length || !this.flowRecordList[0].taskId) {
      //     this.$message.error('审批信息不完整，无法进行审批操作');
      //     return;
      // }
      const approvalType = type === 'approve' ? '通过' : '拒绝';
      this.$prompt(`流程审批 - ${approvalType}`, {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputType: 'textarea',
        inputPlaceholder: '请输入审批意见',
        inputValidator: (value) => {
          if (!value || value.trim() === '') {
            return '审批意见不能为空';
          }
          return true;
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
        };
        // 根据审批类型调用不同的处理方法
        if (type === 'approve') {
          this.taskComplete(params);
        } else if (type === 'reject') {
          this.taskReject(params);
        }
      }).catch(() => {
        // 用户取消审批
        this.$message({
          type: 'info',
          message: '已取消审批操作'
        });
      });
    },
    taskComplete(params) {
      // 处理审批通过
      passTask(params)
        .then(res => {
          if (res.code === 200) {
            this.$message.success('审批通过!');
            this.$router.push('/index');
          } else {
            this.$message.error(res.msg || '审批操作失败');
          }
        })
        .catch(error => {
          console.error('审批通过失败:', error);
          this.$message.error('网络错误，请稍后重试');
        });
    },
    taskReject(params) {
      // 处理审批拒绝
      rejectTask(params)
        .then(res => {
          if (res.code === 200) {
            this.$message.success('审批驳回!');
            this.$router.push('/index');
          } else {
            this.$message.error(res.msg || '驳回操作失败');
          }
        })
        .catch(error => {
          console.error('审批驳回失败:', error);
          this.$message.error('网络错误，请稍后重试');
        });
    },
    handleApproval(row) {
      this.$confirm('确认对该条数据发起审批吗?', '审批', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        console.log(row, '=======发起审批')
        approvalRebate({}, row.id).then(res => {
          if (res.code == 200) {
            this.$message.success('发起审批成功!')
            this.getList()
          }
        })
      }).catch(() => {
        this.$message('已取消审批操作')
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          let params = {
            deptId: this.form.deptId,
            companyId: this.form.companyId,
            rebateAmount: Number(this.form.rebateAmount),
            rebateMonth: this.form.rebateMonth,
            remarks: this.form.remarks,
            attachmentIds: this.form.attachmentIds,
          }
          addFinanceRebate(params).then(res => {
            console.log(res, '========新增返利')
            if (res.code == 200) {
              // 新增逻辑
              this.$message.success('新增成功');
              this.open = false;
              this.getList();
            }
          })
        }
      });
    },
    /** 查看按钮操作 */
    handleView(row) {
      // this.detailData = { ...row };
      // this.detailVisible = true;
      this.open = true;
      this.title = '查看';
    },
    /** 导出按钮操作 */
    handleExport() {
      this.$message.info('导出功能待开发');
    },
    /** 公司变更处理 */
    handleCompanyChange(value) {
      console.log('公司变更:', value);
      // 这里可以根据公司变更加载对应的客户列表
    },
    /** 客户变更处理 */
    handleCustomerChange(value) {
      console.log('客户变更:', value);
      // 这里可以根据客户变更加载对应的金额信息
    },
    /** 文件预览 */
    handlePreview(file) {
      console.log('预览文件:', file);
    },
    /** 文件删除 */
    handleRemove(file, fileList) {
      console.log('删除文件:', file);
      this.fileList = fileList;
    },
  },
};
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

.amount-info-section {
  display: flex;
  justify-content: space-between;
  background-color: #f5f5f5;
  padding: 15px;
  margin: 15px 0;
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
