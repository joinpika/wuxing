<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="业务ID，用于标记一个订单反审核--修改订单" prop="businessId">
        <el-input
          v-model="queryParams.businessId"
          placeholder="请输入业务ID，用于标记一个订单反审核--修改订单"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="流水号" prop="orderSerialNo">
        <el-input
          v-model="queryParams.orderSerialNo"
          placeholder="请输入流水号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本方公司ID" prop="deptId">
        <el-input
          v-model="queryParams.deptId"
          placeholder="请输入本方公司ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="本方公司名称" prop="deptName">
        <el-input
          v-model="queryParams.deptName"
          placeholder="请输入本方公司名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目ID，项目包含业务员" prop="projectId">
        <el-input
          v-model="queryParams.projectId"
          placeholder="请输入项目ID，项目包含业务员"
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
      <el-form-item label="部门ID" prop="departmentId">
        <el-input
          v-model="queryParams.departmentId"
          placeholder="请输入部门ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="部门名称" prop="departmentName">
        <el-input
          v-model="queryParams.departmentName"
          placeholder="请输入部门名称"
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
      <el-form-item label="开单人ID" prop="orderCreatorId">
        <el-input
          v-model="queryParams.orderCreatorId"
          placeholder="请输入开单人ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开单人姓名" prop="orderCreatorName">
        <el-input
          v-model="queryParams.orderCreatorName"
          placeholder="请输入开单人姓名"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="开单日期" prop="orderDate">
        <el-date-picker clearable
          v-model="queryParams.orderDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择开单日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="运费结算线路" prop="freightSettlementRoute">
        <el-input
          v-model="queryParams.freightSettlementRoute"
          placeholder="请输入运费结算线路"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="是否框架合同" prop="isFrameworkContract">
        <el-input
          v-model="queryParams.isFrameworkContract"
          placeholder="请输入是否框架合同"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="合同ID" prop="contractId">
        <el-input
          v-model="queryParams.contractId"
          placeholder="请输入合同ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="是否需要开票，0否，1是" prop="needInvoice">
        <el-input
          v-model="queryParams.needInvoice"
          placeholder="请输入是否需要开票，0否，1是"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="担保人ID" prop="guarantorId">
        <el-input
          v-model="queryParams.guarantorId"
          placeholder="请输入担保人ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="担保人姓名" prop="guarantorName">
        <el-input
          v-model="queryParams.guarantorName"
          placeholder="请输入担保人姓名"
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
          v-hasPermi="['bus:salesOrder:add']"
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
          v-hasPermi="['bus:salesOrder:edit']"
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
          v-hasPermi="['bus:salesOrder:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesOrder:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesOrderList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="业务ID，用于标记一个订单反审核--修改订单" align="center" prop="businessId" />
      <el-table-column label="流水号" align="center" prop="orderSerialNo" />
      <el-table-column label="本方公司ID" align="center" prop="deptId" />
      <el-table-column label="本方公司名称" align="center" prop="deptName" />
      <el-table-column label="项目ID，项目包含业务员" align="center" prop="projectId" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="部门ID" align="center" prop="departmentId" />
      <el-table-column label="部门名称" align="center" prop="departmentName" />
      <el-table-column label="客户ID" align="center" prop="customerId" />
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="开单人ID" align="center" prop="orderCreatorId" />
      <el-table-column label="开单人姓名" align="center" prop="orderCreatorName" />
      <el-table-column label="开单日期" align="center" prop="orderDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.orderDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="运费结算线路" align="center" prop="freightSettlementRoute" />
      <el-table-column label="收货地址" align="center" prop="shippingAddress" />
      <el-table-column label="发货要求" align="center" prop="deliveryRequirements" />
      <el-table-column label="订单备注" align="center" prop="orderNotes" />
      <el-table-column label="是否框架合同" align="center" prop="isFrameworkContract" />
      <el-table-column label="合同ID" align="center" prop="contractId" />
      <el-table-column label="是否需要开票，0否，1是" align="center" prop="needInvoice" />
      <el-table-column label="担保人ID" align="center" prop="guarantorId" />
      <el-table-column label="担保人姓名" align="center" prop="guarantorName" />
      <el-table-column label="担保状态：0-未担保 1-已担保 2-已签章" align="center" prop="guaranteeStatus" />
      <el-table-column label="订单状态：1-草稿 2-待审核 3-审核通过 4-审核拒绝 5-发货中 6-已发货 7-已完成" align="center" prop="orderStatus" />
      <el-table-column label="审核状态：0-未提交 1-审核中 2-审核通过 3-审核拒绝" align="center" prop="auditStatus" />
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
            v-hasPermi="['bus:salesOrder:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            style="color: #f56c6c;"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesOrder:remove']"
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

    <!-- 添加或修改销售订单主对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="业务ID，用于标记一个订单反审核--修改订单" prop="businessId">
          <el-input v-model="form.businessId" placeholder="请输入业务ID，用于标记一个订单反审核--修改订单" />
        </el-form-item>
        <el-form-item label="流水号" prop="orderSerialNo">
          <el-input v-model="form.orderSerialNo" placeholder="请输入流水号" />
        </el-form-item>
        <el-form-item label="本方公司ID" prop="deptId">
          <el-input v-model="form.deptId" placeholder="请输入本方公司ID" />
        </el-form-item>
        <el-form-item label="本方公司名称" prop="deptName">
          <el-input v-model="form.deptName" placeholder="请输入本方公司名称" />
        </el-form-item>
        <el-form-item label="项目ID，项目包含业务员" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目ID，项目包含业务员" />
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="部门ID" prop="departmentId">
          <el-input v-model="form.departmentId" placeholder="请输入部门ID" />
        </el-form-item>
        <el-form-item label="部门名称" prop="departmentName">
          <el-input v-model="form.departmentName" placeholder="请输入部门名称" />
        </el-form-item>
        <el-form-item label="客户ID" prop="customerId">
          <el-input v-model="form.customerId" placeholder="请输入客户ID" />
        </el-form-item>
        <el-form-item label="客户名称" prop="customerName">
          <el-input v-model="form.customerName" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="开单人ID" prop="orderCreatorId">
          <el-input v-model="form.orderCreatorId" placeholder="请输入开单人ID" />
        </el-form-item>
        <el-form-item label="开单人姓名" prop="orderCreatorName">
          <el-input v-model="form.orderCreatorName" placeholder="请输入开单人姓名" />
        </el-form-item>
        <el-form-item label="开单日期" prop="orderDate">
          <el-date-picker clearable
            v-model="form.orderDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择开单日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="运费结算线路" prop="freightSettlementRoute">
          <el-input v-model="form.freightSettlementRoute" placeholder="请输入运费结算线路" />
        </el-form-item>
        <el-form-item label="收货地址" prop="shippingAddress">
          <el-input v-model="form.shippingAddress" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="发货要求" prop="deliveryRequirements">
          <el-input v-model="form.deliveryRequirements" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="订单备注" prop="orderNotes">
          <el-input v-model="form.orderNotes" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="是否框架合同" prop="isFrameworkContract">
          <el-input v-model="form.isFrameworkContract" placeholder="请输入是否框架合同" />
        </el-form-item>
        <el-form-item label="合同ID" prop="contractId">
          <el-input v-model="form.contractId" placeholder="请输入合同ID" />
        </el-form-item>
        <el-form-item label="是否需要开票，0否，1是" prop="needInvoice">
          <el-input v-model="form.needInvoice" placeholder="请输入是否需要开票，0否，1是" />
        </el-form-item>
        <el-form-item label="担保人ID" prop="guarantorId">
          <el-input v-model="form.guarantorId" placeholder="请输入担保人ID" />
        </el-form-item>
        <el-form-item label="担保人姓名" prop="guarantorName">
          <el-input v-model="form.guarantorName" placeholder="请输入担保人姓名" />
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
import { listSalesOrder, getSalesOrder, delSalesOrder, addSalesOrder, updateSalesOrder } from "@/api/bus/salesOrder";

export default {
  name: "SalesOrder",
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
      // 销售订单主表格数据
      salesOrderList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        businessId: null,
        orderSerialNo: null,
        deptId: null,
        deptName: null,
        projectId: null,
        projectName: null,
        departmentId: null,
        departmentName: null,
        customerId: null,
        customerName: null,
        orderCreatorId: null,
        orderCreatorName: null,
        orderDate: null,
        freightSettlementRoute: null,
        shippingAddress: null,
        deliveryRequirements: null,
        orderNotes: null,
        isFrameworkContract: null,
        contractId: null,
        needInvoice: null,
        guarantorId: null,
        guarantorName: null,
        guaranteeStatus: null,
        orderStatus: null,
        auditStatus: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        orderSerialNo: [
          { required: true, message: "流水号不能为空", trigger: "blur" }
        ],
        deptId: [
          { required: true, message: "本方公司ID不能为空", trigger: "blur" }
        ],
        deptName: [
          { required: true, message: "本方公司名称不能为空", trigger: "blur" }
        ],
        customerId: [
          { required: true, message: "客户ID不能为空", trigger: "blur" }
        ],
        customerName: [
          { required: true, message: "客户名称不能为空", trigger: "blur" }
        ],
        orderCreatorId: [
          { required: true, message: "开单人ID不能为空", trigger: "blur" }
        ],
        orderCreatorName: [
          { required: true, message: "开单人姓名不能为空", trigger: "blur" }
        ],
        orderDate: [
          { required: true, message: "开单日期不能为空", trigger: "blur" }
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
    /** 查询销售订单主列表 */
    getList() {
      this.loading = true;
      listSalesOrder(this.queryParams).then(response => {
        this.salesOrderList = response.rows;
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
        businessId: null,
        orderSerialNo: null,
        deptId: null,
        deptName: null,
        projectId: null,
        projectName: null,
        departmentId: null,
        departmentName: null,
        customerId: null,
        customerName: null,
        orderCreatorId: null,
        orderCreatorName: null,
        orderDate: null,
        freightSettlementRoute: null,
        shippingAddress: null,
        deliveryRequirements: null,
        orderNotes: null,
        isFrameworkContract: null,
        contractId: null,
        needInvoice: null,
        guarantorId: null,
        guarantorName: null,
        guaranteeStatus: null,
        orderStatus: null,
        auditStatus: null,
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
      this.title = "添加销售订单主";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesOrder(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改销售订单主";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesOrder(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesOrder(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除销售订单主编号为"' + ids + '"的数据项？').then(function() {
        return delSalesOrder(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesOrder/export', {
        ...this.queryParams
      }, `salesOrder_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
