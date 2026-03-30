<template>
  <div class="container">
    <div class="padding-form">
      <el-tabs v-model="activeName" @tab-click="switchTab">
        <el-tab-pane label="自有库存" name="first">
          <div class="ownInventory">
            <!-- 搜索区域 -->
            <el-form
              ref="queryForm"
              :inline="true"
              :model="queryParams"
              size="small"
              :label-width="labelWidth"
            >
              <el-form-item label="钢厂：" prop="steelMillIds">
                <el-select
                  v-model="queryParams.steelMillIds"
                  placeholder="请选择"
                  class="form-input"
                  filterable
                  clearable
                  multiple
                  @change="onSteelMillChangeOwn"
                >
                  <el-option
                    v-for="item in optionsSteelMill"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="仓库：" prop="warehouseIds">
                <el-select
                  v-model="queryParams.warehouseIds"
                  placeholder="请选择"
                  class="form-input"
                  filterable
                  clearable
                  multiple
                >
                  <el-option
                    v-for="item in optionsWarehouse"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="材质：" prop="material">
                <el-select
                  v-model="queryMaterial"
                  multiple
                  placeholder="请选择"
                  class="form-input"
                  filterable
                  clearable
                  @change="onQueryMaterialChange"
                >
                  <el-option
                    v-for="dict in dict.type.bus_product_material"
                    :key="dict.value"
                    :label="dict.label"
                    :value="dict.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="规格：" prop="specification">
                <el-select
                  v-model="queryParams.specification"
                  placeholder="请选择"
                  class="form-input"
                  filterable
                  clearable
                  multiple
                  @change="onQuerySpecificationChange"
                >
                  <el-option
                    v-for="item in querySpecificationOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="米数：" prop="length">
                <el-select
                  v-model="queryParams.length"
                  placeholder="请选择"
                  class="form-input"
                  filterable
                  clearable
                >
                  <el-option
                    v-for="item in queryLengthOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label=" ">
                <el-button
                  type="primary"
                  icon="el-icon-search"
                  size="mini"
                  @click="getList"
                >搜索</el-button>
                <el-button
                  icon="el-icon-refresh"
                  size="mini"
                  @click="resetQueryOwn"
                >重置</el-button>
              </el-form-item>
            </el-form>
            <!-- 导出区域 -->
            <div class="mb-20">
              <el-row :gutter="10">
                <el-col :span="1.5">
                  <vue-json-excel
                    v-hasPermi="['system:user:export']"
                    :data="ownWareHouseList"
                    :fields="ownExcelFields"
                    :name="'自有库存_' + new Date().getTime()+'.xlsx'"
                    worksheet="自有库存"
                  >
                    <el-button
                      class="form-btn"
                      type="primary"
                      plain
                      icon="el-icon-download"
                    >导出</el-button>
                  </vue-json-excel>
                </el-col>
                <!-- <el-col :span="1.5">
                  <el-upload v-loading="uploadLoading" action="none" :before-upload="beforeUpload" :auto-upload="true"
                    :show-file-list="false" :http-request="(param) => upLoadExcel(param, 'inAdd')" class="inline-block"
                    :file-list="fileList" :headers="headersObj" accept=".xlsx,.xls">
                    <el-button v-hasPermi="['system:user:import']" class="form-btn-plus" type="info" plain
                      icon="el-icon-upload">初始库存导入</el-button>
                  </el-upload></el-col> -->
              </el-row>
            </div>
            <!-- 表格区域 -->
            <el-table
              ref="ownTable"
              border
              :data="ownWareHouseList"
              show-summary
              style="width: 100%"
              :header-cell-style="{ backgroundColor: '#f5f7fa' }"
              :summary-method="getTableSummaries"
              max-height="600"
              :row-class-name="ownRowClassName"
              @selection-change="handleOwnSelectionChange"
            >
              <el-table-column type="selection" align="center" fixed />
              <el-table-column
                prop="steelMillName"
                align="center"
                label="钢厂"
              />
              <el-table-column
                prop="material"
                align="center"
                label="库存材质"
                :summary-method="() => ''"
              />
              <el-table-column
                prop="specification"
                align="center"
                label="规格"
                :fit="true"
                :summary-method="() => ''"
              >
                <span slot-scope="scope">
                  {{ scope.row.specification }}
                </span>
              </el-table-column>
              <el-table-column
                prop="length"
                align="center"
                label="米数"
                :fit="true"
                :summary-method="() => ''"
              >
                <span slot-scope="scope">
                  {{ scope.row.length }}
                </span>
              </el-table-column>
              <el-table-column
                prop="warehouseName"
                align="center"
                label="仓库"
                :fit="true"
              />
              <el-table-column
                prop="categoryType"
                align="center"
                label="仓库种类"
                :summary-method="() => ''"
              >
                <template slot-scope="scope">
                  <span v-if="scope.row.categoryType === 1">良品库</span>
                  <span v-else-if="scope.row.categoryType === 2">不良品库</span>
                </template>
              </el-table-column>
                             <el-table-column
                prop="couldSaleQuantity"
                align="center"
                label="可下单件数"
              />
              <el-table-column
                prop="couldSaleWeight"
                align="center"
                label="可下单重量"
              />
              <el-table-column
                v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])"
                prop="couldDeliveryQuantity"
                align="center"
                label="可发货件数"
              />
              <el-table-column
                v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])"
                prop="couldDeliveryWeight"
                align="center"
                label="可发货重量"
              />
              <el-table-column
                v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])"
                prop="quantity"
                align="center"
                label="库存件数"
              />
              <el-table-column
                v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])"
                prop="weight"
                align="center"
                label="库存总量"
              />
              <el-table-column
                v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])"
                prop="unitPriceAfter"
                align="center"
                label="库存成本单价"
                :summary-method="() => ''"
              />
              <el-table-column
                v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])"
                prop="costTotalAmount"
                align="center"
                label="库存成本总金额"
              />
              <el-table-column
                v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])"
                prop="lockQuantity"
                align="center"
                label="已发货件数"
              />
              <el-table-column
                v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])"
                prop="lockWeight"
                align="center"
                label="已发货重量"
              />
              <el-table-column
                prop="deptName"
                align="center"
                label="本方公司"
              />
              <el-table-column
                prop="pieceWeight"
                align="center"
                label="件重"
                :summary-method="() => ''"
              />
              <!-- <el-table-column prop="productType" align="center" label="品种" :summary-method="() => ''" /> -->
              <!-- <el-table-column prop="createByName" label="创建人" align="center" /> -->
              <!-- <el-table-column prop="createTime" label="创建时间" align="center" width="170" fixed="right" /> -->
            </el-table>

            <pagination
              :total="total"
              :page.sync="queryParams.pageNum"
              :limit.sync="queryParams.pageSize"
              :page-sizes="[10, 20, 30, 50, 100]"
              @pagination="getList"
            />
            <!-- <div class="text-right mt-10">
            <el-pagination
              layout="total, sizes, prev, pager, next, jumper"
              :total="total"
              :page-size.sync="queryParams.pageSize"
              :current-page.sync="queryParams.pageNum"
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
            />
          </div> -->
          </div>
        </el-tab-pane>
        <el-tab-pane label="钢厂库存" name="second">
          <div class="steelInventory">
            <!-- 统计区域 -->
            <!-- <div class="steelPanel">
              <el-card class="steelCell pointer" shadow="hover">
                <div class="value">{{ panelListSteel.totalQuantity }}</div>
                <div class="label">总件数</div>
              </el-card>
              <el-card class="steelCell pointer" shadow="hover">
                <div class="value">{{ panelListSteel.totalWeight }}</div>
                <div class="label">总重量</div>
              </el-card>
            </div> -->
            <!-- 搜索区域 -->
            <el-form
              ref="queryFormSteel"
              :inline="true"
              :model="queryParamsSteel"
              size="small"
              :label-width="labelWidth"
            >
              <el-form-item label="钢厂：" prop="steelMillIds">
                <el-select
                  v-model="queryParamsSteel.steelMillIds"
                  placeholder="请选择"
                  class="form-input"
                  filterable
                  clearable
                  multiple
                  @change="onSteelMillChangeSteel"
                >
                  <el-option
                    v-for="item in optionsSteelMill"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="仓库：" prop="warehouseIds">
                <el-select
                  v-model="queryParamsSteel.warehouseIds"
                  placeholder="请选择"
                  class="form-input"
                  filterable
                  clearable
                  multiple
                >
                  <el-option
                    v-for="item in optionsWarehouse"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="材质：" prop="material">
                <el-select
                  v-model="queryParamsSteel.material"
                  placeholder="请选择"
                  class="form-input"
                  filterable
                  clearable
                  multiple
                  @change="onQueryMaterialChangeSteel"
                >
                  <el-option
                    v-for="dict in dict.type.bus_product_material"
                    :key="dict.value"
                    :label="dict.label"
                    :value="dict.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="规格：" prop="specification">
                <el-select
                  v-model="queryParamsSteel.specification"
                  placeholder="请选择"
                  class="form-input"
                  filterable
                  clearable
                  multiple
                  @change="onQuerySpecificationChangeSteel"
                >
                  <el-option
                    v-for="item in querySpecificationOptionsSteel"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="米数：" prop="length">
                <el-select
                  v-model="queryParamsSteel.length"
                  placeholder="请选择"
                  class="form-input"
                  filterable
                  clearable
                >
                  <el-option
                    v-for="item in queryLengthOptionsSteel"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label=" ">
                <el-button
                  type="primary"
                  icon="el-icon-search"
                  size="mini"
                  @click="getSteelList"
                >搜索</el-button>
                <el-button
                  icon="el-icon-refresh"
                  size="mini"
                  @click="resetQuerySteel"
                >重置</el-button>
              </el-form-item>
            </el-form>
            <!-- 导出区域 -->
            <div class="mb-20">
              <el-row :gutter="10" class="mb8">
                <el-col :span="1.5">
                  <el-button
                    type="primary"
                    class="form-btn"
                    plain
                    icon="el-icon-plus"
                    @click="handleAdd"
                  >新增</el-button>
                </el-col>
                <el-col :span="1.5">
                  <el-button
                    type="primary"
                    class="form-btn"
                    plain
                    icon="el-icon-download"
                    @click="handleExportGc"
                  >导出</el-button>
                </el-col>
                <el-col :span="1.5">
                  <el-upload
                    v-loading="uploadLoading"
                    action="none"
                    :before-upload="beforeUpload"
                    :auto-upload="true"
                    :show-file-list="false"
                    :http-request="(param) => upLoadExcel(param, 'update')"
                    class="inline-block"
                    :file-list="fileList"
                    :headers="headersObj"
                    accept=".xlsx,.xls"
                  >
                    <el-button
                      class="form-btn"
                      type="primary"
                      plain
                      icon="el-icon-upload"
                    >导入</el-button>
                  </el-upload></el-col>
                <el-col :span="1.5">
                  <el-button
                    type="primary"
                    icon="el-icon-download"
                    plain
                    @click="handleImportTemplate"
                  >导入模板</el-button>
                </el-col>
                <el-col :span="1.5">
                  <el-button
                    type="danger"
                    icon="el-icon-delete"
                    plain
                    @click="handleDeleteSteel"
                  >批量删除</el-button>
                </el-col>
              </el-row>
            </div>
            <!-- 表格区域 -->
            <el-table
              ref="steelTable"
              border
              :data="steelWareHouseList"
              show-summary
              :summary-method="getTableSummaries"
              style="width: 100%"
              :header-cell-style="{ backgroundColor: '#f5f7fa' }"
              max-height="600"
              @selection-change="handleSteelSelectionChange"
            >
              <el-table-column type="selection" align="center" />
              <el-table-column
                prop="steelMillName"
                align="center"
                label="钢厂"
              />
              <el-table-column
                prop="warehouseName"
                align="center"
                label="仓库"
              />
              <!-- <el-table-column prop="productType" align="center" label="品种" /> -->
              <el-table-column
                prop="material"
                align="center"
                label="库存材质"
              />
              <el-table-column
                prop="specification"
                align="center"
                label="规格"
              />
              <el-table-column
                prop="length"
                align="center"
                label="米数"
              />
              <el-table-column
                prop="pieceWeight"
                align="center"
                label="件重"
              />
              <el-table-column
                prop="quantity"
                align="center"
                label="件数"
              >
                <template slot-scope="scope">
                  <span v-if="!isEdit">{{ scope.row.quantity }}</span>
                  <el-input
                    v-else
                    v-model="scope.row.quantity"
                    placeholder="请输入"
                    @input="handleQuantityChange(scope.row)"
                  />
                  <!-- <el-input v-model.number="scope.row.pieceCount" size="small" class="form-input" /> -->
                </template>
              </el-table-column>
              <el-table-column
                prop="weight"
                align="center"
                label="总重量"
              >
                <template slot-scope="scope">
                  <span v-if="!isEdit">{{ scope.row.weight }}</span>
                  <el-input
                    v-else
                    v-model="scope.row.weight"
                    placeholder="请输入"
                    @input="handleChange(scope.row)"
                  />
                  <!-- <el-input v-model.number="scope.row.totalWeight" size="small" class="form-input" /> -->
                </template>
              </el-table-column>
              <el-table-column
                prop="plannedWeight"
                align="center"
                label="计划生产量"
              >
                <template slot-scope="scope">
                  <span v-if="!isEdit">{{ scope.row.plannedWeight }}</span>
                  <el-input
                    v-else
                    v-model="scope.row.plannedWeight"
                    placeholder="请输入"
                    @input="handlePlannedWeightChange(scope.row)"
                  />
                  <!-- <el-input v-model.number="scope.row.planned_weight" size="small" class="form-input" /> -->
                </template>
              </el-table-column>
              <el-table-column
                prop="actualWeight"
                align="center"
                label="已生产量"
              >
                <template slot-scope="scope">
                  <span v-if="!isEdit">{{ scope.row.actualWeight }}</span>
                  <el-input
                    v-else
                    v-model="scope.row.actualWeight"
                    placeholder="请输入"
                    @input="handlePlannedWeightChange(scope.row)"
                  />
                  <!-- <el-input v-model.number="scope.row.actual_weight" size="small" class="form-input" /> -->
                </template>
              </el-table-column>
              <el-table-column
                prop="Unproduced"
                align="center"
                label="未生产量"
              />
              <el-table-column
                prop="plannedDate"
                align="center"
                label="计划生产日期"
              >
                <template slot-scope="scope">
                  <span v-if="!isEdit">{{ scope.row.plannedDate }}</span>
                  <el-date-picker
                    v-else
                    v-model="scope.row.plannedDate"
                    type="date"
                    placeholder="请选择"
                    value-format="yyyy-MM-dd"
                    @change="handleChange(scope.row)"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="abnormalDescription"
                align="center"
                label="异常情况说明"
                min-width="140"
              >
                <template slot-scope="scope">
                  <span v-if="!isEdit">{{
                    scope.row.abnormalDescription
                  }}</span>
                  <el-input
                    v-else
                    v-model.number="scope.row.abnormalDescription"
                    size="small"
                    type="textarea"
                    class="form-input"
                    @input="handleChange(scope.row)"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="createTime"
                label="创建时间"
                align="center"
              />
              <el-table-column
                align="center"
                label="操作"
                fixed="right"
              >
                <template slot-scope="scope">
                  <el-button
                    v-if="isEdit"
                    type="text"
                    size="small"
                    :loading="updateAllFlag"
                    @click="saveClick(scope.row)"
                  >保存</el-button>
                  <el-button
                    v-if="!isEdit"
                    type="text"
                    size="small"
                    @click="updateClick(scope.row)"
                  >编辑</el-button>
                  <el-button
                    v-if="isEdit"
                    type="text"
                    size="small"
                    @click="handleCancel(scope.row)"
                  >取消</el-button>
                  <el-button
                    v-if="!isEdit"
                    type="text"
                    size="small"
                    style="color: #f56c6c;"
                    @click="handleDeleteSteel(scope.row)"
                  >删除</el-button>
                </template>
              </el-table-column>
              <!-- <el-table-column prop="createByName" label="创建人" align="center" /> -->
            </el-table>

            <pagination
              :total="totalSteel"
              :page.sync="queryParamsSteel.pageNum"
              :limit.sync="queryParamsSteel.pageSize"
              :page-sizes="[10, 20, 30, 50, 100]"
              @pagination="getSteelList"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <!-- 用户导入对话框 -->
    <el-dialog
      :title="upload.title"
      :visible.sync="upload.open"
      width="400px"
      append-to-body
    >
      <el-upload
        ref="upload"
        :limit="1"
        accept=".xlsx, .xls"
        :headers="upload.headers"
        :action="upload.url + '?updateSupport=' + upload.updateSupport"
        :disabled="upload.isUploading"
        :on-progress="handleFileUploadProgress"
        :on-success="handleFileSuccess"
        :auto-upload="false"
        drag
      >
        <i class="el-icon-upload" />
        <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
        <div slot="tip" class="el-upload__tip text-center">
          <div slot="tip" class="el-upload__tip">
            <el-checkbox
              v-model="upload.updateSupport"
            />是否更新已经存在的用户数据
          </div>
          <span>仅允许导入xls、xlsx格式文件。</span>
          <el-link
            type="primary"
            :underline="false"
            style="font-size: 12px; vertical-align: baseline"
            @click="importTemplate"
          >下载模板</el-link>
        </div>
      </el-upload>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitFileForm">确 定</el-button>
        <el-button @click="upload.open = false">取 消</el-button>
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

    <!-- 新增对话框 -->
    <el-dialog
      :title="add.title"
      :visible.sync="add.open"
      width="800px"
      append-to-body
    >
      <el-form
        ref="addFormRef"
        :model="add.form"
        :rules="add.rules"
        label-width="120px"
        style="margin: 0 10px"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item label="钢厂" prop="steelMillId">
              <el-select
                v-model="add.form.steelMillId"
                placeholder="请选择"
                style="width: 100%"
                filterable
                clearable
                @change="onSteelMillChange"
              >
                <el-option
                  v-for="item in optionsSteelMill"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="仓库" prop="warehouseId">
              <el-select
                v-model="add.form.warehouseId"
                placeholder="请选择"
                style="width: 100%"
                filterable
                clearable
              >
                <el-option
                  v-for="item in optionsWarehouseAll"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <!-- <el-form-item label="品种" prop="productType">
              <el-select v-model="add.form.productType" placeholder="请选择" style="width: 100%" filterable clearable>
                <el-option
                  v-for="item in optionsProduct"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item> -->
          <el-col :span="12">
            <el-form-item label="材质" prop="material">
              <el-select
                v-model="add.form.material"
                placeholder="请选择材质"
                style="width: 100%"
                filterable
                clearable
                @change="onMaterialChange"
              >
                <el-option
                  v-for="item in materialOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="规格" prop="specification">
              <el-select
                v-model="add.form.specification"
                placeholder="请选择规格"
                style="width: 100%"
                filterable
                clearable
                @change="onSpecificationChange"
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
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="米数" prop="length">
              <el-select
                v-model="add.form.length"
                placeholder="请选择米数"
                style="width: 100%"
                filterable
                clearable
                @change="onProductFieldChange"
              >
                <el-option
                  v-for="item in lengthOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="件重" prop="pieceWeight">
              <el-input
                v-model.number="add.form.pieceWeight"
                disabled
                :min="0"
                type="number"
                placeholder="请输入件重"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="件数" prop="quantity">
              <el-input
                v-model.number="add.form.quantity"
                type="number"
                :min="0"
                :precision="2"
                placeholder="请输入件数"
                @input="calculateWeight"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="总重量" prop="weight">
              <el-input
                v-model.number="add.form.weight"
                type="number"
                :min="0"
                :precision="2"
                placeholder="请输入总重量"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="计划生产量" prop="plannedWeight">
              <el-input
                v-model.number="add.form.plannedWeight"
                type="number"
                :min="0"
                :precision="2"
                placeholder="请输入计划生产量"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="已生产量" prop="actualWeight">
              <el-input
                v-model.number="add.form.actualWeight"
                type="number"
                :min="0"
                :precision="2"
                placeholder="请输入已生产量"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="计划生产日期" prop="plannedDate">
              <el-date-picker
                v-model="add.form.plannedDate"
                type="date"
                placeholder="请选择日期"
                value-format="yyyy-MM-dd"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="未生产量">
              <el-input
                :value="
                  (add.form.plannedWeight || 0) - (add.form.actualWeight || 0)
                "
                disabled
                :min="0"
                :precision="2"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="异常情况说明" prop="abnormalDescription">
          <el-input
            v-model="add.form.abnormalDescription"
            type="textarea"
            placeholder="请输入异常情况说明"
            :rows="3"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitAddForm">确 定</el-button>
        <el-button @click="cancelAdd">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getToken } from '@/utils/auth'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { listWarehouseAll, listGoods } from '@/api/bus/warehouse.js'
import {
  listWarehouseSnapshot,
  getBusWarehouseSnapshotExport,
  listSnapshotWarehouseBySteelMill,
  importBusWarehouseSnapshot,
  importStock,
} from '@/api/bus/warehouseSnapshot.js'
import { listOurCompanyAll } from '@/api/bus/index.js'
import VueJsonExcel from 'vue-json-excel'
import {
  listStock,
  getStockExport,
  updateStock,
  addStock,
  delStock,
  listStockWarehouseList
} from '@/api/bus/stock.js'
import {
  listProductMaterial,
  listProductSpec,
  listProductLength,
  queryProductUnique
} from '@/api/bus/product.js'
import { checkPermi } from '@/utils/permission'

export default {
  name: 'Select',
  mixins: [useColumnAutoWidth],
  dicts: ['bus_product_material'],
  components: {
    VueJsonExcel
  },
  data() {
    return {
      uploadLoading: false,
      fileList: [],
      // 米数
      lengthOptions: [],
      materialOptions: [],
      headersObj: {
        Authorization: 'Bearer ' + getToken()
      },
      isEdit: false,
      specificationOptions: [],
      companyOptions: [],
      queryParams: {
        deptId: null,
        steelMillIds: [],
        warehouseIds: [],
        material: [],
        specification: [],
        length: null,
        productType: null,
        pageNum: 1,
        pageSize: 100
      },
      queryMaterial:[],
      querySpecificationOptions: [],
      queryLengthOptions: [],
      querySpecificationOptionsSteel: [],
      queryLengthOptionsSteel: [],
      // 本方公司
      companyData: [
        { value: '1', label: '公司1' },
        { value: '2', label: '公司2' }
      ],
      // 仓库
      // 钢厂
      // 产品名称
      labelWidth: '100px',
      // 标签页
      activeName: 'first',
      // 查询参数
      total: 0,
      // 日期范围
      // dateRange: [],
      // 自有库存数据
      ownWareHouseList: [],
      // 自有库存：当前选中的行
      selectedOwnRows: [],
      // 用户导入参数
      upload: {
        // 是否显示弹出层（用户导入）
        open: false,
        // 弹出层标题（用户导入）
        title: '',
        // 是否禁用上传
        isUploading: false,
        // 是否更新已经存在的用户数据
        updateSupport: 0,
        // 设置上传的请求头部
        headers: { Authorization: 'Bearer ' + getToken() },
        // 上传的地址
        url: process.env.VUE_APP_BASE_API + '/system/user/importData'
      },

      // 钢厂库存
      panelListSteel: [
        { value: '1000', label: '总件数' },
        { value: '1000', label: '总重量' }
      ],
      // 查询参数
      queryParamsSteel: {
        pageNum: 1,
        pageSize: 100,
        steelMillIds: [],
        warehouseIds: [],
        material: [],
        productType: ''
      },
      totalSteel: 0,
      selectedSteelIds: [], // 钢厂库存已选中的 ID
      optionsSteelMill: [], // 钢厂
      optionsWarehouse: [], // 仓库
      optionsWarehouseAll: [], // 钢厂新增的仓库
      // 缓存变量
      cachedQueryParams: null,
      cachedQueryParamsSteel: null,
      cachedQueryMaterial: [],
      cachedOwnWareHouseList: null,
      cachedSteelWareHouseList: null,
      cachedTotal: 0,
      cachedTotalSteel: 0,
      steelWareHouseList: [
        {
          id: 1,
          ownCompany: '宝山钢铁集团有限公司',
          steelMill: '宝山钢铁集团有限公司',
          warehouse: '保税仓库A区',
          variety: '热轧卷板',
          material: 'Q235B',
          specification: '3.0 * 1250*C',
          meterCount: 1250.5,
          pieceWeight: 2850.75,
          pieceCount: 0,
          totalWeight: 0,
          plannedProductionQuantity: 0
        }
      ],
      // 导入

      // 新增对话框相关数据
      add: {
        title: '',
        open: false,
        form: {},
        rules: {
          steelMillId: [
            { required: true, message: '请选择钢厂', trigger: 'change' }
          ],
          warehouseId: [
            { required: true, message: '请选择仓库', trigger: 'change' }
          ],
          productType: [
            { required: true, message: '请选择品种', trigger: 'change' }
          ],
          length: [
            { required: true, message: '请选择米数', trigger: 'change' }
          ],
          material: [
            { required: true, message: '请输入材质', trigger: 'change' }
          ],
          specification: [
            { required: true, message: '请输入规格', trigger: 'blur' }
          ],
          pieceWeight: [
            { required: true, message: '请输入件重', trigger: 'blur' }
          ],
          quantity: [
            { required: true, message: '请输入件数', trigger: 'blur' }
          ],
          weight: [
            { required: true, message: '请输入总重量', trigger: 'blur' }
          ],
          plannedWeight: [
            { required: true, message: '请输入计划生产量', trigger: 'blur' }
          ],
          actualWeight: [
            { required: true, message: '请输入已生产量', trigger: 'blur' }
          ]
          // plannedDate: [
          //   { required: true, message: '请选择计划生产日期', trigger: 'change' }
          // ]
        }
      },

      // 导出相关配置
      showExcelExport: false,
      exportData: [],

      excelFields: {
        // 钢厂库存字段
        库存材质: 'material',
        规格: 'specification',
        米数: 'length',
        件重: 'pieceWeight',
        件数: 'quantity',
        总重量: 'weight',
        钢厂名称: 'steelMillName',
        仓库名称: 'warehouseName',
        计划生产量: 'plannedProductionQuantity',
        已生产量: 'actualWeight',
        未生产量: 'unfinishedWeight',
        计划生产日期: 'plannedDate',
        异常情况说明: 'abnormalDescription',
        导入消息: 'importMsg'
      },
      updateAllFlag: false,
    }
  },
  created() {
    this.getListOwn()
    this.getListSteelMill()
    this.getWarehouse(1)
    this.getCompanyList()
    this.getList()
    this.getSteelList()
    this.getSpecification()
    this.getMaterial()
    this.getLength()
  },
  activated() {
    if (this.cachedQueryParams) {
      this.queryParams = { ...this.cachedQueryParams }
    }
    if (this.cachedQueryParamsSteel) {
      this.queryParamsSteel = { ...this.cachedQueryParamsSteel }
    }
    if (this.cachedQueryMaterial) {
      this.queryMaterial = [...this.cachedQueryMaterial]
    }
    if (this.cachedOwnWareHouseList) {
      this.ownWareHouseList = [...this.cachedOwnWareHouseList]
    }
    if (this.cachedSteelWareHouseList) {
      this.steelWareHouseList = [...this.cachedSteelWareHouseList]
    }
    if (this.cachedTotal) {
      this.total = this.cachedTotal
    }
    if (this.cachedTotalSteel) {
      this.totalSteel = this.cachedTotalSteel
    }
    this.getList()
  },
  deactivated() {
    this.cachedQueryParams = { ...this.queryParams }
    this.cachedQueryParamsSteel = { ...this.queryParamsSteel }
    this.cachedQueryMaterial = [...this.queryMaterial]
    this.cachedOwnWareHouseList = [...this.ownWareHouseList]
    this.cachedSteelWareHouseList = [...this.steelWareHouseList]
    this.cachedTotal = this.total
    this.cachedTotalSteel = this.totalSteel
  }, 
  computed: {
    ownExcelFields() {
      const isAdmin = this.checkPermi(['bus:BusWarehouseSnapshot:admin'])
      const fields = {
        '钢厂': 'steelMillName',
        '库存材质': 'material',
        '规格': 'specification',
        '米数': 'length',
        '仓库': 'warehouseName',
        '仓库种类': {
          field: 'categoryType',
          callback: value => {
            if (value === 1) return '良品库'
            if (value === 2) return '不良品库'
            return ''
          }
        },
        '可下单件数': 'couldSaleQuantity',
        '可下单重量': 'couldSaleWeight'
      }

      if (isAdmin) {
        Object.assign(fields, {
          '可发货件数': 'couldDeliveryQuantity',
          '可发货重量': 'couldDeliveryWeight',
          '库存件数': 'quantity',
          '库存总量': 'weight',
          '库存成本单价': 'unitPriceAfter',
          '库存成本总金额': 'costTotalAmount',
          '已发货件数': 'lockQuantity',
          '已发货重量': 'lockWeight'
        })
      }

      Object.assign(fields, {
        '本方公司': 'deptName',
        '件重': 'pieceWeight'
      }) 
      return fields
    }
  },
  methods: {
    checkPermi,
    // 自有库存：钢厂变化 → 查询对应仓库（库存快照）
    onSteelMillChangeOwn(val) {
      this.queryParams.warehouseIds = []
      this.optionsWarehouse = []
      const steelMillId = Array.isArray(val) ? val[0] : val
      if (!steelMillId) {
        this.getWarehouse(1)
      }else{
        listSnapshotWarehouseBySteelMill(this.queryParams.steelMillIds).then(res => {
          const list = res.rows || res.data || []
          this.optionsWarehouse = list.map(item => ({
            label: item.warehouseName,
            value: item.id || item.warehouseId
          }))
        })
      } 
    },
    // 钢厂库存：钢厂变化 → 查询对应仓库（钢厂库存）
    onSteelMillChangeSteel(val) {
      this.queryParamsSteel.warehouseIds = []
      this.optionsWarehouse = []
      const steelMillId = Array.isArray(val) ? val[0] : val
      if (!steelMillId) {
        this.getWarehouse(2)
      }else{ 
        listWarehouseAll({ warehouseType: 2, steelMillIds: this.queryParamsSteel.steelMillIds }).then((res) => {
          this.optionsWarehouse = []
          if (res.code === 200 && res.rows.length > 0) {
            this.optionsWarehouse = res.rows.map((item) => ({
              label: item.warehouseName,
              value: item.id
            }))
          }
        })
      } 
    },
    handleChange(row) {
      row.needUpdate = true
    },
    handlePlannedWeightChange(row) {
      row.needUpdate = true
      row.Unproduced = (row.plannedWeight - row.actualWeight).toFixed(2)
    },
    handleQuantityChange(row) {
      row.needUpdate = true
      row.weight = Number(row.quantity * row.pieceWeight).toFixed(3)
      // 在表格编辑模式下，如果使用了自定义校验，可能需要更新验证状态
      this.$nextTick(() => {
        // 可以考虑触发表格行的更新
        this.$forceUpdate()
      })
    },
    onProductFieldChange() {
      const { steelMillId, material, specification, length } =
        this.add.form || {}
      if (!steelMillId || !material || !specification || !length) {
        this.add.form.pieceWeight = null
        this.$message.error('请选择钢厂、材质、规格、米数')
        return
      }
      const params = { steelMillId, material, specification, length }
      queryProductUnique(params)
        .then((res) => {
          let product = null
          if (res && res.code === 200) {
            if (Array.isArray(res.data) && res.data.length > 0) {
              product = res.data[0]
            } else if (Array.isArray(res.rows) && res.rows.length > 0) {
              product = res.rows[0]
            } else if (res.data && typeof res.data === 'object') {
              product = res.data
            }
          }
          if (!product) {
            this.$message.error('该钢厂不存在此产品')
            this.add.form.pieceWeight = null
            // 清除件重校验
            this.$nextTick(() => {
              if (this.$refs.addFormRef) {
                this.$refs.addFormRef.validateField('pieceWeight')
              }
            })
            return
          }
          const pw = Number(product.pieceWeight || 0)
          this.add.form.pieceWeight = pw
          this.add.form.productId = product.id
          // 自动填充件重后触发表单验证
          this.$nextTick(() => {
            if (this.$refs.addFormRef) {
              this.$refs.addFormRef.validateField('pieceWeight')
            }
          })
          if (this.add.form.quantity) {
            this.add.form.weight = (this.add.form.quantity * pw).toFixed(2)
            // 自动填充后触发表单验证
            this.$nextTick(() => {
              if (this.$refs.addFormRef) {
                this.$refs.addFormRef.validateField('weight')
              }
            })
          }
        })
        .catch(() => {
          this.$message.error('查询产品失败')
        })
    },
    // 钢厂改变时查询对应材质等
    onSteelMillChange() {
      const { steelMillId } = this.add.form || {}
      if (!steelMillId) {
        this.add.form.material = ''
        this.add.form.specification = ''
        this.add.form.length = ''
        this.add.form.pieceWeight = ''
        this.materialOptions = []
        this.specificationOptions = []
        this.lengthOptions = []
        // 清除校验
        this.$nextTick(() => {
          this.$refs.addFormRef.clearValidate([
            'material',
            'specification',
            'length'
          ])
        })
        return
      }
      listWarehouseAll({ warehouseType: 2, steelMillId: steelMillId,categoryType: 1 }).then((res) => {
        this.optionsWarehouseAll = []
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsWarehouseAll = res.rows.map((item) => ({
            label: item.warehouseName,
            value: item.id
          }))
        }
      })
      this.getMaterial({ steelMillId: steelMillId })
      this.getSpecification({ steelMillId: steelMillId })
      this.getLength({ steelMillId: steelMillId })
    },
    onMaterialChange() {
      console.log('更新了 :>> ')
      const { steelMillId } = this.add.form || {}
      this.specificationOptions = []
      this.lengthOptions = []
      this.add.form.specification = ''
      this.add.form.length = ''
      this.add.form.pieceWeight = ''
      // 清除校验防止立马报红
      this.$nextTick(() => {
        this.$refs.addFormRef.clearValidate(['specification', 'length'])
      })

      if (!steelMillId) {
        this.$message.error('请选择钢厂')
        return
      }
      this.getSpecification({
        steelMillId: steelMillId,
        material: this.add.form.material
      })
      this.getLength({
        steelMillId: steelMillId,
        material: this.add.form.material
      })
    },
    onSpecificationChange() {
      const { steelMillId } = this.add.form || {}
      if (!steelMillId) {
        this.$message.error('请选择钢厂')
        return
      }
      this.lengthOptions = []
      this.add.form.length = ''
      this.add.form.pieceWeight = ''
      // 清除校验防止立马报红
      this.$nextTick(() => {
        this.$refs.addFormRef.clearValidate(['length'])
      })
      this.getLength({
        steelMillId: steelMillId,
        material: this.add.form.material,
        specification: this.add.form.specification
      })
    },

    // 查询产品材质
    getMaterial(query) {
      listProductMaterial(query).then((res) => {
        if (res.code === 200) {
          this.materialOptions = res.rows.map((item) => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 查询产品规格
    getSpecification(query) {
      listProductSpec(query).then((res) => {
        if (res.code === 200) {
          this.specificationOptions = res.rows.map((item) => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 查询产品米数
    getLength(query) {
      listProductLength(query).then((res) => {
        if (res.code === 200) {
          this.lengthOptions = res.data.map((item) => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 计算总重量
    calculateWeight() {
      // 如果件重存在
      if (!this.add.form.pieceWeight) {
        this.$message.error('钢厂、材质、规格、米数 无对应产品！请确认。')
        return
      }
      // 如果件数存在
      if (!this.add.form.quantity) {
        this.$message.error('请输入件数')
        return
      }
      this.add.form.weight = Number(this.add.form.quantity * this.add.form.pieceWeight).toFixed(3)
      // 自动填充后触发表单验证
      this.$nextTick(() => {
        if (this.$refs.addFormRef) {
          this.$refs.addFormRef.validateField('weight')
        }
      })
    },
    upLoadExcel(file, type) {
      console.log('upLoadExcel 方法被调用', file)
      console.log('type 方法被调用', type)
      const that = this
      const formData = new FormData()
      let uploadPromise
      formData.append('file', file.file)
      if (file.file) {
        if (type === 'inAdd') {
          uploadPromise = importBusWarehouseSnapshot(formData)
        } else if (type === 'update') {
          uploadPromise = importStock(formData)
        }
        const timeoutPromise = new Promise(
          (_, reject) => setTimeout(() => reject(new Error('请求超时')), 180000) // 180000 毫秒 = 3 分钟
        )
        Promise.race([uploadPromise, timeoutPromise])
          .then((res) => {
            if (res !== undefined) {
              this.getList()
              this.getSteelList()

              // 导入成功后将返回的数据导出到Excel
              if (res.data && Array.isArray(res.data)) {
                console.log('导入数据', res.data)
                this.$message.error(res.msg || '导入数据失败')
                this.exportData = res.data
                this.showExcelExport = true
                this.$nextTick(() => {
                  // 触发导出按钮的点击事件
                  if (this.$refs.excelExport) {
                    this.$refs.excelExport.$el.click()
                  }
                  // 重置导出状态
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
    handleCancel(row) {
      this.getList()
      this.isEdit = false
    },
    // 钢厂库存表格多选事件
    handleSteelSelectionChange(selection) {
      this.selectedSteelIds = selection.map(item => item.id)
    },
    // 自有库存表格多选事件
    handleOwnSelectionChange(selection) {
      this.selectedOwnRows = selection
    },
    // 自有库存行高亮（选中行整行高亮）
    ownRowClassName({ row }) {
      const rowKey = this.getOwnRowKey(row)
      const selected = this.selectedOwnRows.some(item => this.getOwnRowKey(item) === rowKey)
      return selected ? 'row--selected' : ''
    },
    // 自有库存唯一键：优先 row.id，不存在则用业务字段拼接
    getOwnRowKey(row) {
      if (!row) return ''
      const id = row.id
      if (id !== undefined && id !== null) return String(id)
      return [
        row.steelMillName,
        row.warehouseName,
        row.material,
        row.specification,
        row.length,
        row.categoryType
      ]
        .map(v => (v === undefined || v === null ? '' : String(v)))
        .join('|')
    },
    // 删除钢厂库存（支持单个和批量）
    handleDeleteSteel(row) {
      const isBatch = !row || !row.id
      const ids = isBatch ? this.selectedSteelIds.join(',') : row.id
      const count = isBatch ? this.selectedSteelIds.length : 1

      if (!ids) {
        this.$message.warning('请先勾选需要删除的数据！')
        return
      }

      const confirmMsg = isBatch ? `确定要删除选中的 ${count} 条数据吗？` : '确定要删除该数据吗？'

      this.$confirm(confirmMsg, '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        delStock(ids).then(res => {
          if (res.code === 200) {
            this.$message.success('删除成功')
            this.getSteelList()
            if (isBatch) {
              this.selectedSteelIds = []
            }
          }
        })
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },
    /** 查询列表 */
    getList() {
      this.loading = true
      const { steelMillIds, warehouseIds, material, specification } = this.queryParams
      const params = {
        ...this.queryParams,
        steelMillIds: Array.isArray(steelMillIds) ? steelMillIds.join(',') : steelMillIds,
        warehouseIds: Array.isArray(warehouseIds) ? warehouseIds.join(',') : warehouseIds,
        material: Array.isArray(material) ? material.join(',') : material,
        specification: Array.isArray(specification) ? specification.join(',') : specification
      }
      const queryMaterial = this.queryMaterial
      if (Array.isArray(queryMaterial) && queryMaterial.length) {
        params.material = queryMaterial.join(',')
      }
      listWarehouseSnapshot(params).then((res) => {
        this.ownWareHouseList = res.rows
        this.total = res.total
        this.loading = false
        this.autoFitColumns('ownTable')
      })
    },
    /** 查询钢厂库存列表 */
    getSteelList() {
      this.loading = true
      const { steelMillIds, warehouseIds, material, specification } = this.queryParamsSteel
      const params = {
        ...this.queryParamsSteel,
        steelMillIds: Array.isArray(steelMillIds) ? steelMillIds.join(',') : steelMillIds,
        warehouseIds: Array.isArray(warehouseIds) ? warehouseIds.join(',') : warehouseIds,
        material: Array.isArray(material) ? material.join(',') : material,
        specification: Array.isArray(specification) ? specification.join(',') : specification
      }
      listStock(params).then((res) => {
        this.steelWareHouseList = res.rows.map((item) => ({
          ...item,
          Unproduced: item.plannedWeight - item.actualWeight
        }))
        this.totalSteel = res.total
        this.loading = false
        this.autoFitColumns('steelTable')
      })
    },
    getCompanyList() {
      listOurCompanyAll().then((res) => {
        if (res.code === 200) {
          this.companyOptions = res.data
        }
      })
    },
    // 获取钢厂全部数据
    getListSteelMill() {
      listSteelMill().then((res) => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsSteelMill = res.rows.map((item) => ({
            label: item.supplierName,
            value: item.id
          }))
        }
      })
    },
    // 切换tab时调用
    switchTab(tab) {
      if (tab.name === 'first') {
        this.getWarehouse(1)
      } else if (tab.name === 'second') {
        this.getWarehouse(2)
      }
    },
    // 获取仓库全部数据
    getWarehouse(warehouseType, steelMillId) {
      listWarehouseAll({ warehouseType: warehouseType, steelMillId: steelMillId }).then((res) => {
        this.optionsWarehouse = []
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsWarehouse = res.rows.map((item) => ({
            label: item.warehouseName+(item.categoryType==1?'':'（不良品库）'),
            value: item.id
          }))
        }
      })
    },
    // 获取统计数据
    getpanelList() {
      console.log('暂未实现 :>> ', '暂未实现')
    },
    getListOwn() {
      console.log(this.queryParams)
    },
    getListSteel() {
      listWarehouseSnapshot(this.queryParamsSteel).then((res) => {
        this.steelWareHouseList = res.rows
        this.totalSteel = res.total
      })
    },
    /** 搜索按钮操作 */
    handleQueryOwn() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    // 材质变化 -- 查规格米数
    onQueryMaterialChange() {
      this.queryParams.specification = null
      this.queryParams.length = null
      this.querySpecificationOptions = []
      this.queryLengthOptions = []
      let material = this.queryMaterial
      if (Array.isArray(material)) {
        if (!material.length) {
          return
        }
        material = material[0]
      } else if (!material) {
        return
      }
      listProductSpec({ material }).then(res => {
        if (res.code === 200) {
          this.querySpecificationOptions = (res.rows || []).map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 规格变化 --- 查米数
    onQuerySpecificationChange() {
      this.queryParams.length = null
      this.queryLengthOptions = []
      let material = this.queryMaterial
      if (Array.isArray(material)) {
        if (!material.length) {
          return
        }
        material = material[0]
      }
      if (!material || !this.queryParams.specification) return
      listProductLength({
        material,
        specification: this.queryParams.specification[0]
      }).then(res => {
        if (res.code === 200) {
          this.queryLengthOptions = (res.data || []).map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 材质变化 -- 钢厂库存，查规格
    onQueryMaterialChangeSteel() {
      this.queryParamsSteel.specification = null
      this.queryParamsSteel.length = null
      this.querySpecificationOptionsSteel = []
      this.queryLengthOptionsSteel = []
      let material = this.queryParamsSteel.material
      if (Array.isArray(material)) {
        if (!material.length) return
        material = material[0]
      } else if (!material) {
        return
      }
      listProductSpec({ material }).then(res => {
        if (res.code === 200) {
          this.querySpecificationOptionsSteel = (res.rows || []).map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 规格变化 -- 钢厂库存，查米数
    onQuerySpecificationChangeSteel() {
      this.queryParamsSteel.length = null
      this.queryLengthOptionsSteel = []
      let material = this.queryParamsSteel.material
      if (Array.isArray(material)) {
        if (!material.length) return
        material = material[0]
      }
      if (!material || !this.queryParamsSteel.specification || !this.queryParamsSteel.specification.length) return
      listProductLength({
        material,
        specification: this.queryParamsSteel.specification[0]
      }).then(res => {
        if (res.code === 200) {
          this.queryLengthOptionsSteel = (res.data || []).map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },

    handleQuerySteel() {
      this.queryParamsSteel = {
        pageNum: 1,
        pageSize: 100,
        steelMillIds: [],
        warehouseIds: [],
        material: [],
        productType: ''
      }
      this.getListSteel()
    },
    /** 重置按钮操作 */
    resetQueryOwn() {
      this.queryParams = {
        deptId: null,
        steelMillIds: [],
        warehouseIds: [],
        material: [],
        specification: [],
        length: null,
        productType: null,
        pageNum: 1,
        pageSize: 100
      }
      this.queryMaterial=[]
      this.querySpecificationOptions = []
      this.queryLengthOptions = []
      this.handleQueryOwn()
      this.getWarehouse(1)
    },
    updateKc() {
      this.getSteelList()
      this.$message.success('更新成功')
    },
    resetQuerySteel() {
      this.queryParamsSteel = {
        pageNum: 1,
        pageSize: 100,
        steelMillIds: [],
        warehouseIds: [],
        material: [],
        specification: [],
        length: null,
        productType: ''
      }
      this.querySpecificationOptionsSteel = []
      this.queryLengthOptionsSteel = []
      this.getSteelList()
      this.getWarehouse(2)
    },
    // 钢厂库存导出
    async handleExportGc() {
      const { steelMillIds, warehouseIds, material, specification } = this.queryParamsSteel
      const params = {
        ...this.queryParamsSteel,
        steelMillIds: Array.isArray(steelMillIds) ? steelMillIds.join(',') : steelMillIds,
        warehouseIds: Array.isArray(warehouseIds) ? warehouseIds.join(',') : warehouseIds,
        material: Array.isArray(material) ? material.join(',') : material,
        specification: Array.isArray(specification) ? specification.join(',') : specification
      }
      try {
        const res = await getStockExport(params)
        this.downloadFile(res, 1) // 复用上面的通用下载方法
      } catch (e) {
        console.error(e)
        this.$message.error('导出失败')
      }
    },
    /** 导出按钮操作 */
    async handleExport() {
      // 已改用 vue-json-excel 纯前端导出，详见模板及 ownExcelFields 计算属性
    },
    downloadFile(axiosRes, type) {
      const blob = axiosRes.data || axiosRes // 兼容只传 Blob
      let fileName
      if (type === 1) {
        fileName = `钢厂库存明细_${new Date().getTime()}.xlsx` // 后端没给文件名时默认
      } else {
        fileName = `自有库存明细_${new Date().getTime()}.xlsx` // 后端没给文件名时默认
      }
      if (window.navigator && window.navigator.msSaveOrOpenBlob) {
        // IE/Edge
        window.navigator.msSaveOrOpenBlob(blob, fileName)
      } else {
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.style.display = 'none'
        link.href = url
        link.download = fileName
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
      }
      this.$message.success('导出成功')
    },
    // 操作列
    // 自有库存表格合计方法
    getOwnSummaries(param) {
      const { columns, data } = param
      const sums = []

      columns.forEach((column, index) => {
        if (
          column.property === 'categoryType' ||
          column.property === 'productType' ||
          column.property === 'material' ||
          column.property === 'specification' ||
          column.property === 'length' ||
          column.property === 'pieceWeight'
        ) {
          sums[index] = ''
          return
        }

        // 数值类型的列进行求和
        if (
          column.property === 'couldDeliveryQuantity' ||
          column.property === 'couldDeliveryWeight' ||
          column.property === 'couldSaleQuantity' ||
          column.property === 'couldSaleWeight' ||
          column.property === 'pieceWeight' ||
          column.property === 'quantity' ||
          column.property === 'weight' ||
          column.property === 'lockWeight' ||
          column.property === 'weightAfter' ||
          column.property === 'costTotalAmount'
        ) {
          const values = data
            .filter((item) => item.id)
            .map((item) => Number(item[column.property] || 0))
          if (!values.every((value) => isNaN(value))) {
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
    // 钢厂库存合计
    getStockSummaries(param) {
      const { columns, data } = param
      const sums = []

      columns.forEach((column, index) => {
        // 类型、品种、库存材质、规格不参与合计
        if (
          column.property === 'warehouseName' ||
          column.property === 'abnormalDescription' ||
          column.property === 'material' ||
          column.property === 'specification' ||
          column.property === 'length' ||
          column.property === 'pieceWeight' ||
          column.label === '操作'
        ) {
          sums[index] = ''
          return
        }

        // 数值类型的列进行求和
        const values = data.map((item) => Number(item[column.property] || 0))
        if (!values.every((value) => isNaN(value))) {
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

    // 保存
    async saveClick() {
      this.updateAllFlag = true
      for (const index of this.steelWareHouseList) {
        if (index.needUpdate) {
          const params = {
            id: index.id,
            quantity: index.quantity ? Number(index.quantity) : null, // 件数
            weight: index.weight ? Number(index.weight) : null, // 重量
            plannedWeight: index.plannedWeight ? Number(index.plannedWeight) : null, // 计划生产量
            actualWeight: index.actualWeight ? Number(index.actualWeight) : null, // 已生产量
            plannedDate: index.plannedDate, // 计划生产日期
            abnormalDescription: index.abnormalDescription // 异常情况说明
          }
          try {
            const res = await updateStock(params)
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
      this.getSteelList()
    },
    // 编辑
    updateClick(row) {
      this.isEdit = true
    },
    /** 导入按钮操作 */
    handleImport() {
      this.upload.title = '初始库存导入'
      this.upload.open = true
    },
    /** 下载模板操作 */
    importTemplate() {
      this.download(
        'system/user/importTemplate',
        {},
        `user_template_${new Date().getTime()}.xlsx`
      )
    },
    // 文件上传中处理
    handleFileUploadProgress(event, file, fileList) {
      this.upload.isUploading = true
    },
    // 文件上传成功处理
    handleFileSuccess(res, file, fileList) {
      this.upload.open = false
      this.upload.isUploading = false
      this.$refs.upload.clearFiles()
      this.$alert(
        "<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" +
          res.msg +
          '</div>',
        '导入结果',
        { dangerouslyUseHTMLString: true }
      )
      this.getListOwn()
    },
    handleImportTemplate() {
      this.download(
        'bus/stock/importTemplate',
        {},
        `钢厂库存导入模板_${new Date().getTime()}.xlsx`
      )
    },
    // 提交上传文件
    submitFileForm() {
      this.$refs.upload.submit()
    },
    // 新增按钮操作
    handleAdd() {
      this.resetAdd()
      this.add.open = true
      this.add.title = '添加钢厂库存'
    },
    // 重置新增表单
    resetAdd() {
      this.add.form = {
        steelMillId: null,
        warehouseId: null,
        productType: null,
        length: null,
        material: null,
        specification: null,
        pieceWeight: null,
        quantity: null,
        weight: null,
        plannedWeight: null,
        actualWeight: null,
        plannedDate: null,
        abnormalDescription: null
      }
      this.$nextTick(() => {
        if (this.$refs.addFormRef) {
          this.$refs.addFormRef.clearValidate()
        }
      })
    },
    // 新增提交
    submitAddForm() {
      this.onProductFieldChange()
      this.$refs.addFormRef.validate((valid) => {
        if (valid) {
          addStock(this.add.form)
            .then((res) => {
              if (res.code === 200) {
                this.$modal.msgSuccess('新增成功')
                this.add.open = false
                this.getSteelList()
              } else {
                this.$modal.msgError(res.msg || '新增失败')
              }
            })
            .catch((err) => {
              this.$modal.msgError('新增失败')
              console.error(err)
            })
        }
      })
    },
    // 取消新增
    cancelAdd() {
      this.add.open = false
    }
  }
}
</script>
<style scoped>
.panel {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  font-size: 14px;
}

.steelPanel {
  width: 40%;
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  font-size: 14px;
}

.cell {
  flex: 1;
  background: #fff;
  border-radius: 4px;
  padding: 16px;
  text-align: center;
  border: 1px solid #ddd;
}

.steelCell {
  flex: 1;
  background: #fff;
  border-radius: 4px;
  padding: 16px;
  text-align: center;
  border: 1px solid #ddd;
}

.cell .value {
  margin-bottom: 10px;
}

.steelCell .value {
  margin-bottom: 10px;
}

::v-deep .el-table .row--selected td {
  background-color: #fdf1d7 !important;
}
</style>
