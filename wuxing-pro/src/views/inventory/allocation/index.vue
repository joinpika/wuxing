<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-tabs v-model="activeName">
      <el-tab-pane label="全部" name="first" />
      <el-tab-pane label="待审核" name="second" />
      <el-tab-pane label="已完成" name="third" />
      <el-tab-pane label="审核驳回" name="fourth" />
    </el-tabs>

    <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="68px">
      <el-form-item label="调出公司" prop="outDeptid">
        <el-select v-model="queryParams.outDeptid" placeholder="请选择" class="form-input" clearable>
          <el-option
            v-for="item in companyOptions"
            :key="item.deptId"
            :label="item.deptName"
            :value="item.deptId"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="调入公司" prop="inDeptid">
        <el-select v-model="queryParams.inDeptid" placeholder="请选择" class="form-input" clearable>
          <el-option
            v-for="item in companyOptions"
            :key="item.deptId"
            :label="item.deptName"
            :value="item.deptId"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="时间">
        <el-date-picker
          v-model="dateRange"
          style="width: 240px"
          value-format="yyyy-MM-dd"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>

    </el-form>
    <!-- 导出区域 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          @click="handleInit"
        >发起</el-button>
      </el-col>
    </el-row>
    <!-- 表格区域 -->
    <el-table :data="filteredList" border style="width: 100%">
      <el-table-column prop="transferOrderNo" align="center" label="调拨单号" />
      <el-table-column prop="auditStatus" align="center" label="审核状态">
        <template slot-scope="scope">
          <span v-if="scope.row.auditStatus === 0">待审核</span>
          <span v-if="scope.row.auditStatus === 1">审核通过</span>
          <span v-if="scope.row.auditStatus === 2">审核驳回</span>
        </template>
      </el-table-column>
      <el-table-column prop="outDeptName" align="center" label="调出公司" />
      <el-table-column prop="inDeptName" align="center" label="调入公司" />
      <el-table-column prop="totalQuantity" align="center" label="总件数" />
      <el-table-column prop="totalWeight" align="center" label="总重量" />
      <el-table-column prop="createBy" align="center" label="发起人" />
      <el-table-column prop="createTime" align="center" label="发起时间" />
      <el-table-column fixed="right" align="center" label="操作">
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="handleView(scope.row)">查看</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 发起对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body @close="cancel">
      <el-form ref="form" :model="form" label-width="80px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="调拨单号" prop="num">
              <el-input v-model="form.num" placeholder="请输入调拨单号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="审核状态" prop="state">
              <el-input v-model="form.state" disabled placeholder="待审核" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="调出公司" prop="outCompany">
              <el-input v-model="form.outCompany" placeholder="请输入调出公司" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="调入公司" prop="inCompany">
              <el-input v-model="form.inoutCompany" placeholder="请输入调入公司" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="总件数" prop="totalNumber">
              <el-input v-model="form.totalNumber" placeholder="请输入总件数" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="总重量" prop="totalWeight">
              <el-input v-model="form.totalWeight" placeholder="请输入总重量" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="发起人" prop="sponsor">
              <el-input v-model="form.sponsor" placeholder="请输入发起人" />
            </el-form-item>
          </el-col>

        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 查看明细抽屉 -->
    <el-drawer
      title="库存调拨详情"
      :visible.sync="drawerVisible"
      direction="rtl"
      size="90%"
      :before-close="handleDrawerClose"
    >
      <check
        :detail-data="currentDetail"
        @close="drawerVisible = false"
        @aggree="handleDetailAgree"
        @reject="handleDetailReject"
      />
    </el-drawer>
  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
import Check from './check.vue'
import { listTransfer } from '@/api/bus/transfer.js'
import { listOurCompanyAll } from '@/api/bus/index.js'

export default {
  // 仓库调拨
  name: 'Allocation',
  components: {
    Check
  },
  data() {
    return {
      companyOptions: [],
      // 抽屉显示状态
      drawerVisible: false,
      // 当前详情数据
      currentDetail: {},
      total: 0,
      loading: false,
      open: false,
      title: '',
      // 标签页
      activeName: 'first',
      // 表单参数
      form: {},
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        outDeptid: '',
        inDeptid: ''
      },
      // 日期范围
      dateRange: [],
      // 出库表格数据
      allocationList: [
        {
          'allocationNumber': 'TRX20241027001',
          'auditStatus': '待审核',
          'outgoingCompany': '华东仓储中心',
          'incomingCompany': '华南分销中心',
          'totalPieces': 150,
          'totalWeight': 28.5,
          'initiator': '张伟',
          'initiationTime': '2024-10-27 10:30:00'
        },
        {
          'allocationNumber': 'TRX20241027002',
          'auditStatus': '审核通过',
          'outgoingCompany': '北方物流基地',
          'incomingCompany': '东部配送枢纽',
          'totalPieces': 80,
          'totalWeight': 15.75,
          'initiator': '李静',
          'initiationTime': '2024-10-27 14:15:22'
        },
        {
          'allocationNumber': 'TRX20241027003',
          'auditStatus': '审核驳回',
          'outgoingCompany': '西部中心仓库',
          'incomingCompany': '中部转运站',
          'totalPieces': 200,
          'totalWeight': 42.0,
          'initiator': '王涛',
          'initiationTime': '2024-10-27 16:45:10'
        }
      ]

    }
  },
  computed: {
    // 根据标签页自动过滤
    filteredList() {
      switch (this.activeName) {
        case 'second': // 待审核
          return this.allocationList.filter(item => item.auditStatus === 1)
        case 'third': // 已完成
          return this.allocationList.filter(item => item.auditStatus === 2)
        case 'fourth': // 审核驳回
          return this.allocationList.filter(item => item.auditStatus === 3)
        default: // 全部
          return this.allocationList
      }
    }
  },
  created() {
    this.getList()
    this.getCompanyList()
  },
  mounted() {

  },
  methods: {
    /** 查询列表 */
    getList() {
      this.loading = true
      const params = {
        ...this.queryParams,
        beginCreateTime: this.dateRange[0],
        endCreateTime: this.dateRange[1]
      }
      listTransfer(params).then(response => {
        this.allocationList = response.rows
        this.total = response.total
        this.loading = false
      })
    },
    // 本方公司
    getCompanyList() {
      listOurCompanyAll().then(res => {
        if (res.code === 200) {
          this.companyOptions = res.data
        }
      })
    },
    /** 查看明细按钮操作 */
    handleView(row) {
      // 调用API获取详细数据
      // const responseTwo = await this.getPurchaseDetailEcho(row.id)

      this.currentDetail = {
        // ...response.data,
        ...row
        // item: responseTwo
      }
      this.drawerVisible = true
    },
    submitForm() {
      console.log('111 :>> ')
    },
    /** 抽屉关闭事件 */
    handleDrawerClose(done) {
      this.currentDetail = {}
      done()
    },

    // 库存调拨审核通过
    handleDetailAgree(row) {
      console.log('111 :>> ')
      // const params = { id: row, auditStatus: '2' }
      // updatePurchasePayment(params).then(res => {
      //   if (res.code === 200) {
      //     this.$message.success('采购付款申请已审核通过')
      //     this.drawerVisible = false
      //     // 刷新列表
      //     this.getList()
      //   } else {
      //     this.$message.error('订单状态更新失败')
      //   }
      // }).catch(error => {
      //   console.error('请求错误:', error)
      // })
    },
    // 详情审核拒绝
    handleDetailReject(row) {
      console.log('111 :>> ')
      // const params = { id: row.id, auditStatus: '3' }
      // updatePurchasePayment(params).then(res => {
      //   if (res.code === 200) {
      //     this.$message.success('采购付款申请已拒绝')
      //     this.drawerVisible = false
      //     // 刷新列表
      //     this.getList()
      //   } else {
      //     this.$message.error('订单状态更新失败')
      //   }
      // }).catch(error => {
      //   console.error('请求错误:', error)
      // })
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryParams')

      this.queryParams = {
        pageNum: 1,
        pageSize: 10,
        outDeptid: '',
        inDeptid: ''
      }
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
        num: undefined,
        state: undefined,
        outCompany: undefined,
        inCompany: undefined,
        totalNumber: undefined,
        totalWeight: undefined,
        sponsor: undefined
      }
      this.resetForm('form')
    },
    handleInit() {
      this.reset()
      // getUser().then(res => {
      // this.postOptions = res.posts
      // this.roleOptions = res.roles
      this.open = true
      this.title = '发起'
      this.form.state = '待审核'
      // this.form.password = this.initPassword
      // })
    },
    seeClick(row) {
      console.log('222 :>> ', 222)
    }

  }
}
</script>
<style scoped>

</style>
