<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="销售单id" prop="salesOrderId">
        <el-input
          v-model="queryParams.salesOrderId"
          placeholder="请输入销售单id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单编号" prop="salesOrderNo">
        <el-input
          v-model="queryParams.salesOrderNo"
          placeholder="请输入订单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算单编号" prop="settlNo">
        <el-input
          v-model="queryParams.settlNo"
          placeholder="请输入结算单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户ID" prop="customerId">
        <el-input
          v-model="queryParams.customerId"
          placeholder="请输入客户ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="customerName">
        <el-input
          v-model="queryParams.customerName"
          placeholder="请输入客户名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目ID" prop="projectId">
        <el-input
          v-model="queryParams.projectId"
          placeholder="请输入项目ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="queryParams.projectName"
          placeholder="请输入项目名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算单对应的发货单id。一个发货单有多个结算单" prop="salesDeliveryId">
        <el-input
          v-model="queryParams.salesDeliveryId"
          placeholder="请输入结算单对应的发货单id。一个发货单有多个结算单"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算时间" prop="settleDate">
        <el-date-picker clearable
          v-model="queryParams.settleDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择结算时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="结算重量" prop="settleWeight">
        <el-input
          v-model="queryParams.settleWeight"
          placeholder="请输入结算重量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算件数" prop="settleQuantity">
        <el-input
          v-model="queryParams.settleQuantity"
          placeholder="请输入结算件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算总金额" prop="settleAmount">
        <el-input
          v-model="queryParams.settleAmount"
          placeholder="请输入结算总金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="关联的结算单编号" prop="relatedSettleNo">
        <el-input
          v-model="queryParams.relatedSettleNo"
          placeholder="请输入关联的结算单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算发起人ID" prop="initiatorId">
        <el-input
          v-model="queryParams.initiatorId"
          placeholder="请输入结算发起人ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算发起人姓名" prop="initiatorName">
        <el-input
          v-model="queryParams.initiatorName"
          placeholder="请输入结算发起人姓名"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="业务员ID" prop="salesmanId">
        <el-input
          v-model="queryParams.salesmanId"
          placeholder="请输入业务员ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="业务员姓名" prop="salesmanName">
        <el-input
          v-model="queryParams.salesmanName"
          placeholder="请输入业务员姓名"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发票号码" prop="invoiceNo">
        <el-input
          v-model="queryParams.invoiceNo"
          placeholder="请输入发票号码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开票日期" prop="invoiceDate">
        <el-date-picker clearable
          v-model="queryParams.invoiceDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择开票日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="0 否，1 是" prop="isReversed">
        <el-input
          v-model="queryParams.isReversed"
          placeholder="请输入0 否，1 是"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="红冲结算单编号" prop="reversedSettlementNo">
        <el-input
          v-model="queryParams.reversedSettlementNo"
          placeholder="请输入红冲结算单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="红冲原因" prop="reverseReason">
        <el-input
          v-model="queryParams.reverseReason"
          placeholder="请输入红冲原因"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="红冲时间" prop="reverseTime">
        <el-date-picker clearable
          v-model="queryParams.reverseTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择红冲时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="蓝字结算单是否隐藏" prop="isBlueHidden">
        <el-input
          v-model="queryParams.isBlueHidden"
          placeholder="请输入蓝字结算单是否隐藏"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="红字结算单是否隐藏--发起红冲结算 0否 1 是" prop="isRedHidden">
        <el-input
          v-model="queryParams.isRedHidden"
          placeholder="请输入红字结算单是否隐藏--发起红冲结算 0否 1 是"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="创建人" prop="createdBy">
        <el-input
          v-model="queryParams.createdBy"
          placeholder="请输入创建人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="创建时间" prop="createdTime">
        <el-date-picker clearable
          v-model="queryParams.createdTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择创建时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="更新人" prop="updatedBy">
        <el-input
          v-model="queryParams.updatedBy"
          placeholder="请输入更新人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="更新时间" prop="updatedTime">
        <el-date-picker clearable
          v-model="queryParams.updatedTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择更新时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['bus:salesSettle:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['bus:salesSettle:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['bus:salesSettle:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesSettle:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesSettleList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="销售单id" align="center" prop="salesOrderId" />
      <el-table-column label="订单编号" align="center" prop="salesOrderNo" />
      <el-table-column label="结算单编号" align="center" prop="settlNo" />
      <el-table-column label="客户ID" align="center" prop="customerId" />
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="项目ID" align="center" prop="projectId" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="结算单对应的发货单id。一个发货单有多个结算单" align="center" prop="salesDeliveryId" />
      <el-table-column label="结算时间" align="center" prop="settleDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.settleDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="结算重量" align="center" prop="settleWeight" />
      <el-table-column label="结算件数" align="center" prop="settleQuantity" />
      <el-table-column label="结算总金额" align="center" prop="settleAmount" />
      <el-table-column label="类型：1-蓝字结算单 2-红字结算单" align="center" prop="settleType" />
      <el-table-column label="关联的结算单编号" align="center" prop="relatedSettleNo" />
      <el-table-column label="结算发起人ID" align="center" prop="initiatorId" />
      <el-table-column label="结算发起人姓名" align="center" prop="initiatorName" />
      <el-table-column label="业务员ID" align="center" prop="salesmanId" />
      <el-table-column label="业务员姓名" align="center" prop="salesmanName" />
      <el-table-column label="开票状态：1-未开票 2-已开票 3-已作废" align="center" prop="invoiceStatus" />
      <el-table-column label="发票号码" align="center" prop="invoiceNo" />
      <el-table-column label="开票日期" align="center" prop="invoiceDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.invoiceDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="结算状态：1-草稿 2-待审核 3-审核通过 4-审核拒绝 5-已完成" align="center" prop="settleStatus" />
      <el-table-column label="0 否，1 是" align="center" prop="isReversed" />
      <el-table-column label="红冲结算单编号" align="center" prop="reversedSettlementNo" />
      <el-table-column label="红冲原因" align="center" prop="reverseReason" />
      <el-table-column label="红冲时间" align="center" prop="reverseTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.reverseTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="蓝字结算单是否隐藏" align="center" prop="isBlueHidden" />
      <el-table-column label="红字结算单是否隐藏--发起红冲结算 0否 1 是" align="center" prop="isRedHidden" />
      <el-table-column label="创建人" align="center" prop="createdBy" />
      <el-table-column label="创建时间" align="center" prop="createdTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" align="center" prop="updatedBy" />
      <el-table-column label="更新时间" align="center" prop="updatedTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.updatedTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:salesSettle:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            style="color: #f56c6c;"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesSettle:remove']"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改销售结算单主对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="销售单id" prop="salesOrderId">
          <el-input v-model="form.salesOrderId" placeholder="请输入销售单id" />
        </el-form-item>
        <el-form-item label="订单编号" prop="salesOrderNo">
          <el-input v-model="form.salesOrderNo" placeholder="请输入订单编号" />
        </el-form-item>
        <el-form-item label="结算单编号" prop="settlNo">
          <el-input v-model="form.settlNo" placeholder="请输入结算单编号" />
        </el-form-item>
        <el-form-item label="客户ID" prop="customerId">
          <el-input v-model="form.customerId" placeholder="请输入客户ID" />
        </el-form-item>
        <el-form-item label="客户名称" prop="customerName">
          <el-input v-model="form.customerName" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="项目ID" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目ID" />
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="结算单对应的发货单id。一个发货单有多个结算单" prop="salesDeliveryId">
          <el-input v-model="form.salesDeliveryId" placeholder="请输入结算单对应的发货单id。一个发货单有多个结算单" />
        </el-form-item>
        <el-form-item label="结算时间" prop="settleDate">
          <el-date-picker clearable
            v-model="form.settleDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择结算时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="结算重量" prop="settleWeight">
          <el-input v-model="form.settleWeight" placeholder="请输入结算重量" />
        </el-form-item>
        <el-form-item label="结算件数" prop="settleQuantity">
          <el-input v-model="form.settleQuantity" placeholder="请输入结算件数" />
        </el-form-item>
        <el-form-item label="结算总金额" prop="settleAmount">
          <el-input v-model="form.settleAmount" placeholder="请输入结算总金额" />
        </el-form-item>
        <el-form-item label="关联的结算单编号" prop="relatedSettleNo">
          <el-input v-model="form.relatedSettleNo" placeholder="请输入关联的结算单编号" />
        </el-form-item>
        <el-form-item label="结算发起人ID" prop="initiatorId">
          <el-input v-model="form.initiatorId" placeholder="请输入结算发起人ID" />
        </el-form-item>
        <el-form-item label="结算发起人姓名" prop="initiatorName">
          <el-input v-model="form.initiatorName" placeholder="请输入结算发起人姓名" />
        </el-form-item>
        <el-form-item label="业务员ID" prop="salesmanId">
          <el-input v-model="form.salesmanId" placeholder="请输入业务员ID" />
        </el-form-item>
        <el-form-item label="业务员姓名" prop="salesmanName">
          <el-input v-model="form.salesmanName" placeholder="请输入业务员姓名" />
        </el-form-item>
        <el-form-item label="发票号码" prop="invoiceNo">
          <el-input v-model="form.invoiceNo" placeholder="请输入发票号码" />
        </el-form-item>
        <el-form-item label="开票日期" prop="invoiceDate">
          <el-date-picker clearable
            v-model="form.invoiceDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择开票日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="0 否，1 是" prop="isReversed">
          <el-input v-model="form.isReversed" placeholder="请输入0 否，1 是" />
        </el-form-item>
        <el-form-item label="红冲结算单编号" prop="reversedSettlementNo">
          <el-input v-model="form.reversedSettlementNo" placeholder="请输入红冲结算单编号" />
        </el-form-item>
        <el-form-item label="红冲原因" prop="reverseReason">
          <el-input v-model="form.reverseReason" placeholder="请输入红冲原因" />
        </el-form-item>
        <el-form-item label="红冲时间" prop="reverseTime">
          <el-date-picker clearable
            v-model="form.reverseTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择红冲时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="蓝字结算单是否隐藏" prop="isBlueHidden">
          <el-input v-model="form.isBlueHidden" placeholder="请输入蓝字结算单是否隐藏" />
        </el-form-item>
        <el-form-item label="红字结算单是否隐藏--发起红冲结算 0否 1 是" prop="isRedHidden">
          <el-input v-model="form.isRedHidden" placeholder="请输入红字结算单是否隐藏--发起红冲结算 0否 1 是" />
        </el-form-item>
        <el-form-item label="创建人" prop="createdBy">
          <el-input v-model="form.createdBy" placeholder="请输入创建人" />
        </el-form-item>
        <el-form-item label="创建时间" prop="createdTime">
          <el-date-picker clearable
            v-model="form.createdTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择创建时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="更新人" prop="updatedBy">
          <el-input v-model="form.updatedBy" placeholder="请输入更新人" />
        </el-form-item>
        <el-form-item label="更新时间" prop="updatedTime">
          <el-date-picker clearable
            v-model="form.updatedTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择更新时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="删除标记：0-正常 1-删除" prop="delFlag">
          <el-input v-model="form.delFlag" placeholder="请输入删除标记：0-正常 1-删除" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listSalesSettle, getSalesSettle, delSalesSettle, addSalesSettle, updateSalesSettle } from "@/api/bus/salesSettle";

export default {
  name: "SalesSettle",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 销售结算单主表格数据
      salesSettleList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        salesOrderId: null,
        salesOrderNo: null,
        settlNo: null,
        customerId: null,
        customerName: null,
        projectId: null,
        projectName: null,
        salesDeliveryId: null,
        settleDate: null,
        settleWeight: null,
        settleQuantity: null,
        settleAmount: null,
        settleType: null,
        relatedSettleNo: null,
        initiatorId: null,
        initiatorName: null,
        salesmanId: null,
        salesmanName: null,
        invoiceStatus: null,
        invoiceNo: null,
        invoiceDate: null,
        settleStatus: null,
        isReversed: null,
        reversedSettlementNo: null,
        reverseReason: null,
        reverseTime: null,
        isBlueHidden: null,
        isRedHidden: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        salesOrderId: [
          { required: true, message: "销售单id不能为空", trigger: "blur" }
        ],
        salesOrderNo: [
          { required: true, message: "订单编号不能为空", trigger: "blur" }
        ],
        settlNo: [
          { required: true, message: "结算单编号不能为空", trigger: "blur" }
        ],
        customerId: [
          { required: true, message: "客户ID不能为空", trigger: "blur" }
        ],
        customerName: [
          { required: true, message: "客户名称不能为空", trigger: "blur" }
        ],
        salesDeliveryId: [
          { required: true, message: "结算单对应的发货单id。一个发货单有多个结算单不能为空", trigger: "blur" }
        ],
        settleDate: [
          { required: true, message: "结算时间不能为空", trigger: "blur" }
        ],
        settleWeight: [
          { required: true, message: "结算重量不能为空", trigger: "blur" }
        ],
        settleAmount: [
          { required: true, message: "结算总金额不能为空", trigger: "blur" }
        ],
        settleType: [
          { required: true, message: "类型：1-蓝字结算单 2-红字结算单不能为空", trigger: "change" }
        ],
        initiatorId: [
          { required: true, message: "结算发起人ID不能为空", trigger: "blur" }
        ],
        initiatorName: [
          { required: true, message: "结算发起人姓名不能为空", trigger: "blur" }
        ],
        settleStatus: [
          { required: true, message: "结算状态：1-草稿 2-待审核 3-审核通过 4-审核拒绝 5-已完成不能为空", trigger: "change" }
        ],
        createdBy: [
          { required: true, message: "创建人不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询销售结算单主列表 */
    getList() {
      this.loading = true;
      listSalesSettle(this.queryParams).then(response => {
        this.salesSettleList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        salesOrderId: null,
        salesOrderNo: null,
        settlNo: null,
        customerId: null,
        customerName: null,
        projectId: null,
        projectName: null,
        salesDeliveryId: null,
        settleDate: null,
        settleWeight: null,
        settleQuantity: null,
        settleAmount: null,
        settleType: null,
        relatedSettleNo: null,
        initiatorId: null,
        initiatorName: null,
        salesmanId: null,
        salesmanName: null,
        invoiceStatus: null,
        invoiceNo: null,
        invoiceDate: null,
        settleStatus: null,
        isReversed: null,
        reversedSettlementNo: null,
        reverseReason: null,
        reverseTime: null,
        isBlueHidden: null,
        isRedHidden: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
        delFlag: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加销售结算单主";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesSettle(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改销售结算单主";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesSettle(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesSettle(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除销售结算单主编号为"' + ids + '"的数据项？').then(function() {
        return delSalesSettle(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesSettle/export', {
        ...this.queryParams
      }, `salesSettle_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
