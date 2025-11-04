<template>
  <div class="app-container">
    <!-- 搜索区域 -->
    <el-tabs v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="全部" name="first" />
      <el-tab-pane label="待审核" name="second" />
      <el-tab-pane label="已完成" name="third" />
      <el-tab-pane label="审核驳回" name="fourth" />
    </el-tabs>

    <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="68px">
      <el-form-item label="调出公司" prop="outCompany">
        <el-input
          v-model="queryParams.ownCompany"
          placeholder="请输入调出公司"
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="调入公司" prop="inCompany">
        <el-input
          v-model="queryParams.customer"
          placeholder="请输入调入公司"
          @keyup.enter.native="handleQuery"
        />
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
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>
    <!-- 表格区域 -->
    <el-table :data="filteredList" border style="width: 100%">
      <el-table-column prop="allocationNumber" align="center" label="调拨单号" />
      <el-table-column prop="auditStatus" align="center" label="审核状态" />
      <el-table-column prop="outgoingCompany" align="center" label="调出公司" />
      <el-table-column prop="incomingCompany" align="center" label="调入公司" />
      <el-table-column prop="totalPieces" align="center" label="总件数" />
      <el-table-column prop="totalWeight" align="center" label="总重量" />
      <el-table-column prop="initiator" align="center" label="发起人" />
      <el-table-column prop="initiationTime" align="center" label="发起时间" />
      <el-table-column fixed="right" align="center" label="操作">
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="seeClick(scope.row)">查看</el-button>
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
  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
export default {
  // 仓库调拨
  name: 'Allocation',
  data() {
    return {
      total: 0,
      // 标签页
      activeName: 'first',
      // 表单参数
      form: {},
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        outCompany: '',
        inCompany: ''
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
          return this.allocationList.filter(item => item.auditStatus === '待审核')
        case 'third': // 已完成
          return this.allocationList.filter(item => item.auditStatus === '审核通过')
        case 'fourth': // 审核驳回
          return this.allocationList.filter(item => item.auditStatus === '审核驳回')
        default: // 全部
          return this.allocationList
      }
    }
  },
  created() {
    this.getList()
  },
  mounted() {

  },
  methods: {
    /** 查询列表 */
    // getList() {
    //   this.loading = true
    //   console.log('this.queryParams :>> ', this.queryParams)
    //   listLedger(this.queryParams).then(response => {
    //     this.ledgerList = response.rows
    //     this.total = response.total
    //     this.loading = false
    //   })
    // },
    getList() {
      console.log('this.queryParams :>> ', this.queryParams)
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
