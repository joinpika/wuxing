<template>
  <div class="container">
    <div class="padding-form">
      <!-- 搜索区域 -->
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="全部" name="first" />
        <el-tab-pane label="待审核" name="second" />
        <el-tab-pane label="已完成" name="third" />
        <el-tab-pane label="审核驳回" name="fourth" />
      </el-tabs>

      <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" :label-width="labelWidth">
        <el-form-item label="调拨类型：" prop="inventoryStatus">
          <el-select v-model="queryParams.inventoryStatus" placeholder="请选择" class="form-input" filterable clearable>
            <el-option label="公司调拨" :value="0" />
            <el-option label="内部调拨" :value="1" />
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="调出公司：" prop="outDeptid">
          <el-select v-model="queryParams.outDeptid" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="调入公司：" prop="inDeptid">
          <el-select v-model="queryParams.inDeptid" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item> -->

        <el-form-item label="时间：">
          <el-date-picker v-model="dateRange" style="width: 240px" value-format="yyyy-MM-dd" type="daterange"
            range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 导出区域 -->
    <div class="form-function btn-group">
      <!-- <el-button type="primary" plain @click="handleInit" class="form-btn" icon="el-icon-plus" @click="handleAdd">发起</el-button> -->
      <el-button type="primary" plain class="form-btn" icon="el-icon-plus" @click="handleAdd">发起</el-button>
    </div>
    <!-- 表格区域 -->
    <div class="form-table">
      <el-table
        ref="mainTable"
        v-loading="loading"
        :data="allocationList"
        border
        style="width: 100%"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        show-summary
        :summary-method="getTableSummaries"
      >
        <el-table-column prop="transferOrderNo" align="center" label="调拨单号" />
        <el-table-column prop="inventoryStatus" align="center" label="调拨类型">
          <template slot-scope="scope">
            <span v-if="scope.row.inventoryStatus === 0">公司调拨</span>
            <span v-if="scope.row.inventoryStatus === 1">内部调拨</span>
          </template>
        </el-table-column>
        <el-table-column prop="auditStatus" align="center" label="审核状态">
          <template slot-scope="scope">
            <span v-if="scope.row.auditStatus === 1">待审核</span>
            <span v-if="scope.row.auditStatus === 2">审核通过</span>
            <span v-if="scope.row.auditStatus === 3">审核驳回</span>
          </template>
        </el-table-column>
        <el-table-column prop="storageStatus" align="center" label="入库状态">
          <template slot-scope="scope">
            <span v-if="scope.row.storageStatus === 0">在途</span>
            <span v-if="scope.row.storageStatus === 1">入库</span>
          </template>
        </el-table-column>
        <!-- <el-table-column prop="outDeptName" align="center" label="调出公司" />
        <el-table-column prop="inDeptName" align="center" label="调入公司" /> -->
        <el-table-column prop="totalQuantity" align="center" label="总件数" />
        <el-table-column prop="totalWeight" align="center" label="总重量" />
        <el-table-column prop="createBy" align="center" label="发起人" />
        <el-table-column prop="createTime" align="center" label="发起时间" />
        <el-table-column align="center" label="操作" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="handleView(scope.row)">查看</el-button>
            <el-button v-if="scope.row.storageStatus === 0 && scope.row.auditStatus === 2" type="text"
              style="margin-left: 18px" @click="handleViewOpen(scope.row)">入库</el-button>
            <el-button v-if="scope.row.auditStatus === 1" type="text" icon="el-icon-chat-line-square"
              class="form-btn-function" @click="handleApproval(scope.row)">审批流程</el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]" @pagination="getList" />
    </div>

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
    <el-drawer title="库存调拨详情" :visible.sync="drawerVisible" direction="rtl" size="90%"
      :before-close="handleDrawerClose">
      <check :detail-data="currentDetail" @close="drawerVisible = false" @aggree="handleDetailAgree"
        @reject="handleDetailReject" />
    </el-drawer>
  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
import Check from './checkPurchase.vue'
import { listTransfer, listTransferIn } from '@/api/bus/transfer.js'
import { listOurCompanyAll } from '@/api/bus/index.js'
import { inventoryTransferAudit } from '@/api/bus/purchaseDetail.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  // 仓库调拨
  name: 'Allocation',
  mixins: [useColumnAutoWidth],
  components: {
    Check
  },
  data() {
    return {
      labelWidth: '120px',
      companyOptions: [],
      // 抽屉显示状态
      drawerVisible: false,
      // 当前详情数据
      currentDetail: {},
      total: 0,
      loading: true,
      open: false,
      title: '',
      // 标签页
      activeName: 'first',
      // 表单参数
      form: {},
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        inventoryStatus: '',
        outDeptid: '',
        inDeptid: ''
      },
      // 日期范围
      dateRange: [],
      // 出库表格数据
      allocationList: []
    }
  },
  watch: {
    allocationList: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  activated() {
    if (this.$route.query.refresh === '1') {
      console.log('===========刷新了')
      this.getList() // 重新拉接口
      this.$router.replace({
        // 清掉标记，防止后退再刷新
        query: { ...this.$route.query, refresh: undefined }
      })
    }
  },
  created() {
    this.getList()
    this.getCompanyList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    generateRandomTwoDigit() {
      return Math.floor(Math.random() * 90) + 10
    },
    handleViewOpen(row) {
      this.$confirm('是否确认入库？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        console.log('object :>> ', row)
        listTransferIn({ id: row.id }).then(res => {
          if (res.code === 200) {
            this.$message.success('入库成功')
            this.getList()
          } else {
            this.$message.error('入库失败')
          }
        })
      })
    },
    getOwnSummaries(param) {
      const { columns, data } = param
      const sums = []

      columns.forEach((column, index) => {
        // 类型、品种、库存材质、规格不参与合计
        if (column.property === 'transferType' ||
          column.property === 'auditStatus'
        ) {
          sums[index] = ''
          return
        }
        // 数值类型的列进行求和
        if (column.property === 'totalWeight' ||
          column.property === 'totalQuantity'
        ) {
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
        } else {
          sums[index] = ''
        }
      })

      // 设置合计行的标题
      sums[0] = '合计'
      return sums
    },
    handleApproval(row) {
      console.log(row, '=======发起审批')
      this.$router.push({
        path: '/salesManagement/review',
        query: {
          row: JSON.stringify(row)
          // row: row
        }
      })
    },
    // 标签页切换
    handleClick(tab) {
      this.activeName = tab.name
      this.queryParams.pageNum = 1
      this.getList()
    },
    handleAdd() {
      const randomCount = this.generateRandomTwoDigit()
      this.$router.push({
        path: '/inventory/addAllocation/index/'+ randomCount
      })
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 查询列表 */
    getList() {
      this.loading = true
      this.queryParams.auditStatus = null

      switch (this.activeName) {
        case 'second': // 草稿
          this.queryParams.auditStatus = 1
          break
        case 'third': // 待审核
          this.queryParams.auditStatus = 2
          break
        case 'fourth': // 执行中
          this.queryParams.auditStatus = 3
          break
        default: // 全部
          break
      }
      const params = {
        ...this.queryParams,
        beginCreateTime: this.dateRange[0],
        endCreateTime: this.dateRange[1]
      }
      listTransfer(params).then(res => {
        this.allocationList = res.rows
        this.total = res.total
        this.loading = false
        this.autoFitColumns('mainTable')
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
      console.log(row, '======row--')
      // 调用API获取详细数据
      // const resTwo = await this.getPurchaseDetailEcho(row.id)

      this.currentDetail = {
        // ...res.data,
        ...row
        // item: resTwo
      }
      // this.drawerVisible = true
      this.$router.push({
        path: '/inventory/checkPurchase/index/' + row.id,
        query: {
          rowData: JSON.stringify(this.currentDetail)
        }
      })
    },
    submitForm() {
      console.log('111 :>> ')
      this.$refs.form.validate(valid => {
        if (valid) {
          // const params = {
          //   deptId: this.form.deptId,
          //   companyId: this.form.companyId,
          //   discountAmount: this.form.discountAmount,
          //   remarks: this.form.remarks,
          //   attachmentIds: this.form.attachmentIds ? this.form.attachmentIds.join(',') : ''
          // }
          // addFinanceAcceptanceDiscount(params).then(res => {
          //   console.log(res, '========新增库存调拨')
          //   if (res.code == 200) {
          //     this.$modal.msgSuccess('新增成功')
          //     if (res.data) {
          //       this.getReview(res.data)
          //     }
          //     this.drawer = false
          //     this.getList()
          //   }
          // })
        } else {
          console.log('111 :>> 校验失败')
          return false
        }
      })
    },
    getReview(id) {
      inventoryTransferAudit({}, id).then(res => {
        if (res.code === 200) {
          this.$message.success('已进入审批流程!')
          this.getList()
        }
      })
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
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryParams')

      this.queryParams = {
        pageNum: 1,
        pageSize: 100,
        outDeptid: '',
        inDeptid: ''
        // auditStatus: ''
      }
      this.dateRange = []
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
<style scoped></style>
