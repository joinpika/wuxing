<!-- 订单结算-发起结算 -->
<template>
  <div class="container">
    <div class="form-head mb-10">
      <div class="font-bold mb-20">结算信息</div>
      <el-form ref="settleFormRef" :model="settleForm" :rules="rules" :label-width="labelWidth"
        class="demo-form-inline">
        <el-row>
          <el-col :span="6">
            <el-form-item label="本方公司：" prop="deptId">
              <el-select v-model="settleForm.deptId" :disabled="isDisabled" placeholder="请选择" class="form-input"
                clearable filterable @change="getProject($event)">
                <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="客户名称：" prop="customerId">
              <el-select v-model="settleForm.customerId" :disabled="isDisabled" placeholder="请选择" clearable filterable
                class="form-input" @change="getProject($event)">
                <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="项目名称：">
              <el-select v-model="settleForm.projectId" :disabled="isDisabled" placeholder="请选择" class="form-input"
                clearable filterable :remote="true" :remote-method="changeProject" :loading="loading"
                @change="handleProjectChange($event)">
                <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id"
                  style="width:100%;" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="settleForm.projectFullName">
          <el-col :span="12">
            <el-form-item label="项目别称：">
              <el-input v-model="settleForm.projectAlias" type="textarea" :autosize="{ minRows: 1, maxRows: 4 }"
                readonly class="form-input" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="业务员：">
              <el-input v-model="settleForm.empName" type="textarea" :autosize="{ minRows: 1, maxRows: 4 }"
                readonly class="form-input" />
            </el-form-item>
          </el-col>
        </el-row>
        <transition name="collapse-fade">
          <div v-show="isCollapsed" key="collapse">
            <el-row>
              <el-col :span="6">
                <el-form-item label="销售订单编号：" prop="salesOrderId">
                  <el-select v-model="settleForm.salesOrderId" :disabled="!settleForm.deptId || !settleForm.customerId"
                    placeholder="请选择" class="form-input" filterable clearable @change="changeOrder($event)">
                    <el-option v-for="item in salesOrderOptions" :key="item.id" :label="item.orderSerialNo"
                      style="width:270px;" :value="item.id" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="发货时间：" prop="deliveryDate">
                  <el-date-picker v-model="deliveryDate" type="daterange" range-separator="-" value-format="yyyy-MM-dd"
                    placeholder="请选择" start-placeholder="开始日期" end-placeholder="结束日期" class="form-input"
                    @change="handleDateChange" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="是否审核：" prop="isBlueHidden">
                  <el-radio-group v-model="settleForm.isBlueHidden" @change="changeIsBlueHidden" class="form-input">
                    <el-radio label="1">是</el-radio>
                    <el-radio label="0">否</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="上传回单：" prop="deliveryReceipt">
                  <multiple-upload v-model="settleForm.deliveryReceipt" accept=".jpg,.jpeg,.png,.pdf,.zip,.rar" :limit="10"/>
                </el-form-item>
              </el-col>
            </el-row>
          </div>
        </transition>
        <el-form-item label=" ">
          <el-button :icon="isCollapsed ? 'el-icon-arrow-down' : 'el-icon-arrow-up'" @click="handleCollapse">
            {{ isCollapsed ? '收起' : '展开' }}
          </el-button>
          <el-button type="primary" icon="el-icon-search" @click="getList">查询</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- <div class="form-function">
      <el-button type="primary" class="form-btn" icon="el-icon-download" @click="handleExport">导出</el-button>
      <el-button type="primary" class="form-btn" icon="el-icon-upload" @click="handleImport">导入</el-button>
    </div> -->
    <div class="form-table table-bottom">
      <el-table v-loading="dataLoading" ref="mainTable" border :data="tableData" show-summary
        :summary-method="getTableSummaries" :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column type="index" label="序号" width="70" align="center" />
        <el-table-column prop="material" align="center" label="库存材质" />
        <el-table-column prop="contractMaterial" align="center" label="合同材质" />
        <el-table-column prop="specification" align="center" label="规格" />
        <el-table-column prop="length" align="center" label="米数" />
        <el-table-column prop="steelMillName" align="center" label="钢厂" />
        <el-table-column prop="warehouse" align="center" label="仓库" />

        <el-table-column prop="settleUnitPrice" align="center" label="结算单价">
          <template slot-scope="{ row }">
            <el-input v-model="row.settleUnitPrice" type="number" placeholder="请输入" :min="0"
              @input="updateSettleTotal(row)" />
          </template>
        </el-table-column>
        <el-table-column prop="settleQuantity" align="center" label="本次结算件数">
          <template slot-scope="{ row }">
            <el-input v-model="row.settleQuantity" type="number" placeholder="请输入" :min="0"
              @input="handleSettleQuantityChange(row)" />
          </template>
        </el-table-column>
        <el-table-column prop="settleWeight" align="center" label="本次结算重量/T">
          <template #default="{ row }">
            <el-input v-model="row.settleWeight" type="number" placeholder="请输入" :min="0"
              @input="onSettleWeightInput($event, row)" />
          </template>
        </el-table-column>
        <el-table-column prop="settlementAmount" align="center" label="结算总金额">
          <template #default="{ row }">
            <el-input v-model="row.settlementAmount" type="number" placeholder="请输入" :min="0"
              @change="updateSettleAllTotal(row)" />
          </template>
        </el-table-column>
        <el-table-column prop="deliveryQuantity" align="center" label="发货件数" />
        <el-table-column prop="deliveryWeight" align="center" label="发货重量/T" />
        <el-table-column prop="pieceWeight" align="center" label="件重" />
        <el-table-column prop="salesUnitPrice" align="center" label="销售单价" />
        <el-table-column prop="freightUnitPrice" align="center" label="结算运费单价" />
        <el-table-column prop="freightTotal" align="center" label="结算运费总价" />
        <el-table-column prop="remark" align="center" label="损耗结算原因" width="220">
          <template slot-scope="{ row }">
            <el-input v-model="row.remark" type="textarea" :autosize="{ minRows: 1, maxRows: 2 }" placeholder="请输入"
              :disabled="row.abnormalSettleType !== 2" />
          </template>
        </el-table-column>
        <el-table-column prop="salesOrderNo" align="center" label="销售订单编号" />
        <el-table-column prop="deliveryDate" align="center" label="发货时间" />
        <el-table-column prop="deliveryNo" align="center" label="发货编号" />
        <el-table-column label="操作" fixed="right" width="120" align="center">
          <template slot-scope="{ row, $index }">
            <el-button v-if="row.abnormalSettleType !== 2 && row.itemType !== 2" type="text"
              @click="handleLossSettle($index, row)">损耗结算</el-button>
          </template>
        </el-table-column>

      </el-table>
    </div>
    <div class="form-submit">
      <el-button class="mb-10 mr-10 form-btn" @click="goBack">返回</el-button>
      <el-button type="primary" class="mb-10 form-btn" @click="confirmSettlement">确认结算</el-button>
    </div>
  </div>
</template>
<script>
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import { listSalesOrder, listSalesOrderProjectList } from '@/api/bus/salesOrder.js'
import { listOurCompanyAll, listCustomerAll, listUnSettleOrderNoAll } from '@/api/bus/index.js'
import { getProjectLibrary } from '@/api/bus/projectLibrary.js'
import { addSalesSettle, unSettleList, getDeliveryNo } from '@/api/bus/salesSettle.js'
import { listProductType, listProductSpec, listProductMaterial } from '@/api/bus/product.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  name: 'AccountInfo',
  components: {
    MultipleUpload
  },
  mixins: [useColumnAutoWidth],
  data() {
    return {
      labelWidth: '130px',
      settleForm: {
        deptId: null,
        customerId: null,
        projectId: null,
        projectFullName: '',
        projectAlias: '',
        empName:'',
        salesOrderId: null,
        deliveryNo: '',
        productType: null,
        specification: '',
        isBlueHidden: '1',
        deliveryReceipt: [], // 上传回单（多文件，数组）,
        beginTime: '',
        endTime: '',
        pageNum: 1,
        pageSize: 100
      },
      dataLoading: false,
      deliveryNoOptions: [],
      idOnly: '',
      rules: {
        deptId: [{ required: true, message: '请选择本方公司', trigger: 'blur' }],
        customerId: [{ required: true, message: '请选择客户', trigger: 'blur' }],
        salesOrderId: [{ required: true, message: '请选择销售订单编号', trigger: 'blur' }],
        isBlueHidden: [{ required: true, message: '请选择是否审核', trigger: 'blur' }]
        // specification: [{ required: true, message: '请输入规格', trigger: 'blur' }],
      },
      deliveryDate: [],
      guigeList: [],
      materialList: [],
      productTypeList: [],
      salesOrderOptions: [],
      companyOptions: [],
      customerOptions: [],
      projectOptions: [],
      isCollapsed: true,
      tableData: [],
      total: 0,
      loading: false,
      isDisabled: false,
      queryType: '',
      selectList: [],
      scrollTopMap: {},
      scrollRestoreTimers: []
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
    this.queryType = this.$route.query.type || ''
    this.isDisabled = this.queryType !== 'add'

    if (this.$route.query.id) {
      this.idOnly = this.$route.query.id
      this.getOpenData(this.idOnly)
    }

    this.getCompanyList()
    this.getCustomerList()
    this.getlistProductSpec()
    this.getlistProductType()
    this.getlistProductMaterial()
  },
  mounted() {
    this.autoFitColumns('mainTable')
    this.$nextTick(() => {
      this.restorePageScrollPosition()
    })
  },
  activated() {
    this.$nextTick(() => {
      this.restorePageScrollPosition()
    })
  },
  deactivated() {
    this.savePageScrollPosition()
  },
  beforeRouteLeave(to, from, next) {
    this.savePageScrollPosition()
    next()
  },
  beforeDestroy() {
    this.savePageScrollPosition()
    this.clearScrollRestoreTimers()
  },
  methods: {
    getScrollMemoryKey() {
      return this.$route && this.$route.fullPath ? this.$route.fullPath : 'salesAccount:accountInfo'
    },
    clearScrollRestoreTimers() {
      this.scrollRestoreTimers.forEach(timer => clearTimeout(timer))
      this.scrollRestoreTimers = []
    },
    getScrollContainer() {
      let node = this.$el
      while (node && node !== document.body) {
        const style = window.getComputedStyle(node)
        const overflowY = style.overflowY || style.overflow
        const isScrollable = /(auto|scroll)/.test(overflowY)
        if (isScrollable && node.scrollHeight > node.clientHeight) {
          return node
        }
        node = node.parentElement
      }
      return window
    },
    getCurrentScrollTop() {
      const container = this.getScrollContainer()
      if (container === window) {
        return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0
      }
      return container.scrollTop || 0
    },
    setCurrentScrollTop(top) {
      const container = this.getScrollContainer()
      if (container === window) {
        window.scrollTo(0, top)
      } else {
        container.scrollTop = top
      }
    },
    savePageScrollPosition() {
      const key = this.getScrollMemoryKey()
      this.scrollTopMap[key] = this.getCurrentScrollTop()
    },
    restorePageScrollPosition() {
      const key = this.getScrollMemoryKey()
      const top = Number(this.scrollTopMap[key] || 0)
      if (!Number.isFinite(top) || top <= 0) return
      this.clearScrollRestoreTimers()
      const delays = [0, 40, 100, 220]
      delays.forEach(delay => {
        const timer = setTimeout(() => this.setCurrentScrollTop(top), delay)
        this.scrollRestoreTimers.push(timer)
      })
    },
    async getOpenData(id) {
      const params = { id: id }
      this.dataLoading = true
      const res = await listSalesOrder(params)
      if (res.code == 200) {
        this.dataLoading = false
        // 处理返回的数据
        const data = res.rows[0]
        this.initSearchForm(data)
      }
    },
    handleLossSettle(index, row) {
      if (row._lossSettleKey && this.tableData.some(item => item._lossParentKey === row._lossSettleKey)) {
        this.$message.warning('该明细已添加损耗结算')
        return
      }
      if (!row._lossSettleKey) {
        this.$set(row, '_lossSettleKey', `${Date.now()}_${Math.random()}`)
        this.$set(row, '_originSettleQuantity', parseFloat(row.settleQuantity) || 0)
        this.$set(row, '_originSettleWeight', parseFloat(row.settleWeight) || 0)
      }
      const copy = JSON.parse(JSON.stringify(row))
      copy.abnormalSettleType = 2
      copy._lossParentKey = row._lossSettleKey
      copy._originSettleQuantity = 0
      copy._originSettleWeight = 0
      copy.settleUnitPrice = 0
      copy.settleQuantity = 0
      copy.settleWeight = 0
      copy.settlementAmount = 0
      copy.freightTotal = 0
      this.tableData.splice(index + 1, 0, copy)
    },
    changeIsBlueHidden() {
      // 内部联动不走整表 validate，避免进页 radio 误触或未选全表单项时出现红字
      this.getList(false)
    },
    handleDateChange(val) {
      if (val && val.length === 2) {
        this.settleForm.beginTime = val[0]
        this.settleForm.endTime = val[1]
      } else {
        this.settleForm.beginTime = ''
        this.settleForm.endTime = ''
      }
    },
    initSearchForm(data) {
      this.settleForm = {
        deptId: data.deptId || '',
        projectId: data.projectId || '',
        projectFullName: data.projectName || '',
        customerId: data.customerId || '',
        salesOrderId: data.id || '',
        deliveryReceipt: [] // 重置为空数组
      }
      // 设置下拉选项的默认值
      this.getProjectAlias(data.projectId)
      this.setDefaultOptions(data)
    },
    getProjectAlias(projectId) {
      console.log('projectId', projectId)
      if (!projectId) {
        this.settleForm.projectAlias = ''
        return
      }
      getProjectLibrary(projectId).then(res => {
        if (res.code === 200 && res.data) {
          console.log('res.data', res.data)
          this.settleForm.projectAlias = res.data.projectAlias;
          const emps = [
            res.data.projectMainEmp,
            res.data.deputyEmp1,
            res.data.deputyEmp2,
            res.data.deputyEmp3
          ].filter(Boolean);
          this.settleForm.empName = emps.join('/');
        }
      })
    },
    // 设置下拉选项的默认值
    setDefaultOptions(data) {
      // 本方公司 - 如果当前选项中没有，就添加进去
      if (data.deptId && data.deptName) {
        const exists = this.companyOptions.some(item => item.deptId === data.deptId)
        if (!exists) {
          this.companyOptions.unshift({
            deptId: data.deptId,
            deptName: data.deptName
          })
        }
      }

      // 项目
      if (data.projectId && data.projectName) {
        const exists = this.projectOptions.some(item => item.id === data.projectId)
        if (!exists) {
          this.projectOptions.unshift({
            id: data.projectId,
            projectAlias: data.projectAlias,
            projectName: data.projectName
          })
        }
      }

      // 客户
      if (data.customerId && data.customerName) {
        const exists = this.customerOptions.some(item => item.id === data.customerId)
        if (!exists) {
          this.customerOptions.unshift({
            customerName: data.customerName,
            id: data.customerId,
          })
          console.log(this.customerOptions,'=====客户名称jhjfsjfsdj')
        }
      }

      // 销售订单编号
      if (data.id && data.orderSerialNo) {
        const exists = this.salesOrderOptions.some(item => item.value === data.id)
        if (!exists) {
          this.salesOrderOptions.unshift({
            orderSerialNo: data.orderSerialNo,
            id: data.id
          })
        }
        this.changeOrder(data.id)
      }
    },
    // shouldValidate !== false：用户点「查询」或默认调用，整表校验；false：仅在有 salesOrderId 时拉表
    getList(shouldValidate) {
      const runFetch = () => {
        const params = {
          salesOrderId: this.settleForm.salesOrderId,
          deliveryId: this.settleForm.deliveryNo,
          beginTime: this.settleForm.beginTime,
          endTime: this.settleForm.endTime,
          pageNum: this.settleForm.pageNum,
          pageSize: this.settleForm.pageSize
        }
        unSettleList(params).then(res => {
          console.log(res, '====res待结算表数据')
          if (res.code === 200) {
            this.tableData = res.rows || []
            this.total = res.total || 0
            this.autoFitColumns('mainTable')
            // 初始化计算所有行的结算重量
            this.tableData.forEach(row => {
              row.abnormalSettleType = 1
              row.pieceWeight = row.itemType === 2 ? '' : parseFloat(row.pieceWeight).toFixed(3)
              // 1. 提取数值，处理空值或非法值
              const deliveryQuantity = parseFloat(row.deliveryQuantity) || 0
              const settledQuantity = parseFloat(row.settledQuantity) || 0
              const deliveryWeight = parseFloat(row.deliveryWeight) || 0
              const settledWeight = parseFloat(row.settledWeight) || 0
              const settleUnitPrice = parseFloat(row.settleUnitPrice) || 0

              // 2. 计算剩余数量（本次结算数量），防止负数
              let quantityDiff = deliveryQuantity - settledQuantity
              quantityDiff = quantityDiff > 0 ? quantityDiff : 0

              // 3. 计算剩余重量（本次结算重量），防止精度问题和负数
              // 使用 toFixed(3) 解决浮点数减法精度问题，再转回数字
              let weightDiff = deliveryWeight - settledWeight
              weightDiff = parseFloat(weightDiff.toFixed(3))
              weightDiff = weightDiff > 0 ? weightDiff : 0

              // 4. 计算结算金额
              let amount = weightDiff * settleUnitPrice
              // 金额保留2位小数
              amount = parseFloat(amount.toFixed(2))

              // 5. 赋值
              this.$set(row, 'settleQuantity', quantityDiff)
              this.$set(row, 'settleWeight', weightDiff)

              //其他费用--为2，使用settlementAmount
              this.$set(row, 'settlementAmount', row.itemType === 2 ? row.settleAmount : amount)

              // 6. 更新运费（依赖于 settleWeight）
              this.updateFreightTotal(row)
            })
          }
        })
      }

      console.log('this.settleForm', this.settleForm)
      if (shouldValidate === false) {
        if (!this.settleForm.salesOrderId) return
        runFetch()
        return
      }
      this.$refs.settleFormRef.validate((valid) => {
        if (valid) runFetch()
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
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code === 200) {
          this.customerOptions = res.rows
        }
      })
    },
    getlistProductType() {
      listProductType().then(res => {
        console.log('res :>> =====品种', res)
        if (res.code === 200) {
          this.productTypeList = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    getlistProductMaterial() {
      listProductMaterial().then(res => {
        console.log(res, '======res材质')
        if (res.code === 200) {
          this.materialList = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 获取产品规格
    getlistProductSpec() {
      listProductSpec().then(res => {
        console.log(res, '======res规格')
        if (res.code === 200) {
          this.guigeList = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    changeProject(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }

      if (!this.settleForm.deptId && !this.settleForm.customerId) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loading = true
      // 调用项目库接口查询数据
      this.getCustomerProjectList(query)
    },
    getCustomerProjectList(query) {
      listSalesOrderProjectList({
        pageNum: 1,
        pageSize: 100,
        projectName: query || '',
        deptId: this.settleForm.deptId,
        customerId: this.settleForm.customerId
      }).then(res => {
        console.log(res, '========查询项目结果')
        if (res.code === 200) {
          this.projectOptions = (res.rows || res.data || []).map(item => ({
            id: item.id,
            projectName: item.projectName,
            projectAlias: item.projectAlias
          }))
        } else {
          this.projectOptions = []
        }
      }).catch(error => {
        this.projectOptions = []
      }).finally(() => {
        this.loading = false
      })
    },
    // 销售订单编号
    changeOrder($event) {
      this.getList(false)
    },
    // 发货单号change
    changeDeliveryNo($event) {
      console.log($event, '======$event')
      this.getList(false)
    },
    // 本方公司/客户名称 change
    getProject($event) {
      // 清空项目名称
      this.settleForm.projectId = null
      this.settleForm.projectFullName = ''
      this.settleForm.projectAlias = ''
      this.settleForm.empName = ''
      // 清空销售订单编号
      this.settleForm.salesOrderId = null
      //查询客户已下单项目
      this.getCustomerProjectList()
      this.getSalenum()
    },
    // 项目名称change
    handleProjectChange() {
      //获取项目的 别称赋值给项目名称
      this.getProjectAlias(this.settleForm.projectId)
      this.settleForm.projectFullName = '1'
      this.getSalenum()
    },
    // 查询销售订单编号
    getSalenum() {
      const params = {
        deptId: this.settleForm.deptId,
        customerId: this.settleForm.customerId,
        projectId: this.settleForm.projectId
      }
      listUnSettleOrderNoAll(params).then(res => {
        console.log(res, '======res销售单号')
        if (res.code === 200) {
          this.salesOrderOptions = res.data
        }
      })
    },
    handleReset() {
      this.settleForm = {
        deptId: null,
        customerId: null,
        projectId: null,
        projectFullName: '',
        projectAlias: '',
        salesOrderId: null,
        deliveryTime: '',
        deliveryNo: '',
        productType: null,
        specification: '',
        isAudit: '',
        isUpload: '',
        beginTime: '',
        endTime: '',
        isBlueHidden: '1',
        deliveryReceipt: [],
        pageNum: 1,
        pageSize: 100
      }
    },
    goBack() {
      this.$router.go(-1)
    },
    handleSelectionChange(selection) {
      this.selectList = selection || []
    },
    confirmSettlement() {
      this.$refs.settleFormRef.validate((valid) => {
        if (valid) {
          // 检查是否选中了表格数据
          if (!this.selectList || this.selectList.length === 0) {
            this.$message.warning('请选择要结算的数据！')
            return
          }
          const params = {
            settle: {
              deptId: this.settleForm.deptId,
              customerId: this.settleForm.customerId,
              projectId: this.settleForm.projectId,
              salesOrderId: this.settleForm.salesOrderId,
              salesOrderNo: this.salesOrderOptions.find(item => item.id == this.settleForm.salesOrderId)?.orderSerialNo || '',
              isBlueHidden: Number(this.settleForm.isBlueHidden),
              deliveryReceipt: Array.isArray(this.settleForm.deliveryReceipt) ? this.settleForm.deliveryReceipt.filter(Boolean).join(',') : (this.settleForm.deliveryReceipt || ''),
              settleType: 1 // 默认蓝字结算
            },
            details: [],
            otherDetails: []
          }
          this.tableData.forEach(item => {
            if (item.itemType === 2) {
              params.otherDetails.push({
                //其他费用结算
                deliveryDetailId: item.id,
                productId: item.productId,
                contractMaterial: item.contractMaterial,
                // steelMill: item.steelMill,
                steelMillId: item.steelMillId,
                warehouse: item.warehouse,
                warehouseId: item.warehouseId,
                warehouseDeptId: item.warehouseDeptId,
                // settleDate: this.settleForm.settleDate,   // 结算时间
                settleQuantity: Number(item.settleQuantity),
                settleWeight: Number(item.settleWeight),
                // invoiceStatus: item.invoiceStatus,   // 开票状态
                settleUnitPrice: Number(item.settleUnitPrice),
                settlementWeight: Number(item.settleWeight),
                settlementAmount: Number(item.freightTotal),
                salesOrderItemId: Number(item.salesOrderItemId),
                salesOrderId: item.salesOrderId
              })
            } else {
              params.details.push({
                deliveryDetailId: item.id,
                productId: item.productId,
                contractMaterial: item.contractMaterial,
                // steelMill: item.steelMill,
                steelMillId: item.steelMillId,
                warehouse: item.warehouse,
                warehouseId: item.warehouseId,
                warehouseDeptId: item.warehouseDeptId,
                // settleDate: this.settleForm.settleDate,   // 结算时间
                settleQuantity: Number(item.settleQuantity),
                settleWeight: Number(item.settleWeight),
                // invoiceStatus: item.invoiceStatus,   // 开票状态
                settleUnitPrice: Number(item.settleUnitPrice),
                settlementWeight: Number(item.settleWeight),
                settlementAmount: Number(item.freightTotal),
                salesOrderItemId: Number(item.salesOrderItemId),
                abnormalSettleType: item.abnormalSettleType,//异常结算类型
                remark: item.remark || '',//损耗结算原因
                salesOrderId: item.salesOrderId
              })
            }
          })

          console.log(params, '======params')
          this.$confirm('是否确认结算?', '结算', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.dataLoading = true
            addSalesSettle(params).then(res => {
              console.log(res, '======res结算')
              if (res.code == 200) {
                this.dataLoading = false
                this.$message.success('结算成功！')
                this.$router.push({
                  path: '/salesManagement/salesAccount'
                  // query: {
                  //     id: res.data.salesSettleId,
                  // }
                })
                this.$store.dispatch('tagsView/delView', this.$route)
              }
            })
          }).catch(() => {
            this.$message({
              type: 'info',
              message: '已取消操作'
            })
          })
        }
      })
    },
    handleCollapse() {
      this.isCollapsed = !this.isCollapsed
    },
    handleExport() {
      this.$message.success('导出成功！')
    },
    handleImport() {
      this.$message.success('导入成功！')
    },
    // 处理结算件数变化，实时计算结算重量
    handleSettleQuantityChange(row) {
      if (row.itemType === 2) return
      const settleQuantity = parseFloat(row.settleQuantity) || 0
      const pieceWeight = parseFloat(row.pieceWeight) || 0
      row.settleWeight = (settleQuantity * pieceWeight).toFixed(3)
      if (row.abnormalSettleType === 2 && row._lossParentKey) {
        this.syncLossSettleParent(row)
        this.updateFreightTotal(row)
        this.updateSettleTotal(row)
        return
      }

      const deliveryQuantity = parseFloat(row.deliveryQuantity) || 0
      const deliveryWeight = parseFloat(row.deliveryWeight) || 0
      if (row.settledWeight > deliveryWeight) {
        this.$message.error('结算重量不能大于发货重量')
        // 可选：重置为发货重量或清空，根据需求决定，这里暂时只提示
        this.$set(row, 'settledWeight', deliveryWeight)
        this.$set(row, 'settleQuantity', deliveryQuantity)
        this.updateFreightTotal(row)
        this.updateSettleTotal(row)
        return
      }
      // 变更本次结算重量后，同时更新结算运费总价
      this.updateFreightTotal(row)
      this.updateSettleTotal(row)
    },

    // 当用户手动输入本次结算重量时触发，实时更新结算运费总价
    onSettleWeightInput(value, row) {
      // 保持 settleWeight 的值（字符串或数字）
      this.$set(row, 'settleWeight', value)
      console.log('9999',row)
      if (row.itemType === 2) {
        return
      }
      if (row.abnormalSettleType === 2 && row._lossParentKey) {
        this.syncLossSettleParent(row)
      }
      const weight = parseFloat(row.settleWeight) || 0
      const deliveryWeight = parseFloat(row.deliveryWeight) || 0
      if (weight > deliveryWeight) {
        this.$message.error('结算重量不能大于发货重量')
        // 可选：重置为发货重量或清空，根据需求决定，这里暂时只提示
        this.$set(row, 'settleWeight', deliveryWeight)
        this.updateFreightTotal(row)
        this.updateSettleTotal(row)
        return
      }
      this.updateFreightTotal(row)
      this.updateSettleTotal(row)
    },

    // 损耗行改变时，同步父行结算件数和结算重量
    syncLossSettleParent(row) {
      const parent = this.tableData.find(item => item._lossSettleKey === row._lossParentKey && item.abnormalSettleType !== 2)
      if (!parent) return

      const originQuantity = parseFloat(parent._originSettleQuantity) || 0
      const originWeight = parseFloat(parent._originSettleWeight) || 0
      const maxQuantity = originQuantity
      const maxWeight = originWeight
      let currentQuantity = parseFloat(row.settleQuantity) || 0
      let currentWeight = parseFloat(row.settleWeight) || 0

      if (currentQuantity > maxQuantity) {
        currentQuantity = maxQuantity
        this.$set(row, 'settleQuantity', currentQuantity)
        const pieceWeight = parseFloat(row.pieceWeight) || 0
        if (pieceWeight) {
          currentWeight = currentQuantity * pieceWeight
          this.$set(row, 'settleWeight', currentWeight.toFixed(3))
        }
        this.$message.warning('损耗结算件数不能大于原本次结算件数')
      }
      if (currentWeight > maxWeight) {
        currentWeight = maxWeight
        this.$set(row, 'settleWeight', currentWeight.toFixed(3))
        this.$message.warning('损耗结算重量不能大于原本次结算重量')
      }

      this.$set(parent, 'settleQuantity', Math.max(originQuantity - currentQuantity, 0))
      this.$set(parent, 'settleWeight', Math.max(originWeight - currentWeight, 0).toFixed(3))
      this.updateFreightTotal(parent)
      this.updateSettleTotal(parent)
    },
    updateFreightTotal(row) {
      const unit = parseFloat(row.freightUnitPrice) || 0
      const weight = parseFloat(row.settleWeight) || 0
      // 保留两位小数（字符串形式）。调用端在需要数值时会使用 Number(...)
      const total = (unit * weight)
      this.$set(row, 'freightTotal', total ? total.toFixed(2) : '0.00')
    },
    updateSettleTotal(row) {
      if (row.itemType === 2) return
      const weight = parseFloat(row.settleWeight) || 0
      const unit = parseFloat(row.settleUnitPrice) || 0
      const settlementAmount = (weight * unit) || 0
      this.$set(row, 'settlementAmount', settlementAmount ? settlementAmount.toFixed(2) : '0.00')
    },
    updateSettleAllTotal(row) {
      // 确保 settlementAmount 大于 0
      let amount = parseFloat(row.settlementAmount)
      if (isNaN(amount) || amount <= 0) {
        this.$message.warning('结算总金额必须大于 0')
        row.settlementAmount = ''
        return
      }
      // 保留两位小数
      row.settlementAmount = amount.toFixed(2)
    },
  }
}
</script>
<style scoped>

.container {
  padding: 10px 15px;
  background-color: #F3F3F3;
}

.form-head {
  border-radius: 10px;
  background-color: #fff;
  padding: 10px;
}

.font-bold {
  font-weight: bold;
  font-size: 16px;
}

.form-input {
  width: 100% !important;
}

.collapse-fade-enter-active,
.collapse-fade-leave-active {
  transition: all 0.5s cubic-bezier(.55, 0, .1, 1);
}

.collapse-fade-enter,
.collapse-fade-leave-to {
  opacity: 0;
  max-height: 0;
  transform: translateY(-10px);
}

.collapse-fade-enter-to,
.collapse-fade-leave {
  opacity: 1;
  max-height: 1000px;
  transform: translateY(0);
}

.table-bottom {
  padding-bottom: 100px;
  margin-bottom: 200px;
}
</style>
