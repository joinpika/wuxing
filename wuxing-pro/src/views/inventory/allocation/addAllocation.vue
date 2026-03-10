<template>
  <div class="container">
    <!-- 搜索框 -->
    <div class="form-head mb-10">
      <el-form
        ref="queryForm"
        :rules="rules"
        :inline="true"
        :model="queryParams"
        size="small"
        :label-width="labelWidth"
      >
        <el-form-item label="调拨类型：">
          <el-radio-group v-model="queryParams.transferType">
            <el-radio :label="0">公司调拨</el-radio>
            <el-radio :label="1">内部调拨</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          v-if="queryParams.transferType === 0"
          label="调出公司："
          prop="outDeptid"
        >
          <el-select
            v-model="queryParams.outDeptid"
            placeholder="请选择"
            class="form-input"
            filterable
            clearable
            @change="handleOutDeptChange"
          >
            <el-option
              v-for="item in companyOptions"
              :key="item.deptId"
              :label="item.deptName"
              :value="item.deptId"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="queryParams.transferType === 0"
          label="调入公司："
          prop="inDeptid"
        >
          <el-select
            v-model="queryParams.inDeptid"
            placeholder="请选择"
            class="form-input"
            filterable
            clearable
          >
            <el-option
              v-for="item in companyOptions"
              :key="item.deptId"
              :label="item.deptName"
              :value="item.deptId"
            />
          </el-select>
        </el-form-item>
        <!-- <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item> -->
      </el-form>
      <div v-if="queryParams.transferType === 0">
        <div class="form-head mb-10">
          <el-tabs v-model="activeName">
            <el-tab-pane label="调拨明细" name="first">
              <el-table
                :data="addedItems"
                style="width: 100%"
                show-summary
                :header-cell-style="{ backgroundColor: '#f5f7fa' }"
                :summary-method="getTableSummaries"
              >
                <el-table-column label="序号" align="center" type="index" />
                <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
                <el-table-column
                  prop="material"
                  label="库存材质"
                  align="center"
                  min-width="130px"
                />
                <el-table-column
                  prop="specification"
                  label="规格"
                  align="center"
                  min-width="70"
                />
                <el-table-column prop="length" label="米数" align="center" min-width="70" />
                <el-table-column
                  prop="steelMillName"
                  label="钢厂"
                  align="center"
                  min-width="130px"
                  :show-overflow-tooltip="true"
                />
                <el-table-column
                  prop="warehouseName"
                  label="调出仓库"
                  align="center"
                  min-width="130px"
                />
                <el-table-column
                  prop="couldSaleQuantity"
                  label="可调拨件数"
                  min-width="120"
                  align="center"
                />
                <el-table-column
                  prop="couldSaleWeight"
                  label="可调拨重量"
                  min-width="120"
                  align="center"
                />
                <!-- <el-table-column
                prop="lockQuantity"
                label="在途件数"
                width="120"
                align="center"
              />
              <el-table-column
                prop="lockWeight"
                label="在途重量"
                width="120"
                align="center"
              />
              <el-table-column prop="pieceWeight" label="件重" align="center" /> -->
                <!-- 件数（可编辑） -->
                <el-table-column
                  prop="lockQuantityOn"
                  label="件数"
                  align="center"
                  min-width="130px"
                >
                  <template slot-scope="scope">
                    <el-input
                      v-model.number="scope.row.lockQuantityOn"
                      type="number"
                      :min="0"
                      :precision="0"
                      controls-position="right"
                      size="small"
                      placeholder="请输入件数"
                      @focus="clearZero(scope.row, 'lockQuantityOn')"
                      @blur="handleBlur(scope.row)"
                      @input="
                        limitDecimalPrecision(scope.row, 'lockQuantityOn', 0);
                        calcWeight(scope.row);
                      "
                    />
                  </template>
                </el-table-column>
                <!-- 重量（可编辑） -->
                <el-table-column
                  prop="pieceWeightOn"
                  label="重量"
                  align="center"
                  min-width="130"
                >
                  <template slot-scope="scope">
                    <el-input
                      v-model="scope.row.pieceWeightOn"
                      type="number"
                      :min="0"
                      :precision="0"
                      controls-position="right"
                      size="small"
                      placeholder="请输入重量"
                      @focus="clearZero(scope.row, 'pieceWeightOn')"
                      @blur="fillZero(scope.row, 'pieceWeightOn')"
                      @input="
                        limitDecimalPrecision(scope.row, 'pieceWeightOn', 3);
                        validateDirectWeightInput(scope.row);
                      "
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="warehouseNameOn"
                  label="调入仓库"
                  min-width="150"
                  align="center"
                >
                  <template slot-scope="scope">
                    <el-select
                      v-model="scope.row.warehouseNameOn"
                      placeholder="请选择仓库"
                      size="small"
                      filterable
                      clearable
                    >
                      <el-option
                        v-for="item in warehouseIdList2"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      />
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column
                  label="操作"
                  width="150"
                  fixed="right"
                  align="center"
                >
                  <template slot-scope="scope">
                    <el-button
                      size="small"
                      type="text"
                      style="color: #f56c6c"
                      @click="handleDelete(scope.row)"
                    >删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </el-tab-pane>
          </el-tabs>
        </div>

        <div class="form-head mb-20" style="margin-bottom: 60px">
          <el-tabs v-model="activeNameNew">
            <el-tab-pane label="自有库存" name="first">
              <el-row>
                <el-col :span="3">
                  <el-button
                    icon="el-icon-plus"
                    type="primary"
                    @click="handleAddToOrder"
                  >加入调拨</el-button>
                </el-col>
                <el-col :span="21">
                  <el-form
                    :inline="true"
                    :model="searchFormData"
                    label-width="60px"
                  >
                    <el-form-item label="材质：">
                      <el-select
                        v-model="searchFormData.material"
                        placeholder="请选择"
                        class="form-input"
                        clearable
                        filterable
                        @change="handleMaterialChange"
                      >
                        <el-option
                          v-for="item in materialList"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                    <el-form-item label="规格：">
                      <el-select
                        v-model="searchFormData.specification"
                        placeholder="请选择"
                        class="form-input"
                        clearable
                        filterable
                      >
                        <el-option
                          v-for="item in guigeList"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                    <el-form-item label="钢厂：">
                      <el-select
                        v-model="searchFormData.steelMillId"
                        placeholder="请选择"
                        class="form-input"
                        clearable
                        filterable
                      >
                        <el-option
                          v-for="(item, index) in steelMillIdList"
                          :key="index"
                          :label="item.label"
                          :value="item.value"
                        />
                      </el-select>
                    </el-form-item>
                    <el-form-item label="仓库：">
                      <el-select
                        v-model="searchFormData.warehouseId"
                        placeholder="请选择"
                        class="form-input"
                        clearable
                        filterable
                      >
                        <el-option
                          v-for="(item, index) in warehouseIdList"
                          :key="index"
                          :label="item.label"
                          :value="item.value"
                        />
                      </el-select>
                    </el-form-item>
                    <el-form-item label=" ">
                      <el-button
                        type="primary"
                        @click="getList"
                      >搜索</el-button>
                      <el-button @click="handleReset">重置</el-button>
                    </el-form-item>
                  </el-form>
                </el-col>
              </el-row>
              <!-- 目标表格001 -->
              <el-table
                ref="ownTable"
                :data="ownInventory"
                style="width: 100%"
                show-summary
                :summary-method="getTableSummaries"
                class="mt-10"
                :header-cell-style="{ backgroundColor: '#f5f7fa' }"
                @selection-change="handleOwnedSelectionChange"
                @row-click="handleRowClick"
              >
                <el-table-column type="selection" align="center" width="50" />
                 <el-table-column
                  prop="steelMillName"
                  label="钢厂"
                  align="center"
                  min-width="120"
                  :show-overflow-tooltip="true"
                />
                <el-table-column
                  prop="material"
                  label="材质"
                  align="center"
                  :show-overflow-tooltip="true"
                  min-width="70"
                />
                <el-table-column
                  prop="specification"
                  label="规格"
                  align="center"
                  min-width="70"
                />
                <el-table-column
                  prop="length"
                  label="米数"
                  align="center"
                  min-width="70"
                />
                <el-table-column
                  prop="warehouseName"
                  label="仓库"
                  align="center"
                  min-width="120"
                  :show-overflow-tooltip="true"
                />
                <el-table-column
                  prop="couldSaleQuantity"
                  label="可下单件数"
                  align="center"
                  min-width="110"
                />
                <el-table-column
                  prop="couldSaleWeight"
                  label="可下单重量"
                  align="center"
                  min-width="110"
                />
                <el-table-column
                  prop="deptName"
                  label="本方公司"
                  :show-overflow-tooltip="true"
                  align="center"
                  min-width="140"
                />
                <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
                <!-- <el-table-column
                  prop="pieceWeight"
                  label="件重（吨/件）"
                  align="center"
                  min-width="110"
                /> -->
                <!-- <el-table-column
                  prop="lockQuantity"
                  label="冻结件数"
                  align="center"
                />
                <el-table-column
                  prop="lockWeight"
                  label="冻结重量"
                  align="center"
                />
                <el-table-column
                  prop="purchaseUnit"
                  label="库存成本"
                  align="center"
                  width="110"
                  fixed="right"
                /> -->
              </el-table>
              <div class="text-right mt-10">
                <el-pagination
                  layout="total, sizes, prev, pager, next, jumper"
                  :total="total"
                  :page-size.sync="searchFormData.pageSize"
                  :current-page.sync="searchFormData.pageNum"
                  @size-change="handleSizeChangeOwn"
                  @current-change="handleCurrentChangeOwn"
                />
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>
      <div v-if="queryParams.transferType === 1">
        <inAllocation ref="inAllocationRef" />
      </div>
    </div>

    <div class="form-submit">
      <el-button @click="returnBack">返回</el-button>
      <el-button type="primary" @click="handleSaveDraft">提交</el-button>
    </div>

    <!-- 发起对话框 -->
    <el-dialog
      :title="title"
      :visible.sync="open"
      width="600px"
      append-to-body
      @close="cancel"
    >
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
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
              <el-input
                v-model="form.outCompany"
                placeholder="请输入调出公司"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="调入公司" prop="inCompany">
              <el-input
                v-model="form.inoutCompany"
                placeholder="请输入调入公司"
              />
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
import inAllocation from '@/views/inventory/allocation/components/inAllocation.vue'
import { listWarehouseAll, listGoods } from '@/api/bus/warehouse.js'
import { pinyin } from 'pinyin-pro'
import Check from './checkPurchase.vue'
import { listTransfer, addTransfer } from '@/api/bus/transfer.js'
import { listOurCompanyAll, listSteelMillAll } from '@/api/bus/index.js'
import { inventoryTransferAudit } from '@/api/bus/purchaseDetail.js'
import {
  listSupplierList,
  listLengthList,
  listProductMaterList,
  listProductSpecificationList
} from '@/api/bus/product.js'
import { listBusWarehouseSnapshotSelf } from '@/api/bus/warehouseSnapshot.js'
import {
  listProductType,
  listProductSpec,
  listProductMaterial
} from '@/api/bus/product.js'

export default {
  // 仓库调拨
  name: 'Allocation',
  components: {
    Check,
    inAllocation
  },
  data() {
    return {
      productTypeList: [],
      materialList: [],
      guigeList: [],
      steelMillIdList: [],
      warehouseIdList: [],
      warehouseIdList2: [],
      rules: {
        outDeptid: [
          { required: true, message: '请选择调出公司', trigger: 'change' }
        ],
        inDeptid: [
          { required: true, message: '请选择调入公司', trigger: 'change' }
        ]
      },
      labelWidth: '120px',
      searchFormData: {
        // destinationFullAddress: this.searchForm.settlementRoute || '', // 目的地地址
        // productType: '', // 品种（对应模板 productType）
        material: '', // 材质（对应模板 material）
        specification: '', // 规格（对应模板 guige）
        steelMillId: '', // 钢厂（对应模板 steelMillId）
        warehouseId: '', // 仓库（对应模板 warehouseId）
        pageNum: 1,
        pageSize: 100
      },
      projectTotal: 0,
      projectForm: {
        projectName: '',
        pageNum: 1,
        pageSize: 100
      }, // 弹窗内搜索条件
      projectList: [],
      loadingProduct: false,
      loadingMaterial: false,

      panelListSteel: [],
      projectDialogVisible: false,
      // 自有库存（用于“新增库存物资信息”表格）
      ownInventory: [],
      addedItems: [], // 加入订单后的目标表格数据
      selectedOwnedRows: [], // 自有库存选中的行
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
      activeNameNew: 'first',

      // 表单参数
      form: {},
      // 查询参数
      queryParams: {
        transferType: 0,
        pageNum: 1,
        pageSize: 100,
        outDeptid: '',
        inDeptid: '',
        transferNo: ''
      },
      // 日期范围
      dateRange: [],
      // 出库表格数据
      allocationList: [],
      currentTime: this.$moment().format('YYYYMMDDHHmmss') // 当前时间
    }
  },
  computed: {
    // 根据标签页自动过滤
    filteredList() {
      switch (this.activeName) {
        case 'second': // 待审核
          return this.allocationList.filter((item) => item.auditStatus === 1)
        case 'third': // 已完成
          return this.allocationList.filter((item) => item.auditStatus === 2)
        case 'fourth': // 审核驳回
          return this.allocationList.filter((item) => item.auditStatus === 3)
        default: // 全部
          return this.allocationList
      }
    }
  },
  created() {
    // this.queryParams = {
    //   outDeptid: '',
    //   inDeptid: ''
    // }
    // this.addedItems = []
    // this.selectedOwnedRows = []
    // this.searchFormData = {
    //   productType: '',
    //   material: '',
    //   specification: '',
    //   steelMillId: '',
    //   warehouseId: '',
    //   pageNum: 1,
    //   pageSize: 10
    // }
    this.getList()
    this.getCompanyList()
    this.getWarehouse()
    this.getSerialNo()
    // this.getGoods()

    this.getMaterList()
    this.getSpecList()
    this.getSteelMillList()
  },
  mounted() {},
  methods: {
    handleRowClick(row, column, cell, event) {
      this.$refs.ownTable.toggleRowSelection(row)
    },
    // 限制小数位数
    limitDecimalPrecision(row, fieldName, precision) {
      const value = row[fieldName]
      // 允许空、负号、小数点结尾（输入中）
      if (value === '' || value === '-' || (typeof value === 'string' && value.endsWith('.'))) return

      const numericValue = Number(value)
      if (!isNaN(numericValue)) {
        // 检查小数位数是否超过限制
        const strVal = String(value)
        if (strVal.includes('.')) {
          const parts = strVal.split('.')
          if (parts[1].length > precision) {
             // 超过精度则截取/四舍五入
             const multiplier = Math.pow(10, precision)
             // 强制转为字符串保留精度，避免输入时被自动转换回去（结合 v-model without .number）
             row[fieldName] = (Math.round(numericValue * multiplier) / multiplier).toFixed(precision)
          }
        }
      }
    },
    getOwnSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        // 需要统计的字段
        const summaryFields = [
          'quantityAfter',
          'weightAfter',
          'lockQuantity',
          'lockWeight',
          'pieceWeight',
          'lockQuantityOn',
          'pieceWeightOn'
        ]
        if (summaryFields.includes(column.property)) {
          const values = data.map((item) => Number(item[column.property]))
          if (!values.every((value) => isNaN(value))) {
            const sum = values.reduce((prev, curr) => {
              const value = Number(curr)
              if (!isNaN(value)) {
                return prev + curr
              } else {
                return prev
              }
            }, 0)
            // 统计最大的小数位
            let maxDecimals = 0
            data.forEach((item) => {
              const val = item[column.property]
              if (val !== null && val !== undefined && val !== '') {
                const strVal = String(val)
                if (strVal.includes('.')) {
                  const decimalLen = (strVal.split('.')[1] || '').length
                  if (decimalLen > maxDecimals) {
                    maxDecimals = decimalLen
                  }
                }
              }
            })
            sums[index] = sum.toFixed(maxDecimals)
          } else {
            sums[index] = ''
          }
        } else {
          sums[index] = ''
        }
      })
      return sums
    },
    // 单价
    handleBlur(row) {
      this.fillZero(row, 'lockQuantityOn')
      if (Number(row.lockQuantityOn) <= 0) {
        row.pieceWeightOn = 0 // 单价没了 → 总价归零
      }
    },

    // 调出公司变化
    handleOutDeptChange(value) {
      this.getList()
    },
    // 获取新增流水号
    getSerialNo() {
      this.queryParams.transferNo =
        'DB' + this.currentTime + this.generateRandomString5()
    },

    validateTotalAmounts() {
      const invalidItems = []

      this.addedItems.forEach((item, index) => {
        const weight = Number(item.pieceWeightOn)
        const price = Number(item.totalPriceChange)
        const total = weight * price

        if (isNaN(total) || total < 0) {
          invalidItems.push(`第 ${index + 1} 行总价为非法数值`)
        } else if (Math.floor(total).toString().length > 8) {
          invalidItems.push(`第 ${index + 1} 行总价超过8位整数`)
        }
      })

      if (invalidItems.length) {
        this.$message.error('总价校验不通过：\n' + invalidItems.join('；\n'))
        return false
      }

      return true
    },
    // 新增参数工厂：把 90% 重复的字段抽到一处，减少维护量
    buildOrderBase() {
      return {
        /* ---------- 1. 订单主表（公共部分） ---------- */
        main: {
          outDeptId: this.queryParams.outDeptid, // 调出公司
          inDeptId: this.queryParams.inDeptid, // 调入公司
          inventoryStatus: this.queryParams.transferType == 1 ? 1 : 0 // 调拨类型
        },

        /* ---------- 2. 订单产品明细 ---------- */
        details: this.addedItems.map((item) => ({
          productId: item.productId, // 产品ID
          steelMillId: item.steelMillId || null, // 钢厂ID
          deptId: item.deptId || null, // 本方公司ID
          outWarehouseId: item.warehouseId || null, // 出库仓库
          inWarehouseId: item.warehouseNameOn || null, // 入库仓库
          quantity: item.lockQuantityOn ?? 0, // 订单件数
          weight: item.pieceWeightOn ?? 0 // 订单重量
        }))
      }
    },
    // 生成唯一id
    generateUniqueId() {
      return 'temp_' + Date.now() + '_' + this.generateRandomString5()
    },
    // 提交
    handleSaveDraft() {
      if (this.queryParams.transferType === 1) {
        // 如果是内部调拨，调用子组件的提交方法
        this.$refs.inAllocationRef.handleSaveDraft()
      } else {
        // 如果是公司调拨，执行原有逻辑
        this.$refs.queryForm.validate((valid) => {
          if (valid) {
            if (!this.addedItems || this.addedItems.length === 0) {
              this.$message.warning(
                '请先选择并加入至少一条库存物资信息后再提交'
              )
              return
            }
            // if (!this.validateTotalAmounts()) return
            // 2. 统一数值校验
            const errRows = this.addedItems.filter(
              (row) =>
                Number(row.lockQuantityOn) <= 0 ||
                Number(row.pieceWeightOn) <= 0
            )
            if (errRows.length) {
              this.$modal.msgError(
                `存在件数/重量为 0 的明细，请检查后再提交！`
              )
              return
            }

            // 校验件数是否超过库存
            const exceedQuantityRows = this.addedItems.filter((row) => {
              const quantity = Number(row.lockQuantityOn) || 0
              const quantityAfter = Number(row.quantityAfter) || 0
              return quantity > quantityAfter
            })
            if (exceedQuantityRows.length > 0) {
              this.$modal.msgError(
                '存在件数超过库存可用件数的明细，不允许提交'
              )
              return
            }

            // 校验重量是否超过库存
            const exceedRows = this.addedItems.filter((row) => {
              const weight = Number(row.pieceWeightOn) || 0
              const weightAfter = Number(row.weightAfter) || 0
              // 使用 0.0001 的精度容差，避免浮点数计算误差
              return weight > weightAfter + 0.0001
            })
            if (exceedRows.length > 0) {
              this.$modal.msgError(
                '存在重量超过库存可用重量的明细，不允许提交'
              )
              return
            }
            // 构造新增/草稿 参数
            const params = this.buildOrderBase()
            console.log('新增params', params)
            addTransfer(params).then(async(res) => {
              if (res.code === 200) {
                if (res.data) {
                  await this.getReview(res.data)
                }
                // this.$message.success('库存调拨提交成功')
                this.$store.dispatch('tagsView/delView', this.$route)
                this.$router.push({ path: '/inventory/allocation',query: { refresh: '1' } })
              }
            })
          } else {
            this.$message.error('请完善必填信息后再提交')
            return false
          }
        })
      }
    },
    getReview(id) {
      const loading = this.$loading({
        lock: true,
        text: '处理中...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      return inventoryTransferAudit({}, id).then((res) => {
        loading.close()
        if (res.code === 200) {
          this.$message.success('已进入审批流程!')
        }
      }).catch(err => {
        loading.close()
        throw err
      })
    },
    // 返回上一级
    returnBack() {
      this.$router.push({ path: '/inventory/allocation' })
    },
    // 获取仓库全部数据
    getWarehouse() {
      listWarehouseAll({
        warehouseType: 1
      }).then((res) => {
        if (res.code === 200 && res.rows.length > 0) {
          this.warehouseIdList2 = res.rows.map((item) => ({
            label: item.warehouseName,
            value: item.id
          }))
          this.warehouseIdList = res.rows.map((item) => ({
            label: item.warehouseName,
            value: item.id
          }))
          console.log(res, '=======仓库999')
        }
      })
    },

    // 获取良品库全部数据
    getGoods() {
      listGoods().then((res) => {
        if (res.code === 200) {
          this.warehouseIdList2 = res.rows.map((item) => ({
            label: item.warehouseName,
            value: item.id
          }))
        }
      })
    },
    // 添加删除方法
    handleDelete(row) {
      this.$confirm('确定要删除该项吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          // 从 addedItems 中移除该项
          const index = this.addedItems.indexOf(row)
          if (index > -1) {
            this.addedItems.splice(index, 1)[0]
            this.$message.success('删除成功')
          }
        })
        .catch(() => {
          this.$message.info('已取消删除')
        })
    },
    // 直接输入重量时的验证
    validateDirectWeightInput(row) {
      const weight = Number(row.pieceWeightOn) || 0
      const availableWeight = Number(row.weightAfter) || 0

      // 如果直接输入重量超过库存
      if (weight > availableWeight) {
        this.$message.warning(`重量不能超过库存可用重量 ${availableWeight}`)
        // 重量 = 库存可用重量
        row.pieceWeightOn = availableWeight.toFixed(3)
      }
    },
    // 根据件数 * 件重 自动算出总重量
    calcWeight(row) {
      const qty = Number(row.lockQuantityOn) || 0
      const unit = Number(row.pieceWeight) || 0
      let calculatedWeight = qty * unit

      // 获取库存可用重量
      const availableWeight = Number(row.weightAfter) || 0
      // 如果计算出的重量超过库存
      if (calculatedWeight > availableWeight) {
        this.$message.warning(`重量不能超过库存可用重量 ${availableWeight}`)
        // 重量 = 库存可用重量
        calculatedWeight = availableWeight
      }

      // 没超库存，正常赋值（保留 3 位小数）
      row.pieceWeightOn = calculatedWeight.toFixed(3)
    },
    // 聚焦时清掉 0
    clearZero(row, key) {
      if (Number(row[key]) === 0) row[key] = ''
    },
    // 失焦时补回 0
    fillZero(row, key) {
      if (row[key] === '' || row[key] == null) row[key] = 0

      // 2. 负数/0 拦截
      const val = Number(row[key])
      if (val < 0) row[key] = 0 // 静默重置
    },
    handleReset() {
      this.searchFormData = {
        // destinationFullAddress:''
        // productType: '', // 品种（对应模板 productType）
        material: '', // 材质（对应模板 material）
        specification: '', // 规格（对应模板 guige）
        steelMillId: '', // 钢厂（对应模板 steelMillId）
        warehouseId: '' // 仓库（对应模板 warehouseId）
      }
      this.productTypeList = []
      this.getList()
    },
    handleSizeChangeOwn(val) {
      this.searchFormData.pageSize = val
      this.getList()
    },
    handleCurrentChangeOwn(val) {
      this.searchFormData.pageNum = val
      this.getList()
    },
    // 根据品种材质获取规格列表
    handleMaterialList(row) {
      if (!row.material) return
      const params = {
        productType: row.variety,
        material: row.material
      }
      listProductSpecificationList(params).then((res) => {
        if (res.code === 200) {
          row.specificationOptions = res.data.map((item) => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 获取品种全部数据
    remoteMethod1(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.productTypeList = []
        return
      }
      // 设置加载状态
      this.loadingProduct = true
      // 调用项目库接口查询数据
      listProductType({
        pageNum: 1,
        pageSize: 100,
        productType: query
      })
        .then((res) => {
          if (res.code === 200) {
            this.productTypeList = res.rows.map((item) => ({
              label: item,
              value: item
            }))
          } else {
            this.productTypeList = []
          }
        })
        .catch(() => {
          this.productTypeList = []
        })
        .finally(() => {
          this.loadingProduct = false
        })
    },
    // 自有库存-材质
    getMaterList() {
      listProductMaterList({
        pageNum: 1,
        pageSize: 10000
      }).then((res) => {
        if (res.code === 200) {
          this.materialList = res.rows
        } else {
          this.materialList = []
        }
      })
    },
    // 获取材质全部数据
    remoteMethod2(query) {
      // 如果查询条件为空，清空选项
      const { productType } = this.searchFormData
      // 设置加载状态
      this.loadingMaterial = true
      // 调用项目库接口查询数据
      listProductMaterList({
        pageNum: 1,
        pageSize: 100,
        material: query,
        productType
      })
        .then((res) => {
          if (res.code === 200) {
            this.materialList = res.rows
          } else {
            this.materialList = []
          }
        })
        .catch(() => {
          this.materialList = []
        })
        .finally(() => {
          this.loadingMaterial = false
        })
    },

    handleMaterialChange(value) {
      this.searchFormData.specification = '' // 清空旧值
    },

    // 获取规格全部数据
    getSpecList() {
      listProductSpec({
        pageNum: 1,
        pageSize: 10000
      }).then((res) => {
        if (res.code === 200) {
          this.guigeList = res.rows
        } else {
          this.guigeList = []
        }
      })
    },

    // 获取钢厂全部数据
    getSteelMillList() {
      listSteelMillAll({
        pageNum: 1,
        pageSize: 10000
      }).then((res) => {
        if (res.code === 200) {
          this.steelMillIdList = res.rows.map((item) => ({
            label: item.supplierName,
            value: item.id
          }))
        } else {
          this.steelMillIdList = []
        }
      })
    },
    // 获取自有库数据
    async getList() {
      const params = {
        ...this.searchFormData,
        deptId: this.queryParams.outDeptid
      }
      // 获取自有库存列表
      listBusWarehouseSnapshotSelf(params).then((res) => {
        if (res.code === 200) {
          this.ownInventory = res.rows.map((item) => {
            return {
              ...item
              // logisticsFee: logisticsFee
            }
          })
          this.total = res.total
        }
      })
    },
    // 自有库存选择变化回调
    handleOwnedSelectionChange(selection) {
      this.selectedOwnedRows = selection || []
    },
    // 将已选自有库存加入新增库存物资信息表格
    async handleAddToOrder() {
      if (!this.selectedOwnedRows || this.selectedOwnedRows.length === 0) {
        this.$message.warning('请先选择要加入的库存项')
        return
      }

      const toAdd = [] // 满足条件的项
      const failedItems = [] // 不满足条件的项

      for (const row of this.selectedOwnedRows) {
        const newRow = JSON.parse(JSON.stringify(row))
        console.log('newRow----', newRow)
        newRow.lockQuantityOn = 0 // 件数
        newRow.pieceWeightOn = 0 // 重量
        newRow.warehouseNameOn = newRow.warehouseId // 仓库
        // 为新行生成唯一ID
        // newRow.tempId = this.generateUniqueId()

        toAdd.push(newRow)
      }
      console.log('toAdd', toAdd)
      // 追加满足条件的项到"已加入订单"表格
      if (toAdd.length > 0) {
        this.addedItems = [...toAdd, ...this.addedItems]
        console.log('this.addedItems', this.addedItems)
      }

      // 清空选中
      this.$refs.ownTable && this.$refs.ownTable.clearSelection()
      this.selectedOwnedRows = []

      // 根据结果显示不同的提示信息
      if (failedItems.length === 0) {
        this.$message.success(`成功加入 ${toAdd.length} 项到订单`)
      } else {
        this.$message.warning(
          `成功加入 ${toAdd.length} 项，${failedItems.length} 项无法加入`
        )
      }
    },

    // 本方公司
    getCompanyList() {
      listOurCompanyAll().then((res) => {
        if (res.code === 200) {
          this.companyOptions = res.data
        }
      })
    },
    /** 查看明细按钮操作 */
    handleView(row) {
      // 调用API获取详细数据
      // const resTwo = await this.getPurchaseDetailEcho(row.id)

      this.currentDetail = {
        // ...res.data,
        ...row
        // item: resTwo
      }
      this.drawerVisible = true
    },
    submitForm() {
      console.log('111 :>> ')
      this.$refs.form.validate((valid) => {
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
    // getReview(id) {
    //   inventoryTransferAudit({}, id).then(res => {
    //     if (res.code === 200) {
    //       this.$message.success('已进入审批流程!')
    //       this.getList()
    //     }
    //   })
    // },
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
        pageSize: 100,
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
.container {
  padding: 10px 15px;
  background-color: #f3f3f3;
}

.form-head {
  border-radius: 10px;
  background-color: #fff;
  padding: 10px;
}
</style>
