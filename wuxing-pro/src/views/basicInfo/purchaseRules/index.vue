<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWidth" class="demo-form-inline">
        <el-form-item label="供应商" prop="steelMillId">
          <el-select v-model="searchForm.steelMillId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="仓库：">
          <el-select v-model="searchForm.warehouse" placeholder="请选择" filterable clearable>
            <el-option v-for="item in optionsWarehouse" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item> -->
        <el-form-item label="材质：">
          <el-select v-model="searchForm.material" placeholder="请选择" class="form-input" filterable clearable>
            <el-option
              v-for="dict in dict.type.bus_product_material"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="规格" prop="specification" filterable clearable>
          <el-select v-model="searchForm.specification" placeholder="请选择规格" class="form-input">
            <el-option v-for="item in specificationOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function" style="display: flex;">
      <el-button
        type="success"
        icon="el-icon-plus"
        plain
        mini
        style="margin-left: -1px;"
        @click="handleAddRule"
      >新增</el-button>
      <el-button type="primary" icon="el-icon-download" mini plain class="form-btn" @click="handleExport">导出</el-button>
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
        <el-button type="primary" class="form-btn" mini plain icon="el-icon-upload">
          导入
        </el-button>
      </el-upload>
      <el-button type="warning" icon="el-icon-download" plain mini @click="handleImportTemplate">导入模板</el-button>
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
      <el-table ref="mainTable" :data="tableData" border :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600" @selection-change="handleSelectionChange">
        <el-table-column type="selection" align="center" />
        <el-table-column prop="steelMillName" label="供应商" align="center" fixed />
        <el-table-column prop="material" label="材质" align="center"   fixed />
        <el-table-column prop="specification" label="规格" align="center" fixed />
        <el-table-column prop="totalMarkup" label="采购参考价" align="center" fixed>
          <template slot-scope="scope">
            <span>{{ scope.row.totalMarkup }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="referenceRegionMill" label="区域+钢厂" align="center"  >
          <template slot-scope="scope">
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
          </template>
        </el-table-column>
        <el-table-column prop="dailyFourEPrice" label="每日400E网价" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.dailyFourEPrice }}</span>
            <!-- <span v-if="!isEdit">{{ scope.row.dailyFourEPrice }}</span>
            <el-input v-else v-model="scope.row.dailyFourEPrice" placeholder="请输入" /> -->
          </template>
        </el-table-column>
        <el-table-column prop="purchaseMarkupAmount" label="采购加价" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.purchaseMarkupAmount }}</span>
            <el-input
              v-else
              v-model="scope.row.purchaseMarkupAmount"
              placeholder="请输入"
              @input="handleInputLimit(scope.row, 'purchaseMarkupAmount')"
            />
          </template>
        </el-table-column>
        <el-table-column prop="discountRate" label="下浮" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.discountRate }}</span>
            <el-input v-else v-model="scope.row.discountRate" placeholder="请输入" @input="handleInputLimit(scope.row, 'discountRate')" />
          </template>
        </el-table-column>

        <el-table-column prop="priceGap" label="极差" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.priceGap }}</span>
            <el-input v-else v-model="scope.row.priceGap" placeholder="请输入" @input="handleInputLimit(scope.row, 'priceGap')" />
          </template>
        </el-table-column>
        <el-table-column prop="shippingSubsidy" label="运补" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.shippingSubsidy }}</span>
            <el-input v-else v-model="scope.row.shippingSubsidy" placeholder="请输入" @input="handleInputLimit(scope.row, 'shippingSubsidy')" />
          </template>
        </el-table-column>
        <el-table-column prop="tenDaySubsidy" label="旬补差" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.tenDaySubsidy }}</span>
            <el-input v-else v-model="scope.row.tenDaySubsidy" placeholder="请输入" @input="handleInputLimit(scope.row, 'tenDaySubsidy')" />
          </template>
        </el-table-column>
        <el-table-column prop="monthlyRebate" label="月返" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.monthlyRebate }}</span>
            <el-input v-else v-model="scope.row.monthlyRebate" placeholder="请输入" @input="handleInputLimit(scope.row, 'monthlyRebate')" />
          </template>
        </el-table-column>
        <el-table-column prop="quarterlyRebate" label="季度返" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.quarterlyRebate }}</span>
            <el-input v-else v-model="scope.row.quarterlyRebate" placeholder="请输入" @input="handleInputLimit(scope.row, 'quarterlyRebate')" />
          </template>
        </el-table-column>
        <el-table-column prop="yearlyRebate" label="年返" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.yearlyRebate }}</span>
            <el-input v-else v-model="scope.row.yearlyRebate" placeholder="请输入" @input="handleInputLimit(scope.row, 'yearlyRebate')" />
          </template>
        </el-table-column>
        <el-table-column prop="otherAllowance1" label="其他" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.otherAllowance1 }}</span>
            <el-input v-else v-model="scope.row.otherAllowance1" placeholder="请输入" @input="handleInputLimit(scope.row, 'otherAllowance1')" />
          </template>
        </el-table-column>
        <el-table-column prop="remark1" label="备注" align="center" >
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.remark1 }}</span>
            <el-input v-else v-model="scope.row.remark1" @input="handleChange(scope.row)" placeholder="请输入" />
          </template>
        </el-table-column>
        <el-table-column prop="otherAllowance2" label="其他1" align="center">
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.otherAllowance2 }}</span>
            <el-input v-else v-model="scope.row.otherAllowance2" placeholder="请输入" @input="handleInputLimit(scope.row, 'otherAllowance2')" />
          </template>
        </el-table-column>
        <el-table-column prop="remark2" label="备注1" align="center" >
          <template slot-scope="scope">
            <span v-if="!isEdit">{{ scope.row.remark2 }}</span>
            <el-input v-else v-model="scope.row.remark2" @input="handleChange(scope.row)" placeholder="请输入" />
          </template>
        </el-table-column>
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column prop="createTime" label="创建时间" align="center" />
        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button
              v-if="isEdit"
              :loading="updateAllFlag"
              size="small"
              type="text"
              @click="handleSubmit"
            >保存</el-button>
            <el-button v-if="isEdit" size="small" type="text" @click="handleCancel(scope.row)">取消</el-button>
            <el-button v-if="!isEdit" size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="text" style="color: #f56c6c;" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination-wrapper">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :page-size="pageSize"
          :current-page="currentPage"
          :page-sizes="[10, 20, 30, 50, 100]"
          style="margin-top: 20px; text-align: right;"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!-- 编辑/新增对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="35%" :before-close="handleClose">
      <el-form ref="formRef" :model="formData" label-width="100px" :rules="formRules">
        <el-form-item label="模板名称：" prop="productCode">
          <el-input v-model="formData.productCode" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="客户：" prop="brand">
          <el-input v-model="formData.brand" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="模板类型：" prop="material">
          <el-radio-group v-model="formData.material">
            <el-radio :label="3">通用</el-radio>
            <el-radio :label="6">专属</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="上传模板：" prop="spec">
          <el-button type="primary" class="upload-button" @click="handleUpload">上 传</el-button>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </div>
    </el-dialog>

    <!-- 新增采购加价规则对话框 -->
    <el-dialog :title="addDialogTitle" :visible.sync="addDialogVisible" width="800px" append-to-body>
      <el-form ref="addFormRef" :model="addFormData" :rules="addFormRules" label-width="120px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="供应商" prop="steelMillId">
              <el-select v-model="addFormData.steelMillId" placeholder="请选择" style="width: 100%" @change="onDialogSupplierChange">
                <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="材质" prop="material">
              <el-select v-model="addFormData.material" placeholder="请选择材质" style="width: 100%" filterable clearable @change="onDialogMaterialChange">
                <el-option
                  v-for="item in dialogMaterialOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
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
              >
                <el-option
                  v-for="item in dialogSpecificationOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="区域+钢厂" prop="referenceRegionMill">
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
            <el-form-item label="采购参考价" prop="totalMarkup">
              <el-input v-model.number="addFormData.totalMarkup" disabled type="number" placeholder="请输入采购参考价" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="每日400E网价" prop="dailyFourEPrice">
              <el-input v-model.number="addFormData.dailyFourEPrice" disabled type="number" placeholder="请选择区域+钢厂" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="采购加价" prop="purchaseMarkupAmount">
              <el-input
                v-model.number="addFormData.purchaseMarkupAmount"
                type="number"
                placeholder="请输入采购加价"
                :min="0"
                @input="countTotal"
                @focus="clearZero(addFormData, 'purchaseMarkupAmount')"
                @blur="fillZero(addFormData, 'purchaseMarkupAmount')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="下浮" prop="discountRate">
              <el-input
                v-model.number="addFormData.discountRate"
                type="number"
                placeholder="请输入下浮"
                @input="countTotal"
                @focus="clearZero(addFormData, 'discountRate')"
                @blur="fillZero(addFormData, 'discountRate')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="极差" prop="priceGap">
              <el-input
                v-model.number="addFormData.priceGap"
                type="number"
                placeholder="请输入极差"
                :min="0"
                @input="countTotal"
                @focus="clearZero(addFormData, 'priceGap')"
                @blur="fillZero(addFormData, 'priceGap')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="运补" prop="shippingSubsidy">
              <el-input
                v-model.number="addFormData.shippingSubsidy"
                type="number"
                placeholder="请输入运补"
                :min="0"
                @input="countTotal"
                @focus="clearZero(addFormData, 'shippingSubsidy')"
                @blur="fillZero(addFormData, 'shippingSubsidy')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="旬补差" prop="tenDaySubsidy">
              <el-input
                v-model.number="addFormData.tenDaySubsidy"
                type="number"
                placeholder="请输入旬补差"
                :min="0"
                @input="countTotal"
                @focus="clearZero(addFormData, 'tenDaySubsidy')"
                @blur="fillZero(addFormData, 'tenDaySubsidy')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="月返" prop="monthlyRebate">
              <el-input
                v-model.number="addFormData.monthlyRebate"
                type="number"
                placeholder="请输入月返"
                :min="0"
                @input="countTotal"
                @focus="clearZero(addFormData, 'monthlyRebate')"
                @blur="fillZero(addFormData, 'monthlyRebate')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="季度返" prop="quarterlyRebate">
              <el-input
                v-model.number="addFormData.quarterlyRebate"
                type="number"
                placeholder="请输入季度返"
                :min="0"
                @input="countTotal"
                @focus="clearZero(addFormData, 'quarterlyRebate')"
                @blur="fillZero(addFormData, 'quarterlyRebate')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="年返" prop="yearlyRebate">
              <el-input
                v-model.number="addFormData.yearlyRebate"
                type="number"
                placeholder="请输入年返"
                :min="0"
                @input="countTotal"
                @focus="clearZero(addFormData, 'yearlyRebate')"
                @blur="fillZero(addFormData, 'yearlyRebate')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="其他" prop="otherAllowance1">
              <el-input
                v-model.number="addFormData.otherAllowance1"
                type="number"
                placeholder="请输入其他"
                @input="countTotal"
                @focus="clearZero(addFormData, 'otherAllowance1')"
                @blur="fillZero(addFormData, 'otherAllowance1')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="其他1" prop="otherAllowance2">
              <el-input
                v-model.number="addFormData.otherAllowance2"
                type="number"
                placeholder="请输入其他1"
                @focus="clearZero(addFormData, 'otherAllowance2')"
                @blur="fillZero(addFormData, 'otherAllowance2')"
                @keyup.enter.native="submitAddForm"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="备注" prop="remark1">
              <el-input
                v-model="addFormData.remark1"
                type="textarea"
                placeholder="请输入备注"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注1" prop="remark2">
              <el-input
                v-model="addFormData.remark2"
                type="textarea"
                placeholder="请输入备注1"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="cancelAdd">取 消</el-button>
        <el-button type="primary" @click="submitAddForm" v-preventReClick>确 定</el-button>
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
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { listSteelMillMarkup, delSteelMillMarkup, updateSteelMillMarkup, importSteelMillMarkup, addSteelMillMarkup } from '@/api/bus/steelMillMarkup.js'
import { listProductSpec, listProductMaterial, listProductMaterials, listSpecificationsBySupplierMaterial } from '@/api/bus/product.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { getToken } from '@/utils/auth'
import VueJsonExcel from 'vue-json-excel'

import { getDayPricingByReceiveRegion } from '@/api/bus/dayPricing.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'


export default {
  dicts: ['bus_product_material', 'bus_reference_region_mill'],
  name: 'PurchaseRules',
  components: {
    VueJsonExcel
  },

  mixins: [useColumnAutoWidth],
  data() {
    return {
      materialOptions: [],
      dialogMaterialOptions: [],
      specificationOptions: [],
      dialogSpecificationOptions: [],
      labelWidth: '120px',
      searchForm: {
        steelMillId: null,
        material: '',
        specification: '',
        pageNum: 1,
        pageSize: 100 // 每页条数
      },
      optionsSteelMill: [],
      optionsWarehouse: [],
      tableData: [],
      updateAllFlag: false,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      dialogVisible: false,
      isEdit: false,
      dialogTitle: '新增模板',
      formData: {
        productCode: '',
        brand: '',
        material: '',
        spec: '',
        meters: '',
        steelMill: '',
        unitWeight: ''
      },
      // 新增对话框相关数据
      addDialogVisible: false,
      addDialogTitle: '新增采购加价规则',
      addFormData: {
        steelMillId: null,
        material: '',
        specification: '',
        referenceRegionMill: '',
        dailyFourEPrice: null,
        discountRate: 0,
        purchaseMarkupAmount: null,
        priceGap: 0,
        shippingSubsidy: 0,
        tenDaySubsidy: 0,
        monthlyRebate: 0,
        quarterlyRebate: 0,
        yearlyRebate: 0,
        otherAllowance1: 0,
        otherAllowance2: 0,
        remark1: '',
        remark2: '',
        totalMarkup: null
      },
      addFormRules: {
        steelMillId: [
          { required: true, message: '请选择供应商', trigger: 'change' }
        ],
        material: [
          { required: true, message: '请选择材质', trigger: 'change' }
        ],
        specification: [
          { required: true, message: '请选择规格', trigger: 'change' }
        ],
        referenceRegionMill: [
          { required: true, message: '请选择区域+钢厂', trigger: 'change' }
        ],
        totalMarkup: [
          { required: false, message: '请输入采购参考价', trigger: 'blur' },
          {  pattern: /^\d+(\.\d{1,2})?$/, message: '采购参考价必须为数字,最多保留两位小数', trigger: 'blur' }
        ],
        dailyFourEPrice: [
          { required: true, message: '该区域+钢厂无每日400E网价', trigger: 'blur' },
          { pattern: /^\d+(\.\d{1,2})?$/, message: '每日400E网价最多保留两位小数', trigger: 'blur' },
        ],
        purchaseMarkupAmount: [
          { required: false, message: '请输入采购加价', trigger: 'blur' },
          {  pattern: /^\d+(\.\d{1,2})?$/, message: '采购加价必须为数字', trigger: 'blur' }
        ],
        discountRate: [
          { required: false, message: '请输入下浮', trigger: 'blur' },
          {  pattern: /^-?\d+(\.\d{1,2})?$/, message: '下浮必须为数字,最多保留两位小数', trigger: 'blur' }
        ],
        priceGap: [
          { required: false, message: '请输入极差', trigger: 'blur' },
          {  pattern: /^\d+(\.\d{1,2})?$/, message: '极差必须为数字,最多保留两位小数', trigger: 'blur' }
        ],
        shippingSubsidy: [
          { required: false, message: '请输入运补', trigger: 'blur' },
          {  pattern: /^\d+(\.\d{1,2})?$/, message: '运补必须为数字,最多保留两位小数', trigger: 'blur' }
        ],
        tenDaySubsidy: [
          { required: false, message: '请输入旬补差', trigger: 'blur' },
          {  pattern: /^\d+(\.\d{1,2})?$/, message: '旬补差必须为数字,最多保留两位小数', trigger: 'blur' }
        ],
        monthlyRebate: [
          { required: false, message: '请输入月返', trigger: 'blur' },
          {  pattern: /^\d+(\.\d{1,2})?$/, message: '月返必须为数字,最多保留两位小数', trigger: 'blur' }
        ],
        quarterlyRebate: [
          { required: false, message: '请输入季度返', trigger: 'blur' },
          {  pattern: /^\d+(\.\d{1,2})?$/, message: '季度返必须为数字,最多保留两位小数', trigger: 'blur' }
        ],
        yearlyRebate: [
          { required: false, message: '请输入年返', trigger: 'blur' },
          {  pattern: /^\d+(\.\d{1,2})?$/, message: '年返必须为数字,最多保留两位小数', trigger: 'blur' }
        ],
        otherAllowance1: [
          { required: false, message: '请输入其他', trigger: 'blur' },
          {  pattern: /^-?\d+(\.\d{1,2})?$/, message: '其他必须为数字,最多保留两位小数', trigger: 'blur' }
        ],
        otherAllowance2: [
          { required: false, message: '请输入其他1', trigger: 'blur' },
          {  pattern: /^-?\d+(\.\d{1,2})?$/, message: '其他1必须为数字,最多保留两位小数', trigger: 'blur' }
        ],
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
      currentPage: 1,
      pageSize: 100,
      total: 0,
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
        '供应商': 'steelMillName',
        '材质': 'material',
        '规格': 'specification',
        '区域+钢厂': 'referenceRegionMill',
        '每日400E网价': 'dailyFourEPrice',
        '下浮': 'discountRate',
        '采购加价': 'purchaseMarkupAmount',
        '极差': 'priceGap',
        '运补': 'shippingSubsidy',
        '旬补差': 'tenDaySubsidy',
        '月返': 'monthlyRebate',
        '季度返': 'quarterlyRebate',
        '年返': 'yearlyRebate',
        '其他': 'otherAllowance1',
        '其他1': 'otherAllowance2',
        '采购参考价': 'totalMarkup',
        '导入结果': 'importMsg'
      }
    }
  },
  computed: {
    tableData() {
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      return this.tableData.slice(start, end)
    }
  },
  watch: {
    productData: {
      handler(val) {
        this.total = val.length
      },
      immediate: true
    },
    tableData: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getList()
    this.getMaterial()
    this.getWarehouse()
    this.getSpecification()
    this.getListSteelMill()
  },
  mounted() {
    this.autoFitColumns('mainTable')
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
      if (val < 0 && key !== 'otherAllowance1' && key !== 'otherAllowance2' && key !== 'discountRate') {
        row[key] = 0 // 静默重置
        this.countTotal()
      }
    },
    // 查询产品材质
    getMaterial() {
      listProductMaterial().then(res => {
        if (res.code === 200) {
          this.materialOptions = res.rows.map(item => ({
            label: item,
            value: item
          }))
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
    handleImportTemplate() {
      this.download('bus/steelMillMarkup/importTemplate', {
      }, `采购加价导入模板_${new Date().getTime()}.xlsx`)
    },
    upLoadExcel(file) {
      const that = this
      const formData = new FormData()
      formData.append('file', file.file)
      if (file.file) {
        const uploadPromise = importSteelMillMarkup(formData)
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
    // 获取钢厂全部数据
    getListSteelMill() {
      listSteelMill().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsSteelMill = res.rows.map(item => ({
            label: item.supplierName,
            value: item.id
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
    // 搜索功能
    getList() {
      listSteelMillMarkup(this.searchForm).then(res => {
        console.log('res :>> ', res)
        if (res.code === 200) {
          this.tableData = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable')
        }
      })
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        steelMillId: null,
        material: '',
        specification: '', 
      }
      this.getList()
    },
    // 获取仓库全部数据
    getWarehouse() {
      listWarehouseAll().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          console.log('仓库 :>> ', res.rows)
          this.optionsWarehouse = res.rows.map(item => ({
            label: item.warehouseName,
            value: item.id
          }))
        }
      })
    },
    // 新增模板
    handleAdd() {
      this.dialogTitle = '新增模板'
      this.formData = {
        productCode: '',
        brand: '',
        material: '',
        spec: '',
        meters: '',
        steelMill: '',
        unitWeight: ''
      }
      this.currentProduct = null
      this.dialogVisible = true
    },
    // 编辑模板
    handleEdit(row) {
      this.isEdit = true
    },
    // 限制输入两位小数
    handleInputLimit(row, field) {
      if (row[field] !== undefined && row[field] !== null && row[field] !== '') {
        let value = String(row[field])
        if (field === 'otherAllowance1' || field === 'otherAllowance2' || field === 'discountRate') {
          // 先把非数字的都替换掉，除了数字、. 和 - 号
          value = value.replace(/[^\d.-]/g, '')
          // 保证只有出现一个.
          value = value.replace(/\.{2,}/g, '.')
          // 减号只能出现在第一位
          value = value.replace(/(?!^)-/g, '')
          // .不能在第一位
          value = value.replace(/^\./g, '')
          // -后面如果是.则替换为-
          value = value.replace(/^\-\./g, '-')
          // 保证.只出现一次
          value = value.replace('.', '$#$').replace(/\./g, '').replace('$#$', '.')
          // 只能输入两个小数
          value = value.replace(/^(-)?(\d+)\.(\d\d).*$/, '$1$2.$3')
        } else {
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
        }
        row[field] = value
      }
      this.handleChange(row)
      this.applyLinkedEdit(row, field)
    },
    applyLinkedEdit(sourceRow, field) {
      const fieldsToSync = [
        'purchaseMarkupAmount',
        'discountRate',
        'shippingSubsidy',
        'tenDaySubsidy',
        'monthlyRebate',
        'quarterlyRebate',
        'yearlyRebate'
      ]

      if (fieldsToSync.includes(field)) {
        const { steelMillName, material } = sourceRow
        const newValue = sourceRow[field]

        this.tableData.forEach(targetRow => {
          if (targetRow.steelMillName === steelMillName && targetRow.material === material) {
            if (targetRow !== sourceRow) {
              targetRow[field] = newValue
            }
            this.updateTotalMarkup(targetRow)
            targetRow.needUpdate = true
          }
        })
      }
    },
    updateTotalMarkup(row) {
      const toNumber = (val) => {
        const num = parseFloat(val)
        return isNaN(num) ? 0 : num
      }

      const total =
            toNumber(row.dailyFourEPrice) +
            toNumber(row.purchaseMarkupAmount) +
            toNumber(row.discountRate) +
            toNumber(row.priceGap) +
            toNumber(row.shippingSubsidy) +
            toNumber(row.tenDaySubsidy) +
            toNumber(row.monthlyRebate) +
            toNumber(row.quarterlyRebate) +
            toNumber(row.yearlyRebate) +
            toNumber(row.otherAllowance1)+
            toNumber(row.otherAllowance2)

      row.totalMarkup = parseFloat(total.toFixed(2))
    },
    toNumberOrNull(value) {
      if (value === null || value === undefined || value === '') return null
      const num = Number(value)
      return Number.isFinite(num) ? num : null
    },
    // 处理输入框变化
    handleChange(row) {
      row.needUpdate = true
      this.updateTotalMarkup(row)
    },
    // 保存
    async handleSubmit() {
      this.updateAllFlag = true
      for (const row of this.tableData) {
        if (row.needUpdate) {
          const params = {
            steelMillId: row.steelMillId, // 供应商
            brand: row.brand, // 材质
            material: row.material, // 规格
            referenceRegionMill: row.referenceRegionMill, // 区域+钢厂
            dailyFourEPrice: this.toNumberOrNull(row.dailyFourEPrice), // 每日400E网价（元/吨）
            discountRate: this.toNumberOrNull(row.discountRate), // 下浮（元/吨）
            purchaseMarkupAmount: this.toNumberOrNull(row.purchaseMarkupAmount), // 采购加价（元/吨）
            priceGap: this.toNumberOrNull(row.priceGap), // 极差（元/吨）
            shippingSubsidy: this.toNumberOrNull(row.shippingSubsidy), // 运补（元/吨）
            tenDaySubsidy: this.toNumberOrNull(row.tenDaySubsidy), // 旬补差（元/吨）
            monthlyRebate: this.toNumberOrNull(row.monthlyRebate), // 月返（元/吨）
            quarterlyRebate: this.toNumberOrNull(row.quarterlyRebate), // 季度返（元/吨）
            yearlyRebate: this.toNumberOrNull(row.yearlyRebate), // 年返（元/吨）
            otherAllowance1: this.toNumberOrNull(row.otherAllowance1), // 其他（元/吨）
            otherAllowance2: this.toNumberOrNull(row.otherAllowance2), // 其他1（元/吨）
            remark1: row.remark1, // 备注1
            remark2: row.remark2, // 备注2
            totalMarkup: this.toNumberOrNull(row.totalMarkup), // 采购参考价（元/吨）
            id: row.id
          }
          const res = await updateSteelMillMarkup(params)
          if (res.code === 200) {
            this.$message.success('更新成功')
          } else {
            this.$message.error('更新失败')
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
    handlePreview(row) {
      this.$message.info('预览功能待实现')
    },
    handleDownload(row) {
      this.$message.info('下载模板功能待实现')
    },
    // 新增规则按钮操作
    handleAddRule() {
      this.resetAddFormData()
      this.addDialogVisible = true
      this.addDialogTitle = '新增采购加价规则'
    },
    // 重置新增表单数据
    resetAddFormData() {
      this.addFormData = {
        steelMillId: null,
        material: '',
        specification: '',
        referenceRegionMill: '',
        dailyFourEPrice: null,
        discountRate: 0,
        purchaseMarkupAmount: 0,
        priceGap: 0,
        shippingSubsidy: 0,
        tenDaySubsidy: 0,
        monthlyRebate: 0,
        quarterlyRebate: 0,
        yearlyRebate: 0,
        otherAllowance1: 0,
        otherAllowance2: 0,
        totalMarkup: null
      }
      this.dialogMaterialOptions = []
      this.dialogSpecificationOptions = []
      this.$nextTick(() => {
        if (this.$refs.addFormRef) {
          this.$refs.addFormRef.clearValidate()
        }
      })
    },
    onDialogSupplierChange(val) {
      this.addFormData.material = ''
      this.addFormData.specification = ''
      this.dialogMaterialOptions = []
      this.dialogSpecificationOptions = []
      if (val) {
        listProductMaterials({ steelMillId: val }).then(res => {
          if (res.code === 200) {
            const rows = res.data || res.rows || []
            this.dialogMaterialOptions = rows.map(item => ({
              label: item,
              value: item
            }))
          }
        })
      }
    },
    onDialogMaterialChange(val) {
      this.addFormData.specification = ''
      this.dialogSpecificationOptions = []
      if (val && this.addFormData.steelMillId) {
        listSpecificationsBySupplierMaterial({
          steelMillId: this.addFormData.steelMillId,
          material: val
        }).then(res => {
          if (res.code === 200) {
            const rows = res.data || res.rows || []
            this.dialogSpecificationOptions = rows.map(item => ({
              label: item,
              value: item
            }))
          }
        })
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
    // 计算采购参考价
    countTotal() {
      const { dailyFourEPrice, discountRate, purchaseMarkupAmount, priceGap, shippingSubsidy, tenDaySubsidy, monthlyRebate, quarterlyRebate, yearlyRebate, otherAllowance1, otherAllowance2 } = this.addFormData
      const toNumberOrZero = (value) => {
        if (value === null || value === undefined || value === '') return 0
        const num = Number(value)
        return Number.isFinite(num) ? num : 0
      }
      const totalMarkup = toNumberOrZero(dailyFourEPrice) +
        toNumberOrZero(discountRate) +
        toNumberOrZero(purchaseMarkupAmount) +
        toNumberOrZero(priceGap) +
        toNumberOrZero(shippingSubsidy) +
        toNumberOrZero(tenDaySubsidy) +
        toNumberOrZero(monthlyRebate) +
        toNumberOrZero(quarterlyRebate) +
        toNumberOrZero(yearlyRebate) +
        toNumberOrZero(otherAllowance1) +
        toNumberOrZero(otherAllowance2)
      this.addFormData.totalMarkup = totalMarkup
    },
    // 取消新增
    cancelAdd() {
      this.addDialogVisible = false
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    // 删除产品
    handleDelete(row) {
      const ids = row.id || this.ids
      this.$confirm('是否确认删除所选数据项？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        return delSteelMillMarkup(ids)
      }).then(() => {
        this.getList()
        this.$message.success('删除成功')
      }).catch(() => {})
    },
    // 标记功能
    handleExport() {
      this.download('bus/steelMillMarkup/export', {
        ...this.searchForm
      }, `采购加价规则_${new Date().getTime()}.xlsx`)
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
    submitAddForm() {
      this.$refs.addFormRef.validate((valid) => {
        if (valid) {
          addSteelMillMarkup(this.addFormData).then(res => {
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
    // 提交表单
    submitForm() {
      this.$refs.formRef.validate((valid) => {
        if (valid) {
          if (this.currentProduct) {
            // 编辑模式
            const index = this.productData.findIndex(item => item.productCode === this.currentProduct.productCode)
            if (index > -1) {
              this.productData[index] = { ...this.formData }
            }
            this.$message.success('编辑成功')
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
      this.searchForm.pageNum = page
      this.getList()
    },
    handleSizeChange(size) {
      this.searchForm.pageSize = size
      this.searchForm.pageNum = 1
      this.getList()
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
</style>
