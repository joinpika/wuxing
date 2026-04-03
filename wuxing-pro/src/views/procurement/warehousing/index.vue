<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form
        ref="queryForm"
        :model="queryParams"
        :inline="true"
        :label-width="labelWidth"
      >
        <el-form-item label="采购入库编号" prop="inboundNo">
          <el-input
            v-model="queryParams.inboundNo"
            placeholder="请输入采购入库编号"
            clearable
            size="small"
            class="form-input"
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="钢厂名称" prop="supplierId">
          <el-select
            v-model="queryParams.supplierId"
            placeholder="请选择钢厂"
            filterable
            clearable
            size="small"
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
        <el-form-item label="钢厂编号" prop="supplierNo">
          <el-input
            v-model="queryParams.supplierNo"
            placeholder="请输入钢厂编号"
            clearable
            size="small"
            class="form-input"
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="本方公司" prop="deptId">
          <el-select
            v-model="queryParams.deptId"
            placeholder="请选择本方公司"
            filterable
            clearable
            size="small"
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

        <el-form-item label="创建时间" prop="warehousingTime">
          <el-date-picker
            v-model="dateRange"
            size="small"
            class="form-input"
            value-format="yyyy-MM-dd"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item label=" ">
          <el-button
            type="primary"
            icon="el-icon-search"
            size="small"
            @click="handleQuery"
          >搜索</el-button>
          <el-button
            icon="el-icon-refresh"
            size="small"
            @click="resetQuery"
          >重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮 -->
    <div class="form-function">
      <el-button
        v-hasPermi="['procurement:warehousing:add']"
        type="primary"
        plain
        icon="el-icon-plus"
        size="mini"
        @click="handleAdd"
      >新增采购入库</el-button>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table
        ref="mainTable"
        v-loading="loading"
        :data="tableData"
        border
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        show-summary
        :summary-method="getTableSummaries"
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
      >
        <el-table-column type="selection" align="center" />
        <el-table-column label="钢厂" align="center" prop="supplierName" />
        <el-table-column label="本方公司" align="center" prop="deptName" />
        <el-table-column label="是否入库" align="center" prop="status" > 
          <template slot-scope="scope">
            <span v-if="scope.row.status === 1">已入库</span>
            <span v-else style="color: #F56C6C">待入库</span>
          </template>
        </el-table-column>
        <el-table-column
          label="入库件数"
          align="center"
          prop="totalQuantity"
        />
        <el-table-column
          label="入库重量"
          align="center"
          prop="totalWeight"
        />
        <el-table-column label="入库总金额" align="center" prop="totalAmount" />
        <el-table-column label="钢厂编号" align="center" prop="supplierNo" />
        <el-table-column label="创建人" align="center" prop="createByName" />
        <el-table-column label="创建时间" align="center" prop="createTime">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.createTime, "{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购入库单" align="center" prop="inboundNo" />
        <el-table-column
          label="操作"
          align="center"
          class-name="small-padding"
          width="200"
          fixed="right"
        >
          <template slot-scope="scope">
            <el-button
              v-if="scope.row.status !== 1"
              v-hasPermi="['procurement:warehousing:add']"
              size="mini"
              type="text"
              icon="el-icon-plus"
              @click="handleInbound(scope.row)"
            >入库</el-button>
            <el-button
              v-hasPermi="['procurement:warehousing:query']"
              size="mini"
              type="text"
              icon="el-icon-view"
              @click="handleView(scope.row)"
            >查看明细</el-button>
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

    <!-- 新增入库抽屉 -->
    <el-drawer
      :title="addWarehousingDrawer.title"
      :visible.sync="addWarehousingDrawer.visible"
      direction="rtl"
      size="90%"
      :before-close="handleAddWarehousingDrawerClose"
    >
      <div style="height: 100%; overflow-y: auto">
        <add-warehousing
          v-if="addWarehousingDrawer.visible"
          ref="addWarehousing"
          :our-company-options="deptOptions"
          :supplier-options="supplierOptions"
          @close="addWarehousingDrawer.visible = false"
          @success="handleAgree"
        />
      </div>
    </el-drawer>

    <!-- 查看明细抽屉 -->
    <el-drawer
      :title="viewWarehousingDrawer.title"
      :visible.sync="viewWarehousingDrawer.visible"
      direction="rtl"
      size="90%"
      :before-close="handleViewDrawerClose"
    >
      <div style="height: 100%; overflow-y: auto">
        <warehousing-info
          :info="viewWarehousingDrawer.info"
          @close="handleViewDrawerClose"
        />
      </div>
    </el-drawer>
  </div>
</template>

<script>
import WarehousingInfo from './warehousingInfo.vue'
import { listOurCompanyAll } from '@/api/bus/index.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { listInboundList, listMainInboundList } from '@/api/bus/warehouseTransaction.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  name: 'Warehousing',
  components: {
    WarehousingInfo
  },
  mixins: [useColumnAutoWidth],
  data() {
    return {
      labelWidth: '120px',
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
      // 日期范围
      dateRange: [],
      // 采购入库表格数据
      tableData: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        inboundNo: null,
        deptId: null,
        supplierId: null
      },
      // 本方公司选项
      deptOptions: [],
      // 供应商选项
      supplierOptions: [],
      // 新增入库抽屉数据
      addWarehousingDrawer: {
        visible: false,
        title: '新增入库'
      },
      randomCount: this.generateRandomTwoDigit(), // 生成随机两位数
      // 查看明细抽屉数据
      viewWarehousingDrawer: {
        visible: false,
        title: '入库详情',
        info: {}
      }
    }
  },
  watch: {
    '$route.query'(newQuery) {
      if (newQuery.needRefresh === '1') {
        this.getList()
        // 清除标记
        this.$router.replace({
          path: this.$route.path,
          query: {}
        })
      }
    },
     tableData: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  activated() {
     if (this.$route.query.refresh === '1') {
      this.getList() // 重新拉接口
      this.$router.replace({
        // 清掉标记，防止后退再刷新
        query: { ...this.$route.query, refresh: undefined }
      })
    }
    // this.getTodoList()
    this.getList()
    this.getDeptOptions()
    this.getSupplierOptions()
  },

  created() {
    this.getList()
    this.getDeptOptions()
    this.getSupplierOptions()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    // 生成随机两位数 (10-99)
    generateRandomTwoDigit() {
      return Math.floor(Math.random() * 90) + 10
    },
    handleRowClick(row, column, cell, event) {
      this.$refs.mainTable.toggleRowSelection(row)
    },
    handleAgree() {
      this.addWarehousingDrawer.visible = false
      this.getList()
    },
    handleViewDrawerClose() {
      this.viewWarehousingDrawer.visible = false
    },
    handleAddWarehousingDrawerClose() {
      this.addWarehousingDrawer.visible = false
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
            label: item.supplierFullName,
            value: item.id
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

    /** 查询采购入库列表 */
    getList() {
      this.loading = true
      const params = {
        ...this.queryParams,
        beginInboundDate: this.dateRange[0],
        endInboundDate: this.dateRange[1]
      }
      listMainInboundList(params).then(res => {
        console.log('1111', res)
        this.tableData = res.rows
        this.total = res.total
        this.autoFitColumns('mainTable')
        this.loading = false
      })
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id)
      this.single = selection.length != 1
      this.multiple = !selection.length
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.dateRange = []
      this.resetForm('queryForm')
      this.handleQuery()
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.$router.push({
        path: '/procurement/addWarehousing/index/' + this.generateRandomTwoDigit()
      })
    },
    handleInbound(row) {
      this.$router.push({
        path: '/procurement/addWarehousing/index/' + row.id,
        query: { id: row.id }
      })
    },
    // 查询采购入库详情
    getInboundList(id) {
      return listInboundList({ purchaseOrderNo: id }).then((res) => {
        if (res.code === 200) {
          return res.rows
        }
      })
    },
    /** 查看明细按钮操作 */
    async handleView(row) {
      // 入库明细
      const productList = await this.getInboundList(row.inboundNo)
      // 查询产品明细
      this.viewWarehousingDrawer.info = {
        ...row,
        productList: productList
      }
      this.$router.push({
        path: '/procurement/warehousingInfo/index/' + row.id,
        query: {
          info: JSON.stringify(this.viewWarehousingDrawer.info)
        }
      })
      // this.viewWarehousingDrawer.visible = true
    },
    getStockSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (column.property === 'createBy' 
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
