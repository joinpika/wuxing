<template>
  <el-dialog
    title="业务员提成登记明细"
    :visible.sync="dialogVisible"
    width="1200px"
    :before-close="handleClose"
    append-to-body
    class="commission-dialog"
  >
    <!-- 导出按钮 -->
    <div class="dialog-header">
      <el-button
        type="primary"
        plain
        size="small"
        class="form-btn"
        icon="el-icon-download"
        @click="handleExport"
      >导出</el-button>
    </div>

    <!-- 提成明细表格 -->
    <el-table
      :data="commissionData"
      style="width: 100%"
      :span-method="arraySpanMethod"
      show-summary
      :summary-method="getTableSummaries"
      :header-cell-style="{ backgroundColor: '#f5f7fa' }"
    >
      <el-table-column label="业务员姓名" align="center" prop="salesmanName" width="150" />
      <el-table-column label="扣款（滞纳金）" align="center" prop="deductionAmount" width="120">
        <template slot-scope="scope">
          <div>
            <span
              :style="{
                color: '#3167E0',
                fontSize: '14px',
                fontWeight: 'bold',
                textDecoration: 'underline',
                cursor: 'pointer',
              }"
              @click="handleLateFee(scope.row)"
            >
              {{ scope.row.deductionAmount }}
            </span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="客户公司" align="center" prop="deptName" />
      <el-table-column label="项目名称" align="center" prop="projectName" width="180" :show-overflow-tooltip="true" />
      <el-table-column label="材质" align="center" prop="materialCategory" width="150" :show-overflow-tooltip="true" />
      <el-table-column label="结算重量(T)" align="center" prop="settleWeight" width="150" />
      <el-table-column label="前期单价" align="center" prop="earlyStagePrice" width="200">
        <template slot-scope="scope">
          <el-input
            v-model="scope.row.earlyStagePrice"
            size="mini"
            placeholder="请输入"
            @input="calculateAmount(scope.row)"
          />
        </template>
      </el-table-column>
      <el-table-column label="后期单价" align="center" prop="lateStagePrice" width="200">
        <template slot-scope="scope">
          <el-input
            v-model="scope.row.lateStagePrice"
            size="mini"
            placeholder="请输入"
            @input="calculateAmount(scope.row)"
          />
        </template>
      </el-table-column>
      <el-table-column label="金额" align="center" prop="" width="120">
        <template slot-scope="scope">
          <!-- 结算重量*前期单价+结算重量*后期单价 -->
          {{
            scope.row.settleWeight * scope.row.earlyStagePrice + scope.row.settleWeight *
              scope.row.lateStagePrice
              || "0.00" }}
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" fixed="right" width="120">
        <template slot-scope="scope">
          <el-button type="text" size="mini" @click="handleSubmit(scope.row)">保存</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 提示信息 -->
    <!-- <div class="notice-section">
      <div class="notice-center">
        <p class="notice-warning">业务登记确认之后，也允许修改更新</p>
      </div>
    </div> -->
    <!-- 底部按钮 -->
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" size="small" @click="handleConfirm(0)">暂存</el-button>
      <el-button type="primary" size="small" @click="handleConfirm(1)">确认</el-button>
      <el-button size="small" @click="handleClose">返回</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { updateSalesmanCommissionRegistDetail, salesmanRegistDetail } from '@/api/bus/salesmanCommissionRegistDetail.js'
import { updateSalesmanCommissionRegist } from '@/api/bus/salesmanCommissionRegist.js'
export default {
  //   name: 'AddCommissionRegDialog',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    isRowData: {
      type: Object,
      default: () => { }
    }
  },
  data() {
    return {
      dialogVisible: false,
      spanArr: [],
      pos: 0,
      commissionData: []
    }
  },
  watch: {
    dialogVisible(val) {
      if (val) {
        this.initData()
      }
    }
    //     dialogVisible(val) {
    //       this.$emit('update:visible', val);
    //     },
  },
  methods: {
    /** 初始化数据 */
    initData() {
      console.log(this.isRowData, '=======90909090')
      salesmanRegistDetail({ registId: this.isRowData.id })
        .then(res => {
          console.log(res, '======提成登记明细')
          if (res.code == 200) {
            if (res.data.length > 0) {
              this.commissionData = res.data[0]?.registDetailList || []
            }
          }
        })
        .catch((error) => {
          console.error('获取提成登记明细失败:', error)
          this.$message.error('获取提成登记明细失败')
        })
      // 模拟数据
      // this.commissionData = [
      //   {
      //     id: 1,
      //     salespersonName: "张三",
      //     lateFeeAndDeduction: "1000",
      //     material: "青兴",
      //     company: "项目1",
      //     projectName: "400",
      //     businessWeight: "400",
      //     commissionPrice: "计算的价",
      //     paidPrice: "请输入",
      //     amount: "10,000.00",
      //     rowspan: 6,
      //     isFirst: true,
      //   },
      //   {
      //     id: 2,
      //     salespersonName: "张三",
      //     lateFeeAndDeduction: "1000",
      //     material: "青兴",
      //     company: "项目1",
      //     projectName: "400",
      //     businessWeight: "400",
      //     commissionPrice: "请输入",
      //     paidPrice: "请输入",
      //     amount: "10,000.00",
      //     rowspan: 0,
      //     isFirst: false,
      //   },
      //   {
      //     id: 3,
      //     salespersonName: "张三",
      //     lateFeeAndDeduction: "1000",
      //     material: "青兴",
      //     company: "项目2",
      //     projectName: "400",
      //     businessWeight: "400",
      //     commissionPrice: "请输入",
      //     paidPrice: "请输入",
      //     amount: "10,000.00",
      //     rowspan: 0,
      //     isFirst: false,
      //   },
      //   {
      //     id: 4,
      //     salespersonName: "张三",
      //     lateFeeAndDeduction: "1000",
      //     material: "青兴",
      //     company: "项目3",
      //     projectName: "400",
      //     businessWeight: "400",
      //     commissionPrice: "请输入",
      //     paidPrice: "请输入",
      //     amount: "10,000.00",
      //     rowspan: 0,
      //     isFirst: false,
      //   },
      //   {
      //     id: 5,
      //     salespersonName: "张三",
      //     lateFeeAndDeduction: "1000",
      //     material: "青兴",
      //     company: "项目4",
      //     projectName: "400",
      //     businessWeight: "400",
      //     commissionPrice: "请输入",
      //     paidPrice: "请输入",
      //     amount: "10,000.00",
      //     rowspan: 0,
      //     isFirst: false,
      //   },
      //   {
      //     id: 6,
      //     salespersonName: "张三",
      //     lateFeeAndDeduction: "1000",
      //     material: "青兴",
      //     company: "项目5",
      //     projectName: "400",
      //     businessWeight: "400",
      //     commissionPrice: "请输入",
      //     paidPrice: "请输入",
      //     amount: "10,000.00",
      //     rowspan: 0,
      //     isFirst: false,
      //   },
      //   {
      //     id: 7,
      //     salespersonName: "李四",
      //     lateFeeAndDeduction: "1",
      //     material: "",
      //     company: "",
      //     projectName: "",
      //     businessWeight: "",
      //     commissionPrice: "请输入",
      //     paidPrice: "请输入",
      //     amount: "",
      //     rowspan: 1,
      //     isFirst: true,
      //   },
      // ];
      this.getSpanArr()
    },

    // 滞纳金跳转
    handleLateFee(row) {

    },

    // 单条保存
    handleSubmit(row) {
      const params = {
        earlyStagePrice: Number(row.earlyStagePrice),
        lateStagePrice: Number(row.lateStagePrice),
        id: row.id
      }
      updateSalesmanCommissionRegistDetail(params)
        .then(res => {
          console.log(res, '======提成登记明细')
          if (res.code == 200) {
            this.$message.success('保存成功')
            this.initData()
          }
        })
        .catch((error) => {
          console.error('保存提成登记明细失败:', error)
          this.$message.error('保存提成登记明细失败')
        })
    },

    /** 确认 */
    handleConfirm(type) {
      // 0 未确认 1 已确认
      const params = {
        list: this.commissionData,
        registrationStatus: type,
        id: this.isRowData.id
      }
      updateSalesmanCommissionRegist(params).then(res => {
        if (res.code == 200) {
          this.$message.success('确认成功')
          this.$emit('success')
          this.handleClose()
        }
      })
    },

    /** 计算合并单元格 */
    getSpanArr() {
      this.spanArr = []
      this.pos = 0

      for (let i = 0; i < this.commissionData.length; i++) {
        if (i === 0) {
          this.spanArr.push([1, 1]) // [业务员姓名合并行数, 扣款合并行数]
          this.pos = 0
        } else {
          // 判断当前元素与上一个元素是否相同
          if (
            this.commissionData[i].salespersonName ===
            this.commissionData[i - 1].salespersonName &&
            this.commissionData[i].lateFeeAndDeduction ===
            this.commissionData[i - 1].lateFeeAndDeduction
          ) {
            // 两个字段都相同，则增加合并行数
            this.spanArr[this.pos][0] += 1
            this.spanArr[this.pos][1] += 1
            this.spanArr.push([0, 0])
          } else {
            // 不相同，开始新的合并组
            this.spanArr.push([1, 1])
            this.pos = i
          }
        }
      }
    },

    /** 合并单元格方法 */
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      // 确保 spanArr[rowIndex] 存在
      if (!this.spanArr || !this.spanArr[rowIndex]) {
        return {
          rowspan: 1,
          colspan: 1
        }
      }
      if (columnIndex === 0) {
        // 业务员姓名列
        const _row = this.spanArr[rowIndex][0]
        const _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col
        }
      } else if (columnIndex === 1) {
        // 扣款（滞纳金）列
        const _row = this.spanArr[rowIndex][1]
        const _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col
        }
      }
    },

    /** 计算金额 */
    calculateAmount(row) {
      const earlyStagePrice = parseFloat(row.earlyStagePrice) || 0
      const lateStagePrice = parseFloat(row.lateStagePrice) || 0
      const settleWeight = parseFloat(row.settleWeight) || 0

      if (earlyStagePrice && settleWeight) {
        row.commissionAmount = (earlyStagePrice * settleWeight).toFixed(2)
      }
    },

    /** 自定义合计行 */
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        if (index === 4) {
          // 结算重量列
          const values = data.map((item) => Number(item.settleWeight) || 0)
          sums[index] = values.reduce((prev, curr) => prev + curr, 0)
          return
        }
        if (index === 7) {
          // 提成总金额列
          const values = data.map((item) => Number(item.commissionAmount) || 0)
          sums[index] = values
            .reduce((prev, curr) => prev + curr, 0)
            .toFixed(2)
          return
        }
        sums[index] = ''
      })
      return sums
    },

    /** 导出 */
    handleExport() {
      this.$message.info('导出功能待开发')
    },

    /** 关闭 */
    handleClose() {
      this.dialogVisible = false
    }
  }
}
</script>

<style scoped>
.commission-dialog .el-dialog__body {
  padding: 10px 20px;
}

.dialog-header {
  text-align: left;
  margin-bottom: 10px;
}

.commission-table {
  font-size: 12px;
}

.commission-table .el-table__cell {
  padding: 4px 0;
}

.commission-table .el-input--mini .el-input__inner {
  height: 24px;
  line-height: 24px;
  font-size: 12px;
}

.notice-section {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 20px 0;
  padding: 15px;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.notice-center {
  text-align: center;
}

.notice-warning {
  margin: 0;
  color: #f56c6c;
  font-size: 14px;
  font-weight: bold;
}

.dialog-footer {
  text-align: center;
  padding: 20px 0;
}

/* 合计行样式 */
::v-deep .el-table__footer-wrapper .el-table__footer .cell {
  font-weight: bold;
  color: #409eff !important;
}

/* 表格边框样式 */
.el-table--border .el-table__cell {
  border-right: 1px solid #ebeef5;
}
</style>
