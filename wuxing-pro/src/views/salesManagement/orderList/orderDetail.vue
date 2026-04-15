<!-- 订单详情 -->
<template>
  <div class="container">
    <div class="form-con">
      <el-row class="form-detail-title pl-5">
        <el-col :span="6" class="form-detail-left">
          {{ headerInfo.customerName }}
          <span v-if="headerInfo.orderStatus === 0" class="form-audit">草稿</span>
          <span v-if="headerInfo.orderStatus === 1" class="form-audit">待审核</span>
          <span v-if="headerInfo.orderStatus === 2" class="form-process">发货中</span>
          <span v-if="headerInfo.orderStatus === 3" class="form-done">已完成</span>
          <span v-if="headerInfo.orderStatus === 4" class="form-cancel">作废</span>
          <span v-if="headerInfo.orderStatus === 5" class="form-cancel">驳回</span>
        </el-col>
        <el-col :span="6" style="display: flex; align-items: center;padding: 0 5px;">
          <span class="form-font-fray" style="white-space: nowrap;">销售单号：</span>
          <span class="form-font-fray"
            style="width: 270px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: inline-block;">
            {{ headerInfo.orderSerialNo }}
          </span>
        </el-col>
        <el-col :span="4" style="text-align: left;display: flex; align-items: center;">
          <span class="form-font-fray" style="padding-right:5px">开单人:</span>
          <span class="form-font-fray"
            style="width: 60px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: inline-block;">
            {{ detailData.orderCreatorName }}
          </span>
        </el-col>
        <el-col :span="3">
          <span class="form-font-fray">开单时间：{{ detailData.orderDate }}</span>
        </el-col>
        <el-col :span="3">
          <span class="form-font-fray">单号：{{ detailData.orderNum || '无' }}</span>
        </el-col>
      </el-row>
      <div class="mt-10 mb-10" style="font-size: 14px;">
        <el-row>
          <el-col :span="6" style="display: flex; align-items: center;padding:0 5px;">
            <span class="font-desc-title">本方公司：</span>
            <span
              style="width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: inline-block;">
              {{ headerInfo.deptName || '无' }}
            </span>
          </el-col>
          <el-col :span="6">
            <span class="font-desc-title">业务员：</span>
            <span>{{ detailData.empName || '无' }}</span>
          </el-col>
          <el-col :span="4">
            <span class="font-desc-title">担保人：</span>
            <span>{{ detailData.guarantorName || '无' }}</span>
          </el-col>
          <el-col :span="3">
            <span class="font-desc-title">是否需要开票：</span>
            <span>{{ detailData.needInvoice }}</span>
          </el-col>
        </el-row>
        <el-row class="mt-10 mb-10">
          <el-col :span="12" style="display: flex; align-items: center;padding:0 5px;">
            <span class="font-desc-title">项目名称：</span>
            <span>{{ headerInfo.projectName || '无' }}</span>
          </el-col>
          <el-col :span="12" style="display: flex; align-items: center;">
            <span class="font-desc-title">项目别称：</span>
            <span>
              {{ detailData.projectAlias || headerInfo.projectAlias || '无' }}
            </span>
          </el-col>
        </el-row>
      </div>
      <div class="form-line">
        <div class="mb-10 mr-10">已下单未发货 ：{{ financialSummary.orderNoDeliveryAmount }}元</div>
        <div class="mb-10 mr-10">已发货未结算 ：{{ financialSummary.deliveryNoSettledAmount }}元</div>
        <div class="mb-10 mr-10">已结算 ：{{ financialSummary.settledAmount }}元</div>
        <div class="mb-10 mr-10">已开票 ：{{ financialSummary.invoicedAmount }}元</div>
        <div class="mr-10">未开票 ：{{ financialSummary.unInvoicedAmount }}元</div>
        <div class="mr-10">已收款 ：{{ financialSummary.receivedAmount }}元</div>
        <div class="mr-10">应收款 ：{{ financialSummary.shouldReceiveAmount }}元</div>
        <div class="mr-10">账期 ：{{ financialSummary.accountPeriod }}天</div>
        <div class="mr-10">额度 ：{{ financialSummary.financingLimit }}万元</div>
      </div>
    </div>
    <div class="form-con">
      <el-descriptions border :column="2" :content-style="{ 'width': '35%' }"
        :label-style="{ 'width': '15%', 'background': '#f5f7fa', 'font-weight': 'bold', 'color': '#606266' }">
        <el-descriptions-item label="区域信息">
          <!-- 运费结算路线：{{ detailData.freightSettlementRoute || '--' }}， -->
          收货区域：{{ detailData.receiveRegion || '--' }}
          <!-- 发货省份：{{ detailData.deliveryProvince || '--' }} -->
        </el-descriptions-item>
        <el-descriptions-item label="合同信息">
          {{ detailData.isFrameworkContract == 1 ? '有框架合同' : detailData.isFrameworkContract == 2 ? '锁价合同' : '--' }}
          <span
            v-if="(detailData.isFrameworkContract == 1 || detailData.isFrameworkContract == 2) && frameworkContractInfo">
            ：{{ frameworkContractInfo.contractName }}
            <el-button type="text" @click="previewContract(frameworkContractInfo)">预览</el-button>
          </span>
          <!-- <span v-if="detailData.isFrameworkContract == 1"> 合同附件：{{ detailData.contractNo || '--' }} </span>  -->
        </el-descriptions-item>
        <el-descriptions-item label="收货地址">
          {{ detailData.shippingAddress || '--' }}
        </el-descriptions-item>
        <el-descriptions-item label="收货信息">
          {{ detailData.receiveInfo || '--' }}
        </el-descriptions-item>
        <el-descriptions-item label="发货要求">
          {{ detailData.deliveryRequirements || '--' }}
        </el-descriptions-item>
        <el-descriptions-item label="订单备注">
          {{ detailData.orderNotes || '--' }}
        </el-descriptions-item>

        <el-descriptions-item label="销售加价规则">
          <div v-for="item in saleDatas" :key="item.id">
            {{ item.referenceRegionMill }}{{ item.dailyFourEPrice }}元，
            {{ item.material }}（{{ item.salesMarkupAmount }}元）
            运费{{ item.salesShippingFee }}元；
          </div>
        </el-descriptions-item>
        <el-descriptions-item label="附件">
          <div v-if="detailData.filePath && detailData.filePath.length > 0">
            <div v-for="(file, index) in detailData.filePath" :key="index">
              <a :href="file" target="_blank">{{ file }}</a>
            </div>
          </div>
          <div v-else>无</div>
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div>
      <el-row class="mb-10">
        <el-col :span="6">
          <div class="form-shipment">
            <div class="ship-title">
              <div class="title-line" />
              <div style="color:#000">发货情况</div>
            </div>
            <div class="mt-20">
              <el-row>
                <el-col :span="8">
                  <div class="ship-content">
                    <div class="ship-item">
                      <div class="mb-10 text-center">{{ financialOrder.totalWeight }}</div>
                      <div class="form-gray ship-font">总订单重量</div>
                    </div>
                    <div class="ship-line" />
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="ship-content">
                    <div class="ship-item">
                      <div class="mb-10 text-center">{{ financialOrder.deliveryWeight }}</div>
                      <div class="form-gray ship-font">已发货重量</div>
                    </div>
                    <div class="ship-line" />
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="ship-content">
                    <div class="ship-item">
                      <div class="mb-10 text-center">{{ financialOrder.unDeliveryWeight }}</div>
                      <div class="form-gray ship-font">未发货重量</div>
                    </div>
                    <div class="ship-line-write" />
                  </div>
                </el-col>
              </el-row>
            </div>
          </div>
        </el-col>
        <el-col :span="18">
          <div class="form-finance">
            <div class="ship-title">
              <div class="title-line" />
              <div style="color:#000">财务情况</div>
            </div>
            <div class="mt-20">
              <el-row>
                <el-col :span="3">
                  <div class="ship-content">
                    <div class="ship-item">
                      <div class="mb-10 text-center">{{ financialOrder.totalAmount }}</div>
                      <div class="form-gray ship-font">订单总金额</div>
                    </div>
                    <div class="ship-line" />
                  </div>
                </el-col>
                <el-col :span="3">
                  <div class="ship-content">
                    <div class="ship-item">
                      <div class="mb-10 text-center">{{ financialOrder.totalSettledWeight }}</div>
                      <div class="form-gray ship-font">总结算重量</div>
                    </div>
                    <div class="ship-line" />
                  </div>
                </el-col>
                <el-col :span="3">
                  <div class="ship-content">
                    <div class="ship-item">
                      <div class="mb-10 text-center">{{ financialOrder.totalSettledAmount }}</div>
                      <div class="form-gray ship-font">总结算金额</div>
                    </div>
                    <div class="ship-line" />
                  </div>
                </el-col>
                <el-col :span="3">
                  <div class="ship-content">
                    <div class="ship-item">
                      <div class="mb-10 text-center">{{ financialOrder.totalInvoicedAmount }}</div>
                      <div class="form-gray ship-font">已开票金额</div>
                    </div>
                    <div class="ship-line" />
                  </div>
                </el-col>
                <el-col :span="3">
                  <div class="ship-content">
                    <div class="ship-item">
                      <div class="mb-10 text-center">{{ financialOrder.totalUnInvoicedAmount }}</div>
                      <div class="form-gray ship-font">剩余开票金额</div>
                    </div>
                    <div class="ship-line" />
                  </div>
                </el-col>
                <el-col :span="3">
                  <div class="ship-content">
                    <div class="ship-item">
                      <div class="mb-10 text-center">{{ financialOrder.totalLogisticsFeeAmount }}</div>
                      <div class="form-gray ship-font">物流运费金额</div>
                    </div>
                    <div class="ship-line" />
                  </div>
                </el-col>
                <el-col :span="3">
                  <div class="ship-content">
                    <div class="ship-item">
                      <div class="mb-10 text-center">{{ financialOrder.totalCustomerLateFeeAmount }}</div>
                      <div class="form-gray ship-font">客户违约金金额</div>
                    </div>
                    <div class="ship-line" />
                  </div>
                </el-col>
                <el-col :span="3">
                  <div class="ship-content">
                    <div class="ship-item">
                      <div class="mb-10 text-center">{{ financialOrder.totalEmpLateFeeAmount }}</div>
                      <div class="form-gray ship-font">业务员滞纳金额</div>
                    </div>
                    <div class="ship-line-write" />
                  </div>
                </el-col>
              </el-row>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <div class="form-con" style="margin-bottom: 100px;">
      <!-- <el-tabs v-model="activeName" class="custom-tabs" @tab-click="handleClick"> -->
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="基础信息" name="first">
          <!-- <div class="ship-title mt-10 mb-10">
            <div class="title-line" />
            <div>产品明细</div>
          </div> -->
          <div class="detail-form mt-10 mb-10">
            <el-button type="primary" class="mr-10" @click="handleToBuy">转采购</el-button>
            <!-- 3. 按钮替换 -->
            <el-button class="mr-10" style="margin-left: 10px;" @click="exportProductList">生成产品清单</el-button>
            <el-button class="mr-10" @click="handleThaw">解冻库存</el-button>
            <el-button class="mr-10" :loading="borrowLoading" @click="handleBorrow">发起借调</el-button>
            <el-button v-if="$route.query.borrowItems" type="danger" class="mr-10"
              @click="handleSecondmentAudit">借调审核</el-button>
          </div>
          <el-table ref="mainTable" border show-summary :data="tableData" style="margin-bottom: 100px;"
            :summary-method="getTableSummaries" @selection-change="handleOwnedSelectionChange"
            @row-click="handleRowClick">
            <el-table-column type="selection" align="center" width="60" />
            <!-- <el-table-column prop="productType" align="center" label="品种" /> -->
            <el-table-column prop="inventoryMaterial" align="center" label="库存材质" />
            <el-table-column prop="contractMaterial" align="center" label="合同材质" />
            <el-table-column prop="specification" align="center" label="规格" />
            <el-table-column prop="length" align="center" label="米数" />
            <el-table-column prop="steelMill" align="center" label="钢厂" />
            <el-table-column prop="warehouse" align="center" label="仓库" />
            <el-table-column prop="quantity" align="center" label="订单件数" />
            <el-table-column prop="weight" align="center" label="订单重量" />
            <el-table-column prop="deliveryedWeight" align="center" label="已发货重量" />
            <el-table-column prop="unDeliveredWeight" align="center" label="未发货重量">
              <template slot-scope="scope">
                <span style="color: red">{{ scope.row.unDeliveredWeight }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="deliveryedQuantity" align="center" label="已发货件数" />
            <el-table-column prop="unDeliveredQuantity" align="center" label="未发货件数">
              <template slot-scope="scope">
                <span style="color: red">{{ scope.row.unDeliveredQuantity }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="excessQuantity" align="center" label="超量件数">
              <template slot-scope="scope">
                <span style="color: red">{{ scope.row.excessQuantity }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="excessWeight" align="center" label="超量重量">
              <template slot-scope="scope">
                <span style="color: red">{{ scope.row.excessWeight }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="settledWeight" align="center" label="结算总重量" />
            <el-table-column prop="settledAmount" align="center" label="结算总金额" />
            <el-table-column prop="invoicedWeight" align="center" label="已开票重量" />
            <el-table-column prop="invoicedAmount" align="center" label="已开票总金额" />
            <el-table-column prop="remainingInvoicedWeight" align="center" label="剩余开票重量">
              <template slot-scope="scope">
                {{ ((parseFloat(scope.row.settledWeight) || 0) - (parseFloat(scope.row.invoicedWeight) || 0)).toFixed(2)
                }}
              </template>
            </el-table-column>
            <el-table-column prop="remainingInvoicedAmount" align="center" label="剩余开票总金额">
              <template slot-scope="scope">
                {{ ((parseFloat(scope.row.settledAmount) || 0) - (parseFloat(scope.row.invoicedAmount) || 0)).toFixed(2)
                }}
              </template>
            </el-table-column>
            <el-table-column prop="salesUnitPrice" align="center" label="销售单价/元" />
            <el-table-column prop="salesReferencePrice" align="center" label="销售参考单价/元" />
            <el-table-column prop="amount" align="center" label="总价/元" />
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="unitPriceAfter" align="center"
              label="库存成本单价" />
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="unitPriceAfterAmount"
              align="center" label="库存成本总价">
              <template slot-scope="scope">
                {{ getUnitPriceAfterAmount(scope.row) }}
              </template>
            </el-table-column>
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="purchaseCostPrice"
              align="center" label="采购成本单价(参考)" />
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="purchaseAmount" align="center"
              label="采购成本总价(参考)">
              <template slot-scope="scope">
                {{ getPurchaseTotalAmount(scope.row) }}
              </template>
            </el-table-column>
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="freightPrice" align="center"
              label="物流结算运价(参考)" />
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="logisticsTotalAmount"
              align="center" label="运价总金额">
              <template slot-scope="scope">
                {{ getFreightTotalAmount(scope.row) }}
              </template>
            </el-table-column>
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="salesRefProfitUnit"
              align="center" label="销售参考利润单价">
              <template slot-scope="scope">
                {{ getSalesRefProfitUnit(scope.row) }}
              </template>
            </el-table-column>
            <el-table-column v-if="checkPermi(['bus:BusWarehouseSnapshot:admin'])" prop="salesRefProfit" align="center"
              label="销售参考利润" />
            <el-table-column prop="referenceRegionMill" align="center" label="参考区域+钢厂" />
            <el-table-column prop="dailyFourEPrice" align="center" label="每日400E网价" />
            <el-table-column prop="priceGap" align="center" label="极差" />
            <el-table-column prop="salesMarkup" align="center" label="销售加价" />
            <el-table-column prop="salesShippingFee" align="center" label="销售发货运费" />
            <el-table-column prop="pieceWeight" align="center" label="件重" fixed="right" />

          </el-table>
        </el-tab-pane>
        <el-tab-pane label="合同信息" name="second">

          <el-row class="mt-10 mb-10 file-form">
            <el-col :span="3">
              <el-button @click="handleGenerateContract">生成合同模板</el-button>
            </el-col>
            <el-col :span="6">
              <div class="upload-container">
                <!-- <el-upload
                  ref="uploadPic"
                  action="#"
                  list-type="text"
                  :limit="1"
                  :http-request="filezhengImgs"
                  :file-list="fileListzhengImgs"
                  :on-change="handleChangezhengImgs"
                  accept="image/jpg,image/jpeg,image/png,.doc,.pdf"
                  :before-upload="handleBeforeUpload"
                  :on-remove="removeImg"
                > -->
                <el-button type="primary" @click="handleAddContract">
                  上传合同
                  <i class="el-icon-upload el-icon--right" />
                </el-button>
                <!-- </el-upload> -->
              </div>
            </el-col>
          </el-row>

          <div class="contratTop">

            <!-- style="flex: 1 1 0;   -->

          </div>

          <p>历史合同</p>
          <el-table border :data="contractList" style="width: 100%;margin-bottom: 100px;">
            <el-table-column prop="contractName" align="center" label="合同" />
            <el-table-column prop="createTime" align="center" label="创建时间" />
            <el-table-column prop="createByName" align="center" label="创建人" />
            <el-table-column prop="address" align="center" label="操作" fixed="right">
              <template slot-scope="scope">
                <el-button size="small" type="text" @click="handleDownload(scope.row)">下载</el-button>
                <!-- <el-button size="small" type="text" @click="printContract(scope.row)">打印</el-button> -->
              </template>
            </el-table-column>
          </el-table>
          <div class="text-right mt-10">
            <!-- 1234 -->
            <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="totalContract"
              :page-size.sync="searchFormContract.pageSize" :current-page.sync="searchFormContract.pageNum"
              @size-change="handleSizeChangeContract" @current-change="handleCurrentChangeContract" />
          </div>
        </el-tab-pane>
        <el-tab-pane label="发货记录" name="third">
          <div class="detail-form mt-10 mb-10">
            <el-button type="primary" class="mr-10 form-btn" @click="sendGo">发货</el-button>
            <el-button type="danger" icon="el-icon-refresh-left" class="form-btn" @click="handleRecall">召回</el-button>
            <el-button type="danger" icon="el-icon-refresh-left" @click="handleChangeWarehouse">更换库位</el-button>
          </div>
          <el-table ref="deliveryTable" show-summary border :data="tableContractData" style="width: 100%;margin-bottom: 100px;"
            :summary-method="getTableSummaries" @selection-change="handleDeliverySelection">
            <el-table-column type="selection" align="center" width="55" />
            <el-table-column prop="deliveryNo" align="center" label="发货单编号" />
            <el-table-column prop="logisticsCompanyName" align="center" label="物流公司" />
            <el-table-column prop="receiverAddress" align="center" label="收货地址" />
            <el-table-column prop="deliveryQuantity" align="center" label="发货件数/T" />
            <el-table-column prop="deliveryWeight" align="center" label="发货重量/T" />
            <el-table-column prop="pieceWeight" align="center" label="件重" />
            <el-table-column prop="warehouse" align="center" label="仓库" />
            <el-table-column prop="settledQuantity" align="center" label="结算件数" />
            <el-table-column prop="settledWeight" align="center" label="结算重量/T" />
            <el-table-column prop="projectName" align="center" label="项目名称" />
            <el-table-column prop="deliveryDate" align="center" label="发货时间" />
            <el-table-column prop="createByName" align="center" label="发货人" />
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="结算记录" name="fourth">
          <el-table show-summary border :data="settlementData" style="width: 100%;margin-bottom: 100px;"
            :summary-method="getTableSummaries">
            <el-table-column type="index" align="center" label="序号" width="55" />
            <el-table-column prop="settleNo" align="center" label="结算单编号" />
            <el-table-column prop="settleDate" align="center" label="结算时间" />
            <!-- <el-table-column prop="productType" align="center" label="品种" /> -->
            <el-table-column prop="material" align="center" label="库存材质" />
            <el-table-column prop="contractMaterial" align="center" label="合同材质" />
            <el-table-column prop="specification" align="center" label="规格" />
            <el-table-column prop="length" align="center" label="米数" />
            <el-table-column prop="steelMill" align="center" label="钢厂" />
            <el-table-column prop="warehouse" align="center" label="仓库" />
            <el-table-column prop="settleQuantity" align="center" label="结算件数" />
            <el-table-column prop="settleWeight" align="center" label="结算重量/T" />
            <el-table-column prop="deliveryDetailId" align="center" label="发货编号" />
            <el-table-column prop="deliveryTime" align="center" label="发货时间" />
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="开票记录" name="five">
          <el-table show-summary border :data="recordData" style="width: 100%;margin-bottom: 100px;"
            :summary-method="getTableSummaries">
            <el-table-column type="index" align="center" label="序号" width="55" />
            <el-table-column prop="settleId" align="center" label="结算单编号" />
            <el-table-column prop="settleDate" align="center" label="结算时间" />
            <el-table-column prop="inventoryMaterial" align="center" label="库存材质" />
            <el-table-column prop="contractMaterial" align="center" label="合同材质" />
            <el-table-column prop="specification" align="center" label="规格" />
            <el-table-column prop="length" align="center" label="米数" />
            <el-table-column prop="steelMill" align="center" label="钢厂" />
            <el-table-column prop="warehouseName" align="center" label="仓库" />
            <el-table-column prop="settleQuantity" align="center" label="结算件数" />
            <el-table-column prop="settleWeight" align="center" label="结算重量/T" />
            <el-table-column prop="settlementAmount" align="center" label="结算总金额" />
            <el-table-column prop="invoiceUnitPrice" align="center" label="本次开票单价" />
            <el-table-column prop="invoiceTotalAmount" align="center" label="开票总金额" />
            <el-table-column prop="settleUnitPrice" align="center" label="销售单价" />
            <el-table-column prop="settlementAmount" align="center" label="运价单价" />
            <el-table-column prop="createdTime" align="center" label="开票时间" />
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="订单变更记录" name="six">
          <el-timeline>
            <el-timeline-item v-for="(group, index) in updataDetails" :key="index" style="margin-bottom: 20px;"
              :timestamp="group.createTime" placement="top">
              <div style="margin-bottom: 8px;">{{ group.createByName }}</div>
              <el-card>
                <div>
                  <div v-if="group.deleteList.length > 0" class="flex">
                    <div class="flex-label">删除产品：</div>
                    <div class="flex-value">
                      <div v-for="(item, index) in group.deleteList" :key="index" class="color-li"
                        style="margin-bottom: 5px;">
                        {{ item.productType }}，{{ item.steelMill }}，{{ item.specification }}，件数{{ item.quantity }}，重量{{
                          item.weight }}</div>
                    </div>
                  </div>
                  <!-- <br><br> -->
                  <div>
                    <!-- 修改产品： -->
                    <div v-if="group.updateList.length > 0" class="flex">
                      <div class="flex-label">修改产品：</div>
                      <div class="flex-value">
                        <div v-for="(item, index) in group.updateList" :key="index" class="color-li"
                          style="margin-bottom: 5px;">{{ item.productTypeOld }}，{{ item.steelMillOld }}，{{
                            item.specificationOld
                          }}，件数{{ item.quantityOld }}，重量{{ item.weightOld }},改为{{ item.productTypeNew }}，{{
                            item.steelMillNew
                          }}，{{ item.specificationNew }}，件数{{ item.quantityNew }}，重量{{ item.weightNew }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </el-card>
            </el-timeline-item>
          </el-timeline>
        </el-tab-pane>
        <el-tab-pane label="客户滞纳金" name="seven">
          <div class="bars">
            <div class="top-bar">
              <span class="rule-txt">客户计息规则：{{ interestRuleText(interest.interestRuleType) }}计息，利率 {{
                interest.interestRuleType
                }}%</span>
            </div>
            <div class="top-bar2">
              <span class="rule-txt">剩余未结算滞纳金：</span>
              <div>
                <el-button size="small" type="default">清空</el-button>
                <el-button size="small" type="default">停止计息</el-button>
              </div>
            </div>
            <span class="amount-value">{{ customerFee }}</span>
            <div class="rule-txt2">已结算违约金记录</div>
            <el-table show-summary :data="customerLateFee" style="width: 100%;margin-bottom: 100px;" border
              :summary-method="getTableSummaries">
              <el-table-column prop="companyName" align="center" label="客户名称" />
              <el-table-column prop="deptName" align="center" label="本方公司" />
              <el-table-column prop="penaltyStatus" align="center" label="审核状态">
                <template slot-scope="scope">
                  <span v-if="scope.row.penaltyStatus === 1">待审核</span>
                  <span v-if="scope.row.penaltyStatus === 2">审核通过</span>
                  <span v-if="scope.row.penaltyStatus === 3">审核驳回</span>
                </template>
              </el-table-column>
              <el-table-column prop="totalPenaltyAmount" align="center" label="滞纳金金额" />
              <el-table-column prop="remarks" align="center" label="备注" />
              <el-table-column prop="settleStatus" align="center" label="结算状态">
                <template slot-scope="scope">
                  <span v-if="scope.row.settleStatus === 0">未结算</span>
                  <span v-if="scope.row.settleStatus === 1">已结算</span>
                  <span v-if="scope.row.settleStatus === 2">冻结</span>
                </template>
              </el-table-column>
              <el-table-column prop="createByName" align="center" label="创建人" />
              <el-table-column prop="createTime" align="center" label="创建时间" />
              <el-table-column prop="auditorName" align="center" label="审批人" />
              <el-table-column prop="auditDate" align="center" label="审批时间" />
              <el-table-column label="操作" align="center" width="200" fixed="right">
                <template slot-scope="scope">
                  <el-button type="text">查看</el-button>
                </template>
              </el-table-column>
            </el-table>
            <div class="rule-txt2">滞纳金生成明细</div>
            <el-button type="primary" size="small" style="margin-bottom: 5px;">导出</el-button>
            <el-table show-summary :data="customerLateFeeDetail" style="width: 100%" border
              :summary-method="getTableSummaries">
              <el-table-column prop="salesOrderTime" align="center" label="日期" />
              <el-table-column prop="unpayOrderAmount" align="center" label="逾期金额" />
              <el-table-column prop="settleId" align="center" label="数量" />
              <el-table-column prop="interestRuleType" align="center" label="规则" />
              <el-table-column prop="interestRate" align="center" label="日利率/日单价" />
              <el-table-column prop="deductionAmount" align="center" label="金额" />
            </el-table>
          </div>
        </el-tab-pane>
        <el-tab-pane label="业务员滞纳金" name="eight">
          <div class="bars">
            <div class="top-bar">
              <span class="rule-txt">业务员计息规则：{{ interestRuleText(interest.empInterestRuleType) }}计息，利率 {{
                interest.empInterestRate }}%</span>
            </div>
            <div class="top-bar2">
              <span class="rule-txt">剩余未结算滞纳金：</span>
              <div>
                <el-button size="small" type="default">清空</el-button>
                <el-button size="small" type="default">停止计息</el-button>
              </div>
            </div>
            <span class="amount-value">{{ saleFee }}</span>
            <div class="rule-txt2">已结算违约金记录</div>
            <el-table show-summary :data="salespersonLateFeeDetail" style="width: 100%;margin-bottom: 100px;" border
              :summary-method="getTableSummaries">
              <el-table-column prop="orderDetail" align="center" label="业务员名称" />
              <el-table-column prop="auditStatus" align="center" label="审核状态">
                <template slot-scope="scope">
                  <span v-if="scope.row.auditStatus === 1">待审核</span>
                  <span v-if="scope.row.auditStatus === 2">审核通过</span>
                  <span v-if="scope.row.auditStatus === 3">已驳回</span>
                </template>
              </el-table-column>
              <el-table-column prop="lateFee" align="center" label="滞纳金金额" />
              <el-table-column prop="remarks" align="center" label="备注" />
              <el-table-column prop="settleStatus" align="center" label="结算状态">
                <template slot-scope="scope">
                  <span v-if="scope.row.settleStatus === 0">未结算</span>
                  <span v-if="scope.row.settleStatus === 1">已结算</span>
                  <span v-if="scope.row.settleStatus === 2">冻结</span>
                </template>
              </el-table-column>
              <el-table-column prop="createdByName" align="center" label="创建人" />
              <el-table-column prop="createdTime" align="center" label="创建时间" />
              <el-table-column prop="auditorName" align="center" label="审批人" />
              <el-table-column prop="auditDate" align="center" label="审批时间" />
              <el-table-column label="操作" align="center" width="200" fixed="right">
                <template slot-scope="scope">
                  <el-button type="text">查看</el-button>
                </template>
              </el-table-column>
            </el-table>
            <div class="rule-txt2">滞纳金生成明细</div>
            <el-button type="primary" size="small" style="margin-bottom: 5px;">导出</el-button>
            <el-table show-summary :data="salespersonLateFee" style="width: 100%" border
              :summary-method="getTableSummaries">
              <el-table-column prop="deductionDate" align="center" label="日期" />
              <el-table-column prop="unpayOrderFee" align="center" label="逾期金额" />
              <el-table-column prop="settleId" align="center" label="数量" />
              <el-table-column prop="empInterestRuleType" align="center" label="规则" />
              <el-table-column prop="empInterestRuleType" align="center" label="日利率/日单价" />
              <el-table-column prop="deductionAmount" align="center" label="金额" />
            </el-table>
          </div>
        </el-tab-pane>
        <el-tab-pane label="销售退货" name="nine">
          <el-table show-summary border :data="rejectData" style="width: 100%;margin-bottom: 100px;"
            :summary-method="getTableSummaries">
            <el-table-column prop="returnNo" align="center" label="退货申请单号" />
            <el-table-column prop="settleId" align="center" label="关联结算单号" />
            <el-table-column prop="customerName" align="center" label="客户名称" />
            <el-table-column prop="projectName" align="center" label="项目名称" />
            <el-table-column prop="auditStatus" align="center" label="状态">
              <template slot-scope="scope">
                <span v-if="scope.row.auditStatus === 0">待审核</span>
                <span v-if="scope.row.auditStatus === 1">审核通过</span>
                <span v-if="scope.row.auditStatus === 2">审核驳回</span>
              </template>
            </el-table-column>
            <el-table-column prop="totalReturnAmount" align="center" label="退货总金额" />
            <el-table-column prop="totalFreightAmount" align="center" label="运费金额" />
            <el-table-column prop="returnReason" align="center" label="原因备注" />
            <el-table-column prop="createByName" align="center" label="发起人" />
            <el-table-column prop="createTime" align="center" label="发起时间" />
            <el-table-column label="操作" align="center" width="200" fixed="right">
              <template slot-scope="scope">
                <el-button type="text" @click="handleView('check', scope.row)">查看</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
    <div v-if="detailData.orderStatus !== 4" class="action-buttons form-submit">
      <el-button
        :disabled="Number(detailData.deliveryWeight || 0) >= Number(detailData.totalOrderWeight || 0) || financialOrder.unDeliveryWeight == 0"
        type="primary" @click="sendGo" v-if="headerInfo.orderStatus != 3">发货</el-button>
      <!-- 先确认值是否正确 -->
      <el-button :disabled="Number(detailData.totalSettledWeight || 0) >= Number(detailData.totalOrderWeight || 0)"
        type="primary" @click="settleGo">结算</el-button>
      <el-button type="primary"
        :disabled="Number(detailData.totalInvoicedWeight || 0) >= Number(detailData.totalOrderWeight || 0)"
        @click="openGo">开票</el-button>
      <el-button v-if="type = 'second'" :disabled="headerInfo.orderStatus == 3" @click="orderEdit">订单编辑</el-button>
      <el-button v-hasPermi="['bus:order:projectEdit']" :disabled="headerInfo.orderStatus == 3"
        @click="projectEdit">项目编辑</el-button>
    </div>

    <!-- 新增合同 -->
    <el-dialog title="新增合同" :visible.sync="drawer" :before-close="handleCloseDrawer" width="500px">
      <el-form ref="dialogFormContacRef" :inline="true" :model="dialogFormContact" label-width="120px"
        label-position="left" :rules="dialogFormContactRules">
        <el-form-item label="合同编号：" prop="contractNo">
          <el-input v-model="dialogFormContact.contractNo" placeholder="请输入" class="form-input" />
        </el-form-item>
        <el-form-item label="有效截止日期：" prop="effectiveDate">
          <el-date-picker v-model="dialogFormContact.effectiveDate" type="date" value-format="yyyy-MM-dd"
            placeholder="请选择日期" />
        </el-form-item>
        <el-form-item label="合同附件：" prop="fileContract">
          <single-upload v-model="dialogFormContact.fileContract" />
        </el-form-item>

      </el-form>
      <div style="text-align: center;margin-top: 20px;">
        <el-button class="form-btn" @click="handleCloseDrawer">返回</el-button>
        <el-button type="primary" class="form-btn" @click="addContract">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog title="选择产品转采购申请" :visible.sync="dialogVisible" width="75%" :before-close="handleClose">
      <el-table show-summary :data="addedItems" style="width: 100%" border :summary-method="getTableSummariesGlobal">

        <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
        <el-table-column prop="inventoryMaterial" label="库存材质" align="center" />
        <el-table-column prop="specification" label="规格" align="center" />
        <el-table-column prop="length" label="米数" align="center" />
        <el-table-column prop="steelMill" label="钢厂" align="center" />
        <el-table-column prop="warehouse" label="仓库" align="center" />
        <el-table-column prop="pieceWeight" label="件重" align="center" />
        <el-table-column prop="quantity" label="件数" align="center" />
        <el-table-column prop="weight" label="重量" align="center" />
        <el-table-column prop="excessQuantity" label="超量件数" align="center" />
        <el-table-column prop="excessWeight" label="超量重量" align="center" />
        <!-- <el-table-column prop="unpurchasedQuantity" label="未采购件数" width="120" align="center" />
        <el-table-column prop="unpurchasedWeight" label="未采购重量" width="120" align="center" /> -->
        <!-- 件数（可编辑） -->
        <el-table-column label="需采购件数" align="center" prop="lockQuantity">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.lockQuantity" type="number" placeholder="请输入件数"
              @input="calcWeight(scope.row)" />
          </template>
        </el-table-column>
        <!-- 重量（可编辑） -->
        <el-table-column label="需采购重量" align="center" prop="lockWeight">
          <template slot-scope="scope">
            <el-input v-model.number="scope.row.lockWeight" type="number" placeholder="请输入重量"
              @input="validateWeight(scope.row)" />
          </template>
        </el-table-column>

      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFormChange">确定</el-button>
      </div>
    </el-dialog>

    <el-dialog title="项目编辑" :visible.sync="projectDialogFirstVisible" width="30%">
      <el-form ref="projectFormRef" :model="formDialog" :rules="rulesDialog" label-width="80px">
        <el-form-item label="项目名称" prop="projectName">
          <!-- 只读输入框，点击触发弹窗 -->
          <el-input v-model="formDialog.projectName" placeholder="请选择项目" readonly @focus="openProjectDialog" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="projectDialogFirstVisible = false">返回</el-button>
        <el-button type="primary" @click="handleConfirmOrder">提交</el-button>
      </div>
    </el-dialog>

    <el-dialog title="选择项目" :visible.sync="projectDialogVisible" width="65%" @submit.native.prevent>
      <el-form :model="projectForm" label-width="80px">
        <el-form-item label="选择项目" prop="projectName">
          <el-input v-model="projectForm.projectName" class="form-input" placeholder="请输入项目名称进行搜索"
            @keyup.enter.native="handleSearch" />
        </el-form-item>
      </el-form>
      <el-table ref="projectTable" border :data="projectList" style="width: 100%" @row-click="handleProjectRowClick">
        <el-table-column type="selection" align="center" width="50" />
        <el-table-column prop="projectName" label="项目名称" align="center" :show-overflow-tooltip="true" />
        <el-table-column prop="projectAlias" label="项目别称" align="center" :show-overflow-tooltip="true" />
        <el-table-column prop="projectMainEmp" label="项目主负责人" align="center" width="110" />
        <el-table-column prop="createTime" label="创建时间" align="center" width="170" />
      </el-table>
      <el-row v-if="projectList.length === 0" type="flex" justify="center" style="margin-top: 10px;">
        <single-upload class="project-alias-upload" v-model="formDialog.attachmentUrl" :limit="10" :file-size="100"
          :file-type="['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'pdf', 'jpg', 'jpeg', 'png', 'gif', 'bmp', 'zip', 'rar']" />
      </el-row>
      <el-row v-if="projectList.length === 0" type="flex" justify="center" style="margin-top: 5px;">
        <el-button type="primary" @click="confirmNoProject">确认无项目</el-button>
      </el-row>
      <div class="text-right mt-10">
        <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="projectTotal"
          :page-size.sync="projectForm.pageSize" :current-page.sync="projectForm.pageNum"
          @size-change="handleSizeChangePro" @current-change="handleCurrentChangePro" />
      </div>
      <!-- <div slot="footer" class="dialog-footer">
        <el-button @click="projectDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmProject">确定</el-button>
      </div> -->
    </el-dialog>

    <!-- 生成合同对话框 -->
    <el-dialog title="生成合同" :visible.sync="visible" width="800px">
      <!-- 基础合同模板 -->
      <div class="section">
        <div class="section-title">基础合同模板</div>
        <div class="picAll">
          <div v-for="item in templateList" :key="item.id" class="tem-item" @mouseenter="item.hover = true"
            @mouseleave="item.hover = false">
            <!-- 图片盒子（纯图+罩层） -->
            <div class="img-box">
              <img src="@/assets/fileImg2.png" alt="模板图片" class="tem-pic">
              <!-- 半透明罩 -->
              <transition name="fade">
                <div v-if="item.hover" class="mask">
                  <el-button size="mini" @click="handlePreview(item)">预览</el-button>
                  <el-button type="primary" size="mini" @click="handleUse(item)">下载</el-button>
                </div>
              </transition>
            </div>
            <!-- 文字独立放在盒子下方 -->
            <div class="title">{{ item.templateName }}</div>

          </div>
        </div>
      </div>

      <!-- 特定合同模板 -->
      <div class="section">
        <div class="section-title">特定合同模板</div>
        <div class="picAll">
          <div v-for="item in specialList" :key="item.id" class="tem-item" @mouseenter="item.hover = true"
            @mouseleave="item.hover = false">
            <!-- 图片盒子（纯图+罩层） -->
            <div class="img-box">
              <img src="@/assets/fileImg2.png" alt="模板图片" class="tem-pic">
              <!-- 半透明罩 -->
              <transition name="fade">
                <div v-if="item.hover" class="mask">
                  <el-button size="mini" @click="handlePreview(item)">预览</el-button>
                  <el-button type="primary" size="mini" @click="handleUse(item)">使用</el-button>
                </div>
              </transition>
            </div>
            <!-- 文字独立放在盒子下方 -->
            <div class="title">{{ item.templateName }}</div>

          </div>
        </div>
      </div>

      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">关闭</el-button>
      </span>
    </el-dialog>

    <!-- 借调审核弹窗 -->
    <el-dialog title="借调审核" :visible.sync="secondmentAuditVisible" width="80%" append-to-body>
      <div class="secondment-audit-info">
        <el-row :gutter="24" class="mb-20">
          <el-col :span="6">
            <span class="font-gray">客户：</span><span>{{ secondmentAuditData.customerName || '--' }}</span>
          </el-col>
          <el-col :span="6">
            <span class="font-gray">项目：</span><span>{{ secondmentAuditData.projectName || '--' }}</span>
          </el-col>
          <el-col :span="6">
            <span class="font-gray">开单人：</span>{{ secondmentAuditData.orderCreatorName || '--' }}
          </el-col>
          <el-col :span="6">
            <span class="font-gray">本方公司：</span>{{ secondmentAuditData.deptName || '--' }}
          </el-col>
        </el-row>
        <div class="ship-title mb-10">
          <div class="title-line" />
          <div>超量订单明细</div>
        </div>
        <div v-if="secondmentAuditData.excessDetails.length > 0">
          <div v-for="(item, index) in secondmentAuditData.excessDetails" :key="index" class="excess-item mb-10">
            <el-card shadow="never">
              <el-row :gutter="24">
                <el-col :span="6"><span class="font-gray">库存材质：</span>{{ item.inventoryMaterial }}</el-col>
                <el-col :span="6"><span class="font-gray">合同材质：</span>{{ item.contractMaterial }}</el-col>
                <el-col :span="6"><span class="font-gray">仓库：</span>{{ item.warehouse }}</el-col>
                <el-col :span="6"><span class="font-gray">钢厂：</span>{{ item.steelMill }}</el-col>
              </el-row>
              <el-row :gutter="24">
                <el-col :span="12"><span class="font-gray" style="color: red">超量重量：{{ item.excessWeight
                    }}</span></el-col>
              </el-row>
              <div class="ship-title mt-10">
                <div class="title-line" />
                <div>可借调明细：</div>
              </div>
              <el-row :gutter="24" class="mt-10">
                <el-col :span="12">
                  <span class="font-gray">切换材质：</span>
                  <el-select v-model="item.queryMaterial" placeholder="请选择材质" size="mini" filterable
                    style="width: 150px;" @change="queryBorrowable(item)">
                    <el-option v-for="dict in dict.type.bus_product_material" :key="dict.value" :label="dict.label"
                      :value="dict.value" />
                  </el-select>
                </el-col>
                <el-col :span="12">
                  <span class="font-gray">切换仓库：</span>
                  <el-select v-model="item.queryWarehouseId" placeholder="请选择仓库" size="mini" filterable
                    style="width: 150px;" @change="queryBorrowable(item)">
                    <el-option v-for="option in warehouseOptions" :key="option.id" :label="option.warehouseName"
                      :value="option.id" />
                  </el-select>
                </el-col>
              </el-row>
              <div v-if="item.borrowableList && item.borrowableList.length > 0" class="mt-10">
                <el-table :data="item.borrowableList" border style="margin-top: 10px;"
                  @selection-change="(val) => handleSelectionChange(item, val)">
                  <el-table-column type="selection" width="55" />
                  <el-table-column prop="customerName" label="客户" width="100" show-overflow-tooltip />
                  <el-table-column prop="projectName" label="项目" width="200" show-overflow-tooltip />
                  <el-table-column prop="material" label="材质" width="80" />
                  <el-table-column prop="specification" label="规格" width="80" />
                  <el-table-column prop="length" label="米数" width="80" />
                  <el-table-column label="借调件数" width="120">
                    <template slot-scope="scope">
                      <el-input v-model="scope.row.borrowQuantity" placeholder="请输入" size="mini" type="number"
                        @input="handleBorrowQuantityChange(scope.row)" />
                    </template>
                  </el-table-column>
                  <el-table-column label="借调重量" width="120">
                    <template slot-scope="scope">
                      <el-input v-model="scope.row.borrowWeight" placeholder="请输入" size="mini" type="number"
                        @input="handleBorrowWeightChange(scope.row)" />
                    </template>
                  </el-table-column>
                  <el-table-column prop="availableWeight" label="可借调量" width="90" />
                  <el-table-column prop="orderCreatorName" label="开单人" width="80" />
                  <el-table-column prop="orderDate" label="下单日期" width="165" show-overflow-tooltip />
                </el-table>
              </div>
              <div v-else class="mt-10 font-gray text-center">
                暂无可借调明细
              </div>
            </el-card>
          </div>
        </div>
        <div v-else class="text-center font-gray" style="padding: 20px;">
          暂无超量明细
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="secondmentAuditVisible = false">关 闭</el-button>
        <el-button type="primary" @click="handleSecondmentConfirm">确 认</el-button>
      </div>
    </el-dialog>

    <el-dialog title="发货单召回" :visible.sync="recallVisible" width="90%" append-to-body>
      <div class="recall-container" style="margin-top: 10px; overflow-y: auto; max-height: 600px;">
        <div v-for="(item, index) in recallTableData" :key="item.id" class="mb-10">
          <el-card shadow="never" :body-style="{ padding: '10px 20px' }">
            <!-- Header Info -->
            <el-row :gutter="24" style="cursor: pointer;" @click.native="toggleRecallExpand(item)">
              <el-col :span="1" style="display: flex; align-items: center; height: 40px; width: 40px;">
                <i :class="item.isExpanded ? 'el-icon-arrow-down' : 'el-icon-arrow-right'" style="font-weight: bold; font-size: 16px;"></i>
              </el-col>
              <el-col :span="4">
                <div class="font-gray" style="font-size: 12px; margin-bottom: 4px;">发货时间</div>
                <div>{{ (item.deliveryDate && item.deliveryDate !== 'null') ? item.deliveryDate : '--' }}</div>
              </el-col>
              <el-col :span="4">
                <div class="font-gray" style="font-size: 12px; margin-bottom: 4px;">物流公司</div>
                <div>{{ (item.logisticsCompanyName && item.logisticsCompanyName !== 'null') ? item.logisticsCompanyName : '--' }}</div>
              </el-col>
              <el-col :span="5">
                <div class="font-gray" style="font-size: 12px; margin-bottom: 4px;">收货单位</div>
                <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" :title="(item.receiverName && item.receiverName !== 'null') ? item.receiverName : '--'">{{ (item.receiverName && item.receiverName !== 'null') ? item.receiverName : '--' }}</div>
              </el-col>
              <el-col :span="5">
                <div class="font-gray" style="font-size: 12px; margin-bottom: 4px;">收货联系人/电话</div>
                <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" :title="(item.receiverContact && item.receiverContact !== 'null') ? item.receiverContact : '--'">{{ (item.receiverContact && item.receiverContact !== 'null') ? item.receiverContact : '--' }}
                  /{{ (item.receiverPhone && item.receiverPhone !== 'null') ? item.receiverPhone : '--' }}
                </div> 
              </el-col>
              <el-col :span="5">
                <div class="font-gray" style="font-size: 12px; margin-bottom: 4px;">收货地址</div>
                <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" :title="(item.receiverAddress && item.receiverAddress !== 'null') ? item.receiverAddress : '--'">{{ (item.receiverAddress && item.receiverAddress !== 'null') ? item.receiverAddress : '--' }}</div>
              </el-col>
            </el-row>

            <!-- Table -->
            <el-collapse-transition>
              <div v-show="item.isExpanded" style="margin-top: 15px;">
                <el-table ref="recallChildTable" :data="item.detailList" border size="mini"
                  @selection-change="(val) => handleRecallChildSelectionChange(item, val)">
                  <el-table-column type="selection" :selectable="checkRecallChildSelectable" width="45" align="center" />
                  <el-table-column prop="material" align="center" label="库存材质" />
                  <el-table-column prop="contractMaterial" align="center" label="合同材质" />
                  <el-table-column prop="specification" align="center" label="规格" />
                  <el-table-column prop="length" align="center" label="米数" />
                  <el-table-column prop="steelMillName" align="center" label="钢厂" />
                  <el-table-column prop="warehouse" align="center" label="召回仓库" width="120">
                    <template slot-scope="scope">
                      <el-select v-model="scope.row.warehouseId" placeholder="请选择仓库" size="mini" filterable @change="(val) => handleWarehouseChange(val, scope.row)">
                        <el-option v-for="w in scope.row.warehouseOptions" :key="w.id" :label="w.warehouseName" :value="w.id" />
                      </el-select>
                    </template>
                  </el-table-column>
                  <el-table-column prop="deliveryQuantity" align="center" label="召回件数" width="100">
                    <template slot-scope="scope">
                      <el-input v-model.number="scope.row.deliveryQuantity" placeholder="件数" size="mini" type="number" @input="handleRecallQuantityChange(scope.row)" />
                    </template>
                  </el-table-column>
                  <el-table-column prop="deliveryWeight" align="center" label="召回重量" width="100">
                    <template slot-scope="scope">
                      <el-input v-model.number="scope.row.deliveryWeight" placeholder="重量" size="mini" type="number" @input="handleRecallWeightChange(scope.row)" />
                    </template>
                  </el-table-column>
                  <el-table-column prop="pieceWeight" align="center" label="件重" />
                  <el-table-column prop="originDeliveryQuantity" align="center" label="发货件数" />
                  <el-table-column prop="originDeliveryWeight" align="center" label="发货件重" />
                  <el-table-column prop="freightUnitPrice" align="center" label="运费单价" />
                  <el-table-column prop="freightTotal" align="center" label="运费总额" />
                  <el-table-column prop="originalWarehouse" align="center" label="原始仓库" />
                </el-table>
              </div>
            </el-collapse-transition>
          </el-card>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="recallVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmRecall">发起召回申请</el-button>
      </div>
    </el-dialog>

    <!-- 变更仓库弹窗 -->
    <el-dialog title="更换库位" :visible.sync="changeWarehouseVisible" width="90%" append-to-body>
      <div class="change-warehouse-container" style="margin-top: 10px; overflow-y: auto;">
        <div v-for="(item, index) in changeWarehouseTableData" :key="item.uniqueId" class="mb-10">
          <el-card shadow="never">
            <!-- Header Info -->
            <el-row :gutter="24" class="mb-10">
              <el-col :span="6"><span class="font-gray">合同材质：</span>{{ item.contractMaterial }}</el-col>
              <el-col :span="3"><span class="font-gray">规格：</span>{{ item.specification }}</el-col>
              <el-col :span="3"><span class="font-gray">米数：</span>{{ item.length }}</el-col>
              <el-col :span="6"><span class="font-gray">原仓库：</span>{{ item.warehouse }}</el-col>
            </el-row>
            <el-row :gutter="24" class="mb-10">
              <el-col :span="6"><span class="font-gray">库存材质：</span><span class="font-highlight">{{ item.material }}</span></el-col>
              <el-col :span="3"><span class="font-gray">发货件数：</span><span class="font-highlight">{{ item.deliveryQuantity }}</span></el-col>
              <el-col :span="3"><span class="font-gray">发货重量：</span><span class="font-highlight">{{ item.deliveryWeight }}</span></el-col>
              <el-col :span="6"><span class="font-gray">原钢厂：</span>{{ item.steelMillName }}</el-col>
            </el-row>

            <!-- Divider / Title -->
            <div class="ship-title mt-10 mb-10" @click="toggleExpand(item)" style="cursor: pointer">
              <div class="title-line"></div>
              <i :class="item.isExpanded ? 'el-icon-arrow-down' : 'el-icon-arrow-right'" style="margin-right: 5px; font-weight: bold"></i>
              <div>可选库存资源</div>
            </div>

            <!-- Filter -->
            <div v-show="item.isExpanded">
              <el-row :gutter="24" class="mb-10">
                <el-col :span="8">
                  <span class="font-gray">库存材质：</span>
                  <el-select v-model="item.queryMaterial" placeholder="请选择材质" size="small" style="width: 150px"
                    @change="queryChangeWarehouseOptions(item)" filterable>
                    <el-option v-for="mat in item.materialOptions" :key="mat" :label="mat" :value="mat" />
                  </el-select>
                </el-col>
                <el-col :span="8">
                  <span class="font-gray">仓库：</span>
                  <el-select v-model="item.queryWarehouseId" placeholder="请选择仓库" size="small" style="width: 150px"
                    @change="queryChangeWarehouseOptions(item)" filterable clearable>
                    <el-option v-for="w in warehouseOptions" :key="w.id" :label="w.warehouseName" :value="w.id" />
                  </el-select>
                </el-col>
              </el-row>

              <el-table ref="childTable" :data="item.warehouseOptions" border size="mini"
                @select="(selection, row) => handleChildSelect(item, selection, row, index)"
                @selection-change="(val) => handleChildSelectionChange(item, val)">
                <el-table-column type="selection" width="55" align="center" />
                <el-table-column prop="warehouseName" label="仓库" align="center" />
                <el-table-column prop="material" label="材质" align="center" />
                <el-table-column prop="specification" label="规格" align="center" />
                <el-table-column prop="length" label="米数" align="center" />
                <el-table-column prop="couldDeliveryQuantity" label="可发件数" align="center" />
                <el-table-column prop="couldDeliveryWeight" label="可发重量" align="center" />
                <el-table-column label="发货件数" align="center">
                  <template slot-scope="scope">
                    <el-input v-model.number="scope.row.deliveryQuantity" size="mini" type="number"
                      @input="handleChangeWarehouseQuantityChange(scope.row)" />
                  </template>
                </el-table-column>
                <el-table-column label="发货重量" align="center">
                  <template slot-scope="scope">
                    <el-input v-model.number="scope.row.deliveryWeight" size="mini" type="number"
                      @input="handleChangeWarehouseWeightChange(scope.row)" />
                  </template>
                </el-table-column>
                <el-table-column prop="deptName" label="采购方" align="center" />
              </el-table>
            </div>
          </el-card>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="changeWarehouseVisible = false">取 消</el-button>
        <el-button type="primary" @click="confirmChangeWarehouse">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { generateContract, generateContractPDF, listContractTemplate, getContractTemplateQuery } from '@/api/bus/contractTemplate.js'
import { uploadFile } from '@/api/upload.js'
import { saleChangePurchase } from '@/api/bus/purchase.js'
import { listUninvoiced, getCustomerLateFeeUnSettled } from '@/api/bus/customerLateFee.js'
import { listCustomerLateFeeDetails } from '@/api/bus/customerLateFeeDetail.js'
import { addBusSalesOrderContract, listBusSalesOrderContract, getBusSalesOrderContract } from '@/api/bus/busSalesOrderContract.js'
import { getCustomerFinanceStatus, getCustomer, listSalesOrderProjectAlias } from '@/api/bus/customer.js'
import { listSalesReturn } from '@/api/bus/salesReturn.js'
import { listSalesSettleDetail, listDetailBySettleId } from '@/api/bus/salesSettleDetail.js'
import { getSalesmanLateFeeNo, listLateFeeDetail, listSalesmanLateFee } from '@/api/bus/salesmanLateFee.js'
import { listSalesDelivery, getSalesDelivery, listSalesDeliveryDetail, recallSalesOrder, listSalesDeliveryTwo, changeWarehouseOrder } from '@/api/bus/salesDelivery.js'
import { queryChangeWarehouse } from '@/api/bus/warehouseSnapshot.js'
import { listProductMaterial } from '@/api/bus/product.js'
import { listSalesDeliveryByOrderId } from '@/api/bus/salesDeliveryDetail.js'
import { listSalesInvoiceProductTwo } from '@/api/bus/salesInvoiceProduct.js'
import { listOrderFinance, getSalesOrderFinance, listSalesOrderItemHistory, listFrameContract } from '@/api/bus/index.js'
import { listSalesOrderItem, listSalesOrderItemOther, listSalesOrderPrice, queryBorrowableSalesOrderItem } from '@/api/bus/salesOrderItem.js'
import { listSalesOrder, updateSalesOrder, updateSalesOrderProject, borrowSalesOrder, getSalesOrder, applyBorrow, queryNeedBorrowOrder } from '@/api/bus/salesOrder.js'
import SingleUpload from '@/components/upload/index.vue'
import { listProjectLibrary } from '@/api/bus/projectLibrary'
import { purchaseAudit } from '@/api/bus/purchaseDetail.js'
import { previewFileWithKKFileView } from '@/utils/filePreview.js'
import { listWarehouseAll } from '@/api/bus/warehouse.js'
import { checkPermi } from '@/utils/permission'
import { download } from '@/utils/request'
import { getDictValueRelatedMaterial } from '@/api/system/dict/data'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
import { getTableSummaries as globalGetTableSummaries } from '@/utils/tableSummary'


export default {
  components: {
    SingleUpload,
  },
  dicts: ['bus_product_material'],
  mixins: [useColumnAutoWidth],
  data() {
    return {
      rulesDialog: {
        //  projectId: [
        //   { required: true, message: '请输入合同编号', trigger: 'change' }
        // ],
        projectName: [
          { required: true, message: '请选择项目名称', trigger: 'change' }
        ]
      },
      visible: false,
      saleDatas: [],
      projectTotal: 0,
      projectForm: {
        projectName: '',
        pageNum: 1,
        pageSize: 10
      }, // 弹窗内搜索条件
      projectList: [],
      formDialog: {
        projectName: '',
        projectId: '',
        attachmentUrl: '',
        empName: '',
        empId: ''
      },
      type: '',
      searchFormContract: {
        orderId: this.id,
        pageNum: 1,
        pageSize: 100
      },
      totalContract: 0,
      rejectData: [],
      drawer: false,
      changeWarehouseVisible: false,
      changeWarehouseTableData: [],
      dialogFormContact: {
        contractRowId: null,
        selectedChangeWarehouseRows: [],
        contractNo: '',
        effectiveDate: '',
        fileContract: ''
      },
      dialogFormContactRules: {
        contractNo: [
          { required: true, message: '请输入合同编号', trigger: 'blur' }
        ],
        effectiveDate: [
          { required: true, message: '请选择有效截止日期', trigger: 'change' }
        ],
        fileContract: [
          { required: true, message: '请上传合同附件', trigger: 'change' }
        ]
      },
      dialogForm: {
        fileContract: ''
      },
      settlementData: [],
      fileListzhengImgs: [],
      recordData: [],
      recordData11: [],
      recordData22: [],
      contractTop: {},
      contractList: [],
      addedItems: [],
      detailData: {},
      frameworkContractInfo: null,
      headerInfo: {},
      financialSummary: {},
      financialOrder: {},
      id: '',
      projectId: '',
      dialogVisible: false,
      borrowLoading: false, // 发起借调接口loading
      selectedOwnedRows: [], // 自有库存选中的行
      circleUrl: 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png',
      activeName: 'first',
      tableData: [],
      secondmentAuditData: {
        customerName: '',
        createBy: '',
        projectName: '',
        excessDetails: []
      },
      tableContractData: [],
      // 历史合同
      restContracts: [],
      itemHistory: [],
      customerLateFee: [],
      customerFee: '',
      saleFee: '',
      salespersonLateFee: [],
      customerLateFeeDetail: [],
      salespersonLateFeeDetail: [],
      interest: [],
      projectDialogVisible: false,
      projectDialogFirstVisible: false,
      templateList: [],
      specialList: [],
      updataDetails: [],
      deleteDetails: [],
      secondmentAuditVisible: false,
      warehouseOptions: [],
      materialOptions: [],
      borrowItems: [],
      deliverySelection: [],
      recallVisible: false,
      recallTableData: [],
      selectedRecallRows: [],
      sourceOnly:[],
    }
  },
  watch: {
    tableData: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    },
    tableContractData: {
      handler() {
        this.autoFitColumns('deliveryTable')
      },
      deep: true
    },
    recallTableData: {
      handler() {
        this.autoFitColumns('recallTable')
      },
      deep: true
    }
  },
  created() {
    // 在组件创建时执行的逻辑
    this.id = this.$route.params.id || this.$route.query.id
    this.borrowItems = this.$route.query.borrowItems
    console.log(this.borrowItems, '=====this.borrowItems')
    this.searchFormContract.orderId = this.id
    this.type = this.$route.query.type
    this.getOrderDetail(this.id)
    this.getWarehouseList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    // 仓库
    getWarehouseList() {
      listWarehouseAll({ warehouseType: 1, categoryType: 1 }).then(res => {
        if (res.code === 200) {
          this.warehouseOptions = res.rows || []
        }
      })
    },
    getAliasName(id) {
      listSalesOrderProjectAlias(id).then(res => {
        if (res.code === 200) {
          this.headerInfo.projectAlias = res.rows[0]?.projectAlias || ''
        }
      })
    },
    checkPermi,
    exportProductList() {
      download('/bus/contractTemplate/export/jiesuan/' + this.id, {}, this.headerInfo.orderSerialNo + '产品清单.docx')
    },
    // 弹窗“选择产品转采购申请”使用全局合计逻辑（重量3位、件数整数、金额2位等）
    getTableSummariesGlobal(param) {
      return globalGetTableSummaries(param)
    },
    getTableSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        // 根据 label 排除单价相关列
        if (column.label && (column.label.includes('单价') || column.label.includes('利率'))) {
          sums[index] = ''
          return
        }
        // 根据 property 排除特定的单价字段（防止 label 不包含关键字的情况）
        const excludeProps = [
          'salesUnitPrice', 'purchaseUnitPrice', 'unitPriceAfter', 'costUnitPrice',
          'freightPrice', 'salesReferencePrice', 'invoiceUnitPrice', 'settleUnitPrice',
          'interestRate', 'salesRefProfitUnit', 'dailyFourEPrice', 'priceGap',
          'salesMarkup', 'salesShippingFee', 'specification', 'length',
          'pickStatus', 'auditStatus', 'penaltyStatus', 'settleStatus',
          'deliveryDetailId', 'settleId',
          'interestRuleType', 'empInterestRuleType'
        ]
        if (excludeProps.includes(column.property)) {
          sums[index] = ''
          return
        }

        const values = data.map(item => Number(item[column.property]))
        if (!values.every(value => isNaN(value))) {
          sums[index] = values.reduce((prev, curr) => {
            const value = Number(curr)
            if (!isNaN(value)) {
              return prev + curr
            } else {
              return prev
            }
          }, 0)
          sums[index] = sums[index].toFixed(2)
        } else {
          sums[index] = ''
        }
      })
      return sums
    },
    // 借调审核
    handleSecondmentAudit() {
      console.log(this.selectedOwnedRows, '======wiriewureiwruio')
      this.$router.push({
        path: '/salesManagement/secondment',
        query: {
          id: this.id,
          borrowItems: this.$route.query.borrowItems ? this.$route.query.borrowItems : null,
        }
      })
    },
    // 借调确认
    handleSecondmentConfirm() {
      const borrowList = []
      // 遍历所有超量明细
      for (const excessItem of this.secondmentAuditData.excessDetails) {
        const selectedItems = excessItem.selectedBorrowItems || []
        if (selectedItems.length > 0) {
          // 遍历选中的可借调明细
          let borrowTotalWeight = 0
          for (const borrowItem of selectedItems) {
            if (borrowItem.borrowWeight && parseFloat(borrowItem.borrowWeight) > 0) {
              const weight = parseFloat(borrowItem.borrowWeight)
              borrowTotalWeight = borrowTotalWeight + weight
              // 计算件数：如果有件重，则计算件数，否则为0
              const pieceWeight = borrowItem.pieceWeight || excessItem.pieceWeight
              let quantity = 0
              if (pieceWeight && parseFloat(pieceWeight) > 0) {
                quantity = Math.round(weight / parseFloat(pieceWeight))
              }
              borrowList.push({
                sourceItemId: excessItem.id, // 原订单明细ID
                targetItemId: borrowItem.orderItemId, // 被借调订单明细ID
                productId: borrowItem.productId,
                material: borrowItem.material,
                warehouseId: borrowItem.warehouseId,
                steelMillId: borrowItem.steelMillId, // 需要确保 borrowItem 中有此字段
                warehouseDeptId: borrowItem.warehouseDeptId, // 需要确保 borrowItem 中有此字段，或者从 warehouseDeptName 推导？通常后端返回
                quantity: quantity,
                weight: weight
              })
            }
          }
          if (borrowTotalWeight > excessItem.excessWeight) {
            this.$message.error(`借调重量不能超过超量重量: ${excessItem.excessWeight}`)
            return
          }
        }
      }

      if (borrowList.length === 0) {
        this.$message.warning('请选择借调明细并填写借调重量')
        return
      }

      this.$confirm('确认提交借调申请吗？', '提示', {
        type: 'warning'
      }).then(() => {
        borrowSalesOrder(this.id, borrowList).then(res => {
          if (res.code === 200) {
            this.$message.success('借调成功')
            this.secondmentAuditVisible = false
            this.getOrderDetail(this.id) // 刷新详情
          }
        })
      })
    },
    // 处理表格选择变化
    handleSelectionChange(item, val) {
      this.$set(item, 'selectedBorrowItems', val)
    },
    handleDeliverySelection(val) {
      this.deliverySelection = val
    },
    // 查询借调明细
    async queryBorrowable(item) {
      if (item.productId && item.queryWarehouseId) {
        try {
          const res = await queryBorrowableSalesOrderItem(this.borrowItems)
          if (res.code === 200) {
            const list = (res.data || []).map(item => ({
              ...item,
              borrowQuantity: undefined,
              borrowWeight: undefined
            }))
            this.$set(item, 'borrowableList', list)
            this.$set(item, 'selectedBorrowItems', [])
          }
        } catch (error) {
          console.error('查询可借调明细失败:', error)
        }
      }
    },
    handleBorrowQuantityChange(row) {
      const borrowWeight = Number(row.borrowQuantity) * Number(row.pieceWeight) || 0
      row.borrowWeight = borrowWeight
      this.handleBorrowWeightChange(row)
    },
    handleBorrowWeightChange(row) {
      const availableWeight = parseFloat(row.availableWeight) || 0
      if (row.borrowWeight > availableWeight) {
        this.$message.warning(`借调重量不能超过可借调量: ${availableWeight}`)
        row.borrowWeight = availableWeight
        row.borrowQuantity = 1
      }
    },
    // 添加重置数据方法
    resetData() {
      this.headerInfo = {}
      this.financialSummary = {}
      this.financialOrder = {}
      this.detailData = {}
      this.tableData = []
      this.contractList = []
      this.settlementData = []
      this.recordData = []
      this.customerLateFee = []
      this.salespersonLateFee = []
      this.updataDetails = []
      this.activeName = 'first' // 重置标签页
    },
    // 重量输入校验
    validateWeight(row) {
      const weight = Number(row.lockWeight) || 0
      const maxWeight = Number(row.unpurchasedWeight) || 0

      if (weight > maxWeight) {
        this.$message.warning(`需采购重量不能超过未采购重量 ${maxWeight}`)
        row.lockWeight = maxWeight
      }
    },
    // 根据件数 * 件重 自动算出总重量
    calcWeight(row) {
      const qty = Number(row.lockQuantity) || 0
      const unit = Number(row.pieceWeight) || 0
      const maxQty = Number(row.unpurchasedQuantity) || 0
      const maxWeight = Number(row.unpurchasedWeight) || 0
      // 校验：不能超过未采购件数
      if (qty > maxQty) {
        this.$message.warning(`需采购件数不能超过未采购件数 ${maxQty}`)
        row.lockQuantity = maxQty
      }
      // 自动计算重量
      const calculatedWeight = (qty * unit).toFixed(3)
      // row.lockWeight = calculatedWeight

      // 3. 重量超限，直接取最大
      if (calculatedWeight > maxWeight) {
        row.lockWeight = maxWeight
        row.lockQuantity = maxQty // 直接取最大件数
        // this.$message.warning(`重量超过 ${maxWeight}，已自动调整`)
      } else {
        row.lockWeight = calculatedWeight
      }
    },
    getPurchaseTotalAmount(row) {
      if (row.itemType === 2) return ''
      const w = Number(row.weight) || 0
      const p = Number(row.purchaseCostPrice) || 0
      return (w * p).toFixed(2) // 保留两位小数
    },
    getUnitPriceAfterAmount(row) {
      if (row.itemType === 2) return ''
      const w = Number(row.weight) || 0
      const p = Number(row.unitPriceAfter) || 0
      return (w * p).toFixed(2) // 保留两位小数
    },
    getFreightTotalAmount(row) {
      if (row.itemType === 2) return ''
      const w = Number(row.weight) || 0
      const p = Number(row.freightPrice) || 0
      return (w * p).toFixed(2) // 保留两位小数
    },
    getSalesRefProfitUnit(row) {
      if (row.itemType === 2) return ''
      const w = Number(row.weight) || 0 // 重量
      const p = Number(row.salesUnitPrice) || 0 // 销售单价
      const pu = Number(row.purchaseCostPrice) || 0 // 采购成本单价
      const freightPrice = Number(row.freightPrice) || 0 // 物流结算运价单价
      const xsckj = Number((p - pu - freightPrice).toFixed(2)) || 0 // 销售参考利润单价
      row.xsckj = xsckj.toFixed(2) // 销售参考利润单价

      row.salesRefProfit = Number((w * xsckj).toFixed(2)) // 销售参考利润

      return xsckj
    },
    handleRowClick(row, column, event) {
      // 通过ref获取表格实例，切换当前行的选中状态
      this.$refs.mainTable.toggleRowSelection(row)
    },
    handlePreview(row) {
      console.log(row.templateType, '=====预览=====', row)
      generateContractPDF(row.id, row.orderId).then(res => {
        console.log('res2========预览==', res)
        if (res.code === 200) {
          const url = res.msg
          // 使用kkfileview预览文件
          previewFileWithKKFileView(url)
        }
      })
    },
    handleUse(row) {
      console.log('使用', row)
      const filePath = row.filePath || ''
      if (!filePath) {
        this.$message.warning('该模板没有文件路径')
        return
      }
      generateContract(row.id, row.orderId).then(res => {
        console.log('res2', res)
        if (res.code === 200) {
          const url = res.msg
          window.open(url, '_blank')
        }
      })
    },
    // 获取合同模板
    getTemplateQuery(customerId, id) {
      getContractTemplateQuery(customerId).then(res => {
        console.log('合同模板res', res)
        if (res.code === 200) {
          const list = res.rows.map(item => ({ ...item, hover: false, orderId: id }))
          this.templateList = list.filter(item => item.templateType === 1)
          this.specialList = list.filter(item => item.templateType === 2)
        }
      })
    },
    // 获取合同模板
    getTemplate() {
      listContractTemplate().then(res => {
        if (res.code === 200) {
          this.templateList = res.rows.map(item => ({
            ...item,
            hover: false
          }))
          console.log('this.templateList', this.templateList)
        }
      })
    },
    handleGenerateContract() {
      const customerId = this.headerInfo.customerId
      this.getTemplateQuery(customerId, this.id)
      this.visible = true
    },
    handleConfirmOrder() {
      this.$refs['projectFormRef'].validate(valid => {
        if (valid) {
          console.log('this.formDialog', this.formDialog)
          const params = {
            id: this.id,
            projectName: this.formDialog.projectName,
            projectId: this.formDialog.projectId,
            attachmentUrl: this.formDialog.attachmentUrl,
            empName: this.formDialog.empName,
            empId: this.formDialog.empId,
          }
          updateSalesOrderProject(params).then(res => {
            console.log('res', res)
            if (res.code === 200) {
              this.$message.success('编辑成功')
              this.projectDialogFirstVisible = false
              this.getOrderDetail(this.id)
            } else {
              this.$message.error('编辑失败')
            }
          })
        } else {
          return
        }
      })
    },
    handleSizeChangePro(val) {
      this.projectForm.pageSize = val
      this.getProject()
    },
    handleCurrentChangePro(val) {
      this.projectForm.pageNum = val
      this.getProject()
    },

    handleProjectRowClick(row) {
      this.$refs.projectTable.clearSelection()
      this.$refs.projectTable.toggleRowSelection(row, true)
      this.confirmProject()
    },

    confirmNoProject() {
      if (!this.formDialog.attachmentUrl) {
        this.$message.warning('请上传项目别称附件')
        return
      }
      this.formDialog.projectName = this.projectForm.projectName
      this.formDialog.projectId = 0
      this.formDialog.empName = ''
      this.formDialog.empId = ''
      this.projectDialogVisible = false
    },

    // 点击“确定”把整条数据回填
    confirmProject() {
      const selected = this.$refs.projectTable.selection
      if (!selected || selected.length === 0) {
        this.$message.warning('请选择一条项目')
        return
      }
      // 只取第一条（单选场景）
      this.formDialog.projectName = selected[0].projectName
      this.formDialog.projectId = selected[0].id
      this.formDialog.empName = selected[0].projectMainEmp
      this.formDialog.empId = selected[0].projectMainEmpId
      this.projectDialogVisible = false
    },
    handleSearch() {
      this.projectForm.pageNum = 1
      this.getProject()
    },
    // 项目编辑
    projectEdit() {
      this.formDialog.projectName = ''
      this.formDialog.projectId = ''
      this.formDialog.attachmentUrl = ''
      this.projectDialogFirstVisible = true
      this.$nextTick(() => {
        this.$refs.projectFormRef && this.$refs.projectFormRef.clearValidate()
      })
    },
    // 打开项目选择弹窗
    openProjectDialog() {
      this.projectDialogVisible = true
      this.getProject() // 拉最新数据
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
    // 查看详情
    handleView(type, row) {
      this.$router.push({
        path: '/salesOthers/returnApproval',
        query: {
          id: row.id
        }
      })
    },
    // 提货记录
    handleDetailGo(row) {
      this.$router.push({
        path: '/salesManagement/shipped',
        query: {
          id: row.id,
          deliveryNo: row.deliveryNo,
          customerId: row.customerId
        }
      })
    },
    // 发货明细
    handleDetail(row) {
      this.$router.push({
        path: '/salesManagement/shipped',
        query: {
          id: row.id,
          deliveryNo: row.deliveryNo,
          customerId: row.customerId,
          queryType: 'second'
        }
      })
    },
    // 发货编辑
    handleEdit(row) {
      this.$router.push({
        path: '/salesManagement/shipped',
        query: {
          id: row.id,
          deliveryNo: row.deliveryNo,
          customerId: row.customerId
        }
      })
    },
    // 发货跳转
    sendGo() {
      this.$router.push({
        path: '/salesOthers/shippingDetails/index/' + this.id,
        query: {
          id: this.id
          // orderSerialNo: this.headerInfo.orderSerialNo
        }
      })
    },
    // 召回
    handleRecall() {
      this.selectedRecallRows = []
      const salesOrderId = this.id
      this.recallVisible = true
      listSalesDeliveryDetail(salesOrderId).then(res => {
        if (res.code === 200) {
          const data = res.data || (res.rows || [])
          this.recallTableData = Array.isArray(data) ? data : [data]

          this.recallTableData.forEach(delivery => {
            this.$set(delivery, 'isExpanded', true)
            this.$set(delivery, 'selectedRecallRows', [])
            if (delivery.detailList) {
              delivery.detailList.forEach(row => {
                row.deliveryId = delivery.id // 绑定父级发货单 ID
                row.originDeliveryQuantity = row.deliveryQuantity
                row.originDeliveryWeight = row.deliveryWeight
                if (!row.pieceWeight && row.deliveryQuantity && row.deliveryQuantity !== 0) {
                  row.pieceWeight = row.deliveryWeight / row.deliveryQuantity
                }
                this.$set(row, 'warehouseOptions', [])
                if (row.productId && row.steelMillId) {
                  listWarehouseAll({ warehouseType: 1, categoryType: 1 }).then(wRes => {
                    if (wRes.code === 200) {
                      row.warehouseOptions = wRes.rows || []
                    }
                  })
                }
              })
            }
          })
        }
      })
    },
    toggleRecallExpand(item) {
      this.$set(item, 'isExpanded', !item.isExpanded)
    },
    checkRecallChildSelectable(row) {
      if (!row.productId && !row.deliveryDetailId) return false
      if (this.selectedRecallRows.length > 0) {
        const firstDeliveryId = this.selectedRecallRows[0].deliveryId
        if (firstDeliveryId !== row.deliveryId) {
          return false
        }
      }
      return true
    },
    handleRecallChildSelectionChange(parentItem, val) {
      parentItem.selectedRecallRows = val
      
      let allSelected = []
      this.recallTableData.forEach(item => {
        if (item.selectedRecallRows && item.selectedRecallRows.length > 0) {
          allSelected = allSelected.concat(item.selectedRecallRows)
        }
      })
      this.selectedRecallRows = allSelected
    },
    confirmRecall() {
      // 1. 过滤出仅包含产品信息的底层明细行（剔除树形结构的父行）
      const detailRows = this.selectedRecallRows.filter(r => r.productId || r.deliveryDetailId)

      if (detailRows.length === 0) {
        this.$message.warning('请选择要召回的发货明细')
        return
      }

      // 提取所有选中的明细行归属的原始发货单ID
      const deliveryIds = [...new Set(detailRows.map(r => r.deliveryId))]
      if (deliveryIds.length > 1) {
        this.$message.warning('每次只能选择同一个发货单上的明细进行召回')
        return
      }

      // 校验必填项
      for (const row of detailRows) {
        if (!row.steelMillId) {
          this.$message.warning(`未选择钢厂`)
          return
        }
        if (!row.warehouseId) {
          this.$message.warning(`未选择仓库`)
          return
        }
        if (!row.warehouseDeptId) {
          this.$message.warning(`对应仓库缺少部门信息，请重新选择仓库`)
          return
        }
      }

      this.$confirm('确认召回选中的发货明细吗？', '提示', {
        type: 'warning'
      }).then(() => {
        const recallDtos = detailRows.map(row => ({
          deliveryDetailId: row.id, // 用取到的明细 id
          warehouseId: row.warehouseId,
          warehouseDeptId: row.warehouseDeptId,
          steelMillId: row.steelMillId,
          productId: row.productId,
          quantity: row.deliveryQuantity,
          weight: row.deliveryWeight,
          steelMillName: row.steelMillName,
          warehouse: row.warehouse
        }))
        const deliveryId = deliveryIds[0] // 提取出对应后端接口的 path variable `deliveryId`
        recallSalesOrder(deliveryId, recallDtos).then(res => {
          if (res.code === 200) {
            this.$message.success('已发起召回申请，等待审核！')
            this.recallVisible = false
            this.getDeliveryRecord() // 刷新发货记录
          }
        })
      })
    },
    handleRecallQuantityChange(row) {
      if (row.deliveryQuantity > row.originDeliveryQuantity) {
        this.$message.warning(`召回件数不能超过原发货件数 ${row.originDeliveryQuantity}`)
        row.deliveryQuantity = row.originDeliveryQuantity
      }
      if (row.pieceWeight) {
        if (row.deliveryQuantity === row.originDeliveryQuantity) {
          row.deliveryWeight = row.originDeliveryWeight
        } else {
          row.deliveryWeight = parseFloat((row.deliveryQuantity * row.pieceWeight).toFixed(3))
        }
      }
    },
    handleRecallWeightChange(row) {
      if (row.deliveryWeight > row.originDeliveryWeight) {
        this.$message.warning(`召回重量不能超过原发货重量 ${row.originDeliveryWeight}`)
        row.deliveryWeight = row.originDeliveryWeight
      }
    },
    handleWarehouseChange(val, row) {
      let option = row.warehouseOptions.find(item => item.warehouseId === val)
      if (!option) {
        option = row.warehouseOptions.find(item => item.id === val)
      }
      if (option) {
        row.warehouse = option.warehouseName
        // 获取对应的原始仓库部门信息
        if (option.deptId !== undefined) row.warehouseDeptId = option.deptId
        if (option.deptName !== undefined) row.warehouseDeptName = option.deptName

        // 更新快照相关信息
        if (option.id) row.snapshotId = option.id
        if (option.version) row.version = option.version
        if (option.material !== undefined) row.material = option.material
        if (option.specification !== undefined) row.specification = option.specification
        if (option.length !== undefined) row.length = option.length

        if (option.pieceWeight !== undefined) {
          row.pieceWeight = option.pieceWeight
          if (row.deliveryQuantity) {
            row.deliveryWeight = parseFloat((row.deliveryQuantity * row.pieceWeight).toFixed(3))
          }
        }
        if (option.couldDeliveryQuantity !== undefined) row.couldDeliveryQuantity = option.couldDeliveryQuantity
        if (option.couldDeliveryWeight !== undefined) row.couldDeliveryWeight = option.couldDeliveryWeight
      }
    },
    // 更换库位
    handleChangeWarehouse() {
      if (!this.deliverySelection.length) {
        this.$message.warning('请选择要更换库位的发货明细！')
        return
      }
      if (this.deliverySelection.length > 1) {
        this.$message.warning('只能选择一条要更换库位的发货明细！')
        return
      }

      const selectedRow = this.deliverySelection[0]
      console.log(selectedRow,'selectedRow=====')
      const params = {
        material: selectedRow.material,
        specification: selectedRow.specification,
        length: selectedRow.length,
        steelMillId: selectedRow.steelMillId,
        warehouseId: selectedRow.warehouseId
      }

      this.changeWarehouseVisible = true

      const rowData = {
        ...JSON.parse(JSON.stringify(selectedRow)),
        uniqueId: 'parent_' + selectedRow.id,
        originDeliveryQuantity: selectedRow.deliveryQuantity, // 如果字段是发货数量
        originDeliveryWeight: selectedRow.deliveryWeight,
        pickedQuantity: selectedRow.pickedQuantity || 0,
        pickedWeight: selectedRow.pickedWeight || 0,
        queryMaterial: selectedRow.material,
        queryWarehouseId: selectedRow.warehouseId,
        deliveryId:selectedRow.deliveryId,
        materialOptions: [],
        warehouseOptions: [],
        selectedChildren: [],
        isExpanded: true // 自动展开以显示子表格
      }

      if (!rowData.pieceWeight && rowData.deliveryQuantity && rowData.deliveryQuantity !== 0) {
        rowData.pieceWeight = rowData.deliveryWeight / rowData.deliveryQuantity
      }

      // 获取材质选项
      listProductMaterial({
        steelMillId: selectedRow.steelMillId,
        specification: selectedRow.specification,
        length: selectedRow.length
      }).then(res => {
        if (res.code === 200) {
          rowData.materialOptions = res.rows || []
          if (rowData.queryMaterial && !rowData.materialOptions.includes(rowData.queryMaterial)) {
            rowData.materialOptions.unshift(rowData.queryMaterial)
          }
        }
      })

      // 请求新库位列表
      queryChangeWarehouse(params).then(res => {
        if (res.code === 200) {
          const list = res.rows || res.data || []
          rowData.warehouseOptions = list.map(item => {
            return {
              ...item,
              uniqueId: 'child_' + rowData.id + '_' + item.id,
              parentId: rowData.id, // 父级记录的 ID
              isChild: true,
              originDeliveryQuantity: rowData.originDeliveryQuantity,
              originDeliveryWeight: rowData.originDeliveryWeight,
              pickedQuantity: rowData.pickedQuantity,
              pickedWeight: rowData.pickedWeight,
              deliveryQuantity: rowData.originDeliveryQuantity - rowData.pickedQuantity,
              deliveryWeight: rowData.originDeliveryWeight - rowData.pickedWeight,
              pieceWeight: item.pieceWeight || rowData.pieceWeight,
              deliveryId:rowData.deliveryId,
            }
          })
          // 为了确保响应式更新
          this.changeWarehouseTableData = [rowData]
        }
      })

      this.changeWarehouseTableData = [rowData]
    },
    toggleExpand(row) {
      row.isExpanded = !row.isExpanded
      if (row.isExpanded) {
        if (!row.warehouseOptions || row.warehouseOptions.length === 0) {
          this.queryChangeWarehouseOptions(row)
        }
        if (!row.materialOptions || row.materialOptions.length === 0) {
          this.getMaterialOptions(row)
        }
      }
    },
    getMaterialOptions(row) {
      const params = {
        steelMillId: row.steelMillId,
        specification: row.specification,
        length: row.length
      }
      listProductMaterial(params).then(res => {
        if (res.code === 200) {
          row.materialOptions = res.rows || []
          if (row.queryMaterial && !row.materialOptions.includes(row.queryMaterial)) {
            row.materialOptions.unshift(row.queryMaterial)
          }
        }
      })
    },
    queryChangeWarehouseOptions(row) {
      if (!row.queryWarehouseId) {
        row.queryWarehouseId = row.warehouseId
      }
      const params = {
        material: row.queryMaterial,
        specification: row.specification,
        length: row.length,
        steelMillId: row.steelMillId,
        warehouseId: row.queryWarehouseId
      }
      queryChangeWarehouse(params).then(res => {
        if (res.code === 200) {
          const list = res.rows || res.data || []
          row.warehouseOptions = list.map(item => {
            return {
              ...item,
              uniqueId: 'child_' + row.id + '_' + item.id,
              parentId: row.id,
              isChild: true,
              originDeliveryQuantity: row.originDeliveryQuantity,
              originDeliveryWeight: row.originDeliveryWeight,
              pickedQuantity: row.pickedQuantity,
              pickedWeight: row.pickedWeight,
              deliveryQuantity: row.originDeliveryQuantity - row.pickedQuantity,
              deliveryWeight: row.originDeliveryWeight - row.pickedWeight,
              pieceWeight: item.pieceWeight || row.pieceWeight,
              deliveryId:row.deliveryId,
            }
          })
        } else {
          row.warehouseOptions = []
        }
      })
    },
    handleChildSelectionChange(parentRow, val) {
      parentRow.selectedChildren = val
    },
    handleChildSelect(parentRow, selection, row, index) {
      const table = this.$refs.childTable[index]
      if (selection.includes(row)) {
        table.clearSelection()
        table.toggleRowSelection(row, true)
        parentRow.selectedChildren = [row]
      } else {
        parentRow.selectedChildren = []
      }
    },
    handleChangeWarehouseQuantityChange(row) {
      const maxQuantity = row.originDeliveryQuantity - row.pickedQuantity
      if (row.deliveryQuantity > maxQuantity) {
        this.$message.warning(`变更件数不能超过(原发货件数 - 已提货件数): ${maxQuantity}`)
        row.deliveryQuantity = maxQuantity
      }
      if (row.pieceWeight) {
        if (row.deliveryQuantity === maxQuantity) {
          const maxWeight = row.originDeliveryWeight - row.pickedWeight
          row.deliveryWeight = parseFloat(maxWeight.toFixed(3))
        } else {
          row.deliveryWeight = parseFloat((row.deliveryQuantity * row.pieceWeight).toFixed(3))
        }
      }
    },
    handleChangeWarehouseWeightChange(row) {
      const maxWeight = row.originDeliveryWeight - row.pickedWeight
      if (row.deliveryWeight > maxWeight) {
        this.$message.warning(`变更重量不能超过(原发货重量 - 已提货重量): ${maxWeight}`)
        row.deliveryWeight = maxWeight
      }
    },
    // 更换库位提交事件
    confirmChangeWarehouse() {
      const allSelectedChildren = []

      for (const parentRow of this.changeWarehouseTableData) {
        if (parentRow.selectedChildren && parentRow.selectedChildren.length > 0) {
          if (parentRow.selectedChildren.length > 1) {
            this.$message.warning(`每个发货明细只能选择一个新仓库 (合同材质: ${parentRow.contractMaterial})`)
            return
          }
          allSelectedChildren.push(...parentRow.selectedChildren)
        }
      }

      if (allSelectedChildren.length === 0) {
        this.$message.warning('请选择要更换库位的发货明细（请在表格中勾选新的仓库）')
        return
      }

      console.log(allSelectedChildren,'====opopopo')

      const selectedChildren = allSelectedChildren

      for (const row of selectedChildren) {
        if (!row.steelMillId) {
          this.$message.warning(`未选择钢厂`)
          return
        }
        if (!row.warehouseId && !row.id) {
          this.$message.warning(`未选择仓库`)
          return
        }
        if (!row.deptId) {
          this.$message.warning(`对应仓库缺少部门信息，请重新选择仓库`)
          return
        }
      }
      
      this.$confirm('确认变更选中发货明细的仓库吗？', '提示', {
        type: 'warning'
      }).then(() => {
        const changeDtos = selectedChildren.map(row => {
          const parent = this.changeWarehouseTableData.find(p => p.id === row.parentId)
          return {
            id: row.parentId,
            warehouseId: row.warehouseId,
            warehouseDeptId: row.deptId,
            steelMillId: parent ? parent.steelMillId : row.steelMillId,
            steelMillName: parent ? parent.steelMillName : row.steelMillName,
            freightUnitPrice: parent ? parent.freightUnitPrice : row.freightUnitPrice,
            productId: row.productId,
            warehouse: row.warehouseName,
            material: row.material,
            specification: row.specification,
            length: row.length,
            deliveryQuantity: row.deliveryQuantity,
            deliveryWeight: row.deliveryWeight,
            warehouseSnapshotId: row.id,
            version: row.version
          }
        })

        changeWarehouseOrder(changeDtos,allSelectedChildren[0].deliveryId).then(res => {
          if (res.code === 200) {
            this.$message.success('已发起更换库位申请，等待审核！')
            this.changeWarehouseVisible = false
            this.getDeliveryRecord() // 刷新发货记录
          }
        })
      })
    },
    // 结算跳转
    settleGo() {
      this.$router.push({
        path: '/salesOthers/accountInfo/index/' + this.id,
        query: {
          type: 'add',
          id: this.id
        }
      })
    },
    // 开票跳转
    openGo() {
      this.$router.push({
        path: '/salesManagement/registration',
        query: {
          id: this.id
          // deptId: this.detailData.deptId,
          // customerId: this.detailData.customerId,
          // deptName: this.detailData.deptName,
          // customerName: this.detailData.customerName
        }
      })
    },
    getFrameworkContractInfo(id) {
      getBusSalesOrderContract(id).then(res => {
        if (res.code === 200) {
          this.frameworkContractInfo = res.data
        }
      })
    },
    previewContract(row) {
      if (row.fileName) {
        previewFileWithKKFileView(row.fileName)
      } else {
        this.$message.warning('暂无合同文件')
      }
    },
    orderEdit() {
      this.$router.push({
        path: '/salesManagement/orderEdit',
        query: {
          id: this.id
        }
      })
    },
    // 下载
    handleDownload(row) {
      if (!row.fileName) return this.$message.warning('暂无文件路径')
      // 如果后端直接返回了可访问的 url
      const link = document.createElement('a')
      link.href = row.fileName // 或者 /api/contract/download/${row.id}
      link.download = row.fileName
      link.click()
    },

    /* 打印合同 */
    printContract(row) {
      if (!row.fileName) return this.$message.warning('暂无文件路径')
      // 图片 / PDF 可直接在新窗口打开再调用打印
      const win = window.open(row.fileName, '_blank')
      win.onload = () => {
        win.print()
        // 如想自动关闭可加 win.close()
      }
    },

    interestRuleText(type) {
      const map = {
        1: '按年',
        2: '按月',
        3: '按日(利率)',
        4: '按日(单价)'
      }
      return map[type] || ''
    },
    // 获取客户计息规则
    getCustomerInterest(id) {
      getCustomer(id).then(res => {
        if (res.code === 200) {
          this.interest = res.data || res.rows
        }
      })
    },
    // 获取客户滞纳金
    getCustomerLateFee(params) {
      listUninvoiced(params).then(res => {
        if (res.code === 200) {
          this.customerLateFee = res.data
        }
      })
    },
    // 根据订单id查询客户未结算滞纳金

    getCustomerLateFeeNo(id) {
      getCustomerLateFeeUnSettled(id).then(res => {
        if (res.code === 200) {
          this.customerFee = res.data
        }
      })
    },

    // 获取客户滞纳金明细
    getCustomerLateFeeDetails(params) {
      listCustomerLateFeeDetails(params).then(res => {
        if (res.code === 200) {
          this.customerLateFeeDetail = res.data
        }
      })
    },

    // 获取业务员滞纳金
    getSalespersonFee(params) {
      listLateFeeDetail(params).then(res => {
        if (res.code === 200) {
          this.salespersonLateFee = res.data
        }
      })
    },

    // 获取业务员已结算违约金额
    getSalespersonFeeDetail(params) {
      listSalesmanLateFee(params).then(res => {
        if (res.code === 200) {
          this.salespersonLateFeeDetail = res.data
        }
      })
    },
    // 根据订单id查询业务员未结算滞纳金

    getSalespersonFeeNo(id) {
      getSalesmanLateFeeNo(id).then(res => {
        if (res.code === 200) {
          this.saleFee = res.data
        }
      })
    },

    // 获取订单变更记录
    getOrderChange(params) {
      listSalesOrderItemHistory(params).then(res => {
        console.log('res订单变更记录', res)
        if (res.code === 200) {
          this.itemHistory = res.rows
          console.log('first', this.itemHistory)
          // 修改该产品

          // 按照 createTime 分组
          const groupedByTime = {}

          this.itemHistory.forEach(item => {
            const createTime = item.createTime

            // 如果这个时间还没有组，创建一个新的组
            if (!groupedByTime[createTime] && item.opType !== '新增产品') {
              groupedByTime[createTime] = {
                createTime: createTime,
                createByName: item.createByName,
                updateList: [],
                deleteList: []
              }
            }
            if (item.opType === '修改产品') {
              const oldData = JSON.parse(item.oldData)
              const updateData = JSON.parse(item.updateData) || []
              const updateList = {
                // productTypeOld: oldData.productType || '', // 品种
                productTypeNew: updateData.productType || '',
                steelMillOld: oldData.steelMill || '', // 钢厂
                steelMillNew: updateData.steelMill || '',
                specificationOld: oldData.specification || '', // 规格
                specificationNew: updateData.specification || '',
                quantityOld: oldData.quantity || '', // 件数
                quantityNew: updateData.quantity || '',
                weightOld: oldData.weight || '', // 重量
                weightNew: updateData.weight || ''
              }
              groupedByTime[createTime].updateList.push(updateList)
            } else if ((item.opType === '删除产品')) {
              const oldData = JSON.parse(item.oldData)
              const deleteList = {
                // productType: oldData.productType || '', // 品种
                steelMill: oldData.steelMill || '', // 钢厂
                specification: oldData.specification || '', // 规格
                quantity: oldData.quantity || '', // 件数
                weight: oldData.weight || '' // 重量
              }
              groupedByTime[createTime].deleteList.push(deleteList)
            }
          })

          // 转换为数组并排序（按时间倒序，最新的在前面）
          this.updataDetails = Object.values(groupedByTime).sort((a, b) => {
            return new Date(b.createTime) - new Date(a.createTime)
          })
          console.log('this.updataDetails', this.updataDetails)
          // this.updataDetails = {
          //   updataList: result,
          //   deleteList: resultDelet
          // }
          // this.deleteDetails = resultDelet
          // console.log('this.updataDetails', this.updataDetails)
          // console.log('this.deleteDetails', this.deleteDetails)
        }
      })
    },

    handleSizeChangeContract(val) {
      this.searchFormContract.pageSize = val
      this.getOrderContract()
    },
    handleCurrentChangeContract(val) {
      this.searchFormContract.pageNum = val
      this.getOrderContract()
    },
    handleCloseDrawer() {
      this.drawer = false
      this.$refs.dialogFormContact && this.$refs.dialogFormContact.resetFields()
    },
    // 新增合同
    handleAddContract() {
      this.drawer = true
    },
    // 获取销售退货
    getSaleReject(params) {
      listSalesReturn(params).then(res => {
        if (res.code === 200) {
          this.rejectData = res.rows
        }
      })
    },
    // 获取开票记录
    getInvoiceRecord(params) {
      listSalesInvoiceProductTwo(params).then(res => {
        if (res.code === 200) {
          this.recordData = res.rows
        }
      })
    },
    // 获取发货记录
    getDeliveryRecord() {
      listSalesDeliveryByOrderId(this.id).then(res => {
        if (res.code === 200) {
          console.log(res.rows,'=======this.发货记录')
          this.tableContractData = res.rows || []
        }
      })
    },
    // 获取结算单记录
    getSettlementData(params) {
      listDetailBySettleId(params).then(res => {
        if (res.code === 200) {
          this.settlementData = res.rows
        }
      })
    },
    // 添加合同
    addContract() {
      this.$refs.dialogFormContacRef.validate(valid => {
        if (valid) {
          const params = {
            deptId: this.headerInfo.deptId,
            customerId: this.headerInfo.customerId, // 客户id
            orderId: this.projectId, // 销售订单id
            frameContract: 0, // 是否框架合同
            fileName: this.dialogFormContact.fileContract, // 文件id
            expirationDate: this.dialogFormContact.expirationDate, // 失效日期
            contractNo: this.dialogFormContact.contractNo// 合同编号
          }
          addBusSalesOrderContract(params).then(res => {
            if (res.code === 200) {
              this.$message.success('上传成功')
              this.handleCloseDrawer()
              this.getOrderContract()
            }
          })
        } else {
          return false
        }
      })
    },
    // 销售转采购
    submitFormChange() {
      this.dialogVisible = false
      const params = this.addedItems.map(item => {
        return {
          productId: item.productId, // 产品ID
          salesOrderId: item.salesOrderId, // 订单ID
          steelMillId: item.steelMillId, // 钢厂id
          needPurchaseQuantity: item.lockQuantity, // 需采购件数
          needPurchaseWeight: item.lockWeight, // 需采购重量
          customerId: this.headerInfo.customerId, // 客户id
          purchaseUnitPrice: item.purchaseUnitPrice, // 采购单价
          salesOrderItemId: item.id // 销售订单子项ID
        }
      })
      saleChangePurchase(params).then(res => {
        if (res.code === 200) {
          this.$message.success('转采购成功')
          if (res.data) {
            this.getReview(res.data)
          }
          this.$router.push({ path: '/procurement/apply' })
        } else {
          this.$message.error(res.message)
        }
      })
    },
    getReview(id) {
      purchaseAudit({}, id).then(res => {
        if (res.code === 200) {
          this.$message.success('已进入审批流程!')
        }
      })
    },
    // 提交合同
    submitForm() {
      this.dialogVisible = false
      const params = {
        orderId: this.id,
        fileContract: this.dialogForm.fileContract
      }
      addBusSalesOrderContract(params).then(res => {
        if (res.code === 200) {
          this.$message.success('添加合同成功')
          this.getOrderContract()
        }
      })
    },
    // 上传打款凭证
    filezhengImgs() {
      const formdata = new FormData()
      if (this.fileListzhengImgs.length !== 0) {
        formdata.append('file', this.fileListzhengImgs[0].raw)
        uploadFile(formdata).then(res => {
          if (res.code === 200) {
            this.$message({
              type: 'success',
              message: '上传成功'
            })
            this.dialogForm.fileContract = res.data
            this.addContract()
          } else {
            this.$message({
              type: 'error',
              message: '上传失败'
            })
          }
        })
      }
    },
    // 判断上传的是否为图片
    handleBeforeUpload(file) {
      console.log('上传文件:', file)
    },
    removeImg() {
      this.dialogForm.fileContract = ''
    },
    handleChangezhengImgs(file, fileList) {
      const newFileList = fileList.slice(-1)
      this.fileListzhengImgs = newFileList
    },
    // 获取全部合同信息
    getOrderContract() {
      return listBusSalesOrderContract(this.searchFormContract).then(res => {
        if (res.code === 200) {
          if (res.rows.length > 0) {
            console.log('res.rows', res.rows)
            this.contractList = res.rows
            this.contractTop = res.rows[0]
            this.totalContract = res.total

            // } else if (res.rows.length > 1) {
            //   [this.contractTop, ...this.restContracts] = res.rows
          } else {
            this.restContracts = [] // 只有一条就置空
          }
        }
      })
    },
    // 获取客户财务信息
    getCustomerFinance(customerId) {
      return getCustomerFinanceStatus(customerId).then(res => {
        if (res.code === 200) {
          return res.data
        }
      })
    },
    // 获取客户账期财务信息
    getCustomerTerms(customerId) {
      return getCustomer(customerId).then(res => {
        if (res.code === 200) {
          return res.data
        }
      })
    },
    // 订单列表页的财务统计
    getOrderFinance(getOrderFinance) {
      return listOrderFinance(getOrderFinance).then(res => {
        if (res.code === 200) {
          return res.data
        }
      })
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
    // 获取销售订单财务信息
    getSalesOrderFinance(orderId) {
      return getSalesOrderFinance(orderId).then(res => {
        if (res.code === 200) {
          return res.data
        }
      })
    },
    // 获取销售订单明细
    async getOrderDetail(id) {
      const res = await getSalesOrder(id)
      this.getAliasName(id)
      // 处理返回的数据
      const data = res.data

      // 订单主表
      this.headerInfo = {
        ...data
        // deptId: data.deptId, // 本方单位id
        // deptName: data.deptName, // 本方公司
        // customerName: data.customerName, // 客户名称
        // customerId: data.customerId, // 客户id
        // projectName: data.projectName, // 项目名称
        // orderSerialNo: data.orderSerialNo

      }
      console.log(this.headerInfo, '===sdhdskjhdfkjs')
      this.projectId = data.id
      // 获取客户财务信息
      const finance = await this.getCustomerFinance(data.customerId)
      const financeTerm = await this.getCustomerTerms(data.customerId)
      // 客户财务信息
      this.financialSummary = {
        orderNoDeliveryAmount: finance.orderNoDeliveryAmount || 0, // 已下单未发货
        deliveryNoSettledAmount: finance.deliveryNoSettledAmount || 0, // 已发货未结算
        settledAmount: finance.settledAmount || 0, // 已结算
        invoicedAmount: finance.invoicedAmount || 0, // 已开发票
        unInvoicedAmount: finance.unInvoicedAmount || 0, // 未开票
        receivedAmount: finance.receivedAmount || 0, // 已收款
        shouldReceiveAmount: finance.shouldReceiveAmount || 0, // 应收款
        accountPeriod: financeTerm.accountPeriod || 0, // 账期
        financingLimit: financeTerm.financingLimit || 0// 额度
      }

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
      const datas = await this.getOrderItems(paramsOrder)
      // 查询其他item
      const datasOther = await this.getOrderOtherItems({ salesOrderId: data.id, delFlag: 0 })
      datas.push(...datasOther)
      // 获取销售订单财务信息
      const saleData = await this.getSalesOrderFinance(data.id)

      this.financialOrder = {
        totalAmount: data.totalOrderAmount || 0, // 订单总金额
        totalInvoicedAmount: saleData.totalInvoicedAmount || 0, // 已开票金额
        totalSettledAmount: saleData.totalSettledAmount || 0, // 结算金额
        totalSettledWeight: saleData.totalSettledWeight || 0, // 结算重量
        totalUnInvoicedAmount: saleData.totalUnInvoicedAmount || 0, // 未开票金额
        totalLogisticsFeeAmount: saleData.totalLogisticsFeeAmount || 0, // 物流运费金额
        totalCustomerLateFeeAmount: saleData.totalCustomerLateFeeAmount || 0, // 客户违约金金额
        totalEmpLateFeeAmount: saleData.totalEmpLateFeeAmount, // 业务员滞纳金额
        totalWeight: data.totalOrderWeight || 0, // 订单总重量
        deliveryWeight: data.totalDeliveryWeight || 0, // 已发货重量
        unDeliveryWeight: Number((data.totalOrderWeight - data.totalDeliveryWeight).toFixed(3)) || 0 // 未发货重量
      }
      this.detailData = {
        ...data,
        needInvoice: data.needInvoice === 1 ? '是' : '否', // 是否需要开票
        filePath: (data.files && data.files.length > 0) ? data.files.map(item => item.filePath) : [] // 附件

      }
      if (this.detailData.isFrameworkContract == 1 && this.detailData.contractId) {
        this.getFrameworkContractInfo(this.detailData.contractId)
      }
      console.log('this.detailData :>> ', this.detailData)
      const result = []
      datas.forEach((item, index) => {
        const itemType = item.itemType == null ? 1 : Number(item.itemType)
        // 计算库存成本总价
        const w = Number(item.weight) || 0
        const p = Number(item.unitPriceAfter) || 0
        const unitPriceAfterAmount = itemType === 2 ? '' : (w * p).toFixed(2)

        // 计算采购成本总价(参考)
        const pp = Number(item.purchaseCostPrice) || 0
        const purchaseAmount = itemType === 2 ? '' : (w * pp).toFixed(2)

        // 计算运价总金额
        const fp = Number(item.freightPrice) || 0
        const logisticsTotalAmount = itemType === 2 ? '' : (w * fp).toFixed(2)

        // 计算销售参考利润
        const sp = Number(item.salesUnitPrice) || 0
        const xsckj = itemType === 2 ? 0 : (Number((sp - pp - fp).toFixed(2)) || 0)
        const salesRefProfit = itemType === 2 ? '' : Number((w * xsckj).toFixed(2))

        // 计算剩余开票重量
        const settledWeight = Number(item.settledWeight) || 0
        const invoicedWeight = Number(item.invoicedWeight) || 0
        const remainingInvoicedWeight = (settledWeight - invoicedWeight).toFixed(3)

        // 计算剩余开票金额
        const settledAmount = Number(item.settledAmount) || 0
        const invoicedAmount = Number(item.invoicedAmount) || 0
        const remainingInvoicedAmount = (settledAmount - invoicedAmount).toFixed(2)

        const object = {
          ...item,
          itemType,
          index: index + 1, // 序号
          unitPriceAfterAmount: unitPriceAfterAmount,
          purchaseAmount: purchaseAmount,
          logisticsTotalAmount: logisticsTotalAmount,
          salesRefProfit: salesRefProfit,
          remainingInvoicedWeight: remainingInvoicedWeight,
          remainingInvoicedAmount: remainingInvoicedAmount
          // productType: item.productType, // 品种
          // inventoryMaterial: item.inventoryMaterial, // 库存材质
          // contractMaterial: item.contractMaterial, // 合同材质
          // specification: item.specification, // 规格
          // length: item.length, // 米数
          // steelMill: item.steelMill, // 钢厂名称
          // warehouse: item.warehouse, // 仓库
          // pieceWeight: item.pieceWeight, // 件重
          // quantity: item.quantity, // 件数
          // weight: item.weight, // 重量
          // salesReferencePrice: item.salesReferencePrice, // 销售参考单价(元)
          // salesUnitPrice: item.salesUnitPrice, // 销售单价
          // amount: item.amount, // 总价(元)
          // purchaseUnitPrice: item.purchaseUnitPrice, // 采购成本单价
          // purchaseAmount: item.purchaseAmount, // 采购成本(采购总价)
          // 物流结算运价1
          // 运价总金额1
          // 销售参考利润单价1
          // 销售参考利润1
          // referenceRegionMill: item.referenceRegionMill, // 参考区域+钢厂
          // dailyFourEPrice: item.dailyFourEPrice, // 每日400E网价
          // priceGap: item.priceGap, // 极差
          // salesMarkup: item.salesMarkup, // 销售加价
          // salesShippingFee: item.salesShippingFee// 销售发货运费
        }
        result.push(object)
      })
      this.tableData = result
      console.info(this.tableData, 'tableData=======')
      this.applySaleRulesToItems()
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

      this.tableData.forEach(item => {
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
      console.info(this.saleDatas, 'saleDatas')
    },
    handleClick(tab, event) {
      // 当切换到合同信息标签页时，加载合同数据
      if (tab.name === 'second' && this.projectId) {
        this.getOrderContract()
      } else if (tab.name === 'third' && this.projectId) { // 发货记录
        this.getDeliveryRecord()
      } else if (tab.name === 'fourth') { // 结算记录
        const param = {
          customerId: this.headerInfo.customerId, // 客户id
          salesOrderId: this.projectId// 订单id
        }
        this.getSettlementData(param)
        // 1234
      } else if (tab.name === 'five') { // 开票记录
        const param = {
          customerId: this.headerInfo.customerId, // 客户id
          orderId: this.id// 订单id
        }
        this.getInvoiceRecord(param)
      } else if (tab.name === 'six') { // 开票记录
        const param = {
          orderId: this.id// 订单id
        }
        this.getOrderChange(param)
      } else if (tab.name === 'seven') { // 客户违约金
        const param = {
          deptId: this.headerInfo.deptId, // 订单id
          companyId: this.headerInfo.customerId// 订单id
        }
        // 12343
        this.getCustomerInterest(this.headerInfo.customerId)
        this.getCustomerLateFee(param)
        this.getCustomerLateFeeNo(this.id)
        this.getCustomerLateFeeDetails(param)
      } else if (tab.name === 'eight') { // 业务员
        const param = {
          deptId: this.headerInfo.deptId, // 订单id
          customerId: this.headerInfo.customerId// 订单id
        }
        this.getCustomerInterest(this.headerInfo.customerId)
        this.getSalespersonFee(param)
        this.getSalespersonFeeNo(this.id)
      } else if (tab.name === 'nine') { // 开票记录
        const param = {
          // customerId: this.headerInfo.customerId, // 客户id
          salesOrderId: this.id// 订单id
        }
        this.getSaleReject(param)
      }
    },
    // 选中自有库存行变化
    handleOwnedSelectionChange(val) {
      this.selectedOwnedRows = val || []
    },
    // 转采购
    handleToBuy() {
      if (!this.selectedOwnedRows || this.selectedOwnedRows.length === 0) {
        this.$message.warning('请先选择要加入的产品')
        return
      }
      /* 1. 把这次选中的完整数据一次性赋给 addedItems */
      this.addedItems = JSON.parse(JSON.stringify(this.selectedOwnedRows))
      // 深拷贝 + 默认赋值
      this.addedItems = this.selectedOwnedRows.map(row => ({
        ...JSON.parse(JSON.stringify(row)), // 先完整复制
        lockQuantity: row.excessQuantity || 0, // 需采购件数默认=件数
        lockWeight: row.excessWeight || 0, // 需采购重量默认=重量
        unpurchasedQuantity: row.quantity - row.purchasedQuantity || 0,
        unpurchasedWeight: row.weight - row.purchasedWeight || 0
      }))

      /* 2. 打开弹窗 */
      this.dialogVisible = true
    },
    handleClose() {
      this.dialogVisible = false
    },
    // 解冻库存
    handleThaw() {
      this.$message.warning('功能开发中')
    },
    // 发起借调
    handleBorrow() {
      console.log(this.selectedOwnedRows, '=====hsfhsdjkfhksjfh')
      if (!this.selectedOwnedRows || this.selectedOwnedRows.length === 0) {
        this.$message.warning('请先选择需要借调的产品！')
        return
      }
      this.$confirm('是否确认进行借调?', '发起借调', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }).then(() => {
        this.borrowLoading = true
        applyBorrow(this.id, this.selectedOwnedRows.map(item => item.id)).then(res => {
          if (res.code === 200) {
            this.$message.success('发起借调成功')
            this.selectedOwnedRows = []
            if (this.$refs.mainTable) {
              this.$refs.mainTable.clearSelection()
            }
          } else {
            this.$message.error(res.msg)
          }
        }).finally(() => {
          this.borrowLoading = false
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消借调'
        });
      });
    }
  }
}
</script>

<style scoped>
::v-deep .hide-selection .el-checkbox {
  display: none;
}

::v-deep .el-tabs__nav-wrap::after {
  height: 1px;
}

::v-deep .project-alias-upload .el-button {
  font-size: 14px;
  padding: 10px 24px;
}

.flex {
  display: flex;
  gap: 4px;
}

.flex-label {
  font-weight: 600;
  /* width: 100px; */
}

.flex-value {
  display: flex;
  flex-direction: column;
}

.mb-10 {
  margin-bottom: 10px;
}

.mb-20 {
  margin-bottom: 20px;
}

.mt-10 {
  margin-top: 10px;
}

.form-bold {
  font-weight: bold;
}

.p-title {
  margin: 0 0 10px;
}

.form-gray {
  color: #999;
}

.form-info {
  background-color: #F1F4F9;
  padding: 10px;
  border-radius: 5px;
}

.form-line {
  font-size: 14px;
  border-radius: 5px;
  background-color: #ECEEF6;
  padding: 10px 0 0 10px;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
}

.font-high {
  color: #4A6CE2;
}

.form-under-line {
  text-decoration: underline;
  cursor: pointer;
}

.mr-20 {
  margin-right: 20px;
}

.container {
  padding: 10px 10px 0;
  background-color: #f9f9f9;
}

.form-con {
  padding: 10px 20px;
  background-color: #fff;
  border-radius: 10px;
  margin-bottom: 10px;
}

.form-desc {
  padding: 0 10px;
  display: flex;
}

.form-shipment {
  padding: 10px 0 10px 15px;
  margin-right: 10px;
  background-color: #fff;
  border-radius: 10px;
}

.ship-title {
  display: flex;
  align-items: center;
  color: #4A6CE2;
}

.title-line {
  width: 3px;
  height: 20px;
  background-color: #4A6CE2;
  border-radius: 5px;
  margin-right: 10px;
}

.form-finance {
  padding: 10px 15px;
  background-color: #fff;
  border-radius: 10px;
}

.ship-content {
  padding: 0 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
}

.contratTop {
  display: flex;
  gap: 20px;
  width: 100%;
}

.detail-row {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 15px;
  gap: 20px;
}

.detail-item {
  flex: 1;
  min-width: 200px;
  display: flex;
}

.detail-item .label {
  color: #606266;
  margin-right: 8px;
}

.detail-item .value {
  color: #303133;
}

.ship-item {
  margin: 10px 0;
}

.ship-line {
  width: 1px;
  height: 45px;
  background-color: #DFDFDF;
}

.ship-line-write {
  width: 2px;
  height: 45px;
  background-color: #fff;
}

.ship-font {
  color: #828382;
  font-size: 13px;
}

.detail-form {
  display: flex;
}

.file-form .el-button {
  white-space: normal;
}

.upload-container {
  display: flex;
}

.file-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.file-item {
  margin-bottom: 5px;
}

.file-link {
  color: #409eff;
  text-decoration: none;
}

.color-li {
  color: #396cee;
}

.top-bar {
  padding: 7px 0;
  margin-bottom: 8px;
}

bars {
  padding: 7px 16px;
}

.top-bar2 {
  padding: 7px 0;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 10px
}

.rule-txt {
  font-size: 15px;
}

.rule-txt2 {
  font-size: 16px;
  margin: 10px 0;
  font-weight: 500;
}

.rule-desc {
  font-size: 14px;
  color: #666;
}

.amount-line {
  display: flex;
  align-items: center;
  gap: 12px;
}

.amount-label {
  font-size: 14px;
  color: #606266;
}

.amount-value {
  font-size: 24px;
  font-weight: bold;
  color: #f56c6c;
  padding: 5px 0;
}

.btn-group {
  margin-left: auto;
  /* color: #606266; */
}

.amount-line {
  display: flex;
  align-items: center;
  gap: 12px;
}

.amount-label {
  font-size: 14px;
  color: #606266;
}

.amount-value {
  font-size: 24px;
  font-weight: bold;
  color: #f56c6c;
  /* padding: 5px 0; */
}

.btn-group {
  margin-left: auto;
}

.action-buttons .el-button {
  min-width: 100px;
  padding: 12px 24px;
}

.dialog-footer {
  text-align: center;
}

.picAll {
  display: grid;
  grid-template-columns: repeat(auto-fill, 120px);
  gap: 20px;
  justify-content: space-between;
  margin: 20px 15px 0 15px;
}

.tem-pic {
  /* width: 128px;
  height: 163px; */
  max-width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  /* margin-bottom: 10px; */
  /* border-radius: 4px; */
}

.tem-item {
  width: 120px;
  /* 固定宽度，不放大不缩小 */
  text-align: center;
  overflow: hidden;
}

.img-box {
  position: relative;
  width: 120px;
  aspect-ratio: 120 / 139;
  /* 固定宽度，不放大不缩小 */
  margin: 0 auto;
  overflow: hidden;
  line-height: 0;
}

.mask {
  position: absolute;
  inset: 0;
  /* 上下左右 0，铺满容器 */
  background: rgba(0, 0, 0, .45);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* 让两个按钮同宽，看起来绝对居中 */
.mask .el-button {
  width: 60px;
  /* 统一宽度，可按需调 */
  margin: 0;
  /* 去掉按钮默认外边距 */
}

.title {
  margin-top: 8px;
  /* 与图片留点间距 */
  font-size: 12px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}



.form-detail-left {
  /* width: 40%; */
}

.form-detail-right {
  width: 60%;
  text-align: right;
}

.form-process {
  padding: 2px 5px;
  font-size: 13px;
  color: #4D84F7;
  border-radius: 5px;
  border: 1px solid #4D84F7;
  background-color: #EAF1FE;
}

.form-done {
  padding: 2px 5px;
  font-size: 13px;
  color: #4B9836;
  border-radius: 5px;
  border: 1px solid #4B9836;
  background-color: #E7F2E4;
}

.form-cancel {
  padding: 2px 5px;
  font-size: 13px;
  color: #D52E1F;
  border-radius: 5px;
  border: 1px solid #D52E1F;
  background-color: #FAE5E3;
}

.form-audit {
  padding: 2px 5px;
  font-size: 13px;
  color: #DBA647;
  border-radius: 5px;
  border: 1px solid #DBA647;
  background-color: #FEF8EC;
}

.form-font-fray {
  color: #666;
  font-size: 13px;
  text-align: left;
}

.font-desc-title {
  color: #666;
}
</style>
