<template>
  <div class="container">
    <div class="padding-form mb-10">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane name="first">
          <span slot="label" class="custom-tab-label">
            全部<span class="tab-count">{{ statusCounts.first }}</span>
          </span>
        </el-tab-pane>
        <el-tab-pane name="second">
          <span slot="label" class="custom-tab-label">
            草稿<span class="tab-count">{{ statusCounts.second }}</span>
          </span>
        </el-tab-pane>
        <el-tab-pane name="third">
          <span slot="label" class="custom-tab-label">
            待审核<span class="tab-count">{{ statusCounts.third }}</span>
          </span>
        </el-tab-pane>
        <el-tab-pane name="fourth">
          <span slot="label" class="custom-tab-label">
            执行中<span class="tab-count">{{ statusCounts.fourth }}</span>
          </span>
        </el-tab-pane>
        <el-tab-pane name="five">
          <span slot="label" class="custom-tab-label">
            已完结<span class="tab-count">{{ statusCounts.five }}</span>
          </span>
        </el-tab-pane>
        <el-tab-pane name="six">
          <span slot="label" class="custom-tab-label">
            审核驳回<span class="tab-count">{{ statusCounts.six }}</span>
          </span>
        </el-tab-pane>
        <el-tab-pane name="seven">
          <span slot="label" class="custom-tab-label">
            作废<span class="tab-count">{{ statusCounts.seven }}</span>
          </span>
        </el-tab-pane>
      </el-tabs>
      <!-- 草稿页隐藏统计卡片 -->
      <div
        v-if="
          activeName !== 'second' &&
            activeName !== 'third' &&
            activeName !== 'six' &&
            activeName !== 'seven'
        "
        class="mt-20 card-list"
      >
        <div v-for="(item, index) in feeGroup" :key="index">
          <el-card shadow="hover" class="card-font">
            <div class="font-gray mb-10">{{ item.name }}</div>
            <div class="font-blue">{{ item.num }}</div>
          </el-card>
        </div>
      </div>
      <div class="search-section">
        <el-form
          :inline="true"
          :model="searchForm"
          label-width="110px"
          class="demo-form-inline"
        >
          <el-form-item label="销售单号：">
            <el-input
              v-model="searchForm.orderSerialNo"
              placeholder="请输入"
              class="form-input"
              @keyup.enter.native="getList"
            />
          </el-form-item>
          <el-form-item label="客户名称：">
            <el-select
              v-model="searchForm.customerId"
              placeholder="请选择"
              class="form-input"
              clearable
              filterable
            >
              <el-option
                v-for="item in customerNameList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="本方单位：">
            <el-select
              v-model="searchForm.deptId"
              placeholder="请选择"
              class="form-input"
              clearable
              filterable
            >
              <el-option
                v-for="item in ownUnitList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="项目名称">
            <!-- <el-select
              v-model="searchForm.projectId"
              placeholder="请输入查询"
              class="form-input"
              clearable
              filterable
              :remote="true"
              :remote-method="remoteMethod"
              :loading="loading"
            >
              <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
            </el-select> -->
            <el-select
              v-model="searchForm.projectId"
              filterable
              clearable
              :loading="loading"
              class="form-input"
            >
              <el-option
                v-for="item in projectOptions"
                :key="item.id"
                :label="item.projectName"
                :value="item.id"
                style="width: 600px"
              />
              <el-pagination
                :current-page.sync="currentPage"
                :page-size="pageSizePro"
                :total="totalPro"
                @current-change="handlePageChange"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="开单日期：">
            <el-date-picker
              v-model="searchForm.orderDateList"
              type="daterange"
              value-format="yyyy-MM-dd"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              class="form-input"
            />
          </el-form-item>
          <el-form-item label="业务员：">
            <!-- <el-select v-model="searchForm.salesman" placeholder="请选择" class="form-input">
            <el-option v-for="item in salesmanList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select> -->
            <el-input
              v-model="searchForm.empName"
              placeholder="请输入"
              class="form-input"
              @keyup.enter.native="getList"
            />
          </el-form-item>
          <el-form-item label=" ">
            <el-button
              type="primary"
              icon="el-icon-search"
              @click="getList"
            >搜索</el-button>
            <el-button
              icon="el-icon-refresh"
              @click="handleReset"
            >重置</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
    <div class="form-function">
      <!-- 草稿页仅显示导出按钮 -->
      <template
        v-if="
          activeName === 'second' ||
            activeName === 'third' ||
            activeName === 'six' ||
            activeName === 'seven'
        "
      >
        <el-button
          type="primary"
          class="form-btn"
          icon="el-icon-download"
          mini
          plain
          @click="handleExport"
        >导出</el-button>
      </template>
      <template v-else>
        <el-button
          type="primary"
          icon="el-icon-plus"
          mini
          plain
          @click="handleAdd"
        >新增销售订单</el-button>
        <el-button
          type="primary"
          icon="el-icon-download"
          mini
          plain
          class="form-btn"
          @click="ExportExcel"
        >导出</el-button>
        <el-button
          type="primary"
          icon="el-icon-data-line"
          :disabled="selectedRows.length !== 1"
          mini
          plain
          @click="handleCancel"
        >订单作废</el-button>
        <el-button
          type="primary"
          icon="el-icon-data-board"
          :disabled="!allowFinish"
          mini
          plain
          @click="handleFinish"
        >订单完结</el-button>
      </template>
    </div>
    <div class="form-table">
      <el-table
        ref="multipleTable"
        v-loading="loadingAll"
        border
        show-summary
        :data="tableData"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        :summary-method="getTableSummaries"
        @selection-change="handleSelectionChange"
        @row-click="handleRowClick"
      >
        <el-table-column type="selection" width="60" />
        <el-table-column
          prop="orderDate"
          label="开单日期"
          align="center"
        />
        <el-table-column
          prop="orderStatus"
          label="订单状态"
          align="center"
        >
          <template slot-scope="scope">
            <span v-if="scope.row.orderStatus === 0">草稿</span>
            <span v-else-if="scope.row.orderStatus === 1">待审核</span>
            <span v-else-if="scope.row.orderStatus === 2">发货中</span>
            <span v-else-if="scope.row.orderStatus === 3">已完成</span>
            <span v-else-if="scope.row.orderStatus === 4">作废</span>
            <span v-else-if="scope.row.orderStatus === 5">驳回</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="customerName"
          label="客户名称"
          align="center"
        />
        <el-table-column
          prop="deptName"
          label="本方单位"
          align="center"
        />
        <el-table-column
          prop="projectName"
          label="项目名称"
          align="center"
        />
        <el-table-column
          prop="totalOrderQuantity"
          label="订单件数"
          align="center"
        />
        <el-table-column
          prop="totalOrderWeight"
          label="订单总重量/T"
          align="center"
        />
        <el-table-column
          prop="totalExcessQuantity"
          label="超量件数"
          align="center"
        />
        <el-table-column
          prop="totalExcessWeight"
          label="超量重量/T"
          align="center"
        />

        <el-table-column
          prop="totalOrderAmount"
          label="销售订单总金额"
          align="center"
        />
        <el-table-column
          prop="deliveryWeight"
          label="发货重量/T"
          align="center"
        />
        <el-table-column
          prop="unDeliveryWeight"
          label="未发货重量/T"
          align="center"
        />
        <el-table-column
          prop="totalSettledWeight"
          label="结算总重量/T"
          align="center"
        />
        <el-table-column
          prop="totalSettledAmount"
          label="结算总金额"
          align="center"
        />
        <el-table-column
          prop="totalInvoicedAmount"
          label="已开票金额"
          align="center"
        />
        <el-table-column
          prop="unInvoiceAmount"
          label="未开票金额"
          align="center"
        />
        <!-- <el-table-column prop="orderCreatorDeptName" label="业务部门" width="120" align="center" /> -->
        <el-table-column
          prop="departmentName"
          label="业务部门"
          align="center"
        />
        <el-table-column
          prop="empName"
          label="业务员"
          align="center"
        />
        <el-table-column
          prop="isFrameworkContract"
          label="是否关联框架合同"
          align="center"
        >
          <template slot-scope="scope">
            <span v-if="scope.row.isFrameworkContract === 1">是</span>
            <span v-else>否</span>
          </template>
        </el-table-column>

        <el-table-column
          prop="orderSerialNo"
          label="销售单号"
          align="center"
        />
        <el-table-column
          prop="contractNo"
          label="关联框架合同号"
          align="center"
        />
        <el-table-column
          prop="orderCreatorName"
          label="创建人"
          align="center"
        />
        <el-table-column
          prop="createTime"
          label="创建时间"
          align="center"
        />
        <el-table-column
          prop="invoicedAmount"
          label="操作"
          width="220"
          align="center"
          fixed="right"
        >
          <template slot-scope="scope">
            <el-button
              type="text"
              @click="handleView(scope.row)"
            >查看</el-button>
            <el-button
              v-if="scope.row.orderStatus === 1"
              type="text"
              icon="el-icon-chat-line-square"
              class="form-btn-function"
              @click="handleApproval(scope.row)"
            >审批流程</el-button>
            <el-button
              v-if="
                scope.row.isFrameworkContract === 0 &&
                  scope.row.auditStatus === 2
              "
              type="text"
              @click="handleGenerateContract(scope.row)"
            >生成合同</el-button>
            <el-button
              v-if="
                scope.row.orderStatus === 2 &&
                scope.row.allProductDetailIsZero === 1
              "
              type="text"
              @click="handleToBuy(scope.row)"
            >转采购</el-button>
            <el-button
              v-if="
                scope.row.orderStatus == 2 &&
                  (Number(scope.row.deliveryWeight) || 0) <
                  (Number(scope.row.totalOrderWeight) || 0)
              "
              type="text"
              @click="sendGo(scope.row)"
            >发货</el-button>
            <el-button
              v-if="
                scope.row.orderStatus == 2 &&
                  (Number(scope.row.totalSettledWeight) || 0) <
                  (Number(scope.row.totalOrderWeight) || 0)
              "
              type="text"
              @click="settleGo(scope.row)"
            >结算</el-button>
            <el-button
              v-if="
                scope.row.orderStatus == 2 &&
                  (Number(scope.row.totalInvoicedWeight) || 0) <
                  (Number(scope.row.totalOrderWeight) || 0)
              "
              type="text"
              @click="openGo(scope.row)"
            >开票</el-button>
            <el-button type="text" @click="copyGo(scope.row)">复制</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="text-right mt-10">
        <el-pagination
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :page-size.sync="searchForm.pageSize"
          :current-page.sync="searchForm.pageNum"
          @size-change="handleSizeChangeAll"
          @current-change="handleCurrentChangeAll"
        />
      </div>
    </div>
    <!-- 编辑/新增对话框 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="65%"
      :before-close="handleClose"
    >
      <el-form
        ref="formRef"
        :model="formData"
        label-width="130px"
        :rules="formRules"
        style="padding: 0 20px"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item label="销售单号" prop="businessId">
              <el-input
                v-model="formData.businessId"
                placeholder="请输入销售单号"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="客户名称" prop="customerName">
              <el-select
                v-model="formData.customerName"
                placeholder="请选择客户"
              >
                <el-option
                  v-for="item in customerNameList"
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
            <el-form-item label="本方单位" prop="deptName">
              <el-select v-model="formData.deptName" placeholder="请选择单位">
                <el-option
                  v-for="item in ownUnitList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="项目名称" prop="projectName">
              <el-select
                v-model="formData.projectName"
                placeholder="请选择项目"
              >
                <el-option
                  v-for="item in projectNameList"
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
            <el-form-item label="订单件数" prop="totalOrderQuantity">
              <el-input
                v-model="formData.totalOrderQuantity"
                type="number"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="订单总重量/T" prop="totalOrderWeight">
              <el-input
                v-model="formData.totalOrderWeight"
                type="number"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="销售订单总金额" prop="totalOrderAmount1">
              <el-input
                v-model="formData.totalOrderAmount1"
                type="number"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发货重量/T" prop="deliveryWeight">
              <el-input
                v-model="formData.deliveryWeight"
                type="number"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="未发货重量/T" prop="unDeliveryWeight">
              <el-input
                v-model="formData.unDeliveryWeight"
                type="number"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结算总重量/T" prop="totalSettledWeight">
              <el-input
                v-model="formData.totalSettledWeight"
                type="number"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="结算总金额" prop="invoicedAmount">
              <el-input
                v-model="formData.invoicedAmount"
                type="number"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="已开票金额" prop="totalSettledAmount">
              <el-input
                v-model="formData.totalSettledAmount"
                type="number"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="未开票金额" prop="unInvoiceAmount">
              <el-input
                v-model="formData.unInvoiceAmount"
                type="number"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="开单日期" prop="orderDate">
              <el-date-picker
                v-model="formData.orderDate"
                type="date"
                value-format="yyyy-MM-dd"
                placeholder="请选择日期"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="是否关联框架合同" prop="isFrameworkContract">
              <el-select
                v-model="formData.isFrameworkContract"
                placeholder="请选择"
              >
                <el-option label="是" :value="1" />
                <el-option label="否" :value="0" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="订单状态" prop="orderStatus">
              <el-select v-model="formData.orderStatus" placeholder="请选择">
                <el-option label="已下单" :value="1" />
                <el-option label="发货中" :value="2" />
                <el-option label="已完成" :value="3" />
                <el-option label="作废" :value="4" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </div>
    </el-dialog>

    <!-- 选择项目对话框 -->
    <el-dialog
      title="选择项目"
      :visible.sync="projectDialogVisible"
      width="65%"
    >
      <el-form :model="projectForm" label-width="80px">
        <el-form-item label="选择项目" prop="projectName">
          <el-input
            v-model="projectForm.projectName"
            class="form-input"
            placeholder="请输入项目名称进行搜索"
            @keyup.enter.native="projectList"
          />
        </el-form-item>
      </el-form>
      <el-table ref="projectTable" border :data="projectList" style="width: 100%">
        <el-table-column type="selection" align="center" width="50" />
        <el-table-column prop="projectName" label="项目名称" />
        <el-table-column prop="projectMainEmp" label="项目主负责人" />
        <el-table-column prop="createTime" label="创建时间" />
      </el-table>
      <div class="text-right mt-10">
        <el-pagination
          layout="total, sizes, prev, pager, next, jumper"
          :total="projectTotal"
          :page-size.sync="projectForm.pageSize"
          :current-page.sync="projectForm.pageNum"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="projectDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmProject">确定</el-button>
      </div>
    </el-dialog>

    <!-- 生成合同对话框 -->
    <el-dialog title="生成合同" :visible.sync="visible" width="800px">
      <!-- 基础合同模板 -->
      <div class="section">
        <div class="section-title">基础合同模板</div>
        <div class="picAll">
          <div
            v-for="item in templateList"
            :key="item.id"
            class="tem-item"
            @mouseenter="item.hover = true"
            @mouseleave="item.hover = false"
          >
            <!-- 图片盒子（纯图+罩层） -->
            <div class="img-box">
              <img src="@/assets/fileImg2.png" alt="模板图片" class="tem-pic">
              <!-- 半透明罩 -->
              <transition name="fade">
                <div v-if="item.hover" class="mask">
                  <el-button
                    size="mini"
                    @click="handlePreview(item)"
                  >预览</el-button>
                  <el-button
                    type="primary"
                    size="mini"
                    @click="handleUse(item)"
                  >下载</el-button>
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
          <div
            v-for="item in specialList"
            :key="item.id"
            class="tem-item"
            @mouseenter="item.hover = true"
            @mouseleave="item.hover = false"
          >
            <!-- 图片盒子（纯图+罩层） -->
            <div class="img-box">
              <img src="@/assets/fileImg2.png" alt="模板图片" class="tem-pic">
              <!-- 半透明罩 -->
              <transition name="fade">
                <div v-if="item.hover" class="mask">
                  <el-button
                    size="mini"
                    @click="handlePreview(item)"
                  >预览</el-button>
                  <el-button
                    type="primary"
                    size="mini"
                    @click="handleUse(item)"
                  >使用</el-button>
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

    <el-dialog
      title="选择产品转采购申请"
      :visible.sync="dialogSaleOrderVisible"
      width="75%"
      :before-close="handleSaleOrderClose"
    >
      <el-table show-summary :data="saleOrderItems" style="width: 100%" border :summary-method="getTableSummaries">
        <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
        <el-table-column
          prop="inventoryMaterial"
          label="库存材质"
          align="center"
          width="130px"
        />
        <el-table-column prop="specification" label="规格" align="center" />
        <el-table-column prop="length" label="米数" align="center" />
        <el-table-column prop="steelMill" label="钢厂" align="center" />
        <el-table-column prop="warehouse" label="仓库" align="center" />
        <el-table-column
          prop="pieceWeight"
          label="件重"
          width="120"
          align="center"
        />
        <el-table-column
          prop="quantity"
          label="件数"
          width="120"
          align="center"
        />
        <el-table-column
          prop="weight"
          label="重量"
          width="120"
          align="center"
        />
        <el-table-column
          prop="excessQuantity"
          label="超量件数"
          width="120"
          align="center"
        />
        <el-table-column
          prop="excessWeight"
          label="超量重量"
          width="120"
          align="center"
        />
        <!-- 件数（可编辑） -->
        <el-table-column label="需采购件数" align="center" width="140px" prop="lockQuantity">
          <template slot-scope="scope">
            <el-input
              v-model.number="scope.row.lockQuantity"
              type="number"
              placeholder="请输入件数"
              @input="calcWeight(scope.row)"
            />
          </template>
        </el-table-column>
        <!-- 重量（可编辑） -->
        <el-table-column label="需采购重量" align="center" width="140px" prop="lockWeight">
          <template slot-scope="scope">
            <el-input
              v-model.number="scope.row.lockWeight"
              type="number"
              placeholder="请输入重量"
              @input="validateWeight(scope.row)"
            />
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSaleOrderVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFormChange">确定</el-button>
      </div>
    </el-dialog>
    <!-- 用于Excel导出的组件（纯前端，导出勾选行） -->
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="exportData"
      :fields="excelFields"
      :name="'订单列表_' + new Date().getTime() + '.xlsx'"
      worksheet="订单列表"
      class="hidden"
    />
  </div>
</template>

<script>
import { saleChangePurchase } from '@/api/bus/purchase.js'
import {
  generateContract,
  generateContractPDF
} from '@/api/bus/contractTemplate.js'
import { getContractTemplateQuery } from '@/api/bus/contractTemplate.js'
import { listContractTemplate } from '@/api/bus/contractTemplate.js'
import {
  listSalesOrder,
  updateSalesOrder,
  addSalesOrder,
  finance,
  countStatus
} from '@/api/bus/salesOrder.js'
import { listCustomer } from '@/api/bus/customer.js'
import {
  listOurCompanyAll,
  listProjectAll,
  listCustomerAll
} from '@/api/bus/index'
import { listProjectLibrary } from '@/api/bus/projectLibrary'
import {
  listSalesOrderItem,
  listSalesOrderPrice
} from '@/api/bus/salesOrderItem.js'
import { purchaseAudit } from '@/api/bus/purchaseDetail.js'
import { previewFileWithKKFileView } from '@/utils/filePreview.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
import VueJsonExcel from 'vue-json-excel'


export default {
  name: 'OrderList',
  components: {
    VueJsonExcel
  },
  mixins: [useColumnAutoWidth],
  data() {
    return {
      // ifshow: true,
      saleOrderItems: [],
      dialogSaleOrderVisible: false,
      selectedRows: [], // 当前勾选的行
      // 纯前端导出相关
      showExcelExport: false,
      exportData: [],
      // 字段顺序严格按页面表格列顺序（除“勾选”列外）
      excelFields: {
        '开单日期': 'orderDate',
        '订单状态': {
          field: 'orderStatus',
          callback: (value) => {
            const v = Number(value)
            if (v === 0) return '草稿'
            if (v === 1) return '待审核'
            if (v === 2) return '发货中'
            if (v === 3) return '已完成'
            if (v === 4) return '作废'
            if (v === 5) return '驳回'
            return ''
          }
        },
        '客户名称': 'customerName',
        '本方单位': 'deptName',
        '项目名称': 'projectName',
        '订单件数': 'totalOrderQuantity',
        '订单总重量/T': 'totalOrderWeight',
        '超量件数': 'totalExcessQuantity',
        '超量重量/T': 'totalExcessWeight',
        '销售订单总金额': 'totalOrderAmount',
        '发货重量/T': 'deliveryWeight',
        '未发货重量/T': 'unDeliveryWeight',
        '结算总重量/T': 'totalSettledWeight',
        '结算总金额': 'totalSettledAmount',
        '已开票金额': 'totalInvoicedAmount',
        '未开票金额': 'unInvoiceAmount',
        '业务部门': 'departmentName',
        '业务员': 'empName',
        '是否关联框架合同': {
          field: 'isFrameworkContract',
          callback: (value) => {
            const v = Number(value)
            return v === 1 ? '是' : '否'
          }
        },
        '销售单号': 'orderSerialNo',
        '关联框架合同号': 'contractNo',
        '创建人': 'orderCreatorName',
        '创建时间': 'createTime',
      },
      // 当前激活的tab
      activeTab: 'all',
      projectDialogVisible: false,
      visible: false,
      activeName: 'first',
      projectTotal: 0,
      total: 0,
      projectForm: {
        projectName: '',
        pageNum: 1,
        pageSize: 100
      }, // 弹窗内搜索条件
      projectList: [],
      baseList: [
        { id: 1, name: '合同模板1' },
        { id: 2, name: '合同模板2' },
        { id: 3, name: '合同模板3' },
        { id: 4, name: '合同模板4' }
      ],
      feeGroup: [
        { name: '重量合计（吨）', num: 0 },
        { name: '订单金额合计（元）', num: 0 },
        { name: '结算重量合计（吨）', num: 0 },
        { name: '结算金额合计（元）', num: 0 },
        { name: '已开票金额合计（元）', num: 0 },
        { name: '未开票金额合计（元）', num: 0 },
        { name: '逾期未收违约金合计（元）', num: 0 }
      ],
      // 各状态订单数量统计
      statusCounts: {
        first: 0, // 全部
        second: 0, // 草稿
        third: 0, // 待审核
        fourth: 0, // 执行中
        five: 0, // 已完结
        six: 0, // 审核驳回
        seven: 0 // 作废
      },
      searchForm: {
        orderSerialNo: '',
        customerId: '',
        deptId: '',
        projectName: '',
        orderDateList: [], // 日期区间清空为数组
        empName: '',
        orderStatus: null, // ← 新增
        auditStatus: null, // ← 新增
        pageSize: 100,
        pageNum: 1
      },
      customerNameList: [],
      ownUnitList: [],
      projectNameList: [],
      salesmanList: [],
      tableData: [],
      // 对话框及表单相关
      dialogVisible: false,
      dialogTitle: '新增销售订单',
      currentProduct: null,
      formData: {
        businessId: '',
        customerName: '',
        // 使用新的字段名
        orderCreatorDeptName: '',
        orderCreatorName: '',
        projectName: '',
        totalOrderQuantity: undefined,
        totalOrderWeight: undefined,
        totalOrderAmount1: undefined,
        deliveryWeight: undefined,
        unDeliveryWeight: undefined,
        totalSettledWeight: undefined,
        invoicedAmount: undefined,
        totalSettledAmount: undefined,
        unInvoiceAmount: undefined,
        orderDate: '',
        isFrameworkContract: 0,
        orderStatus: 1
      },
      formRules: {
        businessId: [
          { required: true, message: '请输入销售单号', trigger: 'blur' }
        ],
        customerName: [
          { required: true, message: '请选择客户', trigger: 'change' }
        ],
        // deptName: [{ required: true, message: '请选择本方单位', trigger: 'change' }],
        orderCreatorDeptName: [
          { required: true, message: '请选择本方单位', trigger: 'change' }
        ],
        projectName: [
          { required: true, message: '请选择项目', trigger: 'change' }
        ],
        totalOrderAmount1: [
          { required: true, message: '请输入订单金额', trigger: 'blur' }
        ],
        orderDate: [
          { required: true, message: '请选择开单日期', trigger: 'change' }
        ]
      },
      projectOptions: [],
      loading: false,
      templateList: [],
      specialList: [],
      type: '',
      loadingAll: true,
      randomCount: this.generateRandomTwoDigit(), // 生成随机两位数
      currentPage: 1,
      pageSizePro: 100, // 每页显示的选项数量
      totalPro: 0
    }
  },
  watch: {
    tableData: {
      handler() {
        this.autoFitColumns('multipleTable')
      },
      deep: true
    }
  },
  computed: {
    // 是否显示整批发货/结算/开票按钮
    ifshow() {
      return this.tableData.some(
        (row) =>
          row.auditStatus === 2 && // 已审核
          Number(row.deliveryWeight || 0) < Number(row.totalOrderWeight || 0)
      )
    },
    // 能否做“订单完结”
    allowFinish() {
      return (
        this.selectedRows.length === 1 && this.selectedRows[0].auditStatus === 2
      )
    },
    filteredData() {
      switch (this.activeName) {
        case 'second': // 草稿
          return this.tableData.filter((order) => order.orderStatus === 0)
        case 'third': // 待审核
          return this.tableData.filter((order) => order.orderStatus === 1)
        case 'fourth': // 执行中
          return this.tableData.filter((order) => order.orderStatus === 2)
        case 'five': // 已完结
          return this.tableData.filter((order) => order.orderStatus === 3)
        case 'six': // 审核驳回
          return this.tableData.filter((order) => order.orderStatus === 5)
        case 'seven': // 作废
          return this.tableData.filter((order) => order.orderStatus === 4)
        default:
          return this.tableData
      }
    }
  },
  activated() {
      console.log('===========刷新了')
      this.getList() // 重新拉接口
      this.$router.replace({
        // 清掉标记，防止后退再刷新
        query: { ...this.$route.query, refresh: undefined }
      })
  },
  created() {
    this.getProjectSearch()
    this.initStatusCounts(this.searchForm)
    this.getList()
    this.getCustomer()
    this.getProject()
    this.getCompanyList()
    this.getTotal()
    if (this.$route.query.refresh === '1') {
      this.getList() // 重新拉接口
      this.$router.replace({
        // 清掉标记，防止后退再刷新
        query: { ...this.$route.query, refresh: undefined }
      })
    }
  },
  mounted() {
    this.autoFitColumns('multipleTable')
  },
  methods: {
    // 点击复制跳转到新增
    copyGo(row) {
      this.$router.push({
        path: '/salesManagement/orderInventory/index/' + this.randomCount,
        query: { copyRow: JSON.stringify(row) }
      })
    },
    getOwnSummaries1(param) {
      const { columns, data } = param
      const sums = []

      columns.forEach((column, index) => {
        // 类型、品种、库存材质、规格不参与合计
        if (column.property === 'specification' ||
            column.property === 'length' ||
            column.property === 'unitPriceAfter' ||
            column.property === 'costUnitPrice' ||
            column.property === 'logisticsFee' ||
            column.property === 'pieceWeight') {
          sums[index] = ''
          return
        }
        // 数值类型的列进行求和
        if (column.property === 'weight' ||
            column.property === 'quantity' ||
            column.property === 'excessWeight' ||
            column.property === 'deliveryedWeight' ||
            column.property === 'unDeliveredWeight' ||
            column.property === 'settledWeight' ||
            column.property === 'settledAmount' ||
            column.property === 'invoicedWeight' ||
            column.property === 'invoicedAmount' ||
            column.property === 'remainingInvoicedWeight' ||
            column.property === 'remainingInvoicedAmount' ||
            column.property === 'amount' ||
            column.property === 'unitPriceAfterAmount' ||
            column.property === 'purchaseAmount' ||
            column.property === 'logisticsTotalAmount' ||
            column.property === 'unpurchasedQuantity' ||
            column.property === 'unpurchasedWeight' ||
            column.property === 'lockQuantity' ||
            column.property === 'lockWeight' ||
            column.property === 'salesRefProfit') {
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
    getOwnSummaries(param) {
      const { columns, data } = param
      const sums = []

      columns.forEach((column, index) => {
        // 类型、品种、库存材质、规格不参与合计
        if (
          column.property === 'orderStatus' ||
          column.property === 'projectName' ||
          column.property === 'empName' ||
          column.property === 'isFrameworkContract' ||
          column.property === 'departmentName' ||
          column.property === 'contractNo'
        ) {
          sums[index] = ''
          return
        }
        // 数值类型的列进行求和
        if (
          column.property === 'totalOrderQuantity' ||
          column.property === 'totalOrderWeight' ||
          column.property === 'totalOrderAmount' ||
          column.property === 'deliveryWeight' ||
          column.property === 'unDeliveryWeight' ||
          column.property === 'totalSettledWeight' ||
          column.property === 'totalSettledAmount' ||
          column.property === 'totalInvoicedAmount' ||
          column.property === 'unInvoiceAmount'
        ) {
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
        } else {
          sums[index] = ''
        }
      })

      // 设置合计行的标题
      sums[0] = '合计'
      return sums
    },
    handlePageChange(newPage) {
      console.log(newPage, '=====newPage')
      this.currentPage = newPage
      this.getProjectSearch() // 当页码改变时重新搜索当前页的数据
    },
    getProjectSearch() {
      this.loading = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        currentPage: this.currentPage,
        pageSize: 100
      })
        .then((res) => {
          if (res.code === 200) {
            console.log(res, '=====resjdksjdksj')
            this.projectOptions = res.rows || []
            // 在数组开头添加"无"选项
            this.projectOptions.unshift({ projectName: '无', id: 0 })
            this.totalPro = res.total
          } else {
            this.projectOptions = []
          }
        })
        .catch(() => {
          this.projectOptions = []
        })
        .finally(() => {
          this.loading = false
        })
    },
    // 生成随机两位数 (10-99)
    generateRandomTwoDigit() {
      return Math.floor(Math.random() * 90) + 10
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
    handleRowClick(row, column, event) {
      // 通过ref获取表格实例，切换当前行的选中状态
      this.$refs.multipleTable.toggleRowSelection(row)
    },
    // 获取合同模板
    getTemplateQuery(customerId, id) {
      getContractTemplateQuery(customerId).then((res) => {
        console.log('res', res)
        if (res.code === 200) {
          const list = res.rows.map((item) => ({
            ...item,
            hover: false,
            orderId: id
          }))
          this.templateList = list.filter((item) => item.templateType === 1)
          this.specialList = list.filter((item) => item.templateType === 2)
        }
      })
    },
    // 获取合同模板
    getTemplate() {
      listContractTemplate().then((res) => {
        if (res.code === 200) {
          this.templateList = res.rows.map((item) => ({
            ...item,
            hover: false
          }))
          console.log('this.templateList', this.templateList)
        }
      })
    },
    // 获取销售订单子表明细
    getOrderItems(params) {
      // 处理返回的数据
      return listSalesOrderPrice(params).then((res) => {
        if (res.code === 200) {
          return res.rows
        }
      })
    },
    // 销售转采购
    submitFormChange() {
      const validItems = this.saleOrderItems.filter(item => {
        return Number(item.lockQuantity) > 0 && Number(item.lockWeight) > 0
      })

      if (validItems.length < this.saleOrderItems.length) {
        this.$message.warning(`已过滤 ${this.saleOrderItems.length - validItems.length} 条采购件数或重量为0的记录`)
      }
      if (validItems.length === 0) {
        return
      }

      this.dialogSaleOrderVisible = false
      const params = validItems.map((item) => {
        return {
          productId: item.productId, // 产品ID
          salesOrderId: item.salesOrderId, // 订单ID
          steelMillId: item.steelMillId, // 钢厂id
          needPurchaseQuantity: item.lockQuantity, // 需采购件数
          needPurchaseWeight: item.lockWeight, // 需采购重量
          customerId: item.customerId, // 客户id
          purchaseUnitPrice: item.purchaseUnitPrice, // 采购单价
          salesOrderItemId: item.id // 销售订单子项ID
        }
      })
      saleChangePurchase(params).then((res) => {
        if (res.code === 200) {
          this.$message.success('转采购成功')
          if (res.data) {
            this.getReview(res.data)
          }
          this.dialogSaleOrderVisible = false
          this.$router.push({ path: '/procurement/apply' })
        } else {
          this.$message.error(res.message)
        }
      })
    },
    getReview(id) {
      purchaseAudit({}, id).then((res) => {
        if (res.code === 200) {
          this.$message.success('已进入审批流程!')
          this.getList()
        }
      })
    },
    // 转采购
    async handleToBuy(row) {
      const paramsOrder = {
        orderId: row.id, // id
        customerId: row.customerId, // 客户id
        receiveRegion: row.receiveRegion // 收货区域
      }
      const datas = await this.getOrderItems(paramsOrder)

      const result = []
      datas.forEach((item, index) => {
        const object = {
          ...item,
          index: index + 1 // 序号
        }
        result.push(object)
      })

      this.saleOrderItems = result.map((res) => ({
        ...res, // 先完整复制
        lockQuantity: res.excessQuantity || 0, //res.quantity - res.purchasedQuantity || 0, // 需采购件数默认=件数
        lockWeight: res.excessWeight || 0, // res.weight - res.purchasedWeight || 0, // 需采购重量默认=重量
        unpurchasedQuantity: res.quantity - res.purchasedQuantity || 0,
        unpurchasedWeight: res.weight - res.purchasedWeight || 0,
        customerId: row.customerId // 客户id
      }))
      console.log('this.saleOrderItems :>> ', this.saleOrderItems)
      /* 2. 打开弹窗 */
      this.dialogSaleOrderVisible = true
    },
    handleSaleOrderClose() {
      this.dialogSaleOrderVisible = false
    },
    // 开票跳转
    openGo(row) {
      this.$router.push({
        // path: '/salesManagement/orderInvoicing',
        path: '/salesManagement/registration',
        query: {
          id: row.id
          // deptId: row.deptId,
          // deptName: row.deptName,
          // customerId: row.customerId,
          // customerName: row.customerName
        }
      })
    },
    // 结算跳转
    settleGo(row) {
      this.$router.push({
        path: '/salesOthers/accountInfo/index/' + row.id,
        query: {
          type: 'add',
          id: row.id
        }
      })
    },
    // 发货跳转
    sendGo(row) {
      this.$router.push({
        path: '/salesOthers/shippingDetails/index/' + row.id,
        query: {
          id: row.id
          // orderSerialNo: row.orderSerialNo,
          // projectId: row.projectId,
          // customerId: row.customerId
          // salesOrderId: row.salesOrderId
        }
      })
    },
    handleApproval(row) {
      console.log(row, '=======发起审批')
      this.$router.push({
        path: '/salesManagement/review',
        query: {
          row: JSON.stringify(row)
          // row: row
        }
      })
    },
    handleSelectionChange(val) {
      this.selectedRows = val
    },
    // 审核跳转到查看详情页
    handleView(row) {
      console.log(row.orderStatus, '查看详情 :>> ', row)
      // 如果驳回的，跳转到订单编辑
      if (row.orderStatus === 5) {
        this.$router.push({
          path: '/salesManagement/orderEditDraft',
          query: { id: row.id, processId: row.processInstanceId }
        })
      } else if (row.orderStatus === 1) {
        this.$router.push({
          path: '/salesManagement/orderApproval/index/' + row.id,
          query: { id: row.id, row: JSON.stringify(row) }
        })
      } else if (row.orderStatus === 0) {
        this.$router.push({
          path: '/salesManagement/orderEditDraft',
          query: {
            id: row.id
          }
        })
      } else {
        this.$router.push({
          path: '/salesManagement/orderDetail/index/' + row.id,
          query: { id: row.id, type: this.activeName }
        })
      }
    },
    // 获取项目
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loading = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        pageNum: 1,
        pageSize: 100,
        projectName: query
      })
        .then((res) => {
          if (res.code === 200) {
            this.projectOptions = res.rows || []
          } else {
            this.projectOptions = []
          }
        })
        .catch(() => {
          this.projectOptions = []
        })
        .finally(() => {
          this.loading = false
        })
    },
    // 获取本方单位
    getCompanyList() {
      listOurCompanyAll().then((res) => {
        if (res.code === 200) {
          this.ownUnitList = res.data.map((item) => ({
            label: item.deptName,
            value: item.deptId
          }))
        }
      })
    },
    // 搜索功能
    getList() {
      this.loadingAll = true
      // 1. 清空旧条件
      this.searchForm.orderStatus = null
      this.searchForm.auditStatus = null
      switch (this.activeTab) {
        case 'second': // 草稿
          this.searchForm.orderStatus = 0
          break
        case 'third': // 待审核
          this.searchForm.orderStatus = 1
          break
        case 'fourth': // 执行中
          this.searchForm.orderStatus = 2
          break
        case 'five': // 已完结
          this.searchForm.orderStatus = 3
          break
        case 'six': // 审核驳回
          this.searchForm.orderStatus = 5
          break
        case 'seven': // 作废
          this.searchForm.orderStatus = 4
          break
        default: // 全部
          break
      }
      console.log(this.searchForm, '=======this.searchForm')
      const params = {
        ...this.searchForm
      }
      const dateList = this.searchForm && this.searchForm.orderDateList
      if (Array.isArray(dateList) && dateList.length > 0) {
        params.beginTime = dateList[0]
        params.endTime = dateList[1]
      }
      // 这里可以添加搜索逻辑
      listSalesOrder(params).then((res) => {
        if (res.code === 200) {
          this.tableData = res.rows
          this.total = res.total
          this.autoFitColumns('multipleTable')
          this.loadingAll = false
          // 不再在此处统计状态数量，因为已在初始化时获取且保持不变
          // statusCounts由initStatusCounts一次性获取，tab切换时不更新
        }
      })
      this.initStatusCounts(params)
    },
    initStatusCounts(params) {
      countStatus(params).then((res) => {
        if (res.code === 200 && res.data) {
          const data = res.data
          this.statusCounts.first = data.totalCount || 0
          this.statusCounts.second = data.draftCount || 0
          this.statusCounts.third = data.orderedCount || 0
          this.statusCounts.fourth = data.deliveringCount || 0
          this.statusCounts.five = data.finishedCount || 0
          this.statusCounts.six = data.rejectedCount || 0
          this.statusCounts.seven = data.voidedCount || 0
        }
      })
    },
    // 获取订单列表也库存统计
    getTotal() {
      switch (this.activeTab) {
        case 'second': // 草稿
          this.searchForm.orderStatus = 0
          break
        case 'third': // 待审核
          this.searchForm.auditStatus = 1
          break
        case 'fourth': // 执行中
          this.searchForm.orderStatus = 2
          break
        case 'five': // 已完结
          this.searchForm.orderStatus = 3
          break
        case 'six': // 审核驳回
          this.searchForm.auditStatus = 3
          break
        case 'seven': // 作废
          this.searchForm.orderStatus = 4
          break
        default: // 全部
          break
      }
      const dateList = this.searchForm && this.searchForm.orderDateList
      const params = {
        ...this.searchForm,
        beginTime:
          Array.isArray(dateList) && dateList.length > 0 ? dateList[0] : null,
        endTime:
          Array.isArray(dateList) && dateList.length > 0 ? dateList[1] : null
      }

      // 这里可以添加搜索逻辑
      finance(params).then((res) => {
        if (res.code === 200) {
          //  res里包含的各项统计数据
          const data = res.data
          const fix = (v) => Number((v || 0).toFixed(3))
          this.feeGroup = [
            { name: '重量合计（吨）', num: fix(data.totalWeight) },
            { name: '订单金额合计（元）', num: fix(data.totalAmount) },
            { name: '结算重量合计（吨）', num: fix(data.totalSettledWeight) },
            { name: '结算金额合计（元）', num: fix(data.totalSettledAmount) },
            {
              name: '已开票金额合计（元）',
              num: fix(data.totalInvoicedAmount)
            },
            {
              name: '未开票金额合计（元）',
              num: fix(data.totalUnInvoicedAmount)
            },
            {
              name: '逾期未收违约金合计（元）',
              num: fix(data.totalUnLateFeeAmount)
            }
          ]
        }
      })
    },
    // 获取客户信息
    getCustomer() {
      // 这里可以添加搜索逻辑
      listCustomerAll().then((res) => {
        if (res.code === 200) {
          this.customerNameList = res.rows.map((item) => ({
            label: item.customerName,
            value: item.id
          }))
        }
      })
    },

    // 获取项目名称
    getProject() {
      // 这里可以添加搜索逻辑
      listProjectLibrary(this.projectForm).then((res) => {
        if (res.code === 200) {
          this.projectList = res.rows.map((item) => ({
            ...item,
            projectMainEmp: item.projectMainEmp.replace(/[\[\]]/g, '') // 去掉中括号
          }))
          this.projectTotal = res.total
        }
      })
    },
    // 打开生成合同弹框
    handleGenerateContract(row) {
      this.getTemplateQuery(row.customerId, row.id)
      this.visible = true
    },
    // 打开项目选择弹窗
    openProjectDialog() {
      this.projectDialogVisible = true
      this.getProject() // 拉最新数据
    },
    // 点击“确定”把整条数据回填
    confirmProject() {
      const selected = this.$refs.projectTable.selection
      if (!selected || selected.length === 0) {
        this.$message.warning('请选择一条项目')
        return
      }
      // 只取第一条（单选场景）
      this.formData.projectName = selected[0].projectName
      this.projectDialogVisible = false
    },
    handleSizeChange(val) {
      this.projectForm.pageSize = val
      this.getProject()
    },
    handleCurrentChange(val) {
      this.projectForm.pageNum = val
      this.getProject()
    },
    // 获取业务员
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        orderSerialNo: '',
        customerId: '',
        deptId: '',
        projectName: '',
        orderDateList: [], // 日期区间清空为数组
        empName: '',
        orderStatus: null,
        auditStatus: null,
        pageSize: 100, // 每页条数
        pageNum: 1 // 当前页码
      }
      this.getList()
    },
    // 标签页切换
    handleClick(tab) {
      this.activeTab = tab.name
      this.searchForm.pageNum = 1
      // statusCounts保持初始化时的值不变，只更新表格数据和统计信息
      this.getList()
      this.getTotal()
    },
    // 订单作废
    handleCancel() {
      // 检查是否有选中行
      if (this.selectedRows.length !== 1) {
        this.$message.warning('只能选中 1 条数据')
        return
      }
      const row = this.selectedRows[0]
      // 确认对话框
      this.$confirm(`确定作废销售单 ${row.orderSerialNo} 吗？`, '订单作废', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          // 修改订单状态执行中
          const params = {
            id: row.id,
            auditStatus: 4,
            orderStatus: 4
          }
          updateSalesOrder(params)
            .then((res) => {
              if (res.code === 200) {
                this.$message.success('订单作废成功')
                this.getList() // 刷新列表
                this.$refs.multipleTable.clearSelection()
              }
            })
            .catch((error) => {
              console.error('请求错误:', error)
              this.$message.error('网络错误，请稍后重试')
            })
        })
        .catch(() => {
          this.$message.info('取消订单作废')
        })
    },
    // 订单完结
    handleFinish() {
      if (!this.allowFinish) {
        this.$message.warning('请选择一条“已审核通过”的订单')
        return
      }
      if (this.selectedRows.length !== 1) {
        this.$message.warning('只能选中 1 条数据')
        return
      }
      const row = this.selectedRows[0]
      this.$confirm(`确定完结销售单 ${row.orderSerialNo} 吗？`, '订单完结', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          return updateSalesOrder({
            id: row.id,
            orderStatus: 3
          })
        })
        .then((res) => {
          if (res.code === 200) {
            this.$message.success('完结成功')
            this.getList()
            this.$refs.multipleTable.clearSelection()
          }
        })
        .catch(() => {})
    },
    // 新增销售订单
    handleAdd() {
      this.$router.push({
        path: '/salesManagement/orderInventory/index/' + this.randomCount
      })
    },
    // 编辑模板
    handleEdit(row) {
      this.dialogTitle = '编辑模板'
      this.formData = { ...row }
      this.currentProduct = row
      this.dialogVisible = true
    },

    // 预览
    handlePreview(row) {
      console.log(row.templateType, '=====预览=====', row)
      generateContractPDF(row.id, row.orderId).then((res) => {
        console.log('res2========预览==', res)
        if (res.code === 200) {
          const url = res.msg
          // 使用kkfileview预览文件
          previewFileWithKKFileView(url)
        }
      })
    },
    // 使用
    handleUse(row) {
      console.log('使用', row)
      generateContract(row.id, row.orderId).then((res) => {
        console.log('res2========使用==', res)
        if (res.code === 200) {
          const url = res.msg
          window.open(url, '_blank')
        }
      })
    },
    handleDownload(row) {
      this.$message.info('下载模板功能待实现')
    },
    // 删除产品
    handleDelete(row) {
      this.$confirm('确定要删除该产品吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          // 在实际应用中，这里应该调用API删除数据
          const index = this.productData.findIndex(
            (item) => item.productCode === row.productCode
          )
          if (index > -1) {
            this.productData.splice(index, 1)
          }
          this.$message.success('删除成功')
        })
        .catch(() => {
          this.$message.info('已取消删除')
        })
    },
    handleSizeChangeAll(val) {
      this.searchForm.pageSize = val
      this.getList()
    },
    handleCurrentChangeAll(val) {
      this.searchForm.pageNum = val
      this.getList()
    },
    // 纯前端导出：导出当前勾选行（不调用后端导出接口）
    ExportExcel() {
      if (!this.selectedRows || this.selectedRows.length === 0) {
        this.$message.warning('请先勾选要导出的行')
        return
      }
      this.exportData = this.selectedRows
      this.showExcelExport = true
      this.$nextTick(() => {
        if (this.$refs.excelExport && this.$refs.excelExport.$el) {
          this.$refs.excelExport.$el.click()
        }
      })
      // 重置导出状态，避免重复触发/影响后续导出
      setTimeout(() => {
        this.showExcelExport = false
        this.exportData = []
      }, 1000)
    },
    // 标记功能
    handleExport() {
      this.download(
        'bus/salesOrder/export',
        {
          ...this.searchForm
        },
        `订单列表_${new Date().getTime()}.xlsx`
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
          const params = { ...this.formData }
          if (this.currentProduct) {
            // 编辑模式
            const index = this.productData.findIndex(
              (item) => item.productCode === this.currentProduct.productCode
            )
            if (index > -1) {
              this.productData[index] = { ...this.formData }
            }
            this.$message.success('编辑成功')
          } else {
            // 新增模式
            addSalesOrder(params).then((res) => {
              if (res.code === 200) {
                this.$message.success('新增成功')
                this.getList()
              }
            })
          }
          this.dialogVisible = false
        } else {
          console.log('表单验证失败')
          return false
        }
      })
    }
  }
}
</script>

<style scoped>
.container {
  padding: 20px;
}

/* 自定义标签页样式 */
.custom-tab-label {
  position: relative;
  display: inline-block;
  padding-right: 20px;
  /* 为数字标签预留空间 */
}

.tab-count {
  position: absolute;
  top: 2px;
  right: 6px;
  background-color: #409eff;
  color: white;
  border-radius: 10px;
  padding: 2px 6px;
  font-size: 12px;
  min-width: 16px;
  height: 16px;
  line-height: 12px;
  text-align: center;
  font-weight: bold;
  box-sizing: border-box;
}

.font-gray {
  color: #909399;
  font-size: 13px;
  height: 40px;
}

.font-blue {
  color: #409eff;
}

.card-font {
  text-align: center;
  margin: 0 15px 15px 0;
  width: 150px;
  height: 110px;
}

.card-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  cursor: pointer;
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

.mb-20 {
  margin-bottom: 20px;
}

.search-section {
  padding: 15px;
  border-radius: 4px;
}

.action-section {
  margin-bottom: 20px;
}

.form-input {
  width: 220px;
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
  background: rgba(0, 0, 0, 0.45);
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
</style>
