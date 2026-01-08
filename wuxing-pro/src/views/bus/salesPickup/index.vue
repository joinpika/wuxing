<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="提货单号" prop="pickupOrderNo">
        <el-input
          v-model="queryParams.pickupOrderNo"
          placeholder="请输入提货单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发货单id" prop="deliveryId">
        <el-input
          v-model="queryParams.deliveryId"
          placeholder="请输入发货单id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="发货单号" prop="deliveryNo">
        <el-input
          v-model="queryParams.deliveryNo"
          placeholder="请输入发货单号"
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
      <el-form-item label="提货时间" prop="pickupDate">
        <el-date-picker clearable
          v-model="queryParams.pickupDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择提货时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="预计到货时间" prop="estimatedArrivalDate">
        <el-date-picker clearable
          v-model="queryParams.estimatedArrivalDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择预计到货时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="收货联系人" prop="receiverContact">
        <el-input
          v-model="queryParams.receiverContact"
          placeholder="请输入收货联系人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收货联系电话" prop="receiverPhone">
        <el-input
          v-model="queryParams.receiverPhone"
          placeholder="请输入收货联系电话"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="提货单位ID" prop="pickupCompanyId">
        <el-input
          v-model="queryParams.pickupCompanyId"
          placeholder="请输入提货单位ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="提货单位名称" prop="pickupCompanyName">
        <el-input
          v-model="queryParams.pickupCompanyName"
          placeholder="请输入提货单位名称"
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
          v-hasPermi="['bus:salesPickup:add']"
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
          v-hasPermi="['bus:salesPickup:edit']"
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
          v-hasPermi="['bus:salesPickup:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesPickup:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesPickupList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="提货单号" align="center" prop="pickupOrderNo" />
      <el-table-column label="发货单id" align="center" prop="deliveryId" />
      <el-table-column label="发货单号" align="center" prop="deliveryNo" />
      <el-table-column label="客户ID" align="center" prop="customerId" />
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="提货时间" align="center" prop="pickupDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.pickupDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="预计到货时间" align="center" prop="estimatedArrivalDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.estimatedArrivalDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="收货联系人" align="center" prop="receiverContact" />
      <el-table-column label="收货联系电话" align="center" prop="receiverPhone" />
      <el-table-column label="收货地址" align="center" prop="receiverAddress" />
      <el-table-column label="提货单位ID" align="center" prop="pickupCompanyId" />
      <el-table-column label="提货单位名称" align="center" prop="pickupCompanyName" />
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
            v-hasPermi="['bus:salesPickup:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            style="color: #f56c6c;"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesPickup:remove']"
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

    <!-- 添加或修改提货单主对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="提货单号" prop="pickupOrderNo">
          <el-input v-model="form.pickupOrderNo" placeholder="请输入提货单号" />
        </el-form-item>
        <el-form-item label="发货单id" prop="deliveryId">
          <el-input v-model="form.deliveryId" placeholder="请输入发货单id" />
        </el-form-item>
        <el-form-item label="发货单号" prop="deliveryNo">
          <el-input v-model="form.deliveryNo" placeholder="请输入发货单号" />
        </el-form-item>
        <el-form-item label="客户ID" prop="customerId">
          <el-input v-model="form.customerId" placeholder="请输入客户ID" />
        </el-form-item>
        <el-form-item label="客户名称" prop="customerName">
          <el-input v-model="form.customerName" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="提货时间" prop="pickupDate">
          <el-date-picker clearable
            v-model="form.pickupDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择提货时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="预计到货时间" prop="estimatedArrivalDate">
          <el-date-picker clearable
            v-model="form.estimatedArrivalDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择预计到货时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="收货联系人" prop="receiverContact">
          <el-input v-model="form.receiverContact" placeholder="请输入收货联系人" />
        </el-form-item>
        <el-form-item label="收货联系电话" prop="receiverPhone">
          <el-input v-model="form.receiverPhone" placeholder="请输入收货联系电话" />
        </el-form-item>
        <el-form-item label="收货地址" prop="receiverAddress">
          <el-input v-model="form.receiverAddress" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="提货单位ID" prop="pickupCompanyId">
          <el-input v-model="form.pickupCompanyId" placeholder="请输入提货单位ID" />
        </el-form-item>
        <el-form-item label="提货单位名称" prop="pickupCompanyName">
          <el-input v-model="form.pickupCompanyName" placeholder="请输入提货单位名称" />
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
import { listSalesPickup, getSalesPickup, delSalesPickup, addSalesPickup, updateSalesPickup } from "@/api/bus/salesPickup";

export default {
  name: "SalesPickup",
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
      // 提货单主表格数据
      salesPickupList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        pickupOrderNo: null,
        deliveryId: null,
        deliveryNo: null,
        customerId: null,
        customerName: null,
        pickupDate: null,
        estimatedArrivalDate: null,
        receiverContact: null,
        receiverPhone: null,
        receiverAddress: null,
        pickupCompanyId: null,
        pickupCompanyName: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        pickupOrderNo: [
          { required: true, message: "提货单号不能为空", trigger: "blur" }
        ],
        deliveryId: [
          { required: true, message: "发货单id不能为空", trigger: "blur" }
        ],
        deliveryNo: [
          { required: true, message: "发货单号不能为空", trigger: "blur" }
        ],
        customerId: [
          { required: true, message: "客户ID不能为空", trigger: "blur" }
        ],
        customerName: [
          { required: true, message: "客户名称不能为空", trigger: "blur" }
        ],
        pickupDate: [
          { required: true, message: "提货时间不能为空", trigger: "blur" }
        ],
        receiverAddress: [
          { required: true, message: "收货地址不能为空", trigger: "blur" }
        ],
        pickupCompanyName: [
          { required: true, message: "提货单位名称不能为空", trigger: "blur" }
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
    /** 查询提货单主列表 */
    getList() {
      this.loading = true;
      listSalesPickup(this.queryParams).then(response => {
        this.salesPickupList = response.rows;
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
        pickupOrderNo: null,
        deliveryId: null,
        deliveryNo: null,
        customerId: null,
        customerName: null,
        pickupDate: null,
        estimatedArrivalDate: null,
        receiverContact: null,
        receiverPhone: null,
        receiverAddress: null,
        pickupCompanyId: null,
        pickupCompanyName: null,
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
      this.title = "添加提货单主";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesPickup(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改提货单主";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesPickup(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesPickup(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除提货单主编号为"' + ids + '"的数据项？').then(function() {
        return delSalesPickup(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesPickup/export', {
        ...this.queryParams
      }, `salesPickup_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
