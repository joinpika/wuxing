<!-- 销售发货-列表 -->
<template>
  <div class="container">
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" label-width="120px">
        <el-form-item label="销售单号：">
          <el-input
            v-model="searchForm.salesOrderNo"
            class="form-input"
            placeholder="请输入"
            @keyup.enter.native="getList"
          />
        </el-form-item>
        <el-form-item label="客户名称：">
          <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input" clearable filterable>
            <el-option v-for="item in customerNameList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="本方单位：">
          <el-select v-model="searchForm.deptId" placeholder="请选择" class="form-input" clearable filterable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称：">
          <el-select
            v-model="searchForm.projectId"
            placeholder="请输入查询"
            class="form-input"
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
              :value="item.id"
              style="width:300px"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="地址：">
          <el-input v-model="searchForm.receiverAddress" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="创建人：">
          <el-select
            v-model="searchForm.createBy"
            placeholder="请选择"
            class="form-input"
            clearable
            filterable
          >
            <el-option v-for="item in userOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="发货日期：">
          <!-- :default-time="['00:00:00', '23:59:59']" -->
          <el-date-picker
            v-model="deliveryDate"
            type="daterange"
            value-format="yyyy-MM-dd"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            class="form-input"
          />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="getList">查询</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="form-function">
      <el-button type="primary" icon="el-icon-plus" class="form-btn-function" @click="handleSubmit">新增发货</el-button>
      <el-button type="primary" icon="el-icon-download" class="form-btn" @click="handleExport">导出</el-button>
    </div>
    <div class="form-table">
      <el-table ref="mainTable" border :data="tableData" show-summary :summary-method="getTableSummaries" max-height="600" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column prop="deliveryDate" align="center" label="发货日期" />
        <!-- <el-table-column prop="warehouseName" align="center" label="仓库名称" width="130" :show-overflow-tooltip="true" /> -->
        <el-table-column prop="totalQuantity" align="center" label="发货件数" />
        <el-table-column prop="totalWeight" align="center" label="发货重量/T" />
        <el-table-column prop="customerName" align="center" label="客户名称" />
        <el-table-column prop="projectName" align="center" label="项目名称" />
        <el-table-column prop="deliveryStatus" align="center" label="发货状态">
          <template slot-scope="scope">
            <span v-if="scope.row.deliveryStatus === 1||scope.row.deliveryStatus === 2">发货中</span>
            <span v-else-if="scope.row.deliveryStatus === 3">已完成</span>
            <span v-else-if="scope.row.deliveryStatus === 4" style="color: red;">已取消</span>
            <span v-else>未知状态</span>
          </template>
        </el-table-column>
        <el-table-column prop="totalOrderQuantity" align="center" label="订单件数" />
        <el-table-column prop="totalOrderWeight" align="center" label="销售订单重量" />
        <el-table-column prop="totalOrderAmount" align="center" label="订单销售总金额" />
        <el-table-column prop="salesOrderNo" align="center" label="销售单号" />
        <el-table-column prop="deliveryNo" align="center" label="发货单号" />
        <el-table-column prop="receiverAddress" align="center" label="地址" />
        <el-table-column prop="deptName" align="center" label="本方单位" />
        <el-table-column prop="departmentName" align="center" label="业务部门" />
        <el-table-column prop="orderCreatorName" align="center" label="业务员" />
        <el-table-column prop="createByName" align="center" label="操作人" />
        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button type="text" @click="handleDetail(scope.row)">发货详情</el-button>
            <el-button v-if="scope.row.deliveryStatus !== 4 && scope.row.deliveryStatus !== 3" type="text" @click="handleCancel(scope.row)">取消</el-button>
            <el-button type="text" @click="handlePrint(scope.row)">打印</el-button>
            <el-button type="text" @click="onDetail(scope.row)">订单详情</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="mt-10">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :page-size="searchForm.pageSize"
          :current-page="searchForm.pageNum"
          :page-sizes="[10, 20, 30, 50,100 ]"
          style="margin-top: 20px; text-align: right;"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!-- 生成合同对话框 -->
    <el-dialog title="打印发货单" :visible.sync="visible" width="800px">
      <!-- 基础合同模板 -->
      <div class="section">
        <div class="section-title">发货单模板</div>
        <div class="picAll">
          <div
            v-for="item in templateList"
            :key="item.id"
            class="tem-item"
            @mouseenter="item.hover = true"
            @mouseleave="item.hover = false"
          >
            <!-- 图片盒子（纯图+罩层） -->
            <div class="img-box">
              <img src="@/assets/fileImg2.png" alt="模板图片" class="tem-pic">
              <!-- 半透明罩 -->
              <transition name="fade">
                <div v-if="item.hover" class="mask">
                  <el-button size="mini" @click="handlePreview(item)">预览</el-button>
                  <el-button type="primary" size="mini" @click="handleUse(item)">下载</el-button>
                </div>
              </transition>
            </div>
            <!-- 文字独立放在盒子下方 -->
            <div class="title">{{ item.templateName }}</div>

          </div>
        </div>
      </div>

      <!-- 特定合同模板 -->
      <!-- <div class="section">
        <div class="section-title">特定合同模板</div>
        <div class="picAll">
          <div
            v-for="item in specialList"
            :key="item.id"
            class="tem-item"
            @mouseenter="item.hover = true"
            @mouseleave="item.hover = false"
          >
            <div class="img-box">
              <img src="@/assets/fileImg2.png" alt="模板图片" class="tem-pic">
              <transition name="fade">
                <div v-if="item.hover" class="mask">
                  <el-button size="mini" @click="handlePreview(item)">预览</el-button>
                  <el-button type="primary" size="mini" @click="handleUse(item)">使用</el-button>
                </div>
              </transition>
            </div>
            <div class="title">{{ item.templateName }}</div>

          </div>
        </div>
      </div> -->

      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">关闭</el-button>
      </span>
    </el-dialog>
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="exportData"
      :fields="excelFields"
      :name="exportFileName"
      worksheet="销售发货"
      class="hidden"
    />
  </div>
</template>
<script>
import { listSalesDelivery, generateDeliveryPDF, generateDelivery, listShippingTemplate, cancelSalesDelivery } from '@/api/bus/salesDelivery'
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listUser } from '@/api/system/user.js'
import { previewFileWithKKFileView } from '@/utils/filePreview.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
import VueJsonExcel from 'vue-json-excel'

export default {
  name: 'SalesDelivery',
  components: {
    VueJsonExcel
  },
  mixins: [useColumnAutoWidth],
  data() {
    return {
      searchForm: {
        salesOrderNo: '',
        customerName: '',
        ourCompany: null,
        projectName: null,
        createBy: null,
        pageSize: 100,
        pageNum: 1
      },
      templateList: [],
      deliveryDate: [],
      loading: false,
      total: 0,
      companyOptions: [],
      projectOptions: [],
      tableData: [],
      saleId: '',
      orderSerialNo: this.$route.query.orderSerialNo || '',
      projectId: this.$route.query.projectId || null,
      customerId: this.$route.query.customerId || null,
      customerNameList: [],
      userOptions: [],
      multipleSelection: [],
      showExcelExport: false,
      exportData: [],
      exportFileName: '',
      excelFields: {
        '发货日期': 'deliveryDate',
        '发货件数': 'totalQuantity',
        '发货重量/T': 'totalWeight',
        '客户名称': 'customerName',
        '项目名称': 'projectName',
        '发货状态': {
          field: 'deliveryStatus',
          callback: value => {
            const status = Number(value)
            if (status === 1 || status === 2) return '发货中'
            if (status === 3) return '已完成'
            if (status === 4) return '已取消'
            return '未知状态'
          }
        },
        '订单件数': 'totalOrderQuantity',
        '销售订单重量': 'totalOrderWeight',
        '订单销售总金额': 'totalOrderAmount',
        '销售单号': 'salesOrderNo',
        '发货单号': 'deliveryNo',
        '地址': 'receiverAddress',
        '本方单位': 'deptName',
        '业务部门': 'departmentName',
        '业务员': 'orderCreatorName',
        '操作人': 'createByName'
      },
      visible: false,
      // salesOrderId: this.$route.query.salesOrderId || null,
      randomCount: this.generateRandomTwoDigit()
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
    if (this.$route.query.id) {
      this.searchForm.salesOrderNo = this.$route.query.orderSerialNo
    }
    this.getCompanyList() // 本方单位
    this.getList()
    this.getCustomer()
    this.remoteMethod('')
    this.getUserOptions()
  },
  activated() {
    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    // 获取客户信息
    getCustomer() {
      // 这里可以添加搜索逻辑
      listCustomerAll().then(res => {
        if (res.code === 200) {
          this.customerNameList = res.rows.map(item => ({
            label: item.customerName,
            value: item.id
          }))
        }
      })
    },
    // 获取创建人下拉（一次性拉取，本地 filter）
    getUserOptions() {
      listUser({ pageNum: 1, pageSize: 1000 }).then(res => {
        if (res && res.code === 200) {
          this.userOptions = (res.rows || []).map(u => ({
            label: u.nickName || u.userName,
            value: u.userId
          }))
        } else {
          this.userOptions = []
        }
      }).catch(() => {
        this.userOptions = []
      })
    },
    // 预览
    handlePreview(row) {
      console.log('=====预览=====', row)
      generateDeliveryPDF(row.id, row.orderId).then(res => {
        console.log('res2========预览==', res)
        if (res.code === 200) {
          const url = res.msg
          // 使用kkfileview预览文件
          previewFileWithKKFileView(url)
        }
      })
    },
    // 使用
    handleUse(row) {
      console.log('使用', row)
      generateDelivery(row.id, row.orderId).then(res => {
        console.log('res2========使用==', res)
        if (res.code === 200) {
          const url = res.msg
          window.open(url, '_blank')
        }
      })
    },
    // 获取发货单模板
    getTemplateQuery(id) {
      // listShippingTemplate().then(res => {
      listShippingTemplate({ category: 1, exclusiveSupplier: 0 }).then(res => {
        console.log('发货单模板res', res)
        if (res.code === 200) {
          const list = res.rows.map(item => ({ ...item, hover: false, orderId: id }))
          this.templateList = list
          // this.templateList = list.filter(item => item.category === 1)
          // this.specialList = list.filter(item => item.templateType === 2)
        }
      })
    },
    onDetail(row) {
      this.$router.push({
        path: '/salesManagement/orderDetail/index/' + row.salesOrderId,
        query: { id: row.salesOrderId, type: 'fourth' }
      })
    },
    // 打开生成合同弹框
    handlePrint(row) {
      // this.getTemplateQuery(row.customerId, row.id)
      this.getTemplateQuery(row.id)
      this.visible = true
    },
    getCompanyList() {
      listOurCompanyAll().then(res => {
        console.log(res, '========所有本方公司')
        if (res.code === 200) {
          this.companyOptions = res.data
        }
      })
    },
    getList() {
      const params = {
        ...this.searchForm,
        beginTime: this.deliveryDate?.[0] || '',
        endTime: this.deliveryDate?.[1] || ''
      }
      console.log('his.searchForm :>> ', this.searchForm)
      listSalesDelivery(params).then(res => {
        console.log(res, '========销售发货主列表')
        if (res.code === 200) {
          this.multipleSelection = []
          this.tableData = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable')
        }
      })
    },
    handleDetail(row) {
      console.log(row, '========发货详情')
      this.$router.push({
        path: '/salesManagement/shipped',
        query: {
          id: row.id,
          deliveryNo: row.deliveryNo,
          customerId: row.customerId,
          deliveryStatus: row.deliveryStatus,
          pickBy: row.pickBy
        }
      })
    },
    handleReset() {
      this.searchForm = {
        salesOrderNo: '',
        customerName: '',
        ourCompany: null,
        projectName: null,
        createBy: null,
        pageSize: 100,
        pageNum: 1
      }
      this.deliveryDate = []
      this.getList()
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = Number(val)
      this.getList()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleExport() {
      if (!this.multipleSelection.length) {
        this.$message.warning('请先勾选要导出的数据')
        return
      }
      this.exportData = this.multipleSelection
      this.exportFileName = `销售发货_${this.formatExportDate(new Date())}.xlsx`
      this.showExcelExport = true
      this.$nextTick(() => {
        if (this.$refs.excelExport && this.$refs.excelExport.$el) {
          this.$refs.excelExport.$el.click()
        }
      })
      setTimeout(() => {
        this.showExcelExport = false
        this.exportData = []
        this.exportFileName = ''
      }, 1000)
    },
    formatExportDate(date) {
      const pad = value => String(value).padStart(2, '0')
      return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`
    },
    remoteMethod(query) {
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
    // 生成随机两位数 (10-99)
    generateRandomTwoDigit() {
      return Math.floor(Math.random() * 90) + 10
    },
    handleSubmit() {
      // if (this.multipleSelection.length == 0) {
      //     this.$message({
      //         message: '请选择要发货的订单',
      //         type: 'warning'
      //     })
      //     return
      // }
      const now = new Date().getTime()
      if (this.orderSerialNo) {
        this.$router.push({
          path: '/salesOthers/shippingDetails/index/add-' + now,
          query: {
            orderSerialNo: this.orderSerialNo,
            customerId: this.customerId,
            projectId: this.projectId
            // salesOrderId: this.salesOrderId
            // ourCompany: this.searchForm.ourCompany,
            // deliveryDate: this.searchForm.deliveryDate,
          }
        })
      } else {
        this.$router.push({
          path: '/salesOthers/shippingDetails/index/add-' + now
        })
      }
    },
    handleCancel(row) {
      this.$confirm('确认取消该发货单吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        cancelSalesDelivery(row.id).then(res => {
          if (res.code === 200) {
            this.$message.success('取消成功')
            this.getList()
          } else {
            this.$message.error(res.msg || '取消失败')
          }
        })
      }).catch(() => {})
    }
  }
}
</script>
<style scoped>
.form-input {
  width: 220px;
}
.picAll {
  display: grid;
  grid-template-columns: repeat(auto-fill, 120px);
  gap: 20px;
  justify-content: space-between;
  margin: 20px 15px 0 15px;
}

.tem-pic {
  /* width: 128px;
  height: 163px; */
  max-width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  /* margin-bottom: 10px; */
  /* border-radius: 4px; */
}

.tem-item {
  width: 120px;
  /* 固定宽度，不放大不缩小 */
  text-align: center;
  overflow: hidden;
}

.img-box {
  position: relative;
  width: 120px;
  aspect-ratio: 120 / 139;
  /* 固定宽度，不放大不缩小 */
  margin: 0 auto;
  overflow: hidden;
  line-height: 0;
}

.mask {
  position: absolute;
  inset: 0;
  /* 上下左右 0，铺满容器 */
  background: rgba(0, 0, 0, .45);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* 让两个按钮同宽，看起来绝对居中 */
.mask .el-button {
  width: 60px;
  /* 统一宽度，可按需调 */
  margin: 0;
  /* 去掉按钮默认外边距 */
}

.title {
  margin-top: 8px;
  /* 与图片留点间距 */
  font-size: 12px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
