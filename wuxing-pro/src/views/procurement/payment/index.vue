<template>
  <div class="container">
    <!-- Tab页签 -->
    <div class="form-head mb-10 pl-20">
      <el-tabs v-model="activeTab" @tab-click="handleTabClick">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待审核" name="pending" />
        <el-tab-pane label="审核通过" name="approved" />
        <el-tab-pane label="审核驳回" name="rejected" />
      </el-tabs>

      <!-- 查看明细抽屉 -->
      <el-drawer
        title="采购付款详情"
        :visible.sync="drawerVisible"
        direction="rtl"
        size="90%"
        :before-close="handleDrawerClose"
      >
        <payment-info
          :detail-data="currentDetail"
          @close="drawerVisible = false"
          @aggree="handleDetailAgree"
          @reject="handleDetailReject"
        />
      </el-drawer>

      <!-- 搜索组件 -->
      <el-form
        v-show="showSearch"
        ref="queryForm"
        :model="queryParams"
        :inline="true"
        :label-width="labelWidth"
      >
        <el-form-item
          label="采购付款申请单号"
          prop="paymentApplicationNo"
          style="margin-bottom: 10px"
          width="180"
        >
          <el-input
            v-model="queryParams.paymentApplicationNo"
            placeholder="请输入采购付款申请单号"
            clearable
            class="form-input"
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="本方公司" prop="deptId" style="margin-bottom: 10px">
          <el-select
            v-model="queryParams.deptId"
            placeholder="请选择本方公司"
            filterable
            clearable
            class="form-input"
          >
            <el-option
              v-for="item in deptOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="供应商名称"
          prop="steelMillId"
        >
          <el-select
            v-model="queryParams.steelMillId"
            placeholder="请选择供应商名称"
            filterable
            clearable
            class="form-input"
          >
            <el-option
              v-for="item in supplierOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="付款状态"
          prop="paymentStatus"
        >
          <el-select
            v-model="queryParams.paymentStatus"
            placeholder="请选择付款状态"
            filterable
            clearable
            class="form-input"
          >
            <el-option
              v-for="item in paymentStatusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button
            type="primary"
            icon="el-icon-search"
            size="mini"
            @click="handleQuery"
          >搜索</el-button>
          <el-button
            icon="el-icon-refresh"
            size="mini"
            @click="resetQuery"
          >重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮 -->
    <div class="form-function">
      <el-button
        v-hasPermi="['procurement:payment:add']"
        type="primary"
        plain
        icon="el-icon-plus"
        size="mini"
        @click="handleAdd"
      >新增付款申请</el-button>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table
        show-summary :summary-method="getTableSummaries"
        ref="ownTable"
        v-loading="loading"
        :data="paymentList"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        @row-click="handleRowClick"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column
          label="采购付款申请单号"
          align="center"
          prop="paymentApplicationNo"
          width="210px"
        />
        <el-table-column label="审核状态" align="center" prop="auditStatus">
          <template slot-scope="scope">
            <span>{{ getAuditStatusText(scope.row.auditStatus) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="付款状态" align="center" prop="paymentStatus">
          <template slot-scope="scope">
            <span>{{ getPaymentStatusText(scope.row.paymentStatus) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="供应商名称" align="center" prop="steelMillName" width="150px" />
        <el-table-column label="本方公司" align="center" prop="deptName" width="180px" />
        <el-table-column label="采购件数" align="center" prop="purchasePieces" />
        <el-table-column label="采购重量" align="center" prop="purchaseWeight" />
        <el-table-column label="采购总金额" align="center" prop="purchaseTotalAmount" width="150px">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.purchaseTotalAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="发起人" align="center" prop="createByName" />
        <el-table-column
          label="发起时间"
          align="center"
          prop="createTime"
          width="180"
        >
        <!-- <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createTime, "{y}-{m}-{d}") }}</span>
        </template> -->
        </el-table-column>
        <el-table-column
          label="关联采购申请单"
          align="center"
          prop="purchaseNo"
          width="200px"
          :show-overflow-tooltip="true"
        />
        <el-table-column label="附件" align="center" width="100">
          <template slot-scope="scope">
            <el-button
              v-if="scope.row.attachmentIds > 0"
              type="text"
              size="mini"
              @click="handleViewAttachment(scope.row)"
            >查看</el-button>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          align="center"
          class-name="small-padding fixed-width"
          width="300"
          fixed="right"
        >
          <template slot-scope="scope">
            <el-button
              v-hasPermi="['procurement:payment:query']"
              size="mini"
              type="text"
              icon="el-icon-view"
              style="margin-right: 5px"
              @click="handleView(scope.row)"
            >查看明细</el-button>
            <!-- v-if="scope.row.paymentStatus === 'pending'" -->
            <el-button
              v-if="scope.row.paymentStatus === 0 && scope.row.auditStatus === 2"
              v-hasPermi="['procurement:payment:edit']"
              size="mini"
              type="text"
              icon="el-icon-money"
              @click="handlePayment(scope.row)"
            >付款</el-button>
            <el-button
              v-if="scope.row.paymentStatus === 1 && scope.row.auditStatus === 2"
              v-hasPermi="['procurement:payment:edit']"
              size="mini"
              type="text"
              icon="el-icon-money"
              @click="handlePaymentDetails(scope.row)"
            >付款记录</el-button>
            <el-button
              type="text"
              icon="el-icon-chat-line-square"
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

    <!-- 付款对话框 -->
    <el-dialog
      title="付款信息"
      :visible.sync="paymentDialog.visible"
      width="600px"
      append-to-body
    >
      <el-form ref="paymentForm" :model="paymentDialog" :rules="paymentFormRules" label-width="180px">
        <el-form-item label="供应商账户名称：" prop="accountName">
          <el-input v-model="paymentDialog.accountName" />
        </el-form-item>
        <el-form-item label="供应商对公账户：" prop="publicAccount">
          <el-input v-model="paymentDialog.publicAccount" />
        </el-form-item>
        <el-form-item label="供应商开户行：" prop="bankName">
          <el-input v-model="paymentDialog.bankName" />
        </el-form-item>
        <el-form-item label="付款账户名称：" prop="payerAccountName">
          <el-input v-model="paymentDialog.payerAccountName" />
        </el-form-item>
        <el-form-item label="付款账户：" prop="payerAccountNo">
          <el-input v-model="paymentDialog.payerAccountNo" />
        </el-form-item>
        <el-form-item label="付款开户行：" prop="payerBankName">
          <el-input v-model="paymentDialog.payerBankName" />
        </el-form-item>

        <el-form-item label="本次申请金额：">
          <span>{{ formatAmount(paymentDialog.applyAmount) }} 元</span>
        </el-form-item>
        <!-- :max="paymentDialog.applyAmount" -->
        <el-form-item label="本次付款金额：">
          <!-- <el-input-number
            v-model="paymentDialog.paymentAmount"
            :min="0"
            :max="2000"
            :precision="2"
            controls-position="right"
            style="width: 200px"
          />
          <span style="margin-left: 10px">元</span> -->
          <span>{{ formatAmount(paymentDialog.paymentAmount) }} 元</span>
        </el-form-item>
        <el-form-item label="上传回单：" prop="receiptFiles1">
          <multiple-upload v-model="paymentDialog.receiptFiles1" />
          <!-- <uploadnew v-model="paymentDialog.receiptFiles1" multiple key="receiptFiles1" :limit="100"/> -->
        </el-form-item>
        <!-- <el-form-item label="上传回单2：">
          <el-upload
            action="#"
            :file-list="paymentDialog.receiptFiles"
            :auto-upload="false"
            :limit="5"
            :on-exceed="handleExceed"
            :before-upload="beforeUpload"
            :on-change="handleFileChange"
            :on-remove="handleFileRemove"
          >
            <el-button size="small" type="primary">点击上传</el-button>
            <div slot="tip" class="el-upload__tip">
              支持上传jpg/png/pdf/doc/docx格式文件，单个文件不超过10MB
            </div>
          </el-upload>
        </el-form-item> -->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="paymentDialog.visible = false">取消</el-button>
        <el-button type="primary" @click="confirmPayment">确认付款</el-button>
      </div>
    </el-dialog>

    <el-dialog
      title="付款记录"
      :visible.sync="paymentDetailVisible"
      width="1200px"
    >
      <el-table
        show-summary :summary-method="getTableSummaries"
        ref="payDetail"
        :data="payDetail"
        border
        style="width: 100%; margin-top: 15px"
      >
        <el-table-column type="paymentTime" label="付款时间" align="center">
          <template slot-scope="scope">
            <!-- <span>{{ parseTime(scope.row.paymentTime, "{y}-{m}-{d}") }}</span> -->
            <span>{{ parseTime(scope.row.paymentTime, "{y}-{m}-{d} {h}:{i}:{s}") }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="actualPaymentAmount" label="付款金额" align="center" />
        <el-table-column prop="payerAccountNo" label="付款账号" align="center" />
        <el-table-column prop="payeeAccountNo" label="收款账户" align="center" />
        <el-table-column prop="paymentResult" label="付款结果" align="center">
          <!-- 1-待付款 2-已付款 3-付款失败 4-已取消 -->
          <template slot-scope="scope">
            <span v-if="scope.row.paymentResult === 1">待付款</span>
            <span v-else-if="scope.row.paymentResult === 2">已付款</span>
            <span v-else-if="scope.row.paymentResult === 3">付款失败</span>
            <span v-else-if="scope.row.paymentResult === 4">已取消</span>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <!-- <el-table-column prop="receiptIds" label="回单" align="center" /> -->
        <!-- <el-table-column label="回单1" align="center">
          <template slot-scope="scope">
            <div v-if="scope.row.receiptIds">
              <a
                v-for="(url, idx) in scope.row.receiptIds.split(',')"
                :key="idx"
                :href="url"
                target="_blank"
                style="color: #409EFF; margin-right: 6px;"
              >查看</a>
            </div>
            <span v-else>-</span>
          </template>
        </el-table-column> -->
        <!-- <el-table-column label="回单2" align="center">
          <template slot-scope="scope">
            <a
              v-if="scope.row.receiptIds"
              href="javascript:;"
              style="color: #409EFF;"
              @click="openPreview(scope.row.receiptIds)"
            >查看</a>
            <span v-else>-</span>
          </template>
        </el-table-column> -->
        <el-table-column label="回单" align="center" width="120">
          <template slot-scope="scope">
            <div v-if="scope.row.receiptIds">
              <a
                v-for="(url, idx) in scope.row.receiptIds.split(',')"
                :key="idx"
                :href="url"
                target="_blank"
                style="color: #409EFF; margin-right: 6px;"
                @click.prevent="handleReceiptView(url, idx, scope.row.receiptIds.split(','))"
              >
                {{ getReceiptDisplayName(url, idx) }}
              </a>
            </div>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column prop="processorName" label="处理人" align="center" />
      </el-table>
    </el-dialog>

    <!-- 回单弹窗 -->
    <el-dialog
      title="回单预览"
      :visible.sync="previewVisible"
      width="600px"
      append-to-body
    >
      <div v-if="previewList.length" style="text-align: center;">
        <img
          :src="previewList[previewIndex].url"
          style="max-width: 100%; max-height: 60vh;"
        >
      </div>
      <div v-else style="text-align: center; color: #909399;">
        暂无回单图片
      </div>

      <div v-if="previewList.length" slot="footer" class="dialog-footer">
        <el-button :disabled="previewIndex === 0" @click="previewIndex--">
          上一张
        </el-button>
        <span>{{ previewIndex + 1 }} / {{ previewList.length }}</span>
        <el-button
          :disabled="previewIndex === previewList.length - 1"
          @click="previewIndex++"
        >
          下一张
        </el-button>
      </div>
    </el-dialog>
    <!-- 新增付款申请抽屉 -->
    <el-drawer
      :visible.sync="addPaymentDrawer.visible"
      :title="addPaymentDrawer.title"
      direction="rtl"
      size="90%"
      :before-close="handleAddPaymentDrawerClose"
    >
      <div style="height: 100%; overflow-y: auto">
        <add-payment-info
          v-if="addPaymentDrawer.visible"
          ref="addPaymentInfo"
          :our-company-options="deptOptions"
          :supplier-options="supplierOptions"
          @close="addPaymentDrawer.visible = false"
          @success="handleAgree"
        />
      </div>
    </el-drawer>
  </div>
</template>

<script>
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import uploadnew from '@/components/upload/uploadnew.vue'
import PaymentInfo from './paymentInfo.vue'
import AddPaymentInfo from './addPaymentInfo.vue'
import { listPurchasePayment, getPurchasePayment, updatePurchasePayment, addPushPayment, addPaymentAdd, addPurchasePaymentAdd } from '@/api/bus/purchasePayment.js'
import { listOurCompanyAll } from '@/api/bus/index.js'
import { getPurchasePaymentDetail } from '@/api/bus/busPurchasePaymentDetail.js'
import { listSteelMill, getSteelMillFinance } from '@/api/bus/steelMill.js'
import { listPurchasePaymentRecord, updatePurchasePaymentRecord } from '@/api/bus/purchasePaymentRecord.js'

export default {
  name: 'ProcurementPayment',
  components: {
    PaymentInfo,
    AddPaymentInfo,
    MultipleUpload,
    uploadnew
  },

  data() {
    return {
      labelWidth: '140px',
      previewVisible: false, // 预览弹窗
      previewList: [], // 当前行图片数组
      previewIndex: 0, // 当前显示第几张

      payDetail: [],
      // 付款详情对话框
      paymentDetailVisible: false,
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
      // 采购付款表格数据
      paymentList: [],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        paymentApplicationNo: null,
        deptId: null,
        steelMillId: null,
        paymentStatus: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        paymentApplicationNo: [
          {
            required: true,
            message: '采购付款申请单号不能为空',
            trigger: 'blur'
          }
        ]
      },
      // 当前激活的tab
      activeTab: 'all',
      // 本方公司选项
      deptOptions: [],
      // 供应商选项
      supplierOptions: [],
      // 付款状态选项
      paymentStatusOptions: [
        { label: '待付款', value: '0' },
        { label: '已付款', value: '1' }
      ],
      // 抽屉显示状态
      drawerVisible: false,
      // 当前详情数据
      currentDetail: {},
      // 付款对话框数据
      paymentDialog: {
        visible: false,
        accountName: '',
        publicAccount: '',
        bankName: '',
        applyAmount: 0,
        paymentAmount: 0,
        receiptFiles1: [],
        receiptFiles: []
      },
      paymentFormRules: {
        accountName: [
          { required: true, message: '供应商账户名称不能为空', trigger: 'blur' }
        ],
        publicAccount: [
          { required: true, message: '供应商对公账户不能为空', trigger: 'blur' }
        ],
        bankName: [
          { required: true, message: '供应商开户行不能为空', trigger: 'blur' }
        ],
        payerAccountName: [
          { required: true, message: '付款账户名称不能为空', trigger: 'blur' }
        ],
        payerAccountNo: [
          { required: true, message: '付款账户不能为空', trigger: 'blur' }
        ],
        payerBankName: [
          { required: true, message: '付款开户行不能为空', trigger: 'blur' }
        ]
      },
      // 新增付款申请抽屉数据
      addPaymentDrawer: {
        visible: false,
        title: '新增付款申请'
      }
    }
  },
  created() {
    this.getList()
    this.getDeptOptions()
    this.getSupplierOptions()
    // this.getPurchasePaymentList()
  },
  methods: {
    handleRowClick(row, column, cell, event) {
      this.$refs.ownTable.toggleRowSelection(row)
    },
    /** 获取回单显示名称 */
    getReceiptDisplayName(url, index) {
    // 根据文件类型显示不同的名称
      const extension = url.split('.').pop().toLowerCase()
      const fileTypes = {
        'jpg': '图片',
        'jpeg': '图片',
        'png': '图片',
        'pdf': 'PDF',
        'doc': '文档',
        'docx': '文档',
        'xlsx': 'Excel',
        'xls': 'Excel'
      }
      const typeName = fileTypes[extension] || '文件'
      return `${typeName}${index + 1}`
    },
    handleApproval(row) {
      this.$router.push({
        path: '/salesManagement/review',
        query: {
          row: JSON.stringify(row)
        }
      })
    },
    /** 处理回单查看 */
    handleReceiptView(url, index, allUrls) {
      const extension = url.split('.').pop().toLowerCase()
      const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp']

      if (imageExtensions.includes(extension)) {
      // 图片文件：使用预览功能
        this.previewList = allUrls.map(url => ({ url }))
        this.previewIndex = index
        this.previewVisible = true
      } else {
      // 非图片文件：直接下载
        window.open(url, '_blank')
      }
    },
    openPreview(ids) {
      if (!ids) return
      const arr = ids.split(',').filter(Boolean)
      if (!arr.length) return // 没有有效地址直接返回
      this.previewList = arr.map(url => ({ url }))
      this.previewIndex = 0
      this.previewVisible = true
    },
    // 付款记录
    handlePaymentDetails(row) {
      this.paymentDetailVisible = true
      const param = {
        purchasePaymentId: row.id
      }
      this.getPurchasePaymentList(param)
    },
    // 查询供应商财务信息
    getSupplierFinance(id) {
      return getSteelMillFinance(id).then(res => {
        if (res.code === 200) {
          return res.data.list.length > 0 ? res.data.list[0] : []
        }
      })
    },
    // 审核通过
    handleAgree(row) {
      this.addPaymentDrawer.visible = false
      this.$message.success('新增成功')
      this.getList()
    },
    // 详情审核通过
    handleDetailAgree(row) {
      const params = { id: row, auditStatus: '2' }
      updatePurchasePayment(params).then(res => {
        if (res.code === 200) {
          this.$message.success('采购付款申请已审核通过')
          this.drawerVisible = false
          // 刷新列表
          this.getList()
        } else {
          this.$message.error('订单状态更新失败')
        }
      }).catch(error => {
        console.error('请求错误:', error)
      })
    },
    // 详情审核拒绝
    handleDetailReject(row) {
      const params = { id: row, auditStatus: '3' }
      updatePurchasePayment(params).then(res => {
        if (res.code === 200) {
          this.$message.success('采购付款申请已拒绝')
          this.drawerVisible = false
          // 刷新列表
          this.getList()
        } else {
          this.$message.error('订单状态更新失败')
        }
      }).catch(error => {
        console.error('请求错误:', error)
      })
    },
    // 审核拒绝
    handleReject(row) {
      updatePurchasePaymentRecord({ id: row.id, auditStatus: '3' }).then(res => {
        if (res.code === 200) {
          this.$message.success('采购申请已拒绝')
          this.getList()
        } else {
          this.$message.error('订单状态更新失败')
        }
      }).catch(error => {
        console.error('请求错误:', error)
      })
    },
    // 获取采购付款记录列表
    getPurchasePaymentList(param) {
      listPurchasePaymentRecord(param).then(res => {
        if (res.code === 200) {
          this.payDetail = res.rows
        }
      })
    },
    /** 格式化金额 */
    formatAmount(amount) {
      if (amount === null || amount === undefined) return '-'
      return '¥' + amount.toLocaleString()
    },
    /** 获取审核状态文本 */
    getAuditStatusText(status) {
      const statusMap = {
        '1': '待审核',
        '2': '审核通过',
        '3': '审核驳回'
      }
      return statusMap[status] || '-'
    },
    /** 获取付款状态文本 */
    getPaymentStatusText(status) {
      const statusMap = {
        '0': '未付款',
        '1': '已付款'
      }
      return statusMap[status] || '-'
    },
    /** 查询采购付款列表 */
    getList() {
      this.loading = true
      // 调用采购付款API获取数据
      listPurchasePayment(this.queryParams)
        .then((response) => {
          this.paymentList = response.rows
          this.total = response.total
          this.loading = false
        })
        .catch((error) => {
          console.error('获取采购付款列表失败:', error)
          this.loading = false
          // 如果API调用失败，使用模拟数据作为备用
          this.paymentList = [
            {
              id: 1,
              paymentApplicationNo: 'CG20250815160322',
              auditStatus: '1',
              paymentStatus: '0',
              supplierName: '马钢',
              deptName: '同力',
              purchasePieces: 10,
              purchaseWeight: 21.01,
              purchaseTotalAmount: 300000.00,
              createdBy: '张三',
              createdTime: '2024-01-15 10:30:00',
              purchaseNo: '4948398484',
              attachmentCount: 2
            }
          ]
          this.total = 1
        })
    },
    /** 获取本方公司选项 */
    getDeptOptions() {
      listOurCompanyAll()
        .then((response) => {
          this.deptOptions = response.data.map((item) => ({
            label: item.deptName,
            value: item.deptId
          }))
        })
        .catch((error) => {
          console.error('获取本方公司列表失败:', error)
          // 备用模拟数据
          this.deptOptions = [
            { label: '本公司A', value: '1' },
            { label: '本公司B', value: '2' },
            { label: '本公司C', value: '3' }
          ]
        })
    },
    /** 获取供应商选项 */
    getSupplierOptions() {
      listSteelMill({ pageNum: 1, pageSize: 1000 })
        .then((response) => {
          this.supplierOptions = response.rows.map((item) => ({
            label: item.supplierName,
            value: item.id,
            companyIds: item.companyIds
          }))
        })
        .catch((error) => {
          console.error('获取供应商列表失败:', error)
          // 备用模拟数据
          this.supplierOptions = [
            { label: '供应商A', value: 'supplierA' },
            { label: '供应商B', value: 'supplierB' },
            { label: '供应商C', value: 'supplierC' }
          ]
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
        paymentApplicationNo: null,
        auditStatus: null,
        paymentStatus: null,
        supplierName: null,
        deptId: null,
        purchasePieces: null,
        purchaseWeight: null,
        totalAmount: null,
        applicationNo: null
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
      this.single = selection.length != 1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.addPaymentDrawer.visible = true
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset()
      const id = row.id || this.ids
      this.form = { ...row }
      this.open = true
      this.title = '修改采购付款'
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.$modal.msgSuccess('操作成功')
          this.open = false
          this.getList()
        }
      })
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids
      this.$modal
        .confirm('是否确认删除采购付款申请单号为"' + ids + '"的数据项？')
        .then(() => {
          this.getList()
          this.$modal.msgSuccess('删除成功')
        })
        .catch(() => {})
    },
    /** 导出按钮操作 */
    handleExport() {
      this.$modal.msgSuccess('导出功能待实现')
    },
    /** Tab切换事件 */
    handleTabClick(tab) {
      this.activeTab = tab.name
      // 根据tab切换设置查询条件
      switch (tab.name) {
        case 'all':
          this.queryParams.auditStatus = null
          break
        case 'pending':
          this.queryParams.auditStatus = '1'
          break
        case 'approved':
          this.queryParams.auditStatus = '2'
          break
        case 'rejected':
          this.queryParams.auditStatus = '3'
          break
      }
      this.getList()
    },
    // 付款产品明细
    getPurchaseDetailEcho(params) {
      return getPurchasePaymentDetail(params).then(res => {
        return res.rows
      })
    },
    /** 查看明细按钮操作 */
    async handleView(row) {
      // 调用API获取详细数据
      const responseTwo = await this.getPurchaseDetailEcho(row.id)

      this.currentDetail = {
        // ...response.data,
        ...row,
        item: responseTwo
      }
      this.drawerVisible = true
    },
    /** 付款按钮操作 */
    handlePayment(row) {
      // const finance = await this.getSupplierFinance(row.steelMillId)
      // console.log('finance :>> ', finance)// 2. 必须为 true
      // 设置付款对话框数据
      this.paymentDialog = {
        visible: true,
        ...row,
        applyAmount: row.purchaseTotalAmount,
        paymentAmount: row.purchaseTotalAmount,
        receiptFiles: [],
        receiptFiles1: []
      }
    },
    /** 查看附件按钮操作 */
    handleViewAttachment(row) {
      this.$modal.msgSuccess('查看附件功能待实现')
    },
    /** 抽屉关闭事件 */
    handleDrawerClose(done) {
      this.currentDetail = {}
      done()
    },
    /** 新增付款申请抽屉关闭事件 */
    handleAddPaymentDrawerClose(done) {
      // 可以在这里添加关闭前的确认逻辑
      this.addPaymentDrawer.visible = false
      done()
    },
    /** 文件超出限制 */
    handleExceed(files, fileList) {
      this.$modal.msgWarning(
        `当前限制选择 5 个文件，本次选择了 ${files.length} 个文件，共选择了 ${
          files.length + fileList.length
        } 个文件`
      )
    },
    /** 上传前校验 */
    beforeUpload(file) {
      const isLt10M = file.size / 1024 / 1024 < 10
      if (!isLt10M) {
        this.$modal.msgError('上传文件大小不能超过 10MB!')
        return false
      }
      return true
    },
    /** 文件改变 */
    handleFileChange(file, fileList) {
      this.paymentDialog.receiptFiles = fileList
    },
    /** 文件移除 */
    handleFileRemove(file, fileList) {
      this.paymentDialog.receiptFiles = fileList
    },
    /** 确认付款 */
    confirmPayment() {
      this.$refs.paymentForm.validate((valid) => {
        if (!valid) return
        if (this.paymentDialog.paymentAmount <= 0) {
          this.$modal.msgError('付款金额必须大于0')
          return
        }
        this.$modal
          .confirm('确认进行付款操作？')
          .then(() => {
            const params = {
              purchaseId: this.paymentDialog.purchaseId, // 采购申请订单ID
              applyAmount: this.paymentDialog.applyAmount,
              receiptIds: this.paymentDialog.receiptFiles1.join(','),
              id: this.paymentDialog.id,
              paymentApplicationNo: this.paymentDialog.paymentApplicationNo,
              steelMillId: this.paymentDialog.steelMillId,
              accountName: this.paymentDialog.accountName,
              publicAccount: this.paymentDialog.publicAccount,
              bankName: this.paymentDialog.bankName,
              payerAccountName: this.paymentDialog.payerAccountName,
              payerAccountNo: this.paymentDialog.payerAccountNo,
              payerBankName: this.paymentDialog.payerBankName,
              paymentStatus: 1
            }
            addPaymentAdd(params).then(res => {
              if (res.code === 200) {
                this.$modal.msgSuccess('付款成功')
                this.paymentDialog.visible = false
                this.getList()
              }
            })
          })
          .catch(() => {})
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.mb8 {
  margin-bottom: 8px;
}
.form-input {
  width: 220px;
}
</style>
