<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form
        :inline="true"
        :model="searchForm"
        :label-width="labelWidth"
        class="demo-form-inline"
      >
        <el-form-item label="客户名称" prop="customerId">
          <el-select
            v-model="searchForm.customerId"
            placeholder="请选择"
            filterable
            clearable
            class="form-input"
          >
            <el-option
              v-for="item in customerOptions"
              :key="item.id"
              :label="item.customerName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="材质："> 
          <el-select v-model="searchForm.material" placeholder="请选择" filterable clearable class="form-input">
            <el-option v-for="dict in dict.type.bus_product_material" :key="dict.value" :label="dict.label"
              :value="dict.value" />
          </el-select> 
        </el-form-item>
        <el-form-item label="收货地址：">
          <el-input
            v-model="searchForm.deliveryAddress"
            class="form-input"
            placeholder="请输入"
            @keyup.enter.native="getList"
          />
        </el-form-item>
        <el-form-item label="仓库：">
          <el-select
            v-model="searchForm.warehouseId"
            filterable
            clearable
            placeholder="请选择"
            class="form-input"
          >
            <el-option
              v-for="item in optionsWarehouse"
              :key="item.warehouseName"
              :label="item.warehouseName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button
            type="primary"
            icon="el-icon-search"
            @click="getList"
          >搜索</el-button>
        </el-form-item>
        <el-form-item>
          <el-button
            icon="el-icon-refresh"
            @click="handleReset"
          >重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 操作按钮区域 -->
    <div class="form-function" style="display: flex">
      <el-button
        type="primary"
        icon="el-icon-plus"
        plain
        mini
        class="form-btn"
        @click="handleAdd('add', '')"
      >新增</el-button>
      <el-button
        type="primary"
        class="form-btn"
        mini
        plain
        icon="el-icon-download"
        style="margin-right: 18px"
        @click="handleExport"
      >导出</el-button>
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
        <el-button
          type="primary"
          class="form-btn"
          mini
          plain
          icon="el-icon-upload"
        >
          导入
        </el-button>
      </el-upload>
      <el-button
        type="warning"
        icon="el-icon-download"
        plain
        mini
        @click="handleImportTemplate"
      >导入模板</el-button>
      <el-button
        type="danger"
        plain
        icon="el-icon-delete"
        mini
        :disabled="multiple"
        @click="handleDelete"
      >批量删除</el-button>
        
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table
        :data="tableData" 
        style="width: 100%"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        @selection-change="handleSelectionChange"
      >
      <el-table-column type="selection" width="55" align="center" />
        <!-- <el-table-column v-if="false" prop="customerCode" label="客户编码" align="center" fixed/> -->
        <el-table-column
          prop="customerName"
          label="客户"
          align="center"
          :show-overflow-tooltip="true"
          width="120"
          fixed
        />
        <el-table-column
          prop="material"
          label="材质"
          align="center"
          width="90"
          :show-overflow-tooltip="true"
          fixed
        />
        <el-table-column
          prop="warehouse"
          label="仓库"
          align="center"
          width="100"
          :show-overflow-tooltip="true"
          fixed
        />
        <el-table-column
          prop="deliveryAddress"
          label="收货区域"
          align="center"
          fixed
          width="120"
          :show-overflow-tooltip="true"
        >
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.deliveryAddress }}</span>
            <el-select
              v-else
              v-model="scope.row.deliveryAddress"
              placeholder="请选择"
              filterable
              clearable
              @change="handleChange(scope.row)"
            >
              <el-option
                v-for="dict in dict.type.bus_receive_region"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column
          prop="totalMarkup"
          label="销售加价总和"
          align="center"
          fixed
          width="100"
          :show-overflow-tooltip="true"
        />
        <el-table-column
          prop="referenceRegionMill"
          label="参考区域+钢厂"
          align="center"
          width="170"
          :show-overflow-tooltip="true"
        >
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.referenceRegionMill }}</span>
            <el-select
              v-else
              v-model="scope.row.referenceRegionMill"
              placeholder="请选择参考区域+钢厂"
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
          </template>
        </el-table-column>
        <el-table-column
          prop="dailyFourEPrice"
          label="每日400E网价"
          align="center"
          width="140"
          :show-overflow-tooltip="true"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.dailyFourEPrice }}</span>
            <!-- <span v-if="!isEdit">{{ scope.row.dailyFourEPrice }}</span> -->
            <!-- <el-input v-else v-model="scope.row.dailyFourEPrice" placeholder="请输入" /> -->
          </template>
        </el-table-column>
        <el-table-column
          prop="salesMarkupAmount"
          label="销售加价"
          align="center"
          width="120"
          :show-overflow-tooltip="true"
        >
          <template slot-scope="scope">
            <!-- <span>{{ scope.row.salesMarkupAmount }}</span> -->
            <span v-if="!isEdit">{{ scope.row.salesMarkupAmount }}</span>
            <el-input
              v-else
              v-model="scope.row.salesMarkupAmount"
              placeholder="请输入"
              @input="handleInputLimit(scope.row, 'salesMarkupAmount')"
            />
          </template>
        </el-table-column>
        <el-table-column
          prop="salesShippingFee"
          label="销售发货运费"
          align="center"
          width="120"
          :show-overflow-tooltip="true"
        >
          <template slot-scope="scope">
            <!-- <span>{{ scope.row.salesShippingFee }}</span> -->
            <span v-if="!isEdit">{{ scope.row.salesShippingFee }}</span>
            <el-input
              v-else
              v-model="scope.row.salesShippingFee"
              placeholder="请输入"
              @input="handleInputLimit(scope.row, 'salesShippingFee')"
            />
          </template>
        </el-table-column>
        <el-table-column
          prop="warehouse"
          label="仓库"
          align="center"
          width="140"
          :show-overflow-tooltip="true"
        />
        <el-table-column
          prop="steelMillName"
          label="钢厂"
          align="center"
          width="140"
          :show-overflow-tooltip="true"
        >
          <!-- <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.steelMillName }}</span>
            <el-select v-else v-model="scope.row.steelMillId" filterable clearable placeholder="请选择钢厂" size="small">
              <el-option v-for="item in optionsSteelMill" :key="item.id" :label="item.supplierName" :value="item.id" />
            </el-select>
          </template> -->
        </el-table-column>
        <el-table-column
          prop="isOneTicket"
          label="是否一票制"
          align="center"
          width="120"
          :show-overflow-tooltip="true"
        >
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.isOneTicket === 1 ? '是' : '否' }}</span>
            <!-- 是否一票制（0-否 1-是） -->
            <el-select
              v-else
              v-model="scope.row.isOneTicket"
              placeholder="请选择"
              style="width: 100%"
              @change="handleChange(scope.row)"
            >
              <el-option label="否" :value="0" />
              <el-option label="是" :value="1" />
            </el-select>
          </template>

        </el-table-column>
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column
          prop="createTime"
          label="创建时间"
          align="center"
          width="170"
        />
        <el-table-column label="操作" width="150" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button
              v-if="!isEdit"
              size="small"
              type="text"
              @click="handleEdit(scope.row)"
            >编辑</el-button>
            <el-button
              v-if="isEdit"
              size="small"
              :loading="updateAllFlag"
              type="text"
              @click="handleSubmit"
            >保存</el-button>
            <el-button
              v-if="isEdit"
              size="small"
              type="text"
              @click="handleCancel(scope.row)"
            >取消</el-button>
            <el-button
              size="small"
              style="color: #f56c6c"
              type="text"
              @click="handleDelete(scope.row)"
            >删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="searchForm.pageNum"
        :limit.sync="searchForm.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList"
      />
      <!-- <div class="pagination-wrapper">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :page-size="pageSize"
          :current-page="currentPage"
          :page-sizes="[5, 10, 20, 50]"
          style="margin-top: 20px; text-align: right;"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div> -->
    </div>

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

    <!-- 新增销售加价对话框 -->
    <el-dialog
      :title="addDialogTitle"
      :visible.sync="addDialogVisible"
      width="800px"
      append-to-body
    >
      <el-form
        ref="addFormRef"
        :model="addFormData"
        :rules="addFormRules"
        label-width="120px"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item label="客户" prop="customerId">
              <el-select
                v-model="addFormData.customerId"
                placeholder="请选择客户"
                style="width: 100%"
                filterable
                clearable
              >
                <el-option
                  v-for="item in customerOptions"
                  :key="item.id"
                  :label="item.customerName"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="材质" prop="material">
              <el-select
                v-model="addFormData.material"
                placeholder="请选择材质"
                style="width: 100%"
                filterable
                clearable
              >
                <el-option v-for="dict in dict.type.bus_product_material" :key="dict.value" :label="dict.label"
                  :value="dict.value" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="收货区域" prop="deliveryAddress">
              <el-select
                v-model="addFormData.deliveryAddress"
                placeholder="请选择收货区域"
                style="width: 100%"
                filterable
                clearable
              >
                <el-option
                  v-for="dict in dict.type.bus_receive_region"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="参考区域+钢厂" prop="referenceRegionMill">
              <el-select
                v-model="addFormData.referenceRegionMill"
                placeholder="请选择"
                filterable
                clearable
                style="width: 100%"
                @change="onReferenceRegionMillChange"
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
            <el-form-item label="销售加价总和" prop="totalMarkup">
              <el-input
                v-model.number="addFormData.totalMarkup"
                type="number"
                placeholder="请输入销售加价总和"
                :min="0"
                disabled
                @focus="clearZero(addFormData, 'totalMarkup')"
                @blur="fillZero(addFormData, 'totalMarkup')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="每日400E网价" prop="dailyFourEPrice">
              <el-input
                v-model.number="addFormData.dailyFourEPrice"
                type="number"
                disabled
                :min="0"
                placeholder="请输入每日400E网价"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="销售加价" prop="salesMarkupAmount">
              <el-input
                v-model.number="addFormData.salesMarkupAmount"
                type="number"
                placeholder="请输入销售加价"
                :min="0"
                @input="countTotal"
                @focus="clearZero(addFormData, 'salesMarkupAmount')"
                @blur="fillZero(addFormData, 'salesMarkupAmount')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="销售发货运费" prop="salesShippingFee">
              <el-input
                v-model.number="addFormData.salesShippingFee"
                type="number"
                placeholder="请输入销售发货运费"
                :min="0"
                @input="countTotal"
                @focus="clearZero(addFormData, 'salesShippingFee')"
                @blur="fillZero(addFormData, 'salesShippingFee')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="仓库" prop="warehouseId">
              <el-select
                v-model="addFormData.warehouseId"
                placeholder="请选择仓库"
                style="width: 100%"
                filterable
                clearable
              >
                <el-option
                  v-for="item in optionsWarehouse"
                  :key="item.id"
                  :label="item.warehouseName"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="钢厂" prop="steelMillId">
              <el-select
                v-model="addFormData.steelMillId"
                placeholder="请选择钢厂"
                style="width: 100%"
                filterable
                clearable
              >
                <el-option
                  v-for="item in optionsSteelMill"
                  :key="item.id"
                  :label="item.supplierName"
                  :value="item.supplierName"
                />
                <!-- <el-option
                  v-for="item in optionsSteelMill"
                  :key="item.id"
                  :label="item.supplierName"
                  :value="item.id"
                /> -->
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="是否一票制" prop="isOneTicket">
              <el-select
                v-model="addFormData.isOneTicket"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option label="否" :value="0" />
                <el-option label="是" :value="1" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="cancelAdd">取 消</el-button>
        <el-button type="primary" @click="submitAddForm">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  listSalesMarkup,
  updateSalesMarkup,
  delSalesMarkup,
  addSalesMarkup,
  importSalesMarkup
} from '@/api/bus/salesMarkup.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { listCustomerAll } from '@/api/bus/index.js'
import { getToken } from '@/utils/auth'
import { listSalesPricing } from '@/api/bus/salesPricing'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import VueJsonExcel from 'vue-json-excel'
import { getDayPricingByReceiveRegion } from '@/api/bus/dayPricing.js'

export default {
  name: 'PriceIncrease',
  components: {
    VueJsonExcel
  },
  dicts: ['bus_receive_region', 'bus_reference_region_mill', 'bus_product_material'],
  data() {
    const validateDecimal = (rule, value, callback) => {
      if (!value && value !== 0) {
        return callback()
      }
      const str = String(value)
      if (/^\d+(\.\d{1,2})?$/.test(str)) {
        callback()
      } else {
        callback(new Error('最多保留两位小数'))
      }
    }
    return {
      labelWidth: '120px',
      steelMillOptions: [],
      searchForm: {
        pageNum: 1,
        pageSize: 100,
        customerId: '',
        material: '',
        deliveryAddress: '',
        steelMillId: ''
      },
      optionsCompany: [
        { value: '1', label: '中铁快运' },
        { value: '2', label: '中铁物流' },
        { value: '3', label: '中铁货运' }
      ],
      optionsSteelMill: [],
      optionsWarehouse: [],
      optionsDestination: [
        { value: '1', label: '无锡' },
        { value: '2', label: '江阴' }
      ],
      optionsType: [
        { value: 1, label: '通用' },
        { value: 2, label: '专属' }
      ],
      productData: [
        {
          customerCode: 1,
          customerName: '瑞欣公司',
          material: 'Q235B',
          deliveryAddress: 'A区168号',
          referenceRegionMill: '宝武集团',
          salesMarkupAmount: 150.0,
          dailyFourEPrice: 3850.0,
          salesShippingFee: 45.0,
          steelMillName: '3号库'
        }
      ],
      updateAllFlag: false,
      isEdit: false,
      dialogVisible: false,
      dialogTitle: '新增客户',
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      optionsInterest: [
        { value: '3', label: '按年' },
        { value: '6', label: '按月' },
        { value: '9', label: '按日（利率）' },
        { value: '10', label: '按日（单价）' }
      ],
      formRules: {
        productCode: [
          { required: true, message: '请输入仓库名称', trigger: 'blur' }
        ],
        brand: [{ required: true, message: '请输入仓库地址', trigger: 'blur' }],
        material: [
          { required: true, message: '请输入仓库类型', trigger: 'blur' }
        ],
        spec: [{ required: true, message: '请输入种类', trigger: 'blur' }],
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
      customerOptions: [],
      currentProduct: null,
      currentPage: 1,
      pageSize: 100,
      total: 0,
      tableData: [
        {
          shippingAddress: '北金所',
          projectId: 1,
          projectName: '项目1',
          shippingRequirements: '发货要求1'
        }
      ],
      // 导入
      uploadLoading: false,
      fileList: [],
      materialList: [],
      headersObj: {
        Authorization: 'Bearer ' + getToken()
      },
      // 导出相关配
      showExcelExport: false,
      exportData: [],
      excelFields: {
        客户名称: 'customerName',
        材质: 'material',
        收货区域: 'deliveryAddress',
        销售加价: 'salesMarkupAmount',
        是否一票制: 'isOneTicketStr',
        仓库: 'warehouse',
        钢厂: 'steelMillName',
        导入结果: 'importMsg'
      },
      addDialogVisible: false,
      addDialogTitle: '新增销售加价',
      addFormData: {
        customerId: null,
        material: '',
        deliveryAddress: '',
        referenceRegionMill: '',
        totalMarkup: null,
        dailyFourEPrice: null,
        salesMarkupAmount: null,
        salesShippingFee: null,
        warehouseId: null,
        steelMillId: null,
        isOneTicket: 0
      },
      addFormRules: {
        customerId: [
          { required: true, message: '请选择客户', trigger: 'change' }
        ],
        material: [
          { required: true, message: '请选择材质', trigger: 'change' }
        ],
        deliveryAddress: [
          { required: true, message: '请选择收货区域', trigger: 'change' }
        ],
        referenceRegionMill: [
          { required: true, message: '请选择参考区域+钢厂', trigger: 'change' }
        ],
        totalMarkup: [
          { required: true, message: '请输入销售加价总和', trigger: 'blur' },
          { validator: validateDecimal, trigger: 'blur' }
        ],
        dailyFourEPrice: [
          { required: true, message: '该区域+钢厂无每日400E网价', trigger: 'blur' },
          { validator: validateDecimal, trigger: 'blur' }
        ],
        // 价格限制两位小数
        salesMarkupAmount: [
          { required: true, message: '请输入销售加价', trigger: 'blur' },
          { validator: validateDecimal, trigger: 'blur' }
        ],
        salesShippingFee: [
          { required: true, message: '请输入销售发货运费', trigger: 'blur' },
          { validator: validateDecimal, trigger: 'blur' }
        ],
        warehouseId: [
          { required: true, message: '请选择仓库', trigger: 'change' }
        ],
        // steelMillId: [
        //   { required: true, message: '请选择钢厂', trigger: 'change' }
        // ],
        isOneTicket: [
          { required: true, message: '请选择是否一票制', trigger: 'change' }
        ]
      }
    }
  },

  created() {
    this.getList()
    this.getSteel()
    this.getCustomer()
    // this.getlistProductMaterial()
    this.getWarehouse()
  },
  methods: {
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
      const { dailyFourEPrice, salesMarkupAmount, salesShippingFee } = this.addFormData
      const toNumberOrZero = (value) => {
        if (value === null || value === undefined || value === '') return 0
        const num = Number(value)
        return Number.isFinite(num) ? num : 0
      }
      const totalMarkup = toNumberOrZero(dailyFourEPrice) +
        toNumberOrZero(salesMarkupAmount) +
        toNumberOrZero(salesShippingFee)
      this.addFormData.totalMarkup = totalMarkup
    },
    // // 获取产品材质
    // getlistProductMaterial() {
    //   listSalesPricing('').then((res) => {
    //     if (res.code === 200) {
    //       this.materialList = res.data.map((item) => ({
    //         label: item,
    //         value: item
    //       }))
    //     }
    //   })
    // },
    getWarehouse() {
      listWarehouseAll({ warehouseType: 1, categoryType: 1 }).then((res) => {
        if (res.code === 200 && res.rows.length > 0) {
          console.log('仓库 :>> ', res.rows)
          this.optionsWarehouse = res.rows
        }
      })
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
        const uploadPromise = importSalesMarkup(formData)
        const timeoutPromise = new Promise(
          (_, reject) => setTimeout(() => reject(new Error('请求超时')), 180000) // 180000 毫秒 = 3 分钟
        )
        Promise.race([uploadPromise, timeoutPromise])
          .then((res) => {
            if (res !== undefined) {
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
    // 获取客户信息
    getCustomer() {
      // 这里可以添加搜索逻辑
      listCustomerAll().then((res) => {
        if (res.code === 200) {
          this.customerOptions = res.rows
        }
      })
    },
    // 获取钢厂全部数据
    getSteel() {
      listSteelMill().then((res) => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsSteelMill = res.rows
        }
      })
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
      this.handleChange(row)
    },
    // 处理输入框变化
    handleChange(row) {
      row.needUpdate = true
    },
    async handleSubmit() {
      this.updateAllFlag = true
      for (const item of this.tableData) {
        if (item.needUpdate) {
          const params = {
            id: item.id,
            customerCode: item.customerCode,
            customerName: item.customerName,
            material: item.material,
            deliveryAddress: item.deliveryAddress,
            referenceRegionMill: item.referenceRegionMill,
            salesMarkupAmount: item.salesMarkupAmount
              ? Number(item.salesMarkupAmount)
              : null,
            dailyFourEPrice: item.dailyFourEPrice
              ? Number(item.dailyFourEPrice)
              : null,
            salesShippingFee: item.salesShippingFee
              ? Number(item.salesShippingFee)
              : null,
            isOneTicket:item.isOneTicket,
            steelMillId: item.steelMillId,
            warehouseId: item.warehouseId,
            customerId: item.customerId
          }
          console.info(params,'params')
          try {
            const res = await updateSalesMarkup(params)
            if (res.code === 200) {
              this.$message.success('更新成功')
            }
          } catch (e) {
            this.updateAllFlag = false
            this.$message.error(e.message || '更新失败')
          }
        }
      }
      this.updateAllFlag = false
      this.isEdit = false
      this.getList()
    },
    handleCancel(row) {
      this.getList()
      this.isEdit = false
    },
    // 搜索功能
    getList() {
      console.log('this.searchForm', this.searchForm)
      // 这里可以添加搜索逻辑
      listSalesMarkup(this.searchForm).then((res) => {
        console.log('res :>> ', res)
        if (res.code === 200) {
          this.tableData = res.rows
          this.total = res.total
        }
      })
    },
        // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    // 重置搜索
    handleReset() {
      this.searchForm = {
        customerId: '',
        material: '',
        deliveryAddress: '',
        pageNum: 1,
        pageSize: 100
      }
      this.getList()
    },

    handleCheck(row) {
      this.$message.info('查看功能待实现')
    },
    // 新增销售加价
    handleAdd() {
      this.addDialogVisible = true
      this.resetAddForm()
    },
    // 重置新增表单
    resetAddForm() {
      this.addFormData = {
        customerId: null,
        material: '',
        deliveryAddress: '',
        referenceRegionMill: '',
        totalMarkup: null,
        dailyFourEPrice: null,
        salesMarkupAmount: 0,
        salesShippingFee: 0,
        warehouseId: null,
        steelMillId: null,
        isOneTicket: 0
      }
      this.$nextTick(() => {
        if (this.$refs.addFormRef) {
          this.$refs.addFormRef.clearValidate()
        }
      })
    },
    // 取消新增
    cancelAdd() {
      this.addDialogVisible = false
      this.resetAddForm()
    },
    // 提交新增表单
    submitAddForm() {
      this.$refs.addFormRef.validate((valid) => {
        if (valid) {
          const param = {
            ...this.addFormData,
            steelMillName: this.addFormData.steelMillId || ''
          }
          // 取消下面代码的注释，当后端API准备好时使用
          addSalesMarkup(param).then(res => {
            if (res.code === 200) {
              this.$message.success('新增成功')
              this.addDialogVisible = false
              this.getList()
            } else {
              this.$message.error(res.msg || '新增失败')
            }
          }).catch(err => {
            this.$message.error('新增失败')
            console.error(err)
          })
        } else {
          console.log('表单验证失败')
          return false
        }
      })
    },
    // 编辑客户
    handleEdit(row) {
      this.isEdit = true
    },

    handlePreview(row) {
      this.$message.info('预览功能待实现')
    },
    handleDownload(row) {
      this.$message.info('下载模板功能待实现')
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    // 删除
    handleDelete(row) {
      const ids = row.id || this.ids
      this.$confirm('是否确认删除所选数据项？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        return delSalesMarkup(ids)
      }).then(() => {
        this.getList()
        this.$message.success('删除成功')
      }).catch(() => {})
    },
    // 导出
    handleExport() {
      this.download(
        'bus/salesMarkup/export',
        {
          ...this.searchForm
        },
        `销售加价_${new Date().getTime()}.xlsx`
      )
    },
    handleImportTemplate() {
      this.download(
        'bus/salesMarkup/importTemplate',
        {},
        `销售加价导入模板_${new Date().getTime()}.xlsx`
      )
    },
    // 导入功能
    handleImport() {
      this.$message.info('导入功能待实现')
    },
    // 关闭对话框
    handleClose() {
      this.dialogVisible = false
      this.$refs.formRef && this.$refs.formRef.resetFields()
    },
    handleUpload() {
      this.$message.info('上传功能待实现')
    },
    // 提交表单
    submitForm() {
      this.$refs.formRef.validate((valid) => {
        if (valid) {
          if (this.currentProduct) {
            // // 编辑模式
            // params.id = this.currentProduct.id
            // // 编辑模式
            // updateLogisticsFreightRule(params).then(res => {
            //   if (res.code === 200) {
            //     this.$message.success('编辑成功')
            //     this.getList()
            //   }
            // })
          } else {
            // 新增模式
            this.productData.push({ ...this.formData })
            this.$message.success('新增成功')
          }
          this.dialogVisible = false
        } else {
          console.log('表单验证失败')
          return false
        }
      })
    },

    handleCurrentChange(page) {
      this.currentPage = page
    },
    handleSizeChange(size) {
      this.pageSize = size
      this.currentPage = 1
    },
  }
}
</script>

<style scoped>
.form-input {
  width: 220px;
}

.form-input-full {
  width: 96%;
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

.action-section {
  margin: 20px 0;
  padding: 20px;
  background-color: #f8f8f9;
  border-radius: 10px;
}

.el-button {
  margin-right: 10px;
}

.upload-button {
  width: 100px;
}

.form-font {
  font-weight: bold;
  color: #000;
  margin-bottom: 10px;
}

::v-deep .el-table .cell{
  position: static;
}
</style>
