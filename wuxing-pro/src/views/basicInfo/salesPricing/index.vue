<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div style="text-align: right;">
      <el-button
        type="text"
        :icon="showTop ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"
        @click="showTop = !showTop"
      >{{ showTop ? '收起' : '展开' }}</el-button>
    </div>
    <div v-show="showTop">
          <div class="form-head ">
            <el-form :inline="true" :model="searchForm">
              <!-- :label-width="labelWith" -->
              <el-form-item label="材质：" label-width="70px">
                <el-select v-model="searchForm.material" placeholder="请选择" filterable clearable class="form-input-mini">
                  <el-option v-for="item in optionsMaterial" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
              <el-form-item label="发货省份：" label-width="90px">
                <el-select v-model="searchForm.receiveRegion" placeholder="请选择" filterable clearable class="form-input-mini">
                  <!-- <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label" :value="item.value" /> -->
                  <el-option
                    v-for="dict in dict.type.bus_ship_province"
                    :key="dict.value"
                    :label="dict.label"
                    :value="dict.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="参考区域+钢厂：" label-width="120px">
                <el-select v-model="searchForm.referenceRegionMill" placeholder="请选择" filterable clearable class="form-input-mini">
                  <el-option
                    v-for="dict in dict.type.bus_reference_region_mill"
                    :key="dict.value"
                    :label="dict.label"
                    :value="dict.value"
                  />
                </el-select>
              </el-form-item>
              <el-select v-model="searchForm.backupDate" style="margin: 0 10px;" placeholder="请选择询价日期" filterable clearable @change="refreshAddedItemsPrices">
                <el-option v-for="item in backupDateList" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
              <el-form-item label= " " label-width="40px">
                <el-button type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
                <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
              </el-form-item>
            </el-form>
          </div>

          <!-- 操作按钮区域 -->
          <div class="form-function btn-group" v-if="!searchForm.backupDate">
            <el-button
              type="success"
              icon="el-icon-plus"
              plain
              mini
              style="margin-left: -1px;"
              @click="handleAddRule"
            >新增</el-button>
            <el-upload
              v-loading="uploadLoading"
              action="none"
              :before-upload="beforeUpload"
              :auto-upload="true"
              :show-file-list="false"
              :http-request="upLoadExcel"
              class="inline-block"
              :file-list="fileList"
              :headers="headersObj"
              accept=".xlsx,.xls"
            >
              <el-button icon="el-icon-upload" class="form-btn" type="primary" plain>
                导入
              </el-button>
            </el-upload>
            <el-button type="primary" icon="el-icon-download" class="form-btn" plain @click="handleExport">导出</el-button>
            <el-button type="warning" icon="el-icon-download" plain @click="handleImportTemplate">导入模板</el-button>
            <el-button type="danger" icon="el-icon-delete" plain @click="handleDelete('batch', '')">批量删除</el-button>
          </div>
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table
        ref="ownTable"
        border
        :data="tableData"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        :cell-style="tableCellStyle"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" align="center" fixed />
        <el-table-column prop="material" label="材质" align="center" fixed />
        <el-table-column
          prop="receiveRegion"
          label="发货省份"
          align="center"
          fixed
        >
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.receiveRegion }}</span>
            <el-select
              v-else
              v-model="scope.row.receiveRegion"
              placeholder="请选择"
              filterable
              clearable
              @change="handleChange(scope.row)"
            >
              <el-option
                v-for="dict in dict.type.bus_ship_province"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column prop="specification" label="规格" align="center" fixed />
        <el-table-column prop="dailyReferencePrice"  label="当日参考价" align="center" fixed />
        <el-table-column prop="referenceRegionMill" min-width="110" label="参考区域+钢厂" align="center">
          <!-- <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.referenceRegionMill }}</span>
            <el-select
              v-else
              v-model="scope.row.referenceRegionMill"
              placeholder="请选择"
              filterable
              clearable
              @change="handleChange(scope.row)"
            >
              <el-option
                v-for="dict in dict.type.bus_reference_region_mill"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </template> -->
          </el-table-column>
        <el-table-column prop="dailyFourEPrice" label="每日400E网价" width="110" align="center">
          <template slot-scope="scope">
            <!-- <span>{{ scope.row.dailyFourEPrice }}</span> -->
            <span v-if="!isEdit">{{ scope.row.dailyFourEPrice }}</span>
            <el-input v-else v-model="scope.row.dailyFourEPrice" placeholder="请输入" @input="handleInputLimit(scope.row, 'dailyFourEPrice')" />
          </template>
        </el-table-column>
        <el-table-column prop="basePremium" label="基础加价" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.basePremium }}</span>
            <el-input v-else v-model="scope.row.basePremium" placeholder="请输入" @input="handleInputLimit(scope.row, 'basePremium')" />
          </template>
        </el-table-column>
        <el-table-column prop="priceGap" label="极差" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.priceGap }}</span>
            <el-input v-else v-model="scope.row.priceGap" placeholder="请输入" @input="handleInputLimit(scope.row, 'priceGap')" />
          </template>
        </el-table-column>
        <el-table-column prop="freightCost" label="运费" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.freightCost }}</span>
            <el-input v-else v-model="scope.row.freightCost" placeholder="请输入" @input="handleInputLimit(scope.row, 'freightCost')" />
          </template>
        </el-table-column>

        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column prop="createTime" label="创建时间"  align="center" />
        <el-table-column prop="updateByName" label="更新人" align="center" />
        <el-table-column prop="updateTime" label="更新时间" align="center" />
        <el-table-column label="操作" width="240" fixed="right" align="center" v-if="!searchForm.backupDate">
          <!-- <el-table-column label="操作" width="300" align="center"> -->
          <template slot-scope="scope">
            <el-button
              v-if="isEdit"
              size="small"
              :loading="updateAllFlag"
              type="text"
              @click="handleSubmit"
            >保存</el-button>
            <el-button v-if="!isEdit" size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button v-if="isEdit" size="small" type="text" @click="handleCancel(scope.row)">取消</el-button>
            <el-button size="small" type="text" @click="handleHistoryPrice(scope.row)">历史价格</el-button>
            <el-button
              size="small"
              type="text"
              style="color: #f56c6c;"
              @click="handleDelete('single', scope.row)"
            >删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="text-right mt-10">
        <el-pagination
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :page-size.sync="searchForm.pageSize"
          :current-page.sync="searchForm.pageNum"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!-- 编辑/新增对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogHistoryVisible" width="70%" :before-close="handleClose">
      <el-table :data="historyData" border style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column prop="material" label="材质" align="center" />
        <el-table-column prop="receiveRegion" label="发货省份" align="center" />
        <el-table-column prop="specification" label="规格" align="center" />
        <el-table-column prop="dailyReferencePrice" align="center" label="当日参考价" />
        <el-table-column prop="referenceRegionMill" align="center" label="参考区域+钢厂" />
        <el-table-column prop="dailyFourEPrice" align="center" label="每日400E网价" />
        <el-table-column prop="basePremium" label="基础加价" align="center" />
        <el-table-column prop="freightCost" label="运费" align="center" />
        <el-table-column prop="priceGap" label="极差" align="center" />
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column prop="createTime" label="创建时间" align="center" />
        <el-table-column prop="updateByName" label="更新人" align="center" />
        <el-table-column prop="updateTime" label="更新时间" width="170" align="center" fixed="right" />
      </el-table>
      <div class="text-right mt-10">
        <el-pagination
          layout="total, sizes, prev, pager, next, jumper"
          :total="totaldetail"
          :page-size.sync="searchFormDetail.pageSize"
          :current-page.sync="searchFormDetail.pageNum"
          @size-change="handleSizeChangeTwo"
          @current-change="handleCurrentChangeTwo"
        />
      </div>
      <div slot="footer" style="text-align: center;">
        <el-button style="width:110px" @click="handleClose">返回</el-button>
      </div>
    </el-dialog>

    <!-- 新增每日销售加价对话框 -->
    <el-dialog :title="addDialogTitle" :visible.sync="addDialogVisible" width="800px" append-to-body>
      <el-form ref="addFormRef" :model="addFormData" :rules="addFormRules" label-width="120px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="材质" prop="material">
              <el-select v-model="addFormData.material" placeholder="请选择材质" style="width: 100%" filterable clearable @keyup.enter.native="submitAddForm">
                <el-option
                  v-for="dict in dict.type.bus_product_material"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发货省份" prop="receiveRegion">
              <el-select v-model="addFormData.receiveRegion" placeholder="请选择发货省份" style="width: 100%" filterable clearable @keyup.enter.native="submitAddForm">
                <el-option
                  v-for="dict in dict.type.bus_ship_province"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="规格" prop="specification">
              <el-select
                v-model="addFormData.specification"
                placeholder="请选择规格"
                style="width: 100%"
                filterable
                clearable
                @keyup.enter.native="submitAddForm"
              >
                <el-option
                  v-for="item in specificationOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="参考区域+钢厂" prop="referenceRegionMill">
              <el-select
                v-model="addFormData.referenceRegionMill"
                placeholder="请选择参考区域+钢厂"
                filterable
                clearable
                style="width: 100%"
                @change="onReferenceRegionMillChange"
                @keyup.enter.native="submitAddForm"
              >
                <el-option
                  v-for="dict in dict.type.bus_reference_region_mill"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="当日参考价" prop="dailyReferencePrice">
              <el-input
                v-model.number="addFormData.dailyReferencePrice"
                type="number"
                placeholder="当日参考价"
                :min="0"
                disabled
                @keyup.enter.native="submitAddForm"
                @focus="clearZero(addFormData, 'dailyReferencePrice')"
                @blur="fillZero(addFormData, 'dailyReferencePrice')"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="每日400E网价" prop="dailyFourEPrice">
              <el-input v-model.number="addFormData.dailyFourEPrice" type="number" placeholder="请选择每日400E网价" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="基础加价" prop="basePremium">
              <el-input
                v-model.number="addFormData.basePremium"
                type="number"
                placeholder="请输入基础加价"
                :min="0"
                @input="countTotal"
                @keyup.enter.native="submitAddForm"
                @focus="clearZero(addFormData, 'basePremium')"
                @blur="fillZero(addFormData, 'basePremium')"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="极差" prop="priceGap">
              <el-input
                v-model.number="addFormData.priceGap"
                type="number"
                placeholder="请输入极差"
                :min="0"
                @input="countTotal"
                @keyup.enter.native="submitAddForm"
                @focus="clearZero(addFormData, 'priceGap')"
                @blur="fillZero(addFormData, 'priceGap')"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="运补" prop="freightCost">
              <el-input
                v-model.number="addFormData.freightCost"
                type="number"
                placeholder="请输入运补"
                :min="0"
                @input="countTotal"
                @keyup.enter.native="submitAddForm"
                @focus="clearZero(addFormData, 'freightCost')"
                @blur="fillZero(addFormData, 'freightCost')"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button :disabled="addSubmitLoading" @click="cancelAdd">取 消</el-button>
        <el-button type="primary" :loading="addSubmitLoading" :disabled="addSubmitLoading" @click="submitAddForm" v-preventReClick>确 定</el-button>
      </div>
    </el-dialog>

    <!-- 用于Excel导出的组件，默认隐藏 -->
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="exportData"
      :fields="excelFields"
      :name="'import_result_' + new Date().getTime() + '.xlsx'"
      worksheet="导入结果"
      class="hidden"
    />
  </div>
</template>

<script>
import { getToken } from '@/utils/auth'
import { listSalesPricing, listSalesPricingArea, listBusDayPricingHistory, importBusDayPricing } from '@/api/bus/salesPricing'
import { listDayPricing, updateDayPricing, delDayPricing, addDayPricing, listBackupDateList } from '@/api/bus/dayPricing.js'
import VueJsonExcel from 'vue-json-excel'
import { listProductSpec } from '@/api/bus/product.js'
import { getDayPricingByReceiveRegion } from '@/api/bus/dayPricing.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'


export default {
  name:'SalesPricing',
  components: {
    VueJsonExcel
  },
  dicts: ['bus_ship_province', 'bus_reference_region_mill', 'bus_product_material', 'bus_ship_province'],
  mixins: [useColumnAutoWidth],
  data() {
    return {
      backupDateList: [
        { value: '', label: '日期：当天' }
      ],
      showTop: true,
      specificationOptions: [],
      currentHistoryId: null, // 1. 多存一个 id
      labelWith: '120px',
      searchForm: {
        material: null,
        receiveRegion: null,
        referenceRegionMill: null,
        backupDate: '',
        pageNum: 1,
        pageSize: 100 // 每页条数
      },
      searchFormDetail: {
        pageNum: 1,
        pageSize: 50
      },
      isEdit: false,
      totaldetail: 0,
      optionsMaterial: [],
      optionsSteelMill: [],
      tableData: [],
      updateAllFlag: false,
      dialogTitle: '历史记录',
      formData: {
        productCode: '',
        brand: '',
        material: '',
        spec: '',
        meters: '',
        steelMill: '',
        unitWeight: ''
      },
      formRules: {
        productCode: [
          { required: true, message: '请输入仓库名称', trigger: 'blur' }
        ],
        brand: [
          { required: true, message: '请输入仓库地址', trigger: 'blur' }
        ],
        material: [
          { required: true, message: '请输入仓库类型', trigger: 'blur' }
        ],
        spec: [
          { required: true, message: '请输入种类', trigger: 'blur' }
        ],
        meters: [
          { required: true, message: '请输入仓库编码', trigger: 'blur' }
        ],
        steelMill: [
          { required: true, message: '请选择联系人', trigger: 'change' }
        ],
        unitWeight: [
          { required: true, message: '请输入电话', trigger: 'blur' }
        ]
      },
      currentProduct: null,
      total: 0,
      historyData: [],
      dialogHistoryVisible: false,
      // 导入
      uploadLoading: false,
      fileList: [],
      headersObj: {
        Authorization: 'Bearer ' + getToken()
      },
      // 导出相关配置
      showExcelExport: false,
      exportData: [],
      excelFields: {
        '材质': 'material',
        '发货省份': 'receiveRegion',
        '规格': 'specification',
        '参考区域+钢厂': 'referenceRegionMill',
        '每日400E网价': 'dailyFourEPrice',
        '基础加价': 'basePremium',
        '运费': 'freightCost',
        '极差': 'priceGap',
        '导入结果': 'importMsg'
      },
      selectedRows: [],
      addDialogVisible: false,
      addSubmitLoading: false,
      addDialogTitle: '新增采购加价规则',
      addFormData: {
        material: '',
        receiveRegion: '',
        specification: '',
        referenceRegionMill: '',
        dailyReferencePrice: null,
        dailyFourEPrice: null,
        basePremium: 0,
        priceGap: 0,
        freightCost: 0
      },
      addFormRules: {
        material: [
          { required: true, message: '请选择材质', trigger: 'change' }
        ],
        receiveRegion: [
          { required: true, message: '请选择发货省份', trigger: 'change' }
        ],
        specification: [
          { required: true, message: '请选择规格', trigger: 'change' }
        ],
        referenceRegionMill: [
          { required: true, message: '请选择参考区域+钢厂', trigger: 'change' }
        ],
        dailyReferencePrice: [
          { required: true, message: '请输入当日参考价', trigger: 'blur' },
          { pattern: /^\d+(\.\d{1,2})?$/, message: '当日参考价必须为数字,限制两位小数', trigger: 'blur' }
        ],
        dailyFourEPrice: [
          { required: true, message: '该区域+钢厂无每日400E网价', trigger: 'blur' },
          { pattern: /^\d+(\.\d{1,2})?$/, message: '每日400E网价必须为数字,限制两位小数', trigger: 'blur' }
        ],
        basePremium: [
          { required: false, message: '请输入基础加价', trigger: 'blur' },
          { pattern: /^\d+(\.\d{1,2})?$/, message: '基础加价必须为数字,限制两位小数', trigger: 'blur' }
        ],
        priceGap: [
          { required: false, message: '请输入极差', trigger: 'blur' },
          { pattern: /^\d+(\.\d{1,2})?$/, message: '极差必须为数字,限制两位小数', trigger: 'blur' }
        ],
        freightCost: [
          { required: false, message: '请输入运费', trigger: 'blur' },
          { pattern: /^\d+(\.\d{1,2})?$/, message: '运费必须为数字,限制两位小数', trigger: 'blur' }
        ]
      },
      dragScrollBodyWrapper: null,
      dragScrolling: false,
      dragScrollStartX: 0,
      dragScrollStartLeft: 0,
      dragScrollMoved: false
    }
  },
  watch: {
    tableData: {
      handler() {
        this.autoFitColumns('ownTable')
      },
      deep: true
    }
  },
  computed: {
    tableGroupMap() {
      const map = {}
      let groupCount = 0
      this.tableData.forEach(row => {
        const key = `${row.material}_${row.receiveRegion}`
        if (!(key in map)) {
          map[key] = groupCount % 2
          groupCount++
        }
      })
      return map
    }
  },
  created() {
    this.getMaterialList()
    this.getArea()
    this.fetchLockDateOptions()
    this.getList()
    this.getSpecification()
  },
  mounted() {
    this.autoFitColumns('ownTable')
    window.addEventListener('scroll', this.handleScroll, true)
    this.$nextTick(() => {
      this.initHorizontalDragScroll()
    })
  },
  activated() {
    window.addEventListener('scroll', this.handleScroll, true)
    this.$nextTick(() => {
      this.initHorizontalDragScroll()
    })
  },
  deactivated() {
    window.removeEventListener('scroll', this.handleScroll, true)
    this.destroyHorizontalDragScroll()
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll, true)
    this.destroyHorizontalDragScroll()
  },
  methods: {
    initHorizontalDragScroll() {
      if (!this.$refs.ownTable || !this.$refs.ownTable.$el) return
      const bodyWrapper = this.$refs.ownTable.$el.querySelector('.el-table__body-wrapper')
      if (!bodyWrapper || this.dragScrollBodyWrapper === bodyWrapper) return
      this.destroyHorizontalDragScroll()
      this.dragScrollBodyWrapper = bodyWrapper
      bodyWrapper.addEventListener('mousedown', this.handleTableDragMouseDown)
      bodyWrapper.addEventListener('click', this.handleTableDragClick, true)
    },
    destroyHorizontalDragScroll() {
      if (this.dragScrollBodyWrapper) {
        this.dragScrollBodyWrapper.removeEventListener('mousedown', this.handleTableDragMouseDown)
        this.dragScrollBodyWrapper.removeEventListener('click', this.handleTableDragClick, true)
      }
      document.removeEventListener('mousemove', this.handleTableDragMouseMove)
      document.removeEventListener('mouseup', this.handleTableDragMouseUp)
      this.dragScrollBodyWrapper = null
      this.dragScrolling = false
      this.dragScrollMoved = false
    },
    handleTableDragMouseDown(event) {
      if (event.button !== 0 || !this.dragScrollBodyWrapper) return
      // 输入控件、按钮、链接等元素交互时不拦截
      if (event.target.closest('input, textarea, button, a, .el-input, .el-select, .el-button, .el-checkbox')) return
      this.dragScrolling = true
      this.dragScrollMoved = false
      this.dragScrollStartX = event.clientX
      this.dragScrollStartLeft = this.dragScrollBodyWrapper.scrollLeft
      this.dragScrollBodyWrapper.classList.add('drag-scroll-active')
      document.addEventListener('mousemove', this.handleTableDragMouseMove)
      document.addEventListener('mouseup', this.handleTableDragMouseUp)
    },
    handleTableDragMouseMove(event) {
      if (!this.dragScrolling || !this.dragScrollBodyWrapper) return
      const deltaX = event.clientX - this.dragScrollStartX
      if (Math.abs(deltaX) > 3) {
        this.dragScrollMoved = true
      }
      this.dragScrollBodyWrapper.scrollLeft = this.dragScrollStartLeft - deltaX
      event.preventDefault()
    },
    handleTableDragMouseUp() {
      if (!this.dragScrolling) return
      this.dragScrolling = false
      if (this.dragScrollBodyWrapper) {
        this.dragScrollBodyWrapper.classList.remove('drag-scroll-active')
      }
      document.removeEventListener('mousemove', this.handleTableDragMouseMove)
      document.removeEventListener('mouseup', this.handleTableDragMouseUp)
      window.setTimeout(() => {
        this.dragScrollMoved = false
      }, 0)
    },
    handleTableDragClick(event) {
      if (!this.dragScrollMoved) return
      event.preventDefault()
      event.stopPropagation()
    },
    handleScroll() {
      if (this.scrollTicking) return
      this.scrollTicking = true
      requestAnimationFrame(() => {
        this.updateHeaderPosition()
        this.scrollTicking = false
      })
    },
    updateHeaderPosition() {
      if (!this.$refs.ownTable) return
      const tableEl = this.$refs.ownTable.$el
      if (!tableEl) return

      const rect = tableEl.getBoundingClientRect()
      const topOffset = 85

      // 注意: Element UI 中右侧固定列的内部表头类名同样是 .el-table__fixed-header-wrapper
      const headerWrappers = tableEl.querySelectorAll(
        '.el-table__header-wrapper, .el-table__fixed > .el-table__fixed-header-wrapper, .el-table__fixed-right > .el-table__fixed-header-wrapper'
      )

      if (rect.top < topOffset && rect.bottom > topOffset) {
        let translateY = topOffset - rect.top

        const headerHeight = headerWrappers[0] ? headerWrappers[0].offsetHeight : 44
        const maxTranslate = rect.height - headerHeight
        if (translateY > maxTranslate) {
          translateY = maxTranslate
        }

        headerWrappers.forEach(h => {
          h.style.transform = `translateY(${translateY}px)`
        })
      } else {
        headerWrappers.forEach(h => {
          h.style.transform = `translateY(0)`
        })
      }
    },
    tableCellStyle({ row, column, rowIndex, columnIndex }) {
      if ([1, 2, 3].includes(columnIndex)) {
        const key = `${row.material}_${row.receiveRegion}`
        const groupIndex = this.tableGroupMap[key]
        if (groupIndex === 0) {
          return { backgroundColor: '#faecd8' } // 深黄
        } else if (groupIndex === 1) {
          return { backgroundColor: '#ffffff' } // 浅黄
        }
      }
      if (columnIndex === 4) {
        return { backgroundColor: '#ecf5ff' } // 浅蓝
      }
      if (columnIndex === 6) {
        return { backgroundColor: '#f4f4f5' } // 浅灰
      }
      return {}
    },
    // 聚焦时清掉 0
    clearZero(row, key) {
      console.log('row', row)
      console.log('key', key)
      if (Number(row[key]) === 0) row[key] = ''
    },
    // 失焦时补回 0
    fillZero(row, key) {
      if (row[key] === '' || row[key] == null) row[key] = 0

      // 2. 负数/0 拦截
      const val = Number(row[key])
      if (val < 0) {
        row[key] = 0 // 静默重置
        this.countTotal()
      }
    },
    // 取消新增
    cancelAdd() {
      if (this.addSubmitLoading) return
      this.addDialogVisible = false
    },
    submitAddForm() {
      if (this.addSubmitLoading || !this.$refs.addFormRef) return
      this.addSubmitLoading = true
      this.$refs.addFormRef.validate((valid) => {
        if (!valid) {
          this.addSubmitLoading = false
          console.log('表单验证失败')
          return false
        }
        addDayPricing(this.addFormData).then(res => {
          if (res.code === 200) {
            this.$message.success('新增成功')
            this.addDialogVisible = false
            this.getList()
            this.autoFitColumns('ownTable')
          }
        }).catch(err => {
          this.$message.error('新增失败')
          console.error(err)
        }).finally(() => {
          this.addSubmitLoading = false
        })
      })
    },
    onReferenceRegionMillChange(value) {
      if (!value) {
        this.addFormData.dailyFourEPrice = null
        return
      }
      getDayPricingByReceiveRegion(value).then(res => {
        const list = Array.isArray(res?.data) ? res.data : (Array.isArray(res?.rows) ? res.rows : [])
        const first = list[0]
        const dailyFourEPrice = first?.dailyFourEPrice
        this.addFormData.dailyFourEPrice = dailyFourEPrice === null || dailyFourEPrice === undefined || dailyFourEPrice === '' ? null : Number(dailyFourEPrice)
        this.countTotal()
      }).catch(() => {
        this.addFormData.dailyFourEPrice = null
      })
    },
    // 计算当日参考价
    countTotal() {
      const { dailyFourEPrice, priceGap, freightCost, basePremium } = this.addFormData
      const toNumberOrZero = (value) => {
        if (value === null || value === undefined || value === '') return 0
        const num = Number(value)
        return Number.isFinite(num) ? num : 0
      }
      const totalMarkup = toNumberOrZero(dailyFourEPrice) +
        toNumberOrZero(priceGap) +
        toNumberOrZero(freightCost) +
        toNumberOrZero(basePremium)
      // 保留两位小数
      this.addFormData.dailyReferencePrice = parseFloat(totalMarkup.toFixed(2))
    },
    // 新增规则按钮操作
    handleAddRule() {
      if (this.addDialogVisible) return
      this.resetAddFormData()
      this.addDialogVisible = true
      this.addDialogTitle = '新增每日销售定价'
    },
    // 重置新增表单数据
    resetAddFormData() {
      this.addFormData = {
        material: '',
        receiveRegion: '',
        specification: '',
        referenceRegionMill: '',
        dailyReferencePrice: null,
        dailyFourEPrice: null,
        basePremium: 0,
        priceGap: 0,
        freightCost: 0
      }
      this.$nextTick(() => {
        if (this.$refs.addFormRef) {
          this.$refs.addFormRef.clearValidate()
        }
      })
    },
    handleRowClick(row, column, event) {
      // 通过ref获取表格实例，切换当前行的选中状态
      this.$refs.ownTable.toggleRowSelection(row)
    },
    handleSelectionChange(selection) {
      this.selectedRows = selection
    },
    // 限制输入两位小数
    handleInputLimit(row, field) {
      if (row[field]) {
        let value = String(row[field])
        //先把非数字的都替换掉，除了数字和.
        value = value.replace(/[^\d.]/g, '')
        //保证只有出现一个.而没有多个.
        value = value.replace(/\.{2,}/g, '.')
        //必须保证第一个为数字而不是.
        value = value.replace(/^\./g, '')
        //保证.只出现一次，而不能出现两次以上
        value = value.replace('.', '$#$').replace(/\./g, '').replace('$#$', '.')
        //只能输入两个小数
        value = value.replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3')
        row[field] = value
      }
      this.applyLinkedEdit(row, field)
      this.handleChange(row)
    },
    applyLinkedEdit(sourceRow, field) {
      if (!Array.isArray(this.tableData) || this.tableData.length === 0) return

      if (field === 'dailyFourEPrice') {
        const key = sourceRow.referenceRegionMill
        if (!key) {
          this.updateRowDailyReferencePrice(sourceRow)
          return
        }

        const nextValue = sourceRow.dailyFourEPrice
        this.tableData.forEach(row => {
          if (row.referenceRegionMill === key) {
            row.dailyFourEPrice = nextValue
            this.updateRowDailyReferencePrice(row)
          }
        })
        return
      }

      if (field === 'basePremium' || field === 'freightCost') {
        const material = sourceRow.material
        const receiveRegion = sourceRow.receiveRegion
        if (!material || !receiveRegion) {
          this.updateRowDailyReferencePrice(sourceRow)
          return
        }

        const nextValue = sourceRow[field]
        this.tableData.forEach(row => {
          if (row.material === material && row.receiveRegion === receiveRegion) {
            row[field] = nextValue
            this.updateRowDailyReferencePrice(row)
          }
        })
        return
      }

      this.updateRowDailyReferencePrice(sourceRow)
    },
    updateRowDailyReferencePrice(row) {
      const toNumberOrZero = (value) => {
        if (value === null || value === undefined || value === '') return 0
        const num = Number(value)
        return Number.isFinite(num) ? num : 0
      }
      const dailyReferencePrice = toNumberOrZero(row.dailyFourEPrice) +
        toNumberOrZero(row.basePremium) +
        toNumberOrZero(row.freightCost) +
        toNumberOrZero(row.priceGap)
      row.dailyReferencePrice = Number(dailyReferencePrice.toFixed(2))
    },
    // 处理输入框变化
    handleChange(row) {
      row.needUpdate = true
    },
    // 获取材质
    getMaterialList() {
      listSalesPricing().then(res => {
        if (res.code === 200) {
          this.optionsMaterial = res.data.map(item => ({
            value: item,
            label: item
          }))
        }
      })
    },
    // 查询产品规格
    getSpecification() {
      listProductSpec().then(res => {
        console.log('规格', res)
        if (res.code === 200) {
          this.specificationOptions = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 获取收货区域
    getArea() {
      // listSalesPricingArea().then(res => {
      //   if (res.code === 200) {
      //     this.optionsSteelMill = res.data.map((item, index) => ({
      //       label: item,
      //       value: item
      //     }))
      //   }
      // })
    },
    // 搜索功能
    getList() {
      listDayPricing(this.searchForm).then(res => {
        if (res.code === 200) {
          this.tableData = res.rows
          this.total = res.total
        }
      })
    },
    fetchLockDateOptions() {
      listBackupDateList().then(res => {
        const list = Array.isArray(res.data) ? res.data : (Array.isArray(res.rows) ? res.rows : [])
        const extra = list.map(d => ({ value: d, label: d }))
        this.backupDateList = [{ value: '', label: '询价日期：当天' }, ...extra]
        if (this.searchForm.backupDate === undefined || this.searchForm.backupDate === null) {
          this.searchForm.backupDate = ''
        }
      })
    },
    refreshAddedItemsPrices() {
      this.searchForm.pageNum = 1
      this.getList()
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        material: null,
        receiveRegion: null,
        referenceRegionMill: null,
        backupDate: '',
        pageNum: 1,
        pageSize: 100 // 每页条数
      }
      this.getList()
    },
    beforeUpload(file) {
      const that = this
      this.$nextTick(function() {
        that.uploadLoading = true
      })

      if (file.size >= 10971520) {
        this.$message.warning('文件大小不超过10M')
        this.$nextTick(function() {
          that.uploadLoading = false
        })
        return false
      }
      const typeList = ['xls', 'xlsx']

      if (!typeList.includes(file.name.split('.').pop())) {
        this.$message.warning('请检查上传的文件格式')
        this.$nextTick(function() {
          that.uploadLoading = false
        })
        return false
      }
    },
    upLoadExcel(file) {
      const that = this
      const formData = new FormData()
      formData.append('file', file.file)
      if (file.file) {
        const uploadPromise = importBusDayPricing(formData)
        const timeoutPromise = new Promise(
          (_, reject) => setTimeout(() => reject(new Error('请求超时')), 180000) // 180000 毫秒 = 3 分钟
        )
        Promise.race([uploadPromise, timeoutPromise])
          .then((res) => {
            if (res !== undefined) {
              this.getMaterialList()
              this.getList()
              if (res.data && Array.isArray(res.data)) {
                this.$message.error(res.msg || '导入数据失败')
                this.exportData = res.data
                this.showExcelExport = true
                this.$nextTick(() => {
                  if (this.$refs.excelExport) {
                    this.$refs.excelExport.$el.click()
                  }
                  setTimeout(() => {
                    this.showExcelExport = false
                    this.exportData = []
                  }, 1000)
                })
              } else {
                this.$message.success('导入数据成功！')
                this.getList()
              }

              that.$nextTick(function() {
                that.uploadLoading = false
              })
            }
          })
          .catch((error) => {
            that.$nextTick(function() {
              that.uploadLoading = false
            })
            if (error.message === '请求超时') {
              this.$message.error('导入数据超时，请稍后重试。')
            } else {
              this.$message.error('导入失败')
            }
          })
      } else {
        this.$message.error('导入失败')
      }
    },
    // 编辑模板
    handleEdit(row) {
      this.isEdit = true
    },
    handleCancel(row) {
      this.getList()
      this.isEdit = false
    },
    async handleSubmit() {
      this.updateAllFlag = true
      for (const index of this.tableData) {
        if (index.needUpdate) {
          const params = {
            ...index,
            dailyFourEPrice: index.dailyFourEPrice ? Number(index.dailyFourEPrice) : 0,
            basePremium: index.basePremium ? Number(index.basePremium) : 0,
            freightCost: index.freightCost ? Number(index.freightCost) : 0,
            priceGap: Number(index.priceGap) || 0
          }
          try {
            const res = await updateDayPricing(params)
            if (res.code === 200) {
              this.$message.success('更新成功')
            }
          } catch (e) {
            this.$message.error('更新失败')
          }
        }
      }
      this.updateAllFlag = false
      this.isEdit = false
      this.getList()
    },
    // 历史价格
    handleHistoryPrice(row) {
      this.currentHistoryId = row.id
      this.loadHistory()
    },
    loadHistory() {
      const params = {
        dayPricingId: this.currentHistoryId,
        ...this.searchFormDetail
      }
      listBusDayPricingHistory(params).then(res => {
        if (res.code === 200) {
          this.historyData = res.rows.map(item => JSON.parse(item.oldData))
          console.log('this.historyData :>> ', this.historyData)
          this.totaldetail = res.total
          this.dialogHistoryVisible = true
        }
      })
    },
    // 删除产品
    handleDelete(type, row) {
      if (type === 'batch') {
        if (this.selectedRows.length === 0) {
          this.$message.warning('请选择要删除的行数据！')
          return
        }
        this.$confirm('确定要删除所选中的产品吗？', '删除', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          const ids = this.selectedRows.map(item => item.id)
          delDayPricing(ids).then(res => {
            if (res.code === 200) {
              this.$message.success('删除成功')
              this.getList()
            }
          })
        }).catch(() => {
          this.$message.info('已取消删除')
        })
      } else if (type === 'single') {
        this.$confirm('确定要删除该条数据吗？', '删除', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          delDayPricing([row.id]).then(res => {
            if (res.code === 200) {
              this.$message.success('删除成功')
              this.getList()
            }
          })
        }).catch(() => {
          this.$message.info('已取消删除')
        })
      }
    },
    // 导出
    handleExport() {
      this.download('bus/dayPricing/export', {
        ...this.searchForm
      }, `每日销售定价_${new Date().getTime()}.xlsx`)
    },
    handleImportTemplate() {
      this.download('bus/dayPricing/importTemplate', {
      }, `每日销售定价导入模板_${new Date().getTime()}.xlsx`)
    },
    handleClose() {
      this.dialogHistoryVisible = false
    },
    handleUpload() {
      this.$message.info('上传功能待实现')
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = val
      this.getList()
    },
    handleSizeChangeTwo(val) {
      this.searchFormDetail.pageSize = val
      this.loadHistory()
    },
    handleCurrentChangeTwo(val) {
      this.searchFormDetail.pageNum = val
      this.loadHistory()
    },
    getStockSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (column.label === '规格' || column.label === '更新人') {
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

<style scoped>
.btn-group {
  display: flex;
}

.form-input-all {
  width: 565px;
}

.product-info-container {
  padding: 20px;
  background-color: #fff;
}

.search-section {
  padding: 25px 15px 0 15px;
  margin-bottom: 20px;
  border-radius: 10px;
  background-color: #f8f8f9;
}

.el-button {
  margin-right: 10px;
}

.upload-button {
  width: 100px;
}

.hidden {
  display: none;
}

.form-table .el-input__inner {
  height: 28px;
  line-height: 28px;
}

.form-table .el-input__icon {
  line-height: 28px;
}

/* 使表格内输入框/下拉框背景透明，以便单元格底色显示 */
.form-table .el-table__row td .el-input__inner,
.form-table .el-table__row td .el-select .el-input__inner {
  background-color: transparent !important;
}

/* 确保使用 JS 平移时表头不透明，遮挡底下的滚动数据 */
::v-deep .el-table th.el-table__cell,
::v-deep .el-table__header-wrapper th,
::v-deep .el-table__fixed-header-wrapper th,
::v-deep .el-table__fixed-right-header-wrapper th {
  background-color: #f5f7fa !important;
}

/* 彻底解决核心表头错层问题 */
::v-deep .el-table__header-wrapper {
  position: relative;
  z-index: 1 !important; /* 基础层 */
}

::v-deep .el-table__fixed,
::v-deep .el-table__fixed-right {
  z-index: 3 !important; /* 盖章主表头，但不至于高过网页顶部的全局导航栏 */
}

::v-deep .el-table__fixed .el-table__fixed-header-wrapper,
::v-deep .el-table__fixed-right .el-table__fixed-header-wrapper {
  position: relative;
  z-index: 4 !important; /* 确保自身内容永远盖住自身的滚动数据行 */
}

/* 支持左键按住拖拽横向滚动 */
::v-deep .el-table__body-wrapper {
  cursor: grab;
}

::v-deep .el-table__body-wrapper.drag-scroll-active {
  cursor: grabbing;
  user-select: none;
}

</style>
