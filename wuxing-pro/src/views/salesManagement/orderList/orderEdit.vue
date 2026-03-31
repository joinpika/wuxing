<template>
  <div class="container">
    <div class="form-head mb-10">
      <div class="font-bold mb-20">单位信息</div>
      <el-form :model="searchForm" label-width="120px" class="demo-form-inline">
        <el-row>
          <el-col :span="12">
            <el-form-item label="项目名称：" prop="projectName">
              <div class="project-input-wrapper">
                <el-input v-model="searchForm.projectName" type="textarea" :rows="2" placeholder="请选择项目"
                  class="form-input" readonly :disabled="!orderAllUnshipped" @focus="openProjectDialog" />
                <i
                  v-if="searchForm.projectName && orderAllUnshipped"
                  class="el-icon-circle-close project-clear-icon"
                  @mousedown.prevent
                  @click="clearProject"
                />
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="项目别称：" prop="projectAlias">
              <el-input v-model="searchForm.projectAlias" type="textarea" :rows="2" placeholder="请选择项目"
                class="form-input" readonly clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="row-form">
          <el-col :span="6">
            <el-form-item label="客户名称：" prop="customerId">
              <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input" clearable filterable
                :disabled="!orderAllUnshipped" @change="onCustomerChange">
                <el-option v-for="item in customerNameOptions" :key="item.value" :label="item.label"
                  :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="ownCompanyId" label="本方公司：">
              <el-select v-model="searchForm.ownCompanyId" placeholder="请选择" class="form-input" clearable filterable
                :disabled="!orderAllUnshipped" @change="getDeptByCompanyId">
                <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="业务员：">
              <el-select v-model="searchForm.salesman" :disabled="!orderAllUnshipped" placeholder="请选择"
                class="form-input" clearable filterable>
                <el-option v-for="item in salesmanOptions" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="部门：" prop="department">
              <el-select v-model="searchForm.department" :disabled="!orderAllUnshipped" placeholder="请选择"
                class="form-input" clearable filterable>
                <el-option v-for="item in departmentOptions" :key="item.value" :label="item.label"
                  :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="row-form">
          <el-col :span="6">
            <el-form-item label="开单人：" prop="invoicePerson">
              <el-select v-model="searchForm.invoicePerson" :disabled="!orderAllUnshipped" placeholder="请选择"
                class="form-input" clearable filterable>
                <el-option v-for="item in invoicePersonOptions" :key="item.value" :label="item.label"
                  :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="开单人日期：" prop="invoiceDate">
              <el-date-picker v-model="searchForm.invoiceDate" type="date" :disabled="!orderAllUnshipped"
                value-format="yyyy-MM-dd" placeholder="请选择" class="form-input" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="选择担保人：">
              <el-select v-model="searchForm.guarantor" :disabled="!orderAllUnshipped" placeholder="请选择"
                class="form-input" clearable filterable>
                <el-option v-for="item in guarantorOptions" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <div class="form-line font-gray margin-form">
          <!-- 使用 financialSummary 渲染统计项 -->
          <div v-for="(item, index) in financialSummary" :key="index" class="mr-20 mb-10"
            :style="item.color ? { color: item.color } : null">
            {{ item.label }}：{{ item.value }}
          </div>
        </div>
        <el-row class="row-form">
          <el-col :span="6">
            <el-form-item label="运费结算路线：" prop="settlementRoute">
              <el-select v-model="searchForm.settlementRoute" placeholder="请选择" clearable filterable
                :disabled="!orderAllUnshipped" class="form-input" @change="onSettlementRouteChange">
                <el-option v-for="item in settleFullAddressList" :key="item.value" :label="item.label"
                  :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="发货省份：">
              <el-select v-model="searchForm.deliveryProvince" placeholder="请选择" clearable filterable
                :disabled="!orderAllUnshipped" class="form-input" @change="onDeliveryProvinceChange">
                <el-option v-for="item in deliveryProvinceList" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="收货区域：">
              <el-select v-model="searchForm.receiveRegion" placeholder="请选择" class="form-input" clearable filterable
                :disabled="!orderAllUnshipped" @change="onReceiveRegionChange">
                <el-option v-for="item in receiveRegionList" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="单号：">
              <el-input v-model="searchForm.orderNum" placeholder="请输入" class="form-input"
                :disabled="!orderAllUnshipped" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="收货信息：" prop="receiveInfo">
              <el-input v-model="searchForm.receiveInfo" type="textarea" :rows="2" :disabled="!orderAllUnshipped"
                placeholder="请输入收货人和手机号，例如：张三18911112222/李四15311112222" class="form-input" @change="handleReceiveInfoChange" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收货地址：" prop="receiveAddress">
              <el-input v-model="searchForm.receiveAddress" type="textarea" :rows="2" :disabled="!orderAllUnshipped"
                placeholder="请输入" class="form-input" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="发货要求：">
              <el-input v-model="searchForm.deliveryRequirements" type="textarea" :rows="2"
                :disabled="!orderAllUnshipped" placeholder="请输入" class="form-input" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="订单备注：">
              <el-input v-model="searchForm.orderRemark" :disabled="!orderAllUnshipped" type="textarea" :rows="2"
                placeholder="请输入" class="form-input" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="是否需要开票：" prop="isInvoice">
              <el-radio-group v-model="searchForm.isInvoice" :disabled="!orderAllUnshipped">
                <el-radio label="1">是</el-radio>
                <el-radio label="0">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="是否框架合同：" prop="isFrameContract">
              <el-radio-group v-model="searchForm.isFrameContract" :disabled="!orderAllUnshipped"
                @change="onFrameContractChange">
                <el-radio label="1">是</el-radio>
                <el-radio label="0">否</el-radio>
                <el-radio label="2">锁价合同</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item v-if="searchForm.isFrameContract == '1' || searchForm.isFrameContract == '2'" label="选择合同：" prop="contractId">
              <el-select v-model="searchForm.contractId" :disabled="!orderAllUnshipped" placeholder="请选择"
                class="form-input" clearable filterable @change="onContractChange">
                <el-option v-for="item in contractOptions" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="saleDatas.length <= 1 ? 6 : 6">
            <el-form-item label="附件：" prop="fileContract">
              <multiple-upload v-model="searchForm.fileContract" />
            </el-form-item>
          </el-col>
          <el-col :span="18">
            <div style="display:flex; font-size: 14px;">
              <div class="mb-10 mt-10  m-flex" style="display: flex; gap:20px; align-items: flex-start;">
                销售加价规则：
                <div style="display: flex; flex-direction: column; gap: 4px;">
                  <div v-for="item in saleDatas" :key="item.id" style="display: flex;">
                    <template v-if="item.referenceRegionMill === '无参考区域'">
                      <div>无参考区域；</div>
                    </template>
                    <template v-else>
                      <div>
                        {{ item.referenceRegionMill }}{{ item.dailyFourEPrice }}元，
                        {{ item.material }}（{{ item.salesMarkupAmount }}元）
                        运费{{ item.salesShippingFee }}元；
                      </div>
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="form-head mb-10">
      <el-tabs v-model="activeName">
        <el-tab-pane label="新增库存物资信息" name="first">
          <el-button @click="onAddOtherItem" class="mb-10" icon="el-icon-plus" type="primary" plain
            size="mini">其他费用</el-button>
          <el-select v-model="searchForm.lockDate" style="margin: 0 10px;" placeholder="请选择询价日期" filterable clearable @change="refreshAddedItemsPrices">
            <el-option v-for="item in lockDateList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
          <el-table border :data="addedItems" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            @selection-change="handleAddedItemsSelectionChange" show-summary :summary-method="getTableSummaries">
            <el-table-column align="center" type="selection" width="55" fixed />
            <el-table-column label="序号" align="center" type="index" />
            <el-table-column prop="deptName" label="本方公司" align="center" />
            <el-table-column prop="material" label="库存材质" align="center" />
            <el-table-column label="合同材质" align="center" prop="contractMaterial" width="120">
              <template slot-scope="scope">
                <el-select v-if="scope.row.itemType === 1" v-model="scope.row.contractMaterial" placeholder="请选择"
                  filterable clearable :disabled="Number(scope.row.settleWeight || 0) > 0"
                  @change="handleContractMaterialChange($event, scope.row)">
                  <el-option v-for="item in contractMaterialList" :key="item" :label="item" :value="item" />
                </el-select>
                <el-input v-else v-model="scope.row.contractMaterial" placeholder="请输入其他费用名称" />
              </template>
            </el-table-column>
            <el-table-column prop="specification" label="规格" align="center" />
            <el-table-column prop="length" label="米数" align="center" />
            <el-table-column prop="steelMillName" label="钢厂" align="center" />
            <el-table-column prop="warehouseName" label="仓库" align="center" />
            <el-table-column prop="couldSaleQuantity" label="可下单件数" align="center" width="90"/>
            <el-table-column prop="couldSaleWeight" label="可下单重量" align="center" width="90" />
            <el-table-column prop="pieceWeight" label="件重" align="center" />
            <!-- 件数（可编辑） -->
            <el-table-column label="件数" align="center" width="90">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.lockQuantityOn" type="number" placeholder="请输入件数" :min="0"
                  @focus="clearZero(scope.row, 'lockQuantityOn')" @blur="fillZero(scope.row, 'lockQuantityOn')"
                  @input="calcWeight(scope.row)" />
              </template>
            </el-table-column>
            <!-- 重量（可编辑） -->
            <el-table-column label="重量" align="center" width="120">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.pieceWeightOn" type="number" placeholder="请输入重量" :min="0"
                  @focus="clearZero(scope.row, 'pieceWeightOn')" @blur="fillZero(scope.row, 'pieceWeightOn')"
                  @input="validateWeight(scope.row)" />
                <!-- 实时提示 -->
                <div v-if="scope.row.weightError" style="color:#f56c6c;font-size:13px;line-height:1.3;margin-top: 2px;">
                  不能小于已发货重量 {{ scope.row.deliveryedWeight || 0 }}
                </div>
              </template>
              <!-- @blur="validateWeight(scope.row)" -->
            </el-table-column>
            <el-table-column prop="deliveryedWeight" label="已发货重量" align="center"  width="90"/>
            <el-table-column prop="unDeliveredWeight" label="未发货重量" align="center" width="90" />
            <el-table-column prop="totalPrice" label="销售参考单价/元" align="center"  width="120"/>
            <!-- 销售单价（可编辑） -->
            <el-table-column label="销售单价/元" align="center" width="100">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.totalPriceChange" type="number" placeholder="请输入销售单价"
                  :disabled="scope.row.invoicedAmount !== 0 && scope.row.itemType === 1" />
              </template>
            </el-table-column>
            <el-table-column prop="amount" label="总价/元" align="center" width="100">
              <template slot-scope="scope">
                <el-input v-if="scope.row.itemType === 2" v-model.number="scope.row.amount" type="number" :min="0"
                  placeholder="请输入总价" />
                <span v-else :class="{ 'amount-over': isOverMax(scope.row) }">
                  {{ getTotalAmount(scope.row) }}
                </span>
                <!-- 超过 8 位红色提示 -->
                <div v-if="isOverMax(scope.row)" class="over-tip">
                  不能超过8位整数！
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="unitPriceAfter" label="库存成本单价" align="center" width="100"/>
            <el-table-column prop="unitPriceAfterAmount" label="库存成本总价" align="center" width="100">
              <template slot-scope="scope">
                {{ getUnitPriceAfterAmount(scope.row) }}
              </template>
            </el-table-column>
            <el-table-column prop="purchaseCostPrice" label="采购成本单价" align="center" width="100"/>
            <el-table-column prop="purchaseCostAmount" label="采购成本总价" align="center" width="110">
              <template slot-scope="scope">
                <span :class="{ 'amount-over': isOverMax(scope.row) }">
                  {{ getTotalSaleAmount(scope.row) }}
                </span>
                <!-- 超过 8 位红色提示 -->
                <div v-if="isOverMax(scope.row)" class="over-tip">
                  不能超过8位整数！
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="wlsjfjdj" label="物流结算运价单价" align="center" width="130"/>
            <el-table-column prop="wlsjfzj" label="运价总金额" align="center" width="90"/>
            <el-table-column prop="xsckj" label="销售参考利润单价" align="center" width="130"/>
            <el-table-column prop="xscklr" label="销售参考利润" align="center" width="100"/>
            <el-table-column prop="ml" label="毛利" align="center"/>
            <el-table-column prop="referenceRegionMill" label="参考区域+钢厂" align="center" width="110"/>
            <el-table-column prop="dailyFourEPrice" label="每日400E网价" align="center" width="110"/>
            <el-table-column prop="priceGap" label="极差" align="center" />
            <el-table-column prop="salesMarkup" label="销售加价" align="center" />
            <el-table-column prop="salesShippingFee" label="销售发货运费" align="center" width="100"/>
            <el-table-column label="操作" width="150" fixed="right" align="center">
              <template slot-scope="scope">
                <el-button v-if="scope.row.deliveryedWeight === 0 || scope.row.itemType === 2" size="small" type="text"
                  style="color: #f56c6c;" @click="handleDelete(scope.row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
    <div class="form-head mb-20" style="margin-bottom: 60px;">
      <el-tabs v-model="activeNameNew" @tab-click="handleClickNew">
        <el-tab-pane label="自有库存" name="first">
          <el-row>

            <el-col :span="24">
              <el-form :inline="true" :model="searchFormData" label-width="60px">
                <el-form-item label="材质：">
                  <el-select v-model="searchFormData.material" placeholder="请选择" class="form-input-select" filterable
                    clearable multiple>
                    <el-option v-for="item in materialList" :key="item" :label="item" :value="item" />
                  </el-select>
                </el-form-item>
                <el-form-item label="规格：">
                  <el-select v-model="searchFormData.specification" placeholder="请选择" class="form-input-select"
                    filterable clearable multiple>
                    <el-option v-for="item in guigeList" :key="item" :label="item" :value="item" />
                  </el-select>
                </el-form-item>
                <el-form-item label="钢厂：">
                  <el-select v-model="searchFormData.steelMillIds" placeholder="请选择" class="form-input-select"
                    filterable clearable multiple @change="onSteelMillChange">
                    <el-option v-for="item in steelMillIdList" :key="item.value" :label="item.label"
                      :value="item.value" />
                  </el-select>
                </el-form-item>
                <el-form-item label="仓库：">
                  <el-select v-model="searchFormData.warehouseIds" placeholder="请选择" class="form-input-select"
                    filterable clearable multiple>
                    <el-option v-for="item in warehouseIdList" :key="item.value" :label="item.label"
                      :value="item.value" />
                  </el-select>
                </el-form-item>
                <el-form-item label=" ">
                  <el-button type="primary" @click="getList">搜索</el-button>
                  <el-button @click="handleReset">重置</el-button>
                </el-form-item>
              </el-form>
            </el-col>
          </el-row>
          <div>
            <el-button icon="el-icon-plus" type="primary" @click="handleAddToOrder">加入订单</el-button>
          </div>
          <!-- 目标表格001 -->
          <el-table ref="ownTable" border :data="ownInventory" style="width: 100%" class="mt-10"
            :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600" show-summary
            :summary-method="getTableSummaries" @selection-change="handleOwnedSelectionChange"
            @row-click="handleRowClick">
            <el-table-column type="selection" align="center" width="50" :selectable="checkSelectable" />
            <el-table-column prop="deptName" label="本方公司" align="center" />
            <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
            <el-table-column prop="material" label="材质" align="center" />
            <el-table-column prop="specification" label="规格" align="center" />
            <el-table-column prop="length" label="米数" align="center" />
            <el-table-column prop="steelMillName" label="钢厂" align="center" />
            <el-table-column prop="warehouseName" label="仓库" align="center" />
            <el-table-column prop="pieceWeight" label="件重（吨/件）" align="center" />
            <el-table-column prop="couldSaleQuantity" label="可下单件数" align="center" />
            <el-table-column prop="couldSaleWeight" label="可下单重量" align="center" />
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="lockQuantity" label="已发货件数"
              align="center" />
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="lockWeight" label="已发货重量"
              align="center" />
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="orderQuantity" label="已下单件数"
              align="center" />
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="orderWeight" label="已下单重量"
              align="center" />
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="purchaseUnit"
              label="每日采购成本（单价）" align="center" />
            <!-- <el-table-column prop="receiveRegion" label="收货区域" align="center" width="200" /> -->
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="logisticsFee" label="参考运费单价"
              align="center" />
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="totalPrice" label="总成本"
              align="center" />
            <!-- <el-table-column prop="zpx" label="总排序" align="center" fixed="right" width="200" /> -->
          </el-table>
          <div class="text-right mt-10">
            <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
              :page-size.sync="searchFormData.pageSize" :current-page.sync="searchFormData.pageNum"
              @size-change="handleSizeChangeOwn" @current-change="handleCurrentChangeOwn" />
          </div>
        </el-tab-pane>
        <el-tab-pane label="钢厂库存" name="second">
          <el-row>
            <el-col :span="24">
              <el-form :inline="true" :model="searchFormSub" label-width="60px">
                <el-form-item label="材质：">
                  <el-select v-model="searchFormSub.material" placeholder="请选择" class="form-input-select" filterable
                    clearable multiple>
                    <el-option v-for="item in materialList" :key="item" :label="item" :value="item" />
                  </el-select>
                </el-form-item>
                <el-form-item label="规格：">
                  <el-select v-model="searchFormSub.specification" placeholder="请选择" class="form-input-select"
                    filterable clearable multiple>
                    <el-option v-for="item in guigeList" :key="item" :label="item" :value="item" />
                  </el-select>
                </el-form-item>
                <el-form-item label="钢厂：">
                  <el-select v-model="searchFormSub.steelMillIds" placeholder="请选择" class="form-input-select" filterable
                    clearable @change="(val) => onSteelMillChange(val, 'sub')" multiple>
                    <el-option v-for="item in steelMillIdList" :key="item.value" :label="item.label"
                      :value="item.value" />
                  </el-select>
                </el-form-item>
                <el-form-item label="仓库：">
                  <el-select v-model="searchFormSub.warehouseIds" placeholder="请选择" class="form-input-select" filterable
                    clearable multiple>
                    <el-option v-for="item in warehouseIdListSub" :key="item.warehouseId" :label="item.warehouseName"
                      :value="item.warehouseId" />
                  </el-select>
                </el-form-item>
                <el-form-item label=" ">
                  <el-button type="primary" @click="getSteelList">搜索</el-button>
                  <el-button @click="resetQuerySteel">重置</el-button>
                </el-form-item>
              </el-form>
            </el-col>
          </el-row>
          <el-table ref="steelTable" border :data="steelWareHouseList" style="width: 100%" show-summary
            :summary-method="getTableSummaries">
            <el-table-column prop="steelMillName" label="钢厂" align="center" />
            <el-table-column prop="warehouseName" label="仓库" align="center" />
            <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
            <el-table-column prop="material" label="材质" align="center" />
            <el-table-column prop="specification" label="规格" align="center" />
            <el-table-column prop="length" label="米数" align="center" />
            <el-table-column prop="pieceWeight" label="件重" align="center" />
            <el-table-column prop="quantity" label="件数" align="center" />
            <el-table-column prop="weight" label="总重量" align="center" />
            <el-table-column prop="plannedDate" label="计划生产日期" align="center" />
            <el-table-column prop="plannedWeight" label="计划生产量" align="center" />
            <el-table-column prop="actualWeight" label="已生产量" align="center" />
            <el-table-column prop="Unproduced" label="未生产量" align="center" />
            <el-table-column prop="abnormalDescription" label="异常情况说明" align="center" />
          </el-table>
          <pagination :total="totalSteel" :page.sync="queryParamsSteel.pageNum" :limit.sync="queryParamsSteel.pageSize"
            :page-sizes="[10, 20, 30, 50, 100]" @pagination="getSteelList" />
        </el-tab-pane>
      </el-tabs>
    </div>

    <div class="form-submit">
      <!-- <el-button type="primary" @click="handleSaveDraft">保存为草稿</el-button> -->
      <el-button type="primary" @click="handleSubmitReview">保存并提交审核</el-button>
      <el-button @click="returnBack">返回</el-button>
    </div>
    <!-- 确认下单弹框 -->
    <el-dialog title="销售下单" :visible.sync="confirmDialogVisible" width="500px" :before-close="handleConfirmClose">
      <div class="dialog-content">
        <p>您即将提交下单申请，请确认是否下单？</p>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleCancelOrder">返回</el-button>
        <el-button type="primary" :loading="confirmLoading" :disabled="confirmLoading"
          @click="handleConfirmOrder">确认下单</el-button>
      </div>
    </el-dialog>

    <!-- 负库存提示弹框 -->
    <el-dialog title="销售下单" :visible.sync="negativeStockDialogVisible" width="1200px"
      :before-close="handleNegativeStockClose">
      <div class="dialog-content" style="margin-top: -25px;">
        <p style="text-align: left; margin-top: 0;" class="mb-20">
          以下产品出现<span style="color:#f56c6c;">负库存</span>情况，请核实库存后下单
        </p>

        <!-- 负库存表格 -->
        <el-table show-summary :data="negativeStockData" border style="width: 100%; margin-top: 5px"
          :summary-method="getTableSummaries">
          <el-table-column label="序号" type="index" width="60" align="center" />
          <!-- <el-table-column prop="deptName" label="本方公司" align="center" width="220" /> -->
          <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
          <el-table-column prop="material" label="库存材质" align="center" min-width="160" :show-overflow-tooltip="true" />
          <!-- <el-table-column prop="contractMaterial" label="合同材质" align="center" min-width="160"
            :show-overflow-tooltip="true" /> -->
          <el-table-column prop="specification" label="规格" align="center" />
          <el-table-column prop="length" label="米数" align="center" />
          <el-table-column prop="steelMillName" label="钢厂" min-width="160" align="center" />
          <el-table-column prop="warehouseName" label="仓库" min-width="160" align="center" />
          <el-table-column prop="couldSaleQuantity" label="可下单件数" align="center" width="120">
            <template slot-scope="scope">
              <span :class="{ 'negative-number': scope.row.couldSaleQuantity < 0 }">
                {{ scope.row.couldSaleQuantity }}
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="couldSaleWeight" label="可下单重量" align="center" width="120">
            <template slot-scope="scope">
              <span :class="{ 'negative-number': scope.row.couldSaleWeight < 0 }">
                {{ scope.row.couldSaleWeight }}
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="lockQuantityOn" label="下单件数" align="center" />
          <el-table-column prop="pieceWeightOn" label="下单重量" align="center" />
        </el-table>
      </div>

      <div slot="footer" class="dialog-footer">
        <el-button @click="handleSubmitReviewClose">返回</el-button>
        <el-button type="primary" @click="handleSaveDraft">保存为草稿</el-button>
        <el-button type="primary" :loading="confirmLoading" :disabled="confirmLoading"
          @click="handleConfirmOrder">确认下单</el-button>
      </div>
    </el-dialog>

    <!-- 选择项目对话框 -->
    <el-dialog :title="`选择项目${selectedProjectRow ? ' (已选中: ' + selectedProjectRow.projectName + ')' : ''}`"
      :visible.sync="projectDialogVisible" width="65%" @submit.native.prevent>
      <el-form :model="projectForm" label-width="80px">
        <el-form-item label="选择项目" prop="projectName">
          <el-input v-model="projectForm.projectName" class="form-input" placeholder="请输入项目名称进行搜索"
            @keyup.enter.native="handleSearch" />
        </el-form-item>
      </el-form>
      <el-table ref="projectTable" border :data="projectList" style="width: 100%" :row-class-name="tableRowClassName"
        @row-dblclick="handleProjectRowDblClick">
        <el-table-column width="50" align="center">
          <template slot-scope="scope">
            <i v-if="selectedProjectRow && selectedProjectRow.id === scope.row.id" class="el-icon-check"
              style="color: #409eff; font-size: 18px; font-weight: bold;" />
          </template>
        </el-table-column>
        <el-table-column prop="projectName" label="项目名称" align="center" />
        <el-table-column prop="projectAlias" label="项目别称" align="center" />
        <el-table-column prop="projectMainEmp" label="项目主负责人" align="center" />
        <el-table-column prop="createTime" label="创建时间" align="center" />
      </el-table>
      <div class="text-right mt-10">
        <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="projectTotal"
          :page-size.sync="projectForm.pageSize" :current-page.sync="projectForm.pageNum"
          @size-change="handleSizeChange" @current-change="handleCurrentChange" />
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="projectDialogVisible = false">取消</el-button>
      </div>
    </el-dialog>
  </div>

</template>

<script>
// import { v4 as uuidv4 } from 'uuid'
import { listSupplierList, listLengthList, listProductMaterList, listProductSpecificationList } from '@/api/bus/product.js'
import { listSalesOrder, updateSalesOrder } from '@/api/bus/salesOrder.js'
import { addSalesOrderItemOther, delSalesOrderItemOther, listSalesOrderItem, listSalesOrderItemOther, listSalesOrderPrice, updateSalesOrderItem, updateSalesOrderBatch } from '@/api/bus/salesOrderItem.js'
import MultipleUpload from '@/components/upload/multipleUpload.vue'
import { listStockStatistics, listStock, getStockExport, updateStock } from '@/api/bus/stock.js'
import { listWarehouseSnapshot, listSnapshotWarehouseBySteelMill } from '@/api/bus/warehouseSnapshot.js'
import { getProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listCustomerShippingRequirement } from '@/api/bus/customerShippingRequirement.js'
import { listCustomerAll } from '@/api/bus/index.js'
import { updateAttachment } from '@/api/bus/salesOrderAttachment.js'
import { listLogistics, getFullAddressList } from '@/api/bus/logisticsFreightRule.js'
import { listReceiveMaterials } from '@/api/bus/dayPricing.js'
import { listCustomer, getCustomer, getCustomerFinanceStatus } from '@/api/bus/customer.js'
import { listDeptByCompanyId, listAllEmployees, listUserNameByIds, listUserNameByDduserId, listOurCompanyAll, listContractAll, listFrameContract, listSteelMillAll, getProductSalesPrice, getProductNewPrice } from '@/api/bus/index'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { regionData } from 'element-china-area-data'
import { addSalesOrder } from '@/api/bus/salesOrder.js'
import { getProcesser } from '@/api/bus/index.js'
import { listReceiveRegion } from '@/api/bus/dayPricing.js'
import { getSalesMarkupReceiveRegionList } from '@/api/bus/salesMarkup.js'
import { listProduct, listProductType, listProductSpec, listProductMaterial } from '@/api/bus/product.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary'
import { pinyin } from 'pinyin-pro'
import { mapState } from 'vuex'
import SingleUpload from '@/components/upload/index.vue'
import { parseNamePhone } from '@/api/system/address.js'
import { checkPermi } from '@/utils/permission'
import { getDictValueRelatedMaterial } from '@/api/system/dict/data'
import { listBackupDateList } from '@/api/bus/dayPricing.js'

export default {
  name: 'OrderEdit',
  components: {
    // SingleUpload,
    MultipleUpload

  },
  data() {
    return {
      loadingProduct: false,
      loadingMaterial: false,
      loadingSpecification: false,
      loadingSteelMillId: false,
      loadingWarehouseId: false,
      projectOptions: [],
      panelListSteel: [],
      projectDialogVisible: false,
      selectedProjectRow: null,
      searchForm: {
        serialNo: '', // 流水号
        companyName: '',
        ownCompanyId: '', // 本方公司
        projectName: '', // 项目名称
        projectAlias: '', // 项目别称
        projectId: '', // 项目id
        salesman: '', // 业务员
        department: '', // 部门
        customerId: '', // 客户名称
        invoicePerson: '', // 开单人
        invoiceDate: new Date(), // 开单日期（yyyy-MM-dd）
        settlementRoute: '', // 运费结算路线
        guarantor: '', // 担保人
        receiveAddress: '', // 收货地址
        receiveRegion: '', // 收货区域
        deliveryRequirements: '', // 发货要求
        orderRemark: '', // 订单备注
        isFrameContract: '', // 是否框架合同 1-是 0-否
        contractId: '', // 选择合同
        lockDate: '',
        isInvoice: '', // 是否需要开票 1-是 0-否
        fileContract: [] // 合同附件
      },
      companyOptions: [],
      salesmanOptions: [],
      departmentOptions: [],
      customerNameOptions: [],
      invoicePersonOptions: [],
      settlementRouteOptions: [],
      guarantorOptions: [],
      contractOptions: [],
      lockDateList: [
        { value: '', label: '询价日期：当天' }
      ],
      settleFullAddressList: [],
      deliveryProvinceList: [],
      receiveRegionList: [],
      // 自有库查询
      productTypeList: [],
      materialList: [],
      contractMaterialList: [],
      guigeList: [],
      steelMillIdList: [],
      warehouseIdList: [],
      uploadUrl: '/api/upload',
      activeName: 'first',
      //发货标记
      orderAllUnshipped: false,
      projectTotal: 0,
      projectForm: {
        projectName: '',
        pageNum: 1,
        pageSize: 10
      }, // 弹窗内搜索条件
      projectList: [],
      // 自有库存筛选表单数据（用于 activeNameNew 区域的筛选）
      searchFormData: {
        // destinationFullAddress: this.searchForm.settlementRoute || '', // 目的地地址
        // productType: '', // 品种（对应模板 productType）
        material: [], // 材质（对应模板 material）
        specification: [], // 规格（对应模板 guige）
        steelMillIds: [], // 钢厂（对应模板 steelMillId）
        warehouseIds: [], // 仓库（对应模板 warehouseId）
        pageNum: 1,
        pageSize: 100
      },
      searchFormSub: {
        material: [],
        specification: [],
        steelMillIds: [],
        warehouseIds: [],
        pageNum: 1,
        pageSize: 100
      },
      warehouseIdListSub: [],
      // 自有库存（用于“自有库存”表格）和已加入订单的数据（用于“新增库存物资信息”表格）
      ownInventory: [],
      addedItems: [], // 加入订单后的目标表格数据
      selectedOwnedRows: [], // 自有库存选中的行
      feeGroup: [
        { name: '账户余额合计（元）', num: 0 },
        { name: '已付金额合计（元）', num: 0 },
        { name: '已收票金额合计（元）', num: 0 },
        { name: '未收票金额合计（元）', num: 0 },
        { name: '入库金额（元）', num: 0 }
      ],

      feeTableData: [
        { name: '本方公司', jine: 20493.03, yijine: 20493.03, kje: 20493.03, weikje: 20493.03, yijine: 20493.03, jine: 20493.03, yijine: 20493.03 },
        { name: '对方公司', jine: 20493.03, yijine: 20493.03, kje: 20493.03, weikje: 20493.03, yijine: 20493.03, jine: 20493.03, yijine: 20493.03 }
      ],

      orderTableData: [
        { name: '销售单号1', khmc: '客户名称1', fzdy: '本方单位1', xmmc: '项目名称1', djsl: '10', dztz: '100', je: '1000', fzsl: '50', ztsl: '50', je: '500', kje: '500', weikje: '0', ywbm: '业务部门1', ywy: '业务员1', kdrq: '2023-01-01', fzjh: '是', zt: '已完成' },
        { name: '销售单号2', khmc: '客户名称2', fzdy: '本方单位2', xmmc: '项目名称2', djsl: '20', dztz: '200', je: '2000', fzsl: '100', ztsl: '100', je: '1000', kje: '1000', weikje: '0', ywbm: '业务部门2', ywy: '业务员2', kdrq: '2023-02-01', fzjh: '是', zt: '已完成' }
      ],
      activeNameNew: 'first',
      infoTableData: [
        { name: '结算单编号1', fzdy: '2023-01-01', xmmc: '项目名称1', dztz: '订单编号1', pz: '品种1', kccz: '库存材质1', htcz: '合同材质1', fgbh: '钢厂1', ckbh: '仓库1', gg: '规格1', ms: '1000', jsl: '50', ztsl: '50', jsdj: '1000', jszje: '50000' }
      ],
      // 确认下单弹框
      confirmDialogVisible: false,
      confirmLoading: false,
      loading: false,
      loadingPer: false,
      // 负库存提示弹框
      negativeStockDialogVisible: false,
      negativeStockData: [],

      // 财务/统计展示数据（模板中 v-for 使用）
      financialSummary: [
        { label: '已下单未发货', value: '0元' },
        { label: '已发货未结算', value: '0元' },
        { label: '已结算', value: '0元' },
        { label: '已开票', value: '0元' },
        { label: '未开票', value: '0元' },
        { label: '已收款', value: '0元' },
        { label: '应收款', value: '0元', color: 'red' },
        { label: '账期', value: '0天' },
        { label: '额度', value: '0万元' }
      ],
      salesmanNames: '', // 业务员名称
      // 页面总数/统计（getList 中使用）
      total: 0,
      // 用于控制“提交审核”确认对话框显示（在 methods 中被赋值）
      submitReviewDialogVisible: false,
      options: regionData,
      uploadedFiles: [],
      areaData: [], // 地区数据
      // 1. 接口返回的原始财务对象（键值对，提交时用）
      financialRaw: {},
      chooseCompanyName: '',
      totalSteel: 0,
      steelWareHouseList: [],
      idOnly: '',
      areaPlace: [],
      // 查询参数
      queryParamsSteel: {
        pageNum: 1,
        pageSize: 100
      },
      sendQuirement: '',
      logisticsPrice: '',
      saleDatas: [],
      currentTime: this.$moment().format('YYYYMMDDHHmmss'), // 当前时间
      updateList: [],
      addList: [],
      deleteList: [],
      updatePriceList: [],

      // 修改为使用Set或Map来避免重复，或者使用数组但要处理去重
      updateSet: new Map(), // 用于存储需要更新的数据，key为行id
      updateOtherSet: new Map(), // 用于存储需要更新的其他数据，key为行id
      addSet: new Map(), // 用于存储新增的数据，key为行id
      deleteSet: new Map(), // 用于存储删除的数据id
      updatePriceSet: new Map(), // 用于存储单价更新的数据
      // 记录原始数据快照，用于对比变化
      originalAddedItems: [],
      selectedAddedItems: [],
      scrollTopMap: {},
      scrollRestoreTimers: []
    }
  },
  computed: {

    ...mapState({
      id: state => state.user.id, // 从 user 模块里拿
      name: state => state.user.name
    })
  },

  created() {
    this.idOnly = this.$route.query.id
    this.getOrderDetail(this.idOnly)
    // 回显
    this.invoicePersonOptions = [{ label: this.name, value: this.id }]
    this.getCustomerEmployees()
    this.searchForm.invoicePerson = this.id

    this.getCustomer()
    this.getCompanyList()
    // this.getProject()
    this.getGuarantor()
    this.getSteel()
    this.getWarehouse()
    this.getSteelMillWarehouse()
    this.getlistProductSpec()
    this.getlistProductMaterial()
    // this.getlistProductType()
    this.getList()
    this.getSteelList()
    this.getRegion()
    this.getDeliveryProvince('')
    this.getReceiveRegionList('')
    this.getSettleFullAddressList('')
    this.getContractMaterialList()
    this.fetchLockDateOptions()
  },
  mounted() {
    console.log('==mounted=======', this.addedItems)
    this.$nextTick(() => {
      this.restorePageScrollPosition()
    })
  },
  activated() {
    // 每次进入缓存的页面时触发
    const newId = this.$route.query.id
    // 如果发现打开了不同 id 的编辑页
    if (newId && newId !== this.idOnly) {
      this.idOnly = newId
      this.getOrderDetail(this.idOnly)
    }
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
    // 处理新增库存物资信息的勾选
    handleAddedItemsSelectionChange(val) {
      this.selectedAddedItems = val
    },
    getScrollMemoryKey() {
      return this.$route && this.$route.fullPath ? this.$route.fullPath : 'orderEdit'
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
    checkPermi,
    getUnitPriceAfterAmount(row) {
      if (Number(row.itemType || 1) === 2) return ''
      const w = Number(row.weight) || 0
      const p = Number(row.unitPriceAfter) || 0
      return (w * p).toFixed(2) // 保留两位小数
    },
    handleRowClick(row, column, event) {
      if (row.warehouseType === 2) return // 如果不可选，点击行也不应选中
      // 通过ref获取表格实例，切换当前行的选中状态
      this.$refs.ownTable.toggleRowSelection(row)
    },
    // 检查是否可选
    checkSelectable(row) {
      return row.warehouseType === 1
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
      }).then(res => {
        if (res.code === 200) {
          this.productTypeList = res.rows.map(item => ({
            label: item,
            value: item
          }))
        } else {
          this.productTypeList = []
        }
      }).catch(() => {
        this.productTypeList = []
      }).finally(() => {
        this.loadingProduct = false
      })
    },

    handleVarietyList(value) {
      this.searchFormData.material = '' // 清空旧值
      this.materialList = [] // 清空旧列表
      this.searchFormData.specification = ''
      this.guigeList = []
      if (!value) return
      // 立即把当前品种对应的全部材质拉下来（可不带查询关键字）
      this.remoteMethod2('') // 空关键字，拉全量
    },
    // 获取材质全部数据
    remoteMethod2(query) {
      // 如果查询条件为空，清空选项
      const { productType } = this.searchFormData
      // 没选品种直接拒绝
      if (!productType) {
        this.$message.warning('请先选择品种')
        this.materialList = []
        return
      }
      // 设置加载状态
      this.loadingMaterial = true
      // 调用项目库接口查询数据
      listProductMaterList({
        pageNum: 1,
        pageSize: 100,
        material: query,
        productType
      }).then(res => {
        if (res.code === 200) {
          this.materialList = res.rows
        } else {
          this.materialList = []
        }
      }).catch(() => {
        this.materialList = []
      }).finally(() => {
        this.loadingMaterial = false
      })
    },

    handleMaterialChange(value) {
      this.searchFormData.specification = '' // 清空旧值
      this.guigeList = [] // 清空旧列表
      if (!value) return
      // 立即把当前品种对应的全部材质拉下来（可不带查询关键字）
      this.remoteMethod3('') // 空关键字，拉全量
    },
    // 获取规格全部数据
    remoteMethod3(query) {
      const { productType, material } = this.searchFormData
      // 没选品种直接拒绝
      if (!productType || !material) {
        this.$message.warning('请先选择品种和材质')
        this.guigeList = []
        return
      }
      // 设置加载状态
      this.loadingSpecification = true
      // 调用项目库接口查询数据
      listProductSpec({
        pageNum: 1,
        pageSize: 100,
        specification: query,
        productType,
        material
      }).then(res => {
        if (res.code === 200) {
          this.guigeList = res.rows
        } else {
          this.guigeList = []
        }
      }).catch(() => {
        this.guigeList = []
      }).finally(() => {
        this.loadingSpecification = false
      })
    },

    // 获取钢厂全部数据
    remoteMethod4(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.steelMillIdList = []
        return
      }
      // 设置加载状态
      this.loadingSteelMillId = true
      // 调用项目库接口查询数据
      listSteelMillAll({
        pageNum: 1,
        pageSize: 100,
        steelMillName: query
      }).then(res => {
        if (res.code === 200) {
          this.steelMillIdList = res.rows.map(item => ({
            label: item.supplierName,
            value: item.id
          }))
        } else {
          this.steelMillIdList = []
        }
      }).catch(() => {
        this.steelMillIdList = []
      }).finally(() => {
        this.loadingSteelMillId = false
      })
    },
    // 生成唯一id
    generateUniqueId() {
      return 'temp_' + Date.now() + '_' + this.generateRandomString5()
    },
    // 对比数据变化
    trackDataChanges() {
      // 清空临时存储
      this.updateSet.clear()
      this.addSet.clear()
      this.deleteSet.clear()
      this.updatePriceSet.clear()
      this.updateOtherSet.clear()

      // 获取所有ID
      const currentIds = new Set(this.addedItems.map(row => row.id))

      // 1. 处理删除：找出在originalAddedItems中但不在当前数据中的行
      this.originalAddedItems.forEach(originalRow => {
        const rowId = originalRow.id
        if (!currentIds.has(rowId)) {
          // 这条原始数据被删除了
          this.deleteSet.set(rowId, { ...originalRow })
        }
      })
      // 2. 处理当前所有行
      this.addedItems.forEach(currentRow => {
        const rowId = currentRow.id
        if (currentRow.itemType === 2) {
          this.updateOtherSet.set(rowId, { ...currentRow })
          return
        }
        // 查找这条数据是否在原始数据中
        const originalRow = this.originalAddedItems.find(item => item.id === rowId)
        if (!originalRow) {
          // 情况1：新增的行（不在原始数据中）
          this.addSet.set(rowId, { ...currentRow })
        } else {
          // 情况2：已有的行（在原始数据中）
          // 检查件数/重量是否有变化
          const isQuantityChanged = currentRow.lockQuantityOn !== originalRow.lockQuantityOn
          const isWeightChanged = currentRow.pieceWeightOn !== originalRow.pieceWeightOn

          // 检查单价--合同材质是否有变化
          const isPriceChanged = currentRow.totalPriceChange !== originalRow.totalPriceChange || currentRow.contractMaterial !== originalRow.contractMaterial


          if (isQuantityChanged || isWeightChanged) {
            this.updateSet.set(rowId, { ...currentRow })
          }

          if (isPriceChanged) {
            this.updatePriceSet.set(rowId, { ...currentRow })
          }
        }
      })

      // 3. 确保新增的行不会出现在更新列表中
      Array.from(this.addSet.keys()).forEach(addId => {
        this.updateSet.delete(addId)
        this.updatePriceSet.delete(addId)
      })

      // 输出结果
      this.logTrackingResult()
    },

    // 输出追踪结果
    logTrackingResult() {
      console.log('=== 追踪结果 ===')
      console.log(`新增: ${this.addSet.size} 行`, Array.from(this.addSet.keys()))
      console.log(`更新(件数/重量): ${this.updateSet.size} 行`, Array.from(this.updateSet.keys()))
      console.log(`删除: ${this.deleteSet.size} 行`, Array.from(this.deleteSet))
      console.log(`更新(单价): ${this.updatePriceSet.size} 行`, Array.from(this.updatePriceSet.keys()))
    },
    // 准备提交数据
    prepareSubmissionData() {
      this.addList = Array.from(this.addSet.values())
      this.updateList = Array.from(this.updateSet.values())
      this.updateOtherList = Array.from(this.updateOtherSet.values())
      this.deleteList = Array.from(this.deleteSet.values())
      this.updatePriceList = Array.from(this.updatePriceSet.values())
    },

    // 实时校验
    validateWeight(row) {
      const input = Number(row.pieceWeightOn) || 0
      const delivered = Number(row.deliveryedWeight) || 0
      // 给个错误标记，用来显隐提示文字
      row.weightError = input < delivered
      // 可选：自动修正
      // if (row.weightError) {
      // row.pieceWeightOn = delivered
      // row.weightError = false
      // }
    },
    handleSizeChangeOwn(val) {
      this.searchFormData.pageSize = val
      this.getList()
    },
    handleCurrentChangeOwn(val) {
      this.searchFormData.pageNum = val
      this.getList()
    },
    // 获取销售订单明细
    async getOrderDetail(id) {
      const params = { id: id }
      const res = await listSalesOrder(params)
      // 处理返回的数据
      const data = res.rows[0]

      // 订单主表
      this.headerInfo = {
        ...data
      }
      // 初始化表单数据

      this.initSearchForm(data)
      this.projectId = data.id
      // 获取客户财务信息
      this.getCustomerFinance(data.customerId)
      this.getCustomerTerms(data.customerId)

      // const paramDetail = {
      //   orderSerialNo: id, // 销售单号
      //   customerName: data.customerId, // 客户名称
      //   deptName: data.deptName, // 本方单位
      //   projectName: data.projectName, // 项目名称
      //   orderDate: data.orderDate, // 开单日期
      //   empName: data.empName// 业务员
      // }
      // const financeOrder = await this.getOrderFinance(paramDetail)

      const paramsOrder = {
        orderId: data.id, // id
        customerId: data.customerId, // 客户id
        receiveRegion: data.receiveRegion// 收货区域
      }
      const datas = (await this.getOrderItems(paramsOrder)) || []
      const datasOther = (await this.getOrderOtherItems({ salesOrderId: data.id, delFlag: 0 })) || []
      datas.push(...datasOther)
      // const saleData = await this.getSalesOrder(data.id)

      // this.financialSummary = {
      //   orderNoDeliveryAmount: finance.orderNoDeliveryAmount || 0, // 已下单未发货
      //   deliveryNoSettledAmount: finance.deliveryNoSettledAmount || 0, // 已发货未结算
      //   settledAmount: finance.settledAmount || 0, // 已结算
      //   invoicedAmount: finance.invoicedAmount || 0, // 已开发票
      //   unInvoicedAmount: finance.unInvoicedAmount || 0, // 未开票
      //   receivedAmount: finance.receivedAmount || 0, // 已收款
      //   shouldReceiveAmount: finance.shouldReceiveAmount || 0, // 应收款
      //   accountPeriod: financeTerm.accountPeriod || 0, // 账期
      //   financingLimit: financeTerm.financingLimit || 0// 额度
      // }
      this.detailData = {
        ...data,
        isFrameworkContract: data.isFrameworkContract === 1 ? '是' : '否', // 是否有框架合同
        needInvoice: data.needInvoice === 1 ? '是' : '否', // 是否需要开票
        filePath: (data.files && data.files.length > 0) ? data.files.map(item => item.filePath) : [] // 附件

      }
      const result = []
      let allUnshipped = true
      datas.forEach((item, index) => {
        const itemType = item.itemType
        const object = {
          ...item,
          material: item.inventoryMaterial, // 库存材质
          contractMaterial: item.contractMaterial, // 合同材质
          warehouseName: itemType === 2 ? '' : item.warehouse,
          quantityAfter: itemType === 2 ? '' : item.availableQuantity,
          weightAfter: itemType === 2 ? '' : item.availableWeight,
          lockQuantityOn: item.quantity, // 件数
          pieceWeightOn: item.weight, // 重量
          totalPrice: itemType === 2 ? '' : item.salesReferencePrice,
          totalPriceChange: item.salesUnitPrice,
          purchaseCostPrice: itemType === 2 ? '' : item.purchaseUnitPrice,
          purchaseCostAmount: itemType === 2 ? '' : item.purchaseAmount,
          deptName: item.warehouseDeptName,
          steelMillName: item.steelMill
        }
        if (Number(item.deliveryedWeight || 0) > 0) {
          allUnshipped = false
        }
        result.push(object)
      })

      this.addedItems = result
      this.orderAllUnshipped = allUnshipped
      if (this.addedItems.length === 0) return
      const materialsDa = this.addedItems.map(item => item.inventoryMaterial)
      this.applySaleRulesToItems()

      // 深拷贝原始数据
      this.originalAddedItems = JSON.parse(JSON.stringify(this.addedItems))
    },

    initSearchForm(data) {
      // 根据详情页的数据结构映射字段
      const path = (data.files && data.files.length > 0) ? data.files.map(item => item.filePath) : [] // 附件
      const codes = this.pathToCodes(data.freightSettlementRoute)

      this.searchForm = {
        ownCompanyId: data.deptId || '',
        projectId: data.projectId || '',
        projectName: data.projectName || '',
        projectAlias: data.projectAlias || '',
        salesman: data.empId || data.salesmanId || '',
        department: data.departmentId || '',
        customerId: data.customerId || '',
        orderNum: data.orderNum || '',
        invoicePerson: data.orderCreatorId || '',
        guarantor: data.guarantorId || '',
        invoiceDate: data.orderDate || '',
        receiveInfo: data.receiveInfo || '',
        receiveAddress: data.shippingAddress || '',
        receiveRegion: data.receiveRegion || '',
        deliveryRequirements: data.deliveryRequirements || '',
        orderRemark: data.orderNotes || '',
        orderSerialNo: data.orderSerialNo || '',
        isFrameContract: String(data.isFrameworkContract || 0),
        isInvoice: String(data.needInvoice || 0),
        contractId: data.contractId || '',
        lockDate: data.lockDate || '',
        settlementRoute: data.freightSettlementRoute || '',
        deliveryProvince: data.deliveryProvince || '',
        fileContract: path
      }

      // 设置级联选择器的值
      this.$nextTick(() => {
        this.areaData = codes
      })

      // 初始化文件列表
      if (data.filePath) {
        this.fileList = [{
          name: '合同附件',
          url: data.filePath
        }]
      }

      // 设置下拉选项的默认值
      this.setDefaultOptions(data)
    },
    pathToCodes(pathStr) {
      if (!pathStr) return []
      const names = pathStr.split(',').map(s => s.trim())
      const codes = []

      // 1. 省
      const pv = regionData.find(n => n.label === names[0])
      if (!pv) return []
      codes.push(pv.value)

      // 2. 市
      const cv = pv.children?.find(n => n.label === names[1])
      if (!cv) return codes
      codes.push(cv.value)

      // 3. 区
      const av = cv.children?.find(n => n.label === names[2])
      if (!av) return codes
      codes.push(av.value)

      return codes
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
            projectName: data.projectName
          })
        }
      }

      // 客户
      if (data.customerId && data.customerName) {
        const exists = this.customerNameOptions.some(item => item.value === data.customerId)
        if (!exists) {
          this.customerNameOptions.unshift({
            label: data.customerName,
            value: data.customerId
          })
        }
      }

      // 合同
      if (data.contractId && data.contractNo) {
        const exists = this.contractOptions.some(item => item.value === data.contractId)
        if (!exists) {
          this.contractOptions.unshift({
            value: data.contractId,
            label: data.contractName,
            lockDate: data.lockDate || ''
          })
        }
      }

      // 业务员
      if (data.empId && data.empName) {
        const exists = this.salesmanOptions.some(item => item.value === data.empId)
        if (!exists) {
          this.salesmanOptions.unshift({
            value: data.empId,
            label: data.empName
          })
        }
      }

      // 部门
      if (data.departmentId && data.departmentName) {
        const exists = this.departmentOptions.some(item => item.value === data.departmentId)
        if (!exists) {
          this.departmentOptions.unshift({
            value: data.departmentId,
            label: data.departmentName
          })
        }
      }

      // 收获区域
      if (data.receiveRegion) {
        const exists = this.areaPlace.some(item => item.value === data.receiveRegion)
        if (!exists) {
          this.areaPlace.unshift({
            value: data.receiveRegion,
            label: data.receiveRegion
          })
        }
      }

      // 开单人
      if (data.orderCreatorId && data.orderCreatorName) {
        const exists = this.invoicePersonOptions.some(item => item.value === data.orderCreatorId)
        if (!exists) {
          this.invoicePersonOptions.unshift({
            value: data.orderCreatorId,
            label: data.orderCreatorName
          })
        }
      }

      // 担保人
      if (data.guarantorId && data.guarantorName) {
        const exists = this.guarantorOptions.some(item => item.value === data.guarantorId)
        if (!exists) {
          this.guarantorOptions.unshift({
            value: data.guarantorId,
            label: data.guarantorName
          })
        }
      }

      // 运费地址 - 如果有的话，解析为级联选择器数据
      // if (data.freightSettlementRoute) {
      //   const codes = this.pathToCodes(data.freightSettlementRoute)

      //   this.areaData = codes
      // }
    },
    // 获取销售订单子表明细
    getOrderItems(params) {
      // 处理返回的数据
      return listSalesOrderPrice(params).then(res => {
        if (res.code === 200) {
          return res.rows
        }
      })
    },
    getOrderOtherItems(params) {
      return listSalesOrderItemOther(params).then(res => {
        if (res.code === 200) {
          return res.rows
        }
      })
    },

    // 通过材质和收货区域查询每日销售定价信息
    getreceiveRegion(params) {
      listReceiveMaterials(params).then(res => {
        this.saleDatas = [...this.saleDatas, ...res.data]
      })
    },

    // 根据件数 * 件重 自动算出总重量
    calcWeight(row) {
      if (String(row.lockQuantityOn).includes('.')) {
        this.$message.warning('件数不允许输入小数！')
        row.lockQuantityOn = Math.floor(Number(row.lockQuantityOn) || 0)
      }

      const qty = Number(row.lockQuantityOn) || 0
      const deliveredQty = Number(row.deliveryedQuantity) || 0
      if (qty < deliveredQty) {
        this.$message.warning(`件数不能小于已发货件数 ${deliveredQty}`)
        row.lockQuantityOn = row.quantity
        return
      }
      const unit = Number(row.pieceWeight) || 0

      row.pieceWeightOn = (qty * unit).toFixed(3) // 保留 3 位小数
    },
    // 聚焦时清掉 0
    clearZero(row, key) {
      if (Number(row[key]) === 0) row[key] = ''
    },
    // 失焦时补回 0
    fillZero(row, key) {
      if (row[key] === '' || row[key] == null) row[key] = 0
    },
    // 验证重量不能小于已发货重量
    // validateWeight(row) {
    //   // 先补零
    //   if (row.pieceWeightOn === '' || row.pieceWeightOn == null) {
    //     row.pieceWeightOn = 0
    //   }
    //   const inputWeight = Number(row.pieceWeightOn) || 0
    //   const deliveryedWeight = Number(row.deliveryedWeight) || 0

    //   if (inputWeight < deliveryedWeight) {
    //     this.$modal.msgWarning(`重量不能小于已发货重量${deliveryedWeight}`)
    //     // this.$message.warning(`重量不能小于已发货重量${deliveryedWeight}`)
    //     row.pieceWeightOn = deliveryedWeight
    //   }
    // },
    // 获取发货要求
    getSendQuirement() {
      const { customerId, projectId } = this.searchForm
      this.deliveryRequirements = ''
      if (!customerId || !projectId) return
      const param = {
        customerId: customerId,
        projectId: projectId
      }
      listCustomerShippingRequirement(param).then(res => {
        if (res.code === 200) {
          this.deliveryRequirements = res.rows.length > 0 ? res.rows[0].shippingRequirements : ''
        } else {
          this.deliveryRequirements = ''
        }
      })
    },
    getDeliveryProvince(keyword) {
      listReceiveRegion(keyword).then(response => {
        this.deliveryProvinceList = response.data
      })
    },
    getReceiveRegionList(keyword) {
      getSalesMarkupReceiveRegionList(keyword).then(response => {
        this.receiveRegionList = response.data
      })
    },
    getSettleFullAddressList(keyword) {
      getFullAddressList(keyword).then(response => {
        this.settleFullAddressList = response.data.map(item => {
          return {
            label: item,
            value: item
          }
        })
      })
    },
    onSettlementRouteChange() {
      const p1 = getSalesMarkupReceiveRegionList(this.searchForm.settlementRoute).then(res => {
        if (res.code === 200) {
          this.searchForm.receiveRegion = res.data[0] || ''
          this.receiveRegionList = res.data
        }
      })
      const p2 = listReceiveRegion(this.searchForm.settlementRoute).then(res => {
        if (res.code === 200) {
          this.searchForm.deliveryProvince = res.data[0] || ''
          this.deliveryProvinceList = res.data
        }
      })
      Promise.all([p1, p2]).then(() => {
        this.refreshAddedItemsPrices()
      })
    },
    onReceiveRegionChange() {
      listReceiveRegion(this.searchForm.receiveRegion).then(res => {
        if (res.code === 200 && res.data.length === 1) {
          this.searchForm.deliveryProvince = res.data[0]
          this.deliveryProvinceList = res.data
        } else if (res.code === 200) {
          this.searchForm.deliveryProvince = ''
          this.deliveryProvinceList = res.data
        }
        this.refreshAddedItemsPrices()
      })
    },
    onDeliveryProvinceChange(value) {
      this.refreshAddedItemsPrices()
    },
    // 获取开单人
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.invoicePersonOptions = []
        return
      }
      // 设置加载状态
      this.loadingPer = true
      // 调用项目库接口查询数据
      listAllEmployees({
        pageNum: 1,
        pageSize: 100
      }).then(res => {
        if (res.code === 200) {
          this.invoicePersonOptions = res.rows.map(item => {
            return {
              label: item.nickName,
              value: item.userId
            }
          })
        } else {
          this.invoicePersonOptions = []
        }
      }).catch(() => {
        this.invoicePersonOptions = []
      }).finally(() => {
        this.loadingPer = false
      })
    },
    // 获取所有用户
    getCustomerEmployees() {
      listAllEmployees().then(res => {
        if (res.code === 200) {
          this.invoicePersonOptions = res.rows.map(item => {
            return {
              label: item.nickName,
              value: item.userId
            }
          })
          // this.invoicePersonOptions = this.guarantorOptions.concat(all)
        }
      })
    },
    // 实时计算总价
    getTotalAmount(row) {
      if (Number(row.itemType || 1) === 2) return row.amount ?? ''
      const w = Number(row.pieceWeightOn) || 0
      const p = Number(row.totalPriceChange) || 0
      const total = Number((w * p).toFixed(2))
      // 关键：真正写回字段
      row.amount = total
      return total
    },
    // 实时计算采购总价
    getTotalSaleAmount(row) {
      if (Number(row.itemType || 1) === 2) return ''
      const w = Number(row.pieceWeightOn) || 0
      const p = Number(row.purchaseCostPrice) || 0
      return (w * p).toFixed(2) // 保留两位小数
    },
    // 是否超过 10 位整数
    isOverMax(row) {
      if (Number(row.itemType || 1) === 2) return false
      const weight = Number(row.pieceWeightOn) || 0
      const price = Number(row.totalPriceChange) || 0
      const total = weight * price
      // 取整数部分判断位数
      const intPart = String(Math.floor(total))
      return intPart.length > 8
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
    // 获取收获区域
    getRegion() {
      listReceiveRegion().then(response => {
        this.areaPlace = response.data.map(item => {
          return {
            label: item,
            value: item
          }
        })
      })
    },
    onAddOtherItem() {
      const deptId = this.searchForm.ownCompanyId || null
      const row = {
        deptId,
        salesOrderId: this.idOnly,
        material: '其他费用',
        inventoryMaterial: '其他费用',
        contractMaterial: '其他费用',
        lockQuantityOn: 0,
        pieceWeightOn: 0,
        totalPriceChange: 0,
        amount: 0,
        itemType: 2,
        invoicedAmount: 0
      }
      return addSalesOrderItemOther(row).then(res => {
        if (res.code === 200) {
          const created = res.data && typeof res.data === 'object' ? res.data : {}
          row.id = created.id
          this.addedItems = [...this.addedItems, row]
          this.$message.success('新增成功')
        }
        return res
      }).catch(err => {
        this.$message.error('新增失败：' + (err.msg || err.message || ''))
      })
    },
    // 添加删除方法
    handleDelete(row) {
      this.$confirm('确定要删除该项吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        if (row.itemType === 2) {
          const ids = row.id
          if (!ids) {
            this.$message.warning('该费用明细缺少ID，无法删除')
            return
          }
          delSalesOrderItemOther(ids).then(res => {
            if (res.code === 200) {
              const index = this.addedItems.indexOf(row)
              if (index > -1) {
                this.addedItems.splice(index, 1)
                this.$message.success('删除成功')
              }
            }
          })
        } else {
          const index = this.addedItems.indexOf(row)
          if (index > -1) {
            const deletedItem = this.addedItems.splice(index, 1)[0]
            // 重新计算并刷新销售加价规则
            this.applySaleRulesToItems()
            this.$message.success('删除成功')
          }
        }

      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },


    /** 查询钢厂库存列表 */
    getSteelList() {
      const { material, specification, steelMillIds, warehouseIds } = this.searchFormSub
      const params = {
        ...this.searchFormSub,
        material: Array.isArray(material) ? material.join(',') : material,
        specification: Array.isArray(specification) ? specification.join(',') : specification,
        steelMillIds: Array.isArray(steelMillIds) ? steelMillIds.join(',') : steelMillIds,
        warehouseIds: Array.isArray(warehouseIds) ? warehouseIds.join(',') : warehouseIds
      }
      listStock(params).then(response => {
        this.steelWareHouseList = response.rows.map(item => ({
          ...item,
          Unproduced: item.plannedWeight - item.actualWeight
        }))
        this.totalSteel = response.total
      })
      // this.getSteelStatistics()
    },
    // 获取钢厂库存统计
    getSteelStatistics() {
      listStockStatistics(this.queryParamsSteel).then(res => {
        if (res.code === 200) {
          this.panelListSteel = res.data
        }
      })
    },
    logFileContract() {
      console.log('this.searchForm.fileContract :>> ', this.searchForm.fileContract)
    },
    // 新增参数工厂：把 90% 重复的字段抽到一处，减少维护量
    buildOrderBase() {
      return {
        /* ---------- 1. 订单主表（公共部分） ---------- */
        order: {
          orderSerialNo: this.searchForm.serialNo, // 流水号
          deptId: this.searchForm.ownCompanyId, // 本方公司ID
          empId: this.searchForm.salesman, // 业务员ID
          empName: this.salesmanNames, // 业务员
          projectId: this.searchForm.projectId || null, // 项目ID（可选）
          departmentId: this.searchForm.department || null, // 部门ID（可选）
          customerId: this.searchForm.customerId, // 客户ID
          orderCreatorId: this.searchForm.invoicePerson, // 开单人ID
          orderDate: this.searchForm.invoiceDate, // 开单日期
          orderNum: this.searchForm.orderNum || null, // 单号（可选）
          receiveRegion: this.searchForm.receiveRegion, // 收货区域
          freightSettlementRoute: this.searchForm.settlementRoute, // 运费结算线路
          shippingAddress: this.searchForm.receiveAddress, // 收货地址
          deliveryRequirements: this.searchForm.deliveryRequirements, // 发货要求
          orderNotes: this.searchForm.orderRemark, // 订单备注
          isFrameworkContract: Number(this.searchForm.isFrameContract), // 是否框架合同 0|1
          contractId: this.searchForm.contractId || null, // 合同ID（可选）
          contractNo: this.contractOptions.map(item => item.value).join(',') || null, // 合同编号
          lockDate: this.searchForm.isFrameContract === '2' ? (this.searchForm.lockDate || null) : null,
          needInvoice: Number(this.searchForm.isInvoice), // 是否需要开票 0|1
          guarantorId: this.searchForm.guarantor || null, // 担保人ID（可选）
          guarantorName: this.guarantorOptions.find(item => item.value === this.searchForm.guarantor)?.label || '', // 担保人姓名
          guaranteeStatus: this.searchForm.guarantor ? 1 : 0, // 担保状态 0未担保 1已担保
          delFlag: 0 // 删除标记：0正常 1删除
        },

        /* ---------- 2. 订单产品明细 ---------- */
        details: this.addedItems.map(item => ({
          productId: item.productId, // 产品ID
          warehouseDeptId: item.warehouseDeptId, // 仓库本方公司ID
          deptId: this.searchForm.ownCompanyId, // 本方公司ID
          steelMillId: item.steelMillId || null, // 钢厂ID（可选）
          warehouseId: item.warehouseId || null, // 仓库ID（可选）
          warehouse: item.warehouseName || '', // 仓库名称
          inventoryMaterial: item.material, // 库存材质
          contractMaterial: item.contractMaterial, // 合同材质（可编辑）
          availableQuantity: item.quantityAfter ?? 0, // 库存可用件数
          availableWeight: item.weightAfter ?? 0, // 库存可用重量
          quantity: item.lockQuantityOn ?? 0, // 订单件数
          weight: item.pieceWeightOn ?? 0, // 订单重量
          salesReferencePrice: item.totalPrice ?? 0, // 销售参考单价
          salesUnitPrice: item.totalPriceChange ?? 0, // 销售单价（手工改）
          amount: item.amount ?? 0, // 总价 = 重量 * 单价
          inventorySource: 1, // 1自有库存 2钢厂库存
          salesMarkup: item.salesMarkup,
          referenceRegionMill: item.referenceRegionMill,
          dailyFourEPrice: item.dailyFourEPrice,
          priceGap: item.priceGap,
          salesShippingFee: item.salesShippingFee,
          purchaseCostPrice: item.purchaseCostPrice,
          freightPrice: item.freightPrice,
        })),
        /* ---------- 3. 附件 ---------- */
        files: this.searchForm.fileContract.map(file => ({
          fileId: file.uid || file.id, // 文件ID
          fileName: file.name, // 文件名称
          filePath: file, // 文件路径
          fileSize: file.size || 0, // 文件大小 byte
          attachmentType: file.attachmentType || 'other', // 附件类型
          effectiveDate: new Date(), // 生效日期
          expirationDate: new Date(Date.now() + 365 * 24 * 3600 * 1000) // 失效日期 默认一年
        }))
      }
    },
    // 打开项目选择弹窗
    openProjectDialog() {
      this.projectDialogVisible = true
      this.selectedProjectRow = null // 清空之前的选中状态
      this.getProject() // 拉最新数据
    },
    handleChange(data) {
      this.$nextTick(() => {
        this.searchForm.settlementRoute = this.$refs['cascader'].getCheckedNodes()[0].pathLabels.join(',')
        this.searchFormData.destinationFullAddress = this.searchForm.settlementRoute

        this.getList()
      })
    },
    // 获取产品规格
    getlistProductSpec() {
      listProductSpec().then(res => {
        if (res.code === 200) {
          this.guigeList = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 获取产品材质
    getlistProductMaterial() {
      listProductMaterial().then(res => {
        if (res.code === 200) {
          this.materialList = res.rows.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    getContractMaterialList() {
      listProductMaterial().then(res => {
        if (res.code === 200) {
          this.contractMaterialList = res.rows
        }
      })
    },
    getlistProductSpec() {
      listProductSpec().then(res => {
        if (res.code === 200) {
          this.guigeList = res.rows
        }
      })
    },
    getlistProductMaterial() {
      listProductMaterial().then(res => {
        if (res.code === 200) {
          this.materialList = res.rows
        }
      })
    },
    // 合同材质变化联动销售价格等字段
    async handleContractMaterialChange(val, row) {
      if (!val) return

      const query = {
        material: val,
        specification: row.specification,
        length: row.length,
        steelMillId: row.steelMillId,
        pageNum: 1,
        pageSize: 1
      }
      try {
        const productRes = await listProduct(query)
        const rows = productRes && Array.isArray(productRes.rows) ? productRes.rows : []
        if (!(productRes && productRes.code === 200 && rows.length > 0)) {
          this.$message.error('无该产品')
          row.contractMaterial = row.material
          return
        }
      } catch (e) {
        row.contractMaterial = row.material
        this.$message.error('查询产品失败')
        return
      }
      const params = {
        customerId: this.searchForm.customerId,
        material: val,
        specification: row.specification,
        receiveRegion: this.searchForm.receiveRegion,
        deliveryProvince: this.searchForm.deliveryProvince,
        steelMillId: row.steelMillId,
        warehouseId: row.warehouseId,
        freightSettlementRoute: this.searchForm.settlementRoute,
        'lockDate': this.searchForm.lockDate // 询价日期 
      }
      try {
        const res = await this.getProductSales(params)
        if (res) {
          delete res.purchaseCostPrice
          Object.assign(row, res)
          this.applySaleRulesToItems()
        } else {
          row.totalPrice = 0
        }
      } catch (e) {
        console.log("sssssssssssss", e)
        row.totalPrice = 0
      }
    },
    // 获取产品品种
    getlistProductType() {
      listProductType().then(res => {
        if (res.code === 200) {
          this.productTypeList = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 获取钢厂全部数据
    getSteel() {
      listSteelMillAll().then(res => {
        if (res.code === 200) {
          this.steelMillIdList = res.rows.map(item => ({
            label: item.supplierName,
            value: item.id
          }))
        }
      })
    },
    onSteelMillChange(val, type) {
      if (type === 'sub') {
        this.searchFormSub.warehouseIds = []
        this.warehouseIdListSub = []
        if (!val || val.length === 0) {
          this.getSteelMillWarehouse()
          return
        }
        listWarehouseAll({ warehouseType: 2, categoryType: 1, steelMillIds: val }).then(res => {
          if (res.code === 200 && res.rows.length > 0) {
            this.warehouseIdListSub = res.rows.map(item => ({
              warehouseId: item.id,
              warehouseName: item.warehouseName
            }))
          }
        })
      } else {
        this.searchFormData.warehouseIds = []
        this.warehouseIdList = []
        if (!val || val.length === 0) {
          this.getWarehouse()
          return
        }
        // 良品库：categoryType=1
        listSnapshotWarehouseBySteelMill(this.searchFormData.steelMillIds, { categoryType: 1 }).then(res => {
          const list = res.rows || res.data || []
          this.warehouseIdList = list.map(item => ({
            label: item.warehouseName,
            value: item.warehouseId
          }))
        })
      }
    },
    getSteelMillWarehouse(){
      listWarehouseAll({ warehouseType: 2, categoryType: 1 }).then(res => {
        if (res.code === 200 && res.rows.length > 0) {
            this.warehouseIdListSub = res.rows.map(item => ({
              warehouseId: item.id,
              warehouseName: item.warehouseName
            }))
        }
      })
    },
    // 获取仓库全部数据
    getWarehouse() {
      listWarehouseAll({ warehouseType: 1, categoryType: 1 }).then(res => {
        if (res.code === 200) {
          this.warehouseIdList = res.rows.map(item => ({
            label: item.warehouseName,
            value: item.id
          }))
        }
      })
    },
    // 获取本方公司
    getCompanyList() {
      listOurCompanyAll().then(res => {
        if (res.code === 200) {
          this.companyOptions = res.data
        }
      })
    },
    // 根据本方公司获取部门信息
    getDeptByCompanyId(companyId) {
      this.chooseCompanyName = this.companyOptions.find(item => item.deptId === companyId)?.deptName || ''
      listDeptByCompanyId(companyId).then(res => {
        if (res.code === 200) {
          this.departmentOptions = res.data
        }
      })
      if (this.searchForm.isFrameContract !== '') {
        this.loadContractByCustomer()
      }
    },
    // 获取客户信息
    getCustomer() {
      // 这里可以添加搜索逻辑
      listCustomerAll().then(res => {
        if (res.code === 200) {
          this.customerNameOptions = res.rows.map(item => ({
            label: item.customerName,
            value: item.id
          }))
        }
      })
    },
    getCustomerTerms(customerId) {
      getCustomer(customerId).then(res => {
        if (res.code === 200) {
          const { accountPeriod, financingLimit } = res.data
          // ① 写进原始对象
          this.financialRaw.accountPeriod = accountPeriod
          this.financialRaw.financingLimit = financingLimit
          // ② 重新生成展示数组（保持顺序）
          this.buildFinancialSummary()
        }
      })
    },

    getCustomerFinance(customerId) {
      getCustomerFinanceStatus(customerId).then(res => {
        if (res.code === 200) {
          // 1. 先保存财务主数据
          this.financialRaw = { ...this.financialRaw, ...res.data }
          // 2. 再统一生成展示
          this.buildFinancialSummary()
        }
      })
    },

    /* 统一生成展示数据 */
    buildFinancialSummary() {
      const r = this.financialRaw
      this.financialSummary = [
        { label: '已下单未发货', value: (r.orderNoDeliveryAmount || 0) + '元' },
        { label: '已发货未结算', value: (r.deliveredUnsettledAmount || 0) + '元' },
        { label: '已结算', value: (r.settledAmount || 0) + '元' },
        { label: '已开票', value: (r.invoicedAmount || 0) + '元' },
        { label: '未开票', value: (r.unInvoicedAmount || 0) + '元' },
        { label: '已收款', value: (r.receivedAmount || 0) + '元' },
        { label: '应收款', value: (r.shouldReceiveAmount || 0) + '元', color: 'red' },
        { label: '账期', value: (r.accountPeriod || 0) + '天' },
        { label: '额度', value: (r.financingLimit || 0) + '万元' }
      ]
    },
    // 获取项目名称
    getProject() {
      // 这里可以添加搜索逻辑
      listProjectLibrary(this.projectForm).then(res => {
        if (res.code === 200) {
          this.projectList = res.rows.map(item => ({
            ...item,
            projectMainEmp: item.projectMainEmp.replace(/[\[\]]/g, '') // 去掉中括号
          }))
          this.projectTotal = res.total
        }
      }).catch(error => {
        console.error('获取项目列表失败:', error)
      })
    },
    handleSearch() {
      this.projectForm.pageNum = 1
      this.getProject()
    },
    // 双击表格行选择项目并关闭弹窗
    handleProjectRowDblClick(row) {
      // 设置选中行的视觉效果
      this.selectedProjectRow = row

      // 确认选择并关闭弹窗
      this.selectProject(row)
      this.projectDialogVisible = false
      this.$message.success('项目选择成功')
    },
    // 选择项目逻辑
    selectProject(project) {
      this.searchForm.projectName = project.projectName
      this.searchForm.projectAlias = project.projectAlias
      this.searchForm.projectId = project.id
      this.selectedProject = project
      // 获取业务员列表
      this.getSalesmanOptions(project)
      this.getSendQuirement()
    },
    // 清除项目选择
    clearProject() {
      this.searchForm.projectName = ''
      this.searchForm.projectAlias = ''
      this.searchForm.projectId = ''
      this.selectedProjectRow = null
    },
    // 表格行的class名称
    tableRowClassName({ row }) {
      if (this.selectedProjectRow && this.selectedProjectRow.id === row.id) {
        return 'project-selected'
      }
      return ''
    },
    handleSizeChange(val) {
      this.projectForm.pageSize = val
      this.getProject()
    },
    handleCurrentChange(val) {
      this.projectForm.pageNum = val
      this.getProject()
    },
    handleSizeChangeOwn(val) {
      this.searchFormData.pageSize = val
      this.getList()
    },
    handleCurrentChangeOwn(val) {
      this.searchFormData.pageNum = val
      this.getList()
    },
    // 返回上一级
    returnBack() {
      this.$router.push({ path: '/salesManagement/orderList' })
    },
    // 保存到草稿
    saveDraft() {

    },

    // 获取自有库数据
    async getList() {
      const { material, specification, steelMillIds, warehouseIds } = this.searchFormData
      const params = {
        ...this.searchFormData,
        material: Array.isArray(material) ? material.join(',') : material,
        specification: Array.isArray(specification) ? specification.join(',') : specification,
        steelMillIds: Array.isArray(steelMillIds) ? steelMillIds.join(',') : steelMillIds,
        warehouseIds: Array.isArray(warehouseIds) ? warehouseIds.join(',') : warehouseIds
      }
      // 获取自有库存列表
      listWarehouseSnapshot(params).then(res => {
        if (res.code === 200) {
          this.ownInventory = res.rows.map(item => {
            return {
              ...item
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

      // 校验客户和收货区域
      if (!this.searchForm.customerId || !this.searchForm.receiveRegion) {
        this.$message.warning('请先选择客户和收获区域')
        return
      }

      const toAdd = [] // 满足条件的项
      const failedItems = [] // 不满足条件的项

      for (const row of this.selectedOwnedRows) {
        const params = {
          'customerId': this.searchForm.customerId, // 客户id
          'material': row.material, // 材质
          'specification': row.specification, // 规格
          'receiveRegion': this.searchForm.receiveRegion, // 收货区域
          'deliveryProvince': this.searchForm.deliveryProvince, // 发货省份
          'steelMillId': row.steelMillId, // 钢厂id
          'warehouseId': row.warehouseId, // 仓库id
          'freightSettlementRoute': this.searchForm.settlementRoute, // 运费结算路线
          'lockDate': this.searchForm.lockDate // 询价日期
        }

        try {
          const salesData = await this.getProductSales(params)

          // 检查是否获取到有效的销售价格数据
          if (salesData) {
            const newRow = JSON.parse(JSON.stringify(row))
            // 深拷贝一份，避免引用同一对象
            console.log(newRow, '=========pppppp')
            newRow.contractMaterial = newRow.material // 合同材质
            newRow.lockQuantityOn = 0 // 件数
            newRow.pieceWeightOn = 0 // 重量
            newRow.deliveryedWeight = 0 // 已发货重量
            newRow.inventoryMaterial = row.material
            newRow.id = null
            newRow.warehouseDeptId = row.deptId
            newRow.itemType = 1 // 标识为产品费用
            // 将获取到的销售价格数据合并到新行中
            Object.assign(newRow, salesData)

            toAdd.push(newRow)
          } else {
            // 没有获取到有效数据，记录为失败项
            failedItems.push({
              material: row.material,
              specification: row.specification,
              steelMillName: row.steelMillName,
              warehouseName: row.warehouseName
            })
          }
        } catch (error) {
          // 接口调用失败，记录为失败项
          failedItems.push({
            material: row.material,
            specification: row.specification,
            steelMillName: row.steelMillName,
            warehouseName: row.warehouseName
          })
        }
      }

      // 追加满足条件的项到"已加入订单"表格
      if (toAdd.length > 0) {
        toAdd.forEach(row => {
          // 为新行生成唯一ID
          row.tempId = this.generateUniqueId()
          // 如果有原ID，保留；没有就用tempId
          row.id = row.tempId
        })
        this.addedItems = [...toAdd, ...this.addedItems]

        const materialsDatas = [...new Set(toAdd.map(item => item.material))]
        // 2. 过滤掉本地已存在的材质
        const needFetch = materialsDatas.filter(
          m => !this.saleDatas.some(item => item.material === m)
        )

        // 3. 全是旧材质，直接跳过
        if (!needFetch.length) return

        this.applySaleRulesToItems()
      }

      // 清空选中
      this.$refs.ownTable && this.$refs.ownTable.clearSelection()
      this.selectedOwnedRows = []

      // 根据结果显示不同的提示信息
      if (failedItems.length === 0) {
        this.$message.success(`成功加入 ${toAdd.length} 项到订单`)
      } else if (toAdd.length === 0) {
        this.$message.error('所选项均无法获取销售价格，无法加入订单')
        // this.showFailedItemsDetails(failedItems)
      } else {
        this.$message.warning(`成功加入 ${toAdd.length} 项，${failedItems.length} 项无法加入`)
        // this.showFailedItemsDetails(failedItems)
      }
    },
    async applySaleRulesToItems() {
      this.saleDatas = []
      const ruleMap = new Map()

      // 强制转为数字，处理 null/undefined/空字符串 为 0，并固定 2 位小数
      const n = (val) => {
        const num = isNaN(Number(val)) ? 0 : Number(val)
        return num.toFixed(2)
      }
      // 强制转为字符串并去重，处理 null/undefined 为空字符串
      const s = (val) => val == null ? '' : String(val).trim()

      // 以 钢厂、材质、各项价格参数（仅限可见规则部分）为维度进行分组
      const toKey = (rrm, material, markup, dailyPrice, shippingFee) =>
        `${s(rrm)}#${s(material)}#${n(markup)}#${n(dailyPrice)}#${n(shippingFee)}`

      this.addedItems.forEach(item => {
        if (item.itemType === 2) return
        // 如果是无参考区域，强制将其键设为特殊值并清空数值部分以归并为一条
        const isNoRef = item.referenceRegionMill === '无参考区域'
        const key = isNoRef ? 'NO_REF_AREA' : toKey(
          item.referenceRegionMill,
          item.contractMaterial,
          item.salesMarkup,
          item.dailyFourEPrice,
          item.salesShippingFee
        )
        let rule = ruleMap.get(key)
        if (!rule) {
          rule = {
            id: key, // 使用 key 作为唯一标识
            referenceRegionMill: isNoRef ? '无参考区域' : item.referenceRegionMill,
            dailyFourEPrice: isNoRef ? 0 : item.dailyFourEPrice,
            material: isNoRef ? '' : item.contractMaterial,
            salesMarkupAmount: isNoRef ? 0 : item.salesMarkup,
            salesShippingFee: isNoRef ? 0 : (item.salesShippingFee || 0),
            purchaseCostPrice: item.purchaseCostPrice,
            freightPrice: item.freightPrice,
          }
          ruleMap.set(key, rule)
        }
      })

      const promises = []
      const keysToDelete = []
      ruleMap.forEach((rule, key) => {
        if (rule.material && rule.material.indexOf('E') !== -1) {
          const p = getDictValueRelatedMaterial(rule.material).then(dictRes => {
            if (dictRes.data) {
              const relateKey = toKey(
                rule.referenceRegionMill,
                dictRes.data,
                rule.salesMarkupAmount,
                rule.dailyFourEPrice,
                rule.salesShippingFee
              )
              const relateRule = ruleMap.get(relateKey)
              if (relateRule) {
                relateRule.material = relateRule.material + "，" + rule.material
                keysToDelete.push(key)
              }
            }
          }).catch(e => console.error(e))
          promises.push(p)
        }
      })
      await Promise.all(promises)
      keysToDelete.forEach(key => ruleMap.delete(key))
      ruleMap.forEach((rule, key) => {
        this.saleDatas.push(rule)
      })
    },
    // 显示不满足条件的项详情
    showFailedItemsDetails(failedItems) {
      const details = failedItems.map((item, index) =>
        `${index + 1}. ${item.material || ''} - ${item.specification || ''} (${item.steelMillName || ''}/${item.warehouseName || ''})`
      ).join('\n')

      this.$alert(
        `以下 ${failedItems.length} 项无法获取销售价格，已跳过:\n\n${details}`,
        '加入订单提示',
        {
          confirmButtonText: '确定',
          type: 'warning'
        }
      )
    },

    // 获取产品销售价格，根据客户id、材质、收获区域
    getProductSales(params) {
      return getProductSalesPrice(params).then(res => {
        if (res.code === 200 && res.data) {
          // 处理返回的数据
          const datas = {
            'totalPrice': res.data.totalPrice,
            'totalPriceChange': res.data.totalPrice,
            'salesMarkup': res.data.salesMarkup,
            'dailyFourEPrice': res.data.dailyFourEPrice,
            'priceGap': res.data.priceGap,
            'salesShippingFee': res.data.salesShippingFee,
            'referenceRegionMill': res.data.referenceRegionMill,
            'purchaseCostPrice': res.data.purchaseCostPrice
          }
          return datas
        }
        return null
      }).catch(() => {
        return null
      })
    },

    handleClickNew(tab, event) {
      console.log(tab, event)
    },
    handleNegativeStockClose(tab, event) {
      this.negativeStockDialogVisible = false
    },
    handleReset() {
      this.searchFormData = {
        material: [],
        specification: [],
        steelMillIds: [],
        warehouseIds: [],
        pageNum: 1,
        pageSize: 100
      }
      this.getList()
      this.getWarehouse()
    },
    resetQuerySteel() {
      this.searchFormSub = {
        material: [],
        specification: [],
        steelMillIds: [],
        warehouseIds: [],
        pageNum: 1,
        pageSize: 100
      }
      this.getSteelList()
    },

    // 获取业务员
    getSalesmanOptions(project) {
      if (!project) {
        this.$message.warning('请先选择项目')
        this.salesmanOptions = []
        return
      }
      // 获取业务员数组
      this.salesmanOptions = [{
        label: project.projectMainEmp,
        value: project.projectMainEmpId
      }]
      this.departmentOptions = [{
        label: project.dept,
        value: project.deptId
      }]
      this.guarantorOptions = [{
        label: project.projectMainEmp,
        value: project.projectMainEmpId
      }]
      this.searchForm.salesman = project.projectMainEmpId
      this.searchForm.guarantor = project.projectMainEmpId
      this.searchForm.department = project.deptId

      const ddUserIds = [
        project.deputyEmp1Id,
        project.deputyEmp2Id,
        project.deputyEmp3Id,
        project.projectMainEmpId
      ].filter(Boolean) // 去掉 null / undefined / 空字符串
      this.getUserNamesByIds(ddUserIds)
    },

    // 根据用户ids获取用户名
    getUserNamesByIds(ddUserIds) {
      listUserNameByIds({ ddUserIds: ddUserIds }).then(res => {
        if (res.code === 200) {
          // 获取业务员数组
          // this.salesmanOptions = res.data.map(item => ({
          //   label: item.nickName,
          //   value: item.userId
          // }))

          this.salesmanNames = res.data.map(item => item.nickName).join(',')
        }
      })
    },
    // 获取担保人
    getGuarantor() {
      listAllEmployees().then(res => {
        // 获取担保人数组
        if (res.code === 200) {
          this.guarantorOptions = res.rows.map(item => ({
            label: item.nickName,
            value: item.userId
          }))
        }
      })
    },
    // 保存为草稿：收集单位信息和新增库存物资信息并调用保存接口（接口代码为示例注释）
    handleSaveDraft() {
      // 准备要保存的 payload
      const payload = {
        unitInfo: { ...this.searchForm }, // 单位信息
        items: (this.addedItems || []).map(i => ({ ...i })) // 新增入库的物资信息
      }

      // 简单校验
      if (!payload.items || payload.items.length === 0) {
        this.$message.warning('请先选择并加入至少一条库存物资信息后再保存草稿')
        return
      }
      if (!this.validateTotalAmounts()) return
      if (!this.validateAddedItemsValues(true)) return
      // 如果流水号为空，先生成一个
      if (!this.searchForm.serialNo) {
        const seriaName = pinyin(this.chooseCompanyName, { pattern: 'first', separator: '' }).toUpperCase()
        const seriaUserName = pinyin(this.name, { pattern: 'first', separator: '' }).toUpperCase()
        this.searchForm.serialNo = seriaName + seriaUserName + this.currentTime + this.generateRandomString5()
      }

      // 构造新增/草稿 参数
      const params = this.buildOrderBase()
      // params.order.orderStatus = 0
      // params.order.auditStatus = 0
      addSalesOrder(params).then(res => {
        if (res.code === 200) {
          this.negativeStockDialogVisible = false
          this.$message.success('销售订单草稿保存成功')
          this.$router.push({ path: '/salesManagement/orderList', query: { refresh: '1' } })
        }
      })
    },

    // 打开确认下单弹框
    openConfirmDialog() {
      this.confirmDialogVisible = true
    },
    fetchLockDateOptions() {
      listBackupDateList().then(res => {
        const list = Array.isArray(res.data) ? res.data : (Array.isArray(res.rows) ? res.rows : [])
        const extra = list.map(d => ({ value: d, label: d }))
        this.lockDateList = [{ value: '', label: '询价日期：当天' }, ...extra]
        if (this.searchForm.lockDate === undefined || this.searchForm.lockDate === null) {
          this.searchForm.lockDate = ''
        }
      })
    },
    /* 1. 客户变化也要重新拉合同 */
    onCustomerChange(customerId) {
      this.searchForm.contractId = '' // 先清空已选合同
      this.contractOptions = [] // 清空下拉

      this.getCustomerFinance(customerId)
      this.getCustomerTerms(customerId)
      if (this.searchForm.isFrameContract !== '') {
        this.loadContractByCustomer()
      }
      this.getSendQuirement()
      this.refreshAddedItemsPrices()
    },
    /* 2. 框架合同切换回调 */
    onFrameContractChange(value) {
      const { customerId, ownCompanyId } = this.searchForm

      if (!customerId || !ownCompanyId) {
        this.$message.warning('请先选择本方公司和客户')
        this.contractOptions = []
        this.searchForm.isFrameContract = null
        return
      }
      this.loadContractByCustomer() // 拉合同
    },

    loadContractByCustomer() {
      const { customerId, ownCompanyId, isFrameContract } = this.searchForm

      this.searchForm.contractId = '' // 先清空已选
      this.searchForm.lockDate = ''
      this.contractOptions = [] // 清空下拉

      if (isFrameContract === '1' || isFrameContract === '2') {
        const params = {
          customerId: customerId,
          deptId: ownCompanyId,
          frameContract: isFrameContract === '2' ? 2 : 1
        }
        // 框架/锁价合同
        this.loadFrameContract(params)
      } else if (isFrameContract === '0') {
        // 普通/专属合同
        this.contractOptions = []
        return
      }
    },
    // 根据客户、本方公司、 查询未绑定销售订单的 框架合同
    loadFrameContract(params) {
      listFrameContract(params).then(res => {
        // listFrameContract().then(res => {
        if (res.code === 200) {
          this.contractOptions = res.data.map(item => ({
            label: item.contractName,
            value: item.id,
            lockDate: item.lockDate || ''
          }))

          // const contractOptions2 = res.data.filter(item => item.frameContract === 1).map(item => ({
          //   label: item.contractNo,
          //   value: item.id
          // }))
        }
      })
    },

    onContractChange(contractId) {
      if (this.searchForm.isFrameContract !== '2') {
        this.searchForm.lockDate = ''
        return
      }
      const selected = this.contractOptions.find(i => i.value === contractId)
      this.searchForm.lockDate = selected?.lockDate || ''
      if (this.searchForm.lockDate) {
        this.refreshAddedItemsPrices()
      }
    },
    // 根据客户id，查询通用合同 和 专属合同
    loadNormalContract(customerId) {
      listContractAll({ customerId }).then(res => {
        if (res.code === 200) {
          this.contractOptions = res.data.map(item => ({
            label: item.templateName,
            value: item.id
          }))
        }
      })
    },
    // 获取流水号
    // 保存并提交审核 → 直接弹出已有确认下单弹窗
    handleSubmitReview() {
      if (!this.addedItems || this.addedItems.length === 0) {
        this.$message.warning('请先选择并加入至少一条库存物资信息后再提交审核')
        return
      }
      if (!this.validateTotalAmounts()) return
      if (!this.validateAddedItemsValues(false)) return

      const negativeRows = this.addedItems.filter(
        item => Number(item.couldSaleWeight) < Number(item.pieceWeightOn)
      )
      if (negativeRows.length) {
        this.negativeStockData = negativeRows // 关键赋值
        this.negativeStockDialogVisible = true
      } else {
        this.confirmDialogVisible = true
      }

      // const seriaName = pinyin(this.chooseCompanyName, { pattern: 'first', separator: '' }).toUpperCase()
      // const seriaUserName = pinyin(this.name, { pattern: 'first', separator: '' }).toUpperCase()

      // this.searchForm.serialNo = seriaName + seriaUserName + this.currentTime + this.generateRandomString5()
    },

    // 重新查询 addedItems 的价格数据
    async refreshAddedItemsPrices() {
      if (!this.addedItems || this.addedItems.length === 0) return
      this.loading = true
      try {
        const promises = this.addedItems.map(item => {
          const params = {
            'customerId': this.searchForm.customerId, // 客户id
            'material': item.contractMaterial, // 材质
            'specification': item.specification, // 规格
            'receiveRegion': this.searchForm.receiveRegion, // 收货区域
            'deliveryProvince': this.searchForm.deliveryProvince, // 发货省份
            'steelMillId': item.steelMillId, // 钢厂id
            'warehouseId': item.warehouseId, // 仓库id
            'freightSettlementRoute': this.searchForm.settlementRoute, // 运费结算路线
            'lockDate': this.searchForm.lockDate // 询价日期
          }

          return getProductSalesPrice(params).then(res => {
            if (res.code === 200 && res.data) {
               // 处理返回的数据
              const data = res.data
              item.totalPrice = data.totalPrice
              item.totalPriceChange = data.totalPrice
              item.salesMarkup = data.salesMarkup
              item.dailyFourEPrice = data.dailyFourEPrice
              item.priceGap = data.priceGap
              item.salesShippingFee = data.salesShippingFee
              item.referenceRegionMill = data.referenceRegionMill
              item.freightPrice = data.freightPrice
              item.purchaseCostPrice = data.purchaseCostPrice
              // 计算销售参考利润单价= 销售单价-采购成本单价-物流结算运价单价
               // 重新计算利润
              item.xsckj = Number((item.totalPriceChange - item.purchaseCostPrice - item.freightPrice).toFixed(2))
            }
          })
        })

        await Promise.all(promises)
        this.applySaleRulesToItems()
        this.$message.success('已根据最新条件刷新物资价格')
      } catch (error) {
        console.error('刷新价格失败:', error)
        this.$message.error('刷新价格过程中出现错误')
      } finally {
        this.loading = false
      }
    },

    // 检查负库存
    checkNegativeStock() {
      return this.addedItems.some(item =>
        (item.kyjs && item.kyjs < 0) || (item.kyzl && item.kyzl < 0)
      )
    },

    // 关闭提交审核/负库存弹窗（模板中部分按钮共用此方法，故同时处理两种弹窗）
    handleSubmitReviewClose() {
      this.submitReviewDialogVisible = false
      this.negativeStockDialogVisible = false
    },

    // 取消提交审核
    handleCancelReview() {
      this.submitReviewDialogVisible = false
      this.$message.info('已取消提交审核')
    },
    handleConfirmClose() {
      this.confirmDialogVisible = false
    },
    // 取消下单
    handleCancelOrder() {
      this.confirmDialogVisible = false
      this.$message.info('已取消下单')
    },
    handleReceiveInfoChange(val) {
      if (!val) return
      parseNamePhone(val).then(res => {
        if (res.code === 200) {
          if (Array.isArray(res.data) && res.data.length > 0) {
            this.searchForm.receiveInfo = res.data
              .map(item => `${item.name}-${item.phone}`)
              .join('/')

            const warnings = res.data.filter(i => i.warning).map(i => i.warning)
            if (warnings.length > 0) {
              this.$message.warning(warnings.join('; '))
            }
          } else if (res.data && typeof res.data === 'object') {
            const { name, phone, warning } = res.data
            if (name && phone) {
              this.searchForm.receiveInfo = `${name}-${phone}`
            }
            if (warning) {
              this.$message.warning(warning)
            }
          }
        }
      })
    },
    // 更新订单子表
    updateItem() {
      const paramsEdit = {
        'updateList': this.updateList.map(item => ({
          ...item,
          salesOrderId: this.idOnly,
          deptId: this.searchForm.ownCompanyId, // 本方公司ID
          warehouse: item.warehouseName || '', // 仓库名称
          inventoryMaterial: item.material, // 库存材质
          availableQuantity: item.quantityAfter ?? 0, // 库存可用件数
          availableWeight: item.weightAfter ?? 0, // 库存可用重量
          quantity: item.lockQuantityOn ?? 0, // 订单件数
          weight: item.pieceWeightOn ?? 0, // 订单重量
          salesReferencePrice: item.totalPrice ?? 0, // 销售参考单价
          salesUnitPrice: item.totalPriceChange ?? 0 // 销售单价（手工改）

        })),
        'updateOtherList': this.updateOtherList.map(item => ({
          ...item,
          deptId: this.searchForm.ownCompanyId,
          quantity: item.lockQuantityOn ?? 0, // 订单件数
          weight: item.pieceWeightOn ?? 0, // 订单重量
          salesUnitPrice: item.totalPriceChange ?? 0, // 销售单价（手工改）
        })),
        'addList': this.addList.map(item => ({
          ...item,
          salesOrderId: this.idOnly,
          salesOrderNo: this.searchForm.orderSerialNo,
          deptId: this.searchForm.ownCompanyId, // 本方公司ID
          warehouse: item.warehouseName || '', // 仓库名称
          inventoryMaterial: item.material, // 库存材质
          availableQuantity: item.quantityAfter ?? 0, // 库存可用件数
          availableWeight: item.weightAfter ?? 0, // 库存可用重量
          quantity: item.lockQuantityOn ?? 0, // 订单件数
          weight: item.pieceWeightOn ?? 0, // 订单重量
          salesReferencePrice: item.totalPrice ?? 0, // 销售参考单价
          salesUnitPrice: item.totalPriceChange ?? 0, // 销售单价（手工改）
          purchaseUnitPrice: item.unitPriceAfter ?? 0, // 库存成本--记录下单时的成本单价
          id: null
        })),
        'deleteList': this.deleteList.map(item => ({
          ...item,
          salesOrderId: this.idOnly,
          deptId: this.searchForm.ownCompanyId, // 本方公司ID
          warehouse: item.warehouseName || '', // 仓库名称
          inventoryMaterial: item.material, // 库存材质
          availableQuantity: item.quantityAfter ?? 0, // 库存可用件数
          availableWeight: item.weightAfter ?? 0, // 库存可用重量
          quantity: item.lockQuantityOn ?? 0, // 订单件数
          weight: item.pieceWeightOn ?? 0, // 订单重量
          salesReferencePrice: item.totalPrice ?? 0, // 销售参考单价
          salesUnitPrice: item.totalPriceChange ?? 0 // 销售单价（手工改）
        })),
        'updatePriceList': this.updatePriceList.map(item => ({
          ...item,
          salesOrderId: this.idOnly,
          deptId: this.searchForm.ownCompanyId, // 本方公司ID
          warehouse: item.warehouseName || '', // 仓库名称
          inventoryMaterial: item.material, // 库存材质
          availableQuantity: item.quantityAfter ?? 0, // 库存可用件数
          availableWeight: item.weightAfter ?? 0, // 库存可用重量
          quantity: item.lockQuantityOn ?? 0, // 订单件数
          weight: item.pieceWeightOn ?? 0, // 订单重量
          salesReferencePrice: item.totalPrice ?? 0, // 销售参考单价
          salesUnitPrice: item.totalPriceChange ?? 0 // 销售单价（手工改）
        })),
        'details': this.addedItems.map(item => ({
          salesMarkup: item.salesMarkup,
          referenceRegionMill: item.referenceRegionMill,
          dailyFourEPrice: item.dailyFourEPrice,
          priceGap: item.priceGap,
          salesShippingFee: item.salesShippingFee,
          purchaseCostPrice: item.purchaseCostPrice,
          freightPrice: item.freightPrice,
          deptId: this.searchForm.ownCompanyId,
        }))
      }
      return updateSalesOrderBatch(paramsEdit).then(res => {
        if (res.code === 200) {
          this.$message.success('订单子表更新成功')
        }
        return res
        // return paramsEdit
      })
    },

    // 确认下单
    async handleConfirmOrder() {
      if (this.confirmLoading) return
      if (!this.validateAddedItemsValues(false)) {
        return
      }
      this.confirmLoading = true
      const loadingInstance = this.$loading({
        lock: true,
        text: '下单中...',
        background: 'rgba(0, 0, 0, 0.3)'
      })
      this.negativeStockDialogVisible = false
      // 这里可以添加下单逻辑
      try {
        this.trackDataChanges() // 计算变化
        this.prepareSubmissionData() // 准备数据
        await this.updateMain()
        await this.updateItem()

        // 3. 都成功后，再提交审批流
        const res = await getProcesser(this.idOnly)
        if (res.code === 200) {
          this.confirmLoading = false
          this.$message.success('销售订单已下单成功')
          this.$router.push({ path: '/salesManagement/orderList', query: { refresh: '1' } })
        }
      } catch (e) {
        this.$message.error(e.msg || '提交失败，请检查')
      } finally {
        loadingInstance && loadingInstance.close && loadingInstance.close()
        this.confirmLoading = false
      }
    },
    // 更新订单主表
    updateMain() {
      // listSalesOrder//订单主表接口
      const params = {
        id: this.idOnly,
        deptId: this.searchForm.ownCompanyId, // 本方公司ID
        empId: this.searchForm.salesman, // 业务员ID
        empName: this.salesmanNames, // 业务员
        projectId: this.searchForm.projectId || null, // 项目ID（可选）
        departmentId: this.searchForm.department || null, // 部门ID（可选）
        customerId: this.searchForm.customerId, // 客户ID
        orderCreatorId: this.searchForm.invoicePerson, // 开单人ID
        orderDate: this.searchForm.invoiceDate, // 开单日期
        deliveryProvince: this.searchForm.deliveryProvince, // 发货省份
        receiveRegion: this.searchForm.receiveRegion, // 收货区域
        freightSettlementRoute: this.searchForm.settlementRoute, // 运费结算线路
        receiveInfo: this.searchForm.receiveInfo, // 收货信息
        shippingAddress: this.searchForm.receiveAddress, // 收货地址
        deliveryRequirements: this.searchForm.deliveryRequirements, // 发货要求
        orderNotes: this.searchForm.orderRemark, // 订单备注
        isFrameworkContract: Number(this.searchForm.isFrameContract), // 是否框架合同 0|1
        contractId: this.searchForm.contractId || null, // 合同ID（可选）
        contractNo: this.contractOptions.map(item => item.value).join(',') || null, // 合同编号
        needInvoice: Number(this.searchForm.isInvoice), // 是否需要开票 0|1
        guarantorId: this.searchForm.guarantor || null, // 担保人ID（可选）
        guarantorName: this.guarantorOptions.find(item => item.value === this.searchForm.guarantor)?.label || '', // 担保人姓名
        guaranteeStatus: this.searchForm.guarantor ? 1 : 0, // 担保状态 0未担保 1已担保
        delFlag: 0, // 删除标记：0正常 1删除
        auditStatus: 0,
        orderStatus: 0
      }
      return updateSalesOrder(params).then(res => {
        if (res.code === 200) {
          this.$message.success('订单主表更新成功')
        }
        return res
      })
    },
    // 校验加入订单的产品明细中，根据不同情况限制输入
    validateAddedItemsValues(isDraft = false) {
      if (!this.addedItems || this.addedItems.length === 0) return true;

      const invalidItem = this.addedItems.find(item => {
        if (Number(item.itemType || 1) === 2) return false
        if (isDraft) {
          // 草稿：允许为空或0，但不能小于0
          return Number(item.lockQuantityOn || 0) < 0 ||
            Number(item.pieceWeightOn || 0) < 0 ||
            Number(item.totalPriceChange || 0) < 0;
        } else {
          // 提交：必须大于0
          return !item.lockQuantityOn || Number(item.lockQuantityOn) <= 0 ||
            !item.pieceWeightOn || Number(item.pieceWeightOn) <= 0 ||
            !item.totalPriceChange || Number(item.totalPriceChange) <= 0;
        }
      });

      if (invalidItem) {
        if (isDraft) {
          this.$message.warning('已加入订单的产品明细中，件数、重量、销售单价不能小于0，请检查');
        } else {
          this.$message.warning('已加入订单的产品明细中，件数、重量、销售单价必须大于0，请检查');
        }
        return false;
      }
      return true;
    }
  }
}

</script>

<style scoped>
.form-input {
  width: 100%
}

.form-input-select {
  width: 200px;
}

.container {
  padding: 10px 15px;
  background-color: #F3F3F3;
}

.form-head {
  border-radius: 10px;
  background-color: #fff;
  padding: 10px;
}

.form-line {
  border-radius: 5px;
  padding: 10px 10px 0;
  background-color: #F3F3F3;
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
}

.mr-20 {
  margin-right: 20px;
}

.font-gray {
  color: #909399;
}

.font-blue {
  color: #409eff;
}

.card-font {
  text-align: center;
  margin: 0 15px 15px 0;
  width: 250px;
}

.card-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
}

.font-bold {
  font-weight: bold;
  font-size: 16px;
}

.mt-20 {
  margin-top: 20px;
}

.mb-10 {
  margin-bottom: 10px;
}

.mt-10 {
  margin-top: 10px;
}

.mb-20 {
  margin-bottom: 20px;
}

.margin-form {
  margin: 0 5% 20px 2%;
}

.form-bottom {
  margin: 10px 40%;
  display: flex;
  justify-content: space-around;
}

.dialog-content {
  text-align: center;
  padding: 10px 0;
}

.dialog-content p {
  margin-bottom: 0;
  font-size: 14px;
  color: #606266;
}

.dialog-footer {
  text-align: center;
}

.negative-number {
  color: #F56C6C;
  font-weight: bold;
}

/* 表格样式优化 */
:deep(.el-table .cell) {
  text-align: center;
}

:deep(.el-table th) {
  background-color: #f5f7fa;
  text-align: center;
}

/* 数值变红 */
.amount-over {
  /* color: #f56c6c; */
  font-weight: bold;
}

/* 提示文字 */
.over-tip {
  font-size: 14px;
  color: #f56c6c;
  margin-top: 2px;
}

.m-flex {
  flex: 1;
}

.row-form {
  .el-col {
    height: 50px;
  }
}

/* 项目选择表格行悬停效果 */
:deep(.el-table__body tr:hover) {
  cursor: pointer;
  background-color: #f5f7fa;
}

/* 项目选择表格行点击效果 */
:deep(.el-table__body tr:active) {
  background-color: #e6f3ff;
}

/* 选中行的特殊样式 */
:deep(.el-table__body tr.project-selected) {
  background-color: #e6f3ff !important;
  border-left: 3px solid #409eff;
}

/* 选中行的文字样式 */
:deep(.el-table__body tr.project-selected td) {
  font-weight: bold;
  color: #409eff;
}
/* 项目名称输入框 wrapper + 清除图标 */
.project-input-wrapper {
  position: relative;
  display: inline-block;
  width: 100%;
}

.project-clear-icon {
  position: absolute;
  top: 6px;
  right: 8px;
  font-size: 16px;
  color: #c0c4cc;
  cursor: pointer;
  z-index: 9;
  line-height: 1;
  transition: color 0.2s;
}

.project-clear-icon:hover {
  color: #f56c6c;
}
</style>
