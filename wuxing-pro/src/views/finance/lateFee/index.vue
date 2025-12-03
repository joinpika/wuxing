<template>
  <div class="container">
    <!-- Tab页签 -->
    <div class="padding-form">
      <el-tabs v-model="activeTab" class="latefee-tabs" @tab-click="handleTabClick">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待审核" name="pending" />
        <el-tab-pane label="已完成" name="completed" />
        <el-tab-pane label="审核驳回" name="rejected" />
      </el-tabs>

      <!-- 搜索组件 -->
      <el-form v-show="showSearch" ref="queryForm" :model="queryParams" size="small" :inline="true" label-width="80px">
        <el-form-item label="客户名称:" prop="companyId">
          <el-select v-model="queryParams.companyId" placeholder="请选择" clearable class="form-input">
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="审核状态:" prop="auditStatus">
        <el-select v-model="queryParams.auditStatus" placeholder="全部" clearable style="width: 150px">
          <el-option label="全部" value=""></el-option>
          <el-option label="待审核" value="pending"></el-option>
          <el-option label="已完成" value="completed"></el-option>
          <el-option label="审核驳回" value="rejected"></el-option>
        </el-select>
      </el-form-item> -->
        <el-form-item label="结算状态:" prop="settleStatus">
          <el-select v-model="queryParams.settleStatus" placeholder="请选择" clearable class="form-input">
            <el-option label="全部" value="" />
            <el-option label="未结算" :value="0" />
            <el-option label="已结算" :value="1" />
            <el-option label="冻结" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 表格上方按钮 -->
    <div class="form-function btn-group">
      <el-button v-hasPermi="['finance:lateFee:add']" class="form-btn" type="primary" plain icon="el-icon-plus"
        size="mini" @click="handleAdd('add', '')">新增</el-button>
      <el-button v-hasPermi="['finance:lateFee:export']" class="form-btn" type="warning" plain icon="el-icon-download"
        size="mini" @click="handleExport">导出</el-button>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table v-loading="loading" :data="tableData" @selection-change="handleSelectionChange"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="客户名称" align="center" prop="companyName" />
        <el-table-column label="本方公司" align="center" prop="deptName" width="200" :show-overflow-tooltip="true" />
        <el-table-column label="滞纳金金额" align="center" prop="totalPenaltyAmount" width="150" />
        <el-table-column label="审核状态" align="center" prop="penaltyStatus">
          <template slot-scope="scope">
            <!-- 0-未审核 1-待审核 2-审核通过 3-审核驳回 -->
            <span v-if="scope.row.penaltyStatus === 0">未审核</span>
            <span v-if="scope.row.penaltyStatus === 1" class="primary">待审核</span>
            <span v-if="scope.row.penaltyStatus === 2" class="success">审核通过</span>
            <span v-if="scope.row.penaltyStatus === 3" class="danger">审核驳回</span>
          </template>
        </el-table-column>
        <el-table-column label="备注" align="center" prop="remarks" :show-overflow-tooltip="true" width="200" />
        <el-table-column label="结算状态" align="center" prop="settleStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.settleStatus == 0">未结算</span>
            <span v-else-if="scope.row.settleStatus == 1">已结算</span>
            <span v-else-if="scope.row.settleStatus == 2">冻结</span>
          </template>
        </el-table-column>
        <el-table-column label="附件" align="center" prop="attachmentIds">
          <template slot-scope="scope">
            <el-button v-if="scope.row.attachmentIds" type="text" size="mini"
              @click="handleDownload(scope.row.attachmentIds)">下载</el-button>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column label="创建人" align="center" prop="createByName" width="120" />
        <el-table-column label="创建时间" align="center" prop="createTime" width="180" />
        <el-table-column label="审批人" align="center" prop="auditorName" />
        <el-table-column label="审批时间" align="center" prop="auditDate" width="180">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.auditDate, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" fixed="right" width='200' class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button v-hasPermi="['finance:lateFee:query']" size="mini" type="text" icon="el-icon-view"
              @click="handleAdd('check', scope.row)">查看</el-button>
            <!-- v-if="scope.row.penaltyStatus == 0" -->
            <!-- 0-未审核 状态下可以发起审核 -->
            <el-button type="text" icon="el-icon-chat-line-square" @click="handleApproval(scope.row)"
              class="form-btn-function">发起审核</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页组件 -->
      <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
        @pagination="getList" />
    </div>

    <!-- 新增滞纳金对话框 -->
    <el-drawer :title="title" :visible.sync="dialogVisible" :direction="direction" size="60%"
      :before-close="handleClose">
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="本方公司" prop="deptId">
          <el-select v-model="form.deptId" placeholder="请选择" :disabled="isType === 'check'" clearable
            style="width: 90%">
            <el-option v-for="item in ourCompanyOptions" :key="item.deptId" :label="item.deptName"
              :value="item.deptId" />
          </el-select>
        </el-form-item>

        <el-form-item label="客户" prop="companyId">
          <el-select v-model="form.companyId" placeholder="请选择" :disabled="isType === 'check'" clearable
            style="width: 90%" @change="onChange($event)">
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>

        <!-- 客户信息提示区域 -->
        <!-- v-if="form.companyId" -->
        <div style="display: flex; justify-content: right; width: 90%">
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
        <el-form-item label="违约金总额" prop="totalPenaltyAmount">
          <el-input v-model="form.totalPenaltyAmount" :disabled="isType === 'check'" placeholder="请输入" style="width: 90%" />
        </el-form-item>
        <el-form-item label="备注" prop="remarks">
          <el-input v-model="form.remarks" type="textarea" :disabled="isType === 'check'" placeholder="请输入" :rows="3" style="width: 90%" />
        </el-form-item>
        <el-form-item label="其他扣款" prop="otherDeductionAmount">
          <el-input v-model="form.otherDeductionAmount" :disabled="isType === 'check'" placeholder="请输入" style="width: 90%" />
        </el-form-item>
        <el-form-item label="附件" prop="attachmentIds">
          <div :class="{ 'disabled-upload': isType === 'check' }">
            <multiple-upload v-model="form.attachmentIds" />
          </div>
        </el-form-item>
        <!-- 滞纳金明细表格 -->
        <h4 class="ml-20">滞纳金明细</h4>
        <div class="form-table">
          <el-table :data="lateFeeDetails" size="small" @selection-change="handleDetailSelectionChange"
            :header-cell-style="{ backgroundColor: '#f5f7fa' }">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column label="序号" type="index" width="60" align="center" />
            <el-table-column label="项目名称" prop="projectName" align="center" min-width="120" />
            <el-table-column label="销售订单编号" prop="salesOrderNo" align="center" min-width="140" />
            <el-table-column label="下单日期" prop="salesOrderTime" align="center" width="120" />
            <el-table-column label="计息规则" prop="interestRuleType" align="center" min-width="120">
              <template slot-scope="scope">
                <!-- 1-按年 2-按月 3-按日(利率) 4-按日(单价) -->
                <span v-if="scope.row.interestRuleType === '1'">按利率</span>
                <span v-if="scope.row.interestRuleType === '2'">按日（单价）</span>
              </template>
            </el-table-column>
            <el-table-column label="利率" prop="interestRate" align="center" width="100" />
            <el-table-column label="违约金金额" prop="deductionAmount" align="center" min-width="120">
              <template slot-scope="scope">
                <el-input v-model="scope.row.deductionAmount" placeholder="请输入金额" size="small" />
              </template>
            </el-table-column>
            <el-table-column label="操作" align="center" width="80" fixed="right">
              <template slot-scope="scope">
                <el-button size="mini" type="text" icon="el-icon-delete"
                  @click="handleDeleteDetail(scope.$index)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <!-- 添加明细按钮 -->
          <!-- <div style="margin-top: 10px; text-align: center">
              <el-button type="primary" size="small" icon="el-icon-plus" @click="handleAddDetail">添加明细</el-button>
            </div> -->
        </div>
      </el-form>
      <div class="form-function" v-if="isRowData.penaltyStatus !== 0 && flowRecordList.length > 0">
        <!-- penaltyStatus 审核状态!==0（未审核）时， 展示审核记录-->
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
      <div class="drawer-footer" v-if="isType === 'check' && isRowData.penaltyStatus === 1">
        <el-button class="mb-10 mr-10 form-btn" type="danger" @click="onReview('reject')">拒绝</el-button>
        <el-button class="mb-10 mr-10 form-btn" type="primary" @click="onReview('approve')">通过</el-button>
        <el-button class="mb-10 form-btn" @click="handleClose">返回</el-button>
      </div>
      <div slot="footer" class="drawer-footer" v-if="isType === 'add'">
        <el-button type="primary" class="form-btn" @click="submitForm">确 定</el-button>
        <el-button @click="handleClose" class="form-btn">取 消</el-button>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import { listCustomerAll, listOurCompanyAll } from '@/api/bus/index.js'
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import { listCustomerFeeDetail, addCustomerLateFee, listCustomerLateFee, approvalLateFee } from '@/api/bus/customerLateFee.js'
import { uiUtil } from '@/utils/uiUtil.js'
import { flowRecord } from "@/api/flowable/finished";
import { passTask, rejectTask } from '@/api/bus/index.js'
export default {
  name: "LateFee",
  components: {
    MultipleUpload,
  },
  data() {
    return {
      // 遮罩层
      loading: false,
      // loading: true,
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
      // 滞纳金表格数据
      tableData: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      dialogVisible: false,
      // 当前激活的Tab
      activeTab: "all",
      // 客户选项
      customerOptions: [],
      // 本方公司选项
      ourCompanyOptions: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        customerName: null,
        auditStatus: null,
        settlementStatus: null,
      },
      // 表单参数
      form: {},
      // 客户信息
      customerInfo: {},
      // 文件列表
      fileList: [],
      // 表单校验
      rules: {
        deptId: [
          { required: true, message: "请选择本方公司", trigger: "change" },
        ],
        companyId: [
          { required: true, message: "请选择客户", trigger: "change" },
        ],
        totalPenaltyAmount: [
          { required: true, message: "请输入违约金金额", trigger: "blur" },
          {
            pattern: /^\d+(\.\d{1,2})?$/,
            message: "请输入正确的金额格式",
            trigger: "blur",
          },
        ],
        otherDeductionAmount: [
          { required: true, message: "请输入其他扣款金额", trigger: "blur" },
          {
            pattern: /^\d+(\.\d{1,2})?$/,
            message: "请输入正确的金额格式",
            trigger: "blur",
          },
        ],
      },
      // 滞纳金明细数据
      lateFeeDetails: [],
      // 选中的明细ID
      detailIds: [],
      isType: '',
      isRowData: {},
      direction: 'rtl',
      flowRecordList: [],
      uiUtil,
    };
  },
  created() {
    this.getList();
    this.getCustomerList()
    this.getOurCompanyOptions()
  },
  methods: {
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code == 200) {
          this.customerOptions = res.rows
        }
      })
    },
    getOurCompanyOptions() {
      listOurCompanyAll()
        .then((res) => {
          if (res.code === 200) {
            this.ourCompanyOptions = res.data
          }
        })
        .catch((error) => {
          console.error("获取本方公司列表失败:", error);
          this.$message.error("获取本方公司列表失败");
        });
    },
    /** 查询滞纳金列表 */
    getList() {
      this.loading = true;
      // 模拟数据，实际项目中需要调用API
      listCustomerLateFee(this.queryParams).then(res => {
        console.log(res, '========滞纳金列表')
        if (res.code == 200) {
          this.tableData = res.rows
          this.total = res.total
        }
        this.loading = false;
      })
    },
    handleClose() {
      this.dialogVisible = false;
      this.isType = '';
      this.isRowData = {};
      this.resetForm('form');
      this.$refs.form.resetFields();
    },
    // 标签页切换
    handleTabClick(tab) {
      this.queryParams.auditStatus = tab.name === "all" ? null : tab.name;
      this.getList();
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    handleAdd(type, row) {
      console.log(type, row, '========新增')
      this.isType = type;
      this.isRowData = row;
      if (type === 'add') {
        this.title = '新增违约金和其他扣款';
      } else if (type === 'check') {
        if (row.attachmentIds) {
          this.form.attachmentIds = row.attachmentIds.split(',')
        }
        if (row.penaltyStatus !== 0 && row.processInstanceId) {
          this.getFlowRecordList(row.processInstanceId)
        }
        this.form.deptId = row.deptId
        this.form.companyId = row.companyId
        this.form.totalPenaltyAmount = row.totalPenaltyAmount
        this.form.remarks = row.remarks
        this.form.otherDeductionAmount = row.otherDeductionAmount
        this.getLatefeeDetail()  // 滞纳金明细
        // console.log(this.form, '========查看')
        this.title = '查看';
      }
      this.dialogVisible = true;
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
    onChange($event) {
      console.log($event, '========客户变化')
      // 根据选择的客户获取客户信息
      this.getLatefeeDetail();
    },
    // 查询客户滞纳金
    getLatefeeDetail() {
      let params = {
        deptId: this.form.deptId,
        companyId: this.form.companyId,
      }
      listCustomerFeeDetail(params).then(res => {
        console.log(res, '========客户滞纳金明细')
        if (res.code == 200) {
          this.lateFeeDetails = res.data
        }
      })
    },
    handleApproval(row) {
      this.$confirm('确认对该条数据发起审批吗?', '审批', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        console.log(row, '=======发起审批')
        approvalLateFee({}, row.id).then(res => {
          if (res.code == 200) {
            this.$message.success('发起审批成功!')
            this.getList()
          }
        })
      }).catch(() => {
        this.$message('已取消审批操作')
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        "finance/lateFee/export",
        {
          ...this.queryParams,
        },
        `lateFee_${new Date().getTime()}.xlsx`
      );
    },
    /** 下载附件 */
    handleDownload(fileName) {
      // 模拟下载附件
      this.$message.success(`下载文件: ${fileName}`);
    },
    /** 客户选择变化 */
    handleCustomerChange(customerName) {
      if (customerName) {
        // 模拟根据客户名称获取客户信息
        this.getCustomerInfo(customerName);
      } else {
        this.customerInfo = {};
      }
    },
    /** 获取客户信息 */
    getCustomerInfo(customerName) {
      // 模拟API调用，实际项目中需要调用真实接口
      setTimeout(() => {
        this.customerInfo = {
          orderedNotShipped: "2,000.00",
          shippedNotSettled: "2,000.00",
          settled: "2,000.00",
          accountPeriod: "30",
          invoiced: "1,000.00",
          notInvoiced: "1,000.00",
          received: "3,020,900.00",
          receivable: "830,100.00",
          creditLimit: "30,000.00",
        };
      }, 300);
    },
    /** 表单重置 */
    reset() {
      this.form = {
        ourCompany: null,
        customerName: null,
        lateFeeAmount: null,
        remark: null,
        otherDeduction: null,
      };
      this.customerInfo = {};
      this.fileList = [];
      this.lateFeeDetails = [];
      this.detailIds = [];
      this.resetForm("form");
    },

    /** 明细表格选择变化 */
    handleDetailSelectionChange(selection) {
      this.detailIds = selection.map((item, index) => index);
    },

    /** 添加明细行 */
    handleAddDetail() {
      this.lateFeeDetails.push({
        projectName: "",
        salesOrderNo: "",
        orderDate: "",
        interestRule: "",
        interestRate: "",
        penaltyAmount: "",
      });
    },

    /** 删除明细行 */
    handleDeleteDetail(index) {
      this.lateFeeDetails.splice(index, 1);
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
          instanceId: this.isRowData.processInstanceId || "80017",
          taskId: this.flowRecordList[0]?.taskId || "80031",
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

    /** 提交表单 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          let params = {
            details: this.lateFeeDetails,
            lateFee: {
              deptId: this.form.deptId,
              companyId: this.form.companyId,
              totalPenaltyAmount: this.form.totalPenaltyAmount,
              remarks: this.form.remarks,
              otherDeductionAmount: this.form.otherDeductionAmount,
              attachmentIds: this.form.attachmentIds ? this.form.attachmentIds.join(',') : '',
            }
          }
          console.log(params, '========提交参数')
          addCustomerLateFee(params).then(res => {
            // console.log(res, '========滞纳金明细')
            if (res.code == 200) {
              this.$message.success("提交成功");
              this.getList()
              this.handleClose();
            }
          })
        } else {
          this.$message.error("请完善必填信息");
        }
      });
    },
    /** 文件上传相关方法 */
    handleRemove(file, fileList) {
      console.log(file, fileList);
    },
    handlePreview(file) {
      console.log(file);
    },
    handleExceed(files, fileList) {
      this.$message.warning(
        `当前限制选择 5 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length
        } 个文件`
      );
    },
    beforeRemove(file, fileList) {
      return this.$confirm(`确定移除 ${file.name}？`);
    },
  },
};
</script>

<style lang="scss" scoped>
.latefee-tabs {
  margin-bottom: 20px;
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
  width: 90%;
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

.disabled-upload {
  pointer-events: none;
  opacity: 0.6;
}
</style>
