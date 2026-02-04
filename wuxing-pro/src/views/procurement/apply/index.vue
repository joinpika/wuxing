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
        title="采购申请详情"
        :visible.sync="drawerDetailVisible"
        direction="rtl"
        size="90%"
        :before-close="handleDrawerClose"
      >
        <apply-info-detail
          v-if="drawerDetailVisible"
          :detail-data="currentDetail"
          @close="drawerDetailVisible = false"
          @aggree="handleAgree"
          @reject="handleReject"
        />
      </el-drawer>

      <!-- 下推付款抽屉 -->
      <el-drawer
        title="下推付款"
        :visible.sync="drawerVisible"
        direction="rtl"
        size="90%"
        :before-close="handleDrawerClose"
      >
        <apply-info
          v-if="drawerVisible"
          :detail-data="currentDetailPush"
          @aggree="handleAgreeSend"
          @close="drawerVisible = false"
        />
      </el-drawer>
      <!-- 下推入库抽屉 -->
      <el-drawer
        title="下推入库"
        :visible.sync="drawerVisible2"
        direction="rtl"
        size="90%"
        :before-close="handleDrawerClose2"
      >
        <ApplyInfoWare
          v-if="drawerVisible2"
          :detail-data="currentDetailPush2"
          @aggree="handleAgreeSend2"
          @close="drawerVisible2 = false"
        />
      </el-drawer>

      <!-- 搜索组件 -->
      <el-form v-show="showSearch" ref="queryForm" :model="queryParams" :inline="true" :label-width="labelWidth">
        <el-form-item label="采购申请编号:" prop="applicationNo">
          <el-input
            v-model="queryParams.applicationNo"
            placeholder="请输入采购申请单编号"
            clearable
            class="form-input"
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="销售订单编号:" prop="salesOrderNo">
          <el-input
            v-model="queryParams.salesOrderNo"
            placeholder="请输入销售订单编号"
            clearable
            class="form-input"
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="本方公司:" prop="deptId" style="margin-bottom: 10px">
          <el-select v-model="queryParams.deptId" placeholder="请选择本方公司" filterable clearable class="form-input">
            <el-option v-for="item in deptOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="客户名称:" prop="customerId">
          <el-select v-model="queryParams.customerId" placeholder="请选择客户名称" filterable clearable class="form-input">
            <el-option v-for="item in customerOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称:">
          <el-select
            v-model="queryParams.projectId"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loading"
          >
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>

    </div>

    <!-- 操作按钮 -->
    <!-- <el-row :gutter="10" class="mb8">
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row> -->

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table
        ref="ownTable"
        v-loading="loading"
        :data="applyList"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        show-summary
        :summary-method="getStockSummaries"
        @row-click="handleRowClick"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="创建时间" align="center" prop="createTime" width="150">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.createTime, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <el-table-column label="客户名称" align="center" prop="customerName" width="130" :show-overflow-tooltip="true"/>
        <el-table-column label="本方公司" align="center" prop="deptName" width="170" :show-overflow-tooltip="true" />
        <el-table-column label="项目名称" align="center" prop="projectName" width="220" :show-overflow-tooltip="true" />
        <el-table-column label="采购件数" align="center" prop="totalPieces" />
        <el-table-column label="采购重量" align="center" prop="totalWeight" />
        <el-table-column label="审核状态" align="center" prop="auditStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.auditStatus == 1">待审核</span>
            <span v-else-if="scope.row.auditStatus == 2">审核通过</span>
            <span v-else-if="scope.row.auditStatus == 3">审核驳回</span>
          </template>
        </el-table-column>
        <el-table-column label="入库状态" align="center" prop="storageStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.storageStatus == 1">未入库</span>
            <span v-else-if="scope.row.storageStatus == 2">入库中</span>
            <span v-else-if="scope.row.storageStatus == 3">已入库</span>
          </template>
        </el-table-column>
        <el-table-column label="入库申请单状态" align="center" prop="pushStorageStatus" width="130">
          <template slot-scope="scope">
            <span v-if="scope.row.pushStorageStatus == 0">未下推</span>
            <span v-else-if="scope.row.pushStorageStatus == 1">已下推</span>
          </template>
        </el-table-column>
        <el-table-column label="付款申请单状态" align="center" prop="paymentApplicationStatus" width="130">
          <template slot-scope="scope">
            <span v-if="scope.row.paymentApplicationStatus == 0">未下推</span>
            <span v-else-if="scope.row.paymentApplicationStatus == 1">已下推</span>
          </template>
        </el-table-column>
        <el-table-column label="付款状态" align="center" prop="paymentStatus">
          <template slot-scope="scope">
            <span v-if="scope.row.paymentStatus == 1">未付款</span>
            <span v-else-if="scope.row.paymentStatus == 2">付款中</span>
            <span v-else-if="scope.row.paymentStatus == 3">已付款</span>
          </template>
        </el-table-column>
        <el-table-column
          label="采购申请单编号"
          align="center"
          prop="applicationNo"
          width="220"
          :show-overflow-tooltip="true"
        />
        <el-table-column label="销售订单编号" align="center" prop="salesOrderNo" width="220" :show-overflow-tooltip="true" />
        <el-table-column label="创建人" align="center" prop="createBy" width="120" :show-overflow-tooltip="true" />
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width" min-width="200" fixed="right">
          <template slot-scope="scope">
            <el-button
              v-hasPermi="['procurement:apply:query']"
              size="mini"
              type="text"
              icon="el-icon-view"
              style="margin-right: 5px"
              @click="handleView(scope.row)"
            >查看明细</el-button>
            <el-button
              v-if="scope.row.auditStatus === 2 && scope.row.pushStorageStatus === 0"
              v-hasPermi="['procurement:apply:push']"
              size="mini"
              type="text"
              icon="el-icon-sort"
              @click="handlePushView2(scope.row)"
            >下推入库</el-button>
            <el-button
              v-if="scope.row.auditStatus === 2 && scope.row.paymentApplicationStatus === 0"
              v-hasPermi="['procurement:apply:pushPay']"
              size="mini"
              type="text"
              icon="el-icon-sort"
              @click="handlePushView(scope.row)"
            >下推付款</el-button>
            <!-- v-if="scope.row.auditStatus === 2 && scope.row.paymentApplicationStatus2 === 0" -->

            <!-- @click="handlePushWarehouse(scope.row)" -->
            <!-- :disabled="scope.row.auditStatus !== '2'" -->
            <el-button
              size="mini"
              type="text"
              v-hasPermi="['procurement:apply:test']"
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
  </div>
</template>

<script>
import ApplyInfo from './applyInfo.vue'
import ApplyInfoWare from './applyInfoWare.vue'
import ApplyInfoDetail from './applyInfoDetail.vue'
import { listPurchase, updatePurchase } from '@/api/bus/purchase.js'
import { getPurchaseDetailEcho, getPurchaseDetailEchoPush } from '@/api/bus/purchaseDetail.js'
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index'
import { listProjectLibrary } from '@/api/bus/projectLibrary'

export default {
  name: 'ProcurementApply',
  components: {
    ApplyInfo,
    ApplyInfoDetail,
    ApplyInfoWare
  },
  dicts: [
    'procurement_audit_status',
    'procurement_payment_status',
    'procurement_warehouse_status'
  ],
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
      // 采购申请表格数据
      applyList: [],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      labelWidth: '120px',
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        applicationNo: null,
        salesOrderNo: null,
        deptId: null,
        customerId: null,
        projectId: null,
        auditStatus: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        applicationNo: [
          {
            required: true,
            message: '采购申请单编号不能为空',
            trigger: 'blur'
          }
        ]
      },
      // 当前激活的tab
      activeTab: 'all',
      // 本方公司选项
      deptOptions: [],
      // 客户名称选项
      customerOptions: [],
      // 项目名称选项
      projectOptions: [],
      // 抽屉显示状态
      drawerVisible: false,
      drawerVisible2: false,
      drawerDetailVisible: false,

      // 当前详情数据
      currentDetail: {},
      loading2: false,
      currentDetailPush2: {},
      currentDetailPush: {}
    }
  },
  created() {
    this.getList()
    this.getCompanyList()
    this.getCustomer()
    this.getProjectOptions()
  },
  methods: {
    handleRowClick(row, column, cell, event) {
      this.$refs.ownTable.toggleRowSelection(row)
    },
    // 下推入库成功
    handleAgreeSend2(row) {
      // const params = { id: row, pushStorageStatus: '1' }
      // updatePurchase(params).then(res => {
      //   if (res.code === 200) {
      this.$message.success('下推入库成功')
      this.drawerVisible2 = false
      this.getList()
      // } else {
      //   this.$message.error('订单状态更新失败')
      // }
      // }).catch(error => {
      //   console.error('请求错误:', error)
      // })
    },
    // 下推付款成功
    handleAgreeSend(row) {
      const params = { id: row, paymentApplicationStatus: '1' }
      updatePurchase(params).then(res => {
        if (res.code === 200) {
          this.$message.success('下推付款成功')
          this.drawerVisible = false
          this.getList()
        } else {
          this.$message.error('订单状态更新失败')
        }
      }).catch(error => {
        console.error('请求错误:', error)
      })
    },
    // 审核通过
    handleAgree(row) {
      const params = { id: row, auditStatus: '2' }
      updatePurchase(params).then(res => {
        if (res.code === 200) {
          this.$message.success('采购申请已审核通过')
          this.drawerDetailVisible = false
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
      updatePurchase({ id: row, auditStatus: '3' }).then(res => {
        if (res.code === 200) {
          this.$message.success('采购申请已拒绝')
          this.drawerDetailVisible = false
          this.getList()
        } else {
          this.$message.error('订单状态更新失败')
        }
      }).catch(error => {
        console.error('请求错误:', error)
      })
    },
    /** 查询采购申请列表 */
    getList() {
      this.loading = true
      // 根据当前tab设置审核状态
      switch (this.activeTab) {
        case 'pending':
          this.queryParams.auditStatus = '1'
          break
        case 'approved':
          this.queryParams.auditStatus = '2'
          break
        case 'rejected':
          this.queryParams.auditStatus = '3'
          break
        default:
          this.queryParams.auditStatus = null
      }

      // 调用采购申请API获取数据
      listPurchase(this.queryParams).then(response => {
        console.log('列表数据 :>> ', response)
        this.applyList = response.rows
        this.total = response.total
        this.loading = false
      }).catch(error => {
        console.error('获取采购申请列表失败:', error)
        this.loading = false
        // 如果API调用失败，使用模拟数据作为备用
        this.applyList = [
          {
            id: 1,
            applicationNo: 'CG20240001',
            salesOrderNo: 'XS20240001',
            auditStatus: '1',
            paymentApplicationStatus: '1',
            paymentStatus: '1',
            warehouseStatus: '1',
            deptName: '本公司A',
            customerName: '客户A',
            projectName: '项目A',
            totalPieces: 100,
            totalWeight: 50.5,
            createdBy: '张三',
            createdTime: '2024-01-15 10:30:00'
          }
        ]
        this.total = 1
      })
    },
    getStockSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (column.property === 'auditStatus' || column.property === 'storageStatus' || column.property === 'pushStorageStatus'
          || column.property === 'paymentApplicationStatus' || column.property === 'paymentStatus' || column.property === 'createBy' || column.label === '操作'
        ) {
          sums[index] = ''
          return
        }
        // 数值类型的列进行求和
        const values = data.map(item => Number(item[column.property] || 0))
        if (!values.every(value => isNaN(value))) {
          sums[index] = values.reduce((prev, curr) => {
            const value = Number(curr)
            if (!isNaN(value)) {
              return prev + curr
            } else {
              return prev
            }
          }, 0)
          // 保留两位小数
          sums[index] = sums[index].toFixed(2)
        } else {
          sums[index] = ''
        }
      })
      // 设置合计行的标题
      sums[0] = '合计'
      return sums
    },
    // 获取本方单位
    getCompanyList() {
      listOurCompanyAll().then(res => {
        if (res.code === 200) {
          this.deptOptions = res.data.map(item => ({
            label: item.deptName,
            value: item.deptId
          }))
        }
      })
    },
    // 获取客户信息
    getCustomer() {
      // 这里可以添加搜索逻辑
      listCustomerAll().then(res => {
        if (res.code === 200) {
          this.customerOptions = res.rows.map(item => ({
            label: item.customerName,
            value: item.id
          }))
        }
      })
    },
    /** 获取项目名称选项 */
    getProjectOptions() {
      // 模拟数据
      this.projectOptions = [
        { label: '项目A', value: '1' },
        { label: '项目B', value: '2' },
        { label: '项目C', value: '3' }
      ]
    },

    // 获取项目
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loading2 = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        pageNum: 1,
        pageSize: 100,
        projectName: query
      }).then(res => {
        if (res.code === 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(() => {
        this.projectOptions = []
      }).finally(() => {
        this.loading2 = false
      })
    },
    /** Tab切换事件 */
    handleTabClick(tab) {
      this.activeTab = tab.name
      this.queryParams.pageNum = 1
      this.getList()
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
        applicationNo: null,
        salesOrderNo: null,
        deptId: null,
        customerName: null,
        projectName: null,
        auditStatus: null,
        paymentApplicationStatus: null,
        paymentStatus: null,
        warehouseStatus: null,
        totalPieces: null,
        totalWeight: null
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
      this.title = '添加采购申请'
    },
    // 查询待采明细
    getpurchaseDetail(params) {
      return getPurchaseDetailEcho(params).then(res => {
        console.log('待采明细 :>> ', res)
        return res.data
      })
    },
    // 付款产品明细
    getPurchaseDetailEcho(params) {
      return getPurchaseDetailEcho(params).then(res => {
        console.log('付款产品明细 :>> ', res)
        return res.data
      })
    },
    // 入库产品明细
    getPurchasePushDetail(params) {
      return getPurchaseDetailEchoPush(params).then(res => {
        console.log('入库产品明细 :>> ', res)
        return res.data
      })
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset()
      // const id = row.id || this.ids
      // getPurchaseDetail(id).then
    },

    /** 查看明细按钮操作 */
    async handleView(row) {
      // 查询待采明细
      const details = await this.getpurchaseDetail(row.id)

      // 模拟获取详情数据
      this.currentDetail = {
        ...row,
        // id: row.id,
        // applicationNo: row.applicationNo, // 采购申请单ID
        // salesOrderNo: row.salesOrderNo, // 销售订单编号
        // auditStatus: row.auditStatus, // 审核状态
        // paymentApplicationStatus: row.paymentApplicationStatus, // 付款申请单状态
        // paymentStatus: row.paymentStatus, // 付款状态
        // warehouseStatus: row.warehouseStatus,
        // deptName: row.deptName, // 本方公司名称
        // customerName: row.customerName, // 客户名称
        // projectName: row.projectName, // 项目名称
        // totalPieces: row.totalPieces, // 总件数
        // totalWeight: row.totalWeight, // 总重量
        // createBy: row.createBy, // 创建人
        // createTime: row.createTime, // 创建时间
        items: details
      }
      this.drawerDetailVisible = true
    },
    /** 下推入库按钮操作 */
    async handlePushView2(row) {
      console.log('查看入库明细 :>> ', row)
      // 查询待采明细
      const details = await this.getPurchasePushDetail(row.id)
      console.log('details :>> ', details)
      // 模拟获取详情数据
      this.currentDetailPush2 = {
        ...row,
        items: details
      }
      this.drawerVisible2 = true
    },
    /** 下推付款按钮操作 */
    async handlePushView(row) {
      console.log('查看付款明细 :>> ', row)
      // 查询待采明细
      const details = await this.getpurchaseDetail(row.id)
      console.log('details :>> ', details)
      // 模拟获取详情数据
      this.currentDetailPush = {
        id: row.id,
        applicationNo: row.applicationNo,
        salesOrderNo: row.salesOrderNo,
        auditStatus: row.auditStatus,
        paymentApplicationStatus: row.paymentApplicationStatus,
        paymentStatus: row.paymentStatus,
        warehouseStatus: row.warehouseStatus,
        deptName: row.deptName,
        customerName: row.customerName,
        projectName: row.projectName,
        totalPieces: row.totalPieces,
        totalWeight: row.totalWeight,
        createBy: row.createBy,
        createTime: row.createTime,
        items: details
      }
      this.drawerVisible = true
    },
    handleApproval(row) {
      this.$router.push({
        path: '/salesManagement/review',
        query: {
          row: JSON.stringify(row)
        }
      })
    },
    /** 抽屉关闭事件 */
    handleDrawerClose2(done) {
      this.currentDetail = {}
      this.drawerVisible2 = false
      done()
    },
    /** 抽屉关闭事件 */
    handleDrawerClose(done) {
      this.currentDetail = {}
      this.drawerVisible = false
      done()
    },
    /** 下推入库按钮操作 */
    handlePushWarehouse(row) {
      this.$confirm(
        '是否确认下推入库采购申请单编号为"' + row.applicationNo + '"的数据项?',
        '警告',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      )
        .then(() => {
          // 调用下推入库API
          // pushWarehouse(row.id).then(response => {
          //   this.$modal.msgSuccess("下推入库成功");
          //   this.getList();
          // });
          this.$modal.msgSuccess('下推入库成功')
        })
        .catch(() => { })
    }
  }
}
</script>

<style lang="scss" scoped>
.form-input {
  width: 220px;
}

.el-tabs {
  margin-bottom: 20px;
}

.el-form {
  margin-bottom: 20px;
}
</style>
