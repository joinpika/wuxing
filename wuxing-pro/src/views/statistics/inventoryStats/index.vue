<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" :label-width="labelWidth">
        <el-form-item label="时间段：">
          <el-date-picker
            v-model="dateRange"
            class="form-input"
            value-format="yyyy-MM-dd"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item label="产品名称：" prop="productId">
          <el-select
            v-model="queryParams.productId"
            class="form-input"
            placeholder="请选择"
            filterable
            clearable
            @keyup.enter.native="handleQuery"
          >
            <el-option v-for="item in productOptions" :key="item.id" :label="item.productType" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="仓库名称：" prop="warehouseId">
          <el-select
            v-model="queryParams.warehouseId"
            class="form-input"
            placeholder="请选择"
            filterable
            clearable
            @keyup.enter.native="handleQuery"
          >
            <el-option v-for="item in warehouseOptions" :key="item.id" :label="item.warehouseName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 导出区域 -->
    <div class="form-function btn-group">
      <el-button
        v-hasPermi="['system:post:export']"
        class="form-btn"
        type="primary"
        plain
        icon="el-icon-download"
        size="mini"
        @click="handleExport"
      >导出</el-button>
    </div>
    <!-- 表格区域 -->
    <div class="form-table">
      <el-table
        ref="mainTable"
        :data="inventoryList"
        border
        show-summary
        style="width: 100%"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        :summary-method="getTableSummaries"
        max-height="600"
      >
        <el-table-column label="产品信息" align="center">
          <!-- <el-table-column align="center" prop="productType" label="品种" /> -->
          <el-table-column align="center" prop="material" label="材质" />
          <el-table-column align="center" prop="specification" label="规格" />
          <el-table-column align="center" prop="length" label="米数" />
          <el-table-column align="center" prop="steelMillName" label="钢厂" />
          <el-table-column align="center" prop="warehouseName" label="仓库" />
        </el-table-column>
        <el-table-column label="期初" align="center">
          <el-table-column align="center" prop="beginWeight" label="数量" />
          <el-table-column align="center" prop="beginUnitPrice" label="单价" />
          <el-table-column align="center" prop="beginAmount" label="金额" />
        </el-table-column>
        <el-table-column label="入库" align="center">
          <el-table-column align="center" prop="inboundWeight" label="数量" />
          <el-table-column align="center" prop="inboundUnitPrice" label="单价" />
          <el-table-column align="center" prop="inboundAmount" label="金额" />
        </el-table-column>
        <el-table-column label="出库" align="center">
          <el-table-column align="center" prop="outboundWeight" label="数量" />
          <el-table-column align="center" prop="outboundUnitPrice" label="单价" />
          <el-table-column align="center" prop="outboundAmount" label="金额" />
        </el-table-column>
        <el-table-column label="期末" align="center">
          <el-table-column align="center" prop="endWeight" label="数量" />
          <el-table-column align="center" prop="endUnitPrice" label="单价" />
          <el-table-column align="center" prop="endAmount" label="金额" />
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
import { inventoryStats } from '@/api/bus/statistics'
import { listProduct } from '@/api/bus/product.js'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  mixins: [useColumnAutoWidth],
  // 收发存统计
  data() {
    return {
      labelWidth: '120px',
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        productId: null,
        warehouseId: null,
        beginTime: '',
        endTime: ''
      },
      // 产品选项
      productOptions: [],
      // 仓库选项
      warehouseOptions: [],
      // 日期范围
      dateRange: [],
      // 收发存统计表格数据
      inventoryList: [],
      total: 0
    }
  },
  watch: {
    inventoryList: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getProductOptions()
    this.getWarehouseOptions()
    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    getOwnSummaries(param) {
      const { columns, data } = param
      console.log('columns', columns)
      console.log('data', data)
      const sums = []

      columns.forEach((column, index) => {
        // 类型、品种、库存材质、规格不参与合计
        if (column.property === 'material' ||
            column.property === 'specification' ||
            column.property === 'length') {
          sums[index] = ''
          return
        }

        // 数值类型的列进行求和
        if (column.property === 'beginWeight' ||
            column.property === 'beginAmount' ||
            column.property === 'inboundWeight' ||
            column.property === 'inboundAmount' ||
            column.property === 'outboundWeight' ||
            column.property === 'outboundAmount' ||
            column.property === 'endWeight' ||
            column.property === 'endAmount') {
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
    /** 查询列表 */
    getList() {
      const params = {
        ...this.queryParams,
        beginTime: this.dateRange?.[0] || '',
        endTime: this.dateRange?.[1] || ''
      }
      this.loading = true
      inventoryStats(params).then(res => {
        console.log('收发存统计数据 :>> ', res)
        this.inventoryList = res.rows
        this.total = res.total
        this.loading = false
        this.autoFitColumns('mainTable')
      })
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm')
      this.dateRange = []
      this.handleQuery()
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('statistics/inventoryStats/export', {
        ...this.queryParams
      }, `收发存统计_${new Date().getTime()}.xlsx`)
    },

    /** 获取产品选项 */
    getProductOptions() {
      this.loading = true
      listProduct({
        pageNum: 1,
        pageSize: 1000
      })
        .then((res) => {
          if (res.code === 200) {
            console.log('产品数据 :>> ', res.rows)
            this.productOptions = res.rows
          }
          this.loading = false
        })
    },

    /** 获取仓库选项 */
    getWarehouseOptions() {
      this.loading = true
      listWarehouseAll({
        pageNum: 1,
        pageSize: 1000
      })
        .then((res) => {
          if (res.code === 200) {
            console.log('仓库数据 :>> ', res.rows)
            this.warehouseOptions = res.rows
          }
          this.loading = false
        })
        .catch(() => {
          this.loading = false
          // 模拟数据，用于测试
          this.warehouseOptions = [
            { id: 1, warehouseName: '上海沪东仓库' },
            { id: 2, warehouseName: '北京朝阳仓库' },
            { id: 3, warehouseName: '广州白云仓库' },
            { id: 4, warehouseName: '深圳宝安仓库' }
          ]
        })
    }

  }
}
</script>
<style scoped></style>
