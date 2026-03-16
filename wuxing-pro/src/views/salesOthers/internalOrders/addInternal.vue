<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form
        ref="queryForm"
        :inline="true"
        :rules="rules"
        :model="queryParams"
        size="small"
        :label-width="labelWidth"
      >
        <el-form-item label="销售方：" prop="warehouseDeptId">
          <el-select v-model="queryParams.warehouseDeptId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in buyUnitList" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="购买方：" prop="buyerDeptId">
          <el-select v-model="queryParams.buyerDeptId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in buyUnitList" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="结算时间：">
          <el-date-picker
            v-model="dateTimeRange"
            class="form-input"
            value-format="yyyy-MM-dd"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 表格区域 -->
    <div class="form-con">
      <div class="ship-title mt-10 mb-10">
        <div>结算单明细</div>
      </div>
      <div class="form-table">
        <el-table
          ref="mainTable"
          border
          :data="tableData"
          style="margin-bottom: 20px;"
          :header-cell-style="{ backgroundColor: '#f5f7fa' }"
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection" align="center" width="50" />
          <el-table-column type="index" align="center" label="序号" width="50" />
          <!-- <el-table-column prop="productType" align="center" label="品种" /> -->
          <el-table-column prop="material" align="center" label="库存材质" />
          <el-table-column prop="specification" align="center" label="规格" />
          <el-table-column prop="length" align="center" label="米数" />
          <el-table-column prop="steelMill" align="center" label="钢厂" />
          <el-table-column prop="warehouse" align="center" label="仓库" />
          <el-table-column prop="pieceWeight" align="center" label="件重" />
          <el-table-column
            prop="settleQuantity"
            align="center"
            label="结算件数"
          />
          <el-table-column prop="settleWeight" align="center" label="结算重量" />
          <el-table-column
            prop="settleUnitPrice"
            align="center"
            label="销售单价/元"
          />
          <el-table-column prop="settlementAmount" align="center" label="总价/元" />
          <el-table-column prop="settleNo" align="center" label="结算单号" />
          <el-table-column prop="settleDate" align="center" label="结算时间" fixed="right"/>
        </el-table>
        <pagination
          :total="total"
          :page.sync="queryParams.pageNum"
          :limit.sync="queryParams.pageSize"
          :page-sizes="[10, 20, 30, 50, 100]"
          @pagination="getList"
        />
        <div class="action-buttons">
          <el-button @click="returnBack">取消</el-button>
          <el-button type="primary" @click="submitForm">提交</el-button>

        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { listByKeys } from '@/api/bus/salesSettleDetail'
// import { listLedger } from '@/api/statistics/ledger'
import { listSalesDeliveryDetail, getSalesDeliveryDetailExport } from '@/api/bus/salesDeliveryDetail.js'
import { listWarehouse } from '@/api/bus/warehouse.js'
import { listOurCompanyAll, listCustomerAll, getProductAll } from '@/api/bus/index.js'
import { listProductType, listProductMaterial, listProductSpec } from '@/api/bus/product.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary'
import { getToken } from '@/utils/auth'

import { addSalesOrderInternal, initiateInternalSalesOrderApproval } from '@/api/bus/salesInvoice.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  // 发库明细
  name: 'Send',
  mixins: [useColumnAutoWidth],
  data() {
    return {
      isEdit: false,
      buyUnitList: [],
      loading: false,
      total: 0,
      labelWidth: '120px',
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        buyerDeptId: null, // 购买方
        warehouseDeptId: null // 销售方
      },
      rules: {
        warehouseDeptId: [
          { required: true, message: '请选择销售方', trigger: 'blur' }
        ],
        buyerDeptId: [
          { required: true, message: '请选择购买方', trigger: 'blur' }
        ]
      },
      // 日期范围
      dateTimeRange: [],
      // 出库表格数据
      tableData: [],
      selectingList: []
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
    this.getList()
    this.getCompanyList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    getList() {
      this.loading = true
      const params = {
        ...this.queryParams,
        beginTime: this.dateTimeRange?.[0] || '',
        endTime: this.dateTimeRange?.[1] || ''
      }
      listByKeys(params).then(res => {
        if (res.code == 200) {
          console.log(res, '=======主表')
          this.tableData = res.rows || []
          this.autoFitColumns('mainTable')
          this.total = res.total
          this.loading = false
        }
      })
    },
    handleSelectionChange(val) {
      this.selectingList = val
    },
    submitForm() {
      this.$refs['queryForm'].validate((valid) => {
        if (valid) {
          const params = {
            buyerDeptId: this.queryParams.buyerDeptId,
            sellerDeptId: this.queryParams.warehouseDeptId
          }
          params.busSalesSettleDetailList = this.selectingList.map(item => {
            return {
              id: item.id,
              productId: item.productId,
              steelMillId: item.steelMillId,
              warehouseId: item.warehouseId,
              settleQuantity: item.settleQuantity,
              settleWeight: item.settleWeight,
              settleUnitPrice: item.settleUnitPrice,
              settlementWeight: item.settlementWeight
            }
          })
          addSalesOrderInternal(params).then(res => {
            if (res.code == 200) {
              this.$message.success('新增成功！')
              if (res.data) {
                this.getReview(res.data)
              }
              this.$router.push({ path: '/salesManagement/internalOrders' })
            }
          })
        }
      })
    },
    getReview(id) {
      initiateInternalSalesOrderApproval({}, id).then(res => {
        if (res.code == 200) {
          this.$message.success('已进入审批流程!')
          this.getList()
        }
      })
    },
    returnBack() {
      this.$router.push({ path: '/salesManagement/internalOrders' })
    },
    // 本方公司
    getCompanyList() {
      listOurCompanyAll().then(res => {
        if (res.code === 200) {
          this.buyUnitList = res.data || []
        }
      })
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.dateTimeRange = []
      this.queryParams = {
        pageNum: 1,
        pageSize: 100,
        buyerDeptId: null,
        warehouseDeptId: null
      }
      this.getList()
    }
  }
}
</script>
<style scoped>
.form-input {
  width: 220px;
}

.form-con {
  padding: 10px 20px;
  background-color: #fff;
  border-radius: 10px;
  margin-bottom: 10px;
}

.action-buttons {
  margin-top: 30px;
  display: flex;
  justify-content: center;
  /* 水平居中 */
  align-items: center;
  /* 垂直居中 */
  gap: 15px;
  /* 按钮间距 */
  padding: 20px 0;
}

.action-buttons .el-button {
  min-width: 100px;
  padding: 12px 24px;
}
</style>
