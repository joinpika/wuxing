<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="客户id" prop="customerId">
        <el-input
          v-model="queryParams.customerId"
          placeholder="请输入客户id"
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
      <el-form-item label="材质id" prop="materialId">
        <el-input
          v-model="queryParams.materialId"
          placeholder="请输入材质id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="材质" prop="material">
        <el-input
          v-model="queryParams.material"
          placeholder="请输入材质"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收货地址" prop="deliveryAddress">
        <el-input
          v-model="queryParams.deliveryAddress"
          placeholder="请输入收货地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="参考区域+钢厂" prop="referenceRegionMill">
        <el-input
          v-model="queryParams.referenceRegionMill"
          placeholder="请输入参考区域+钢厂"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="每日400E网价" prop="daily400ePrice">
        <el-input
          v-model="queryParams.daily400ePrice"
          placeholder="请输入每日400E网价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售加价" prop="salesMarkupAmount">
        <el-input
          v-model="queryParams.salesMarkupAmount"
          placeholder="请输入销售加价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售发货运费" prop="salesShippingFee">
        <el-input
          v-model="queryParams.salesShippingFee"
          placeholder="请输入销售发货运费"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="仓库id" prop="warehouseId">
        <el-input
          v-model="queryParams.warehouseId"
          placeholder="请输入仓库id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="仓库" prop="warehouse">
        <el-input
          v-model="queryParams.warehouse"
          placeholder="请输入仓库"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售加价总和(网价+加价+运费)" prop="totalMarkup">
        <el-input
          v-model="queryParams.totalMarkup"
          placeholder="请输入销售加价总和(网价+加价+运费)"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="所属时间，2020-01-01" prop="ownDate">
        <el-date-picker clearable
          v-model="queryParams.ownDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择所属时间，2020-01-01">
        </el-date-picker>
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
          v-hasPermi="['bus:salesMarkup:add']"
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
          v-hasPermi="['bus:salesMarkup:edit']"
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
          v-hasPermi="['bus:salesMarkup:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesMarkup:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesMarkupList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="客户id" align="center" prop="customerId" />
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="材质id" align="center" prop="materialId" />
      <el-table-column label="材质" align="center" prop="material" />
      <el-table-column label="收货地址" align="center" prop="deliveryAddress" />
      <el-table-column label="参考区域+钢厂" align="center" prop="referenceRegionMill" />
      <el-table-column label="每日400E网价" align="center" prop="daily400ePrice" />
      <el-table-column label="销售加价" align="center" prop="salesMarkupAmount" />
      <el-table-column label="销售发货运费" align="center" prop="salesShippingFee" />
      <el-table-column label="仓库id" align="center" prop="warehouseId" />
      <el-table-column label="仓库" align="center" prop="warehouse" />
      <el-table-column label="销售加价总和(网价+加价+运费)" align="center" prop="totalMarkup" />
      <el-table-column label="所属时间，2020-01-01" align="center" prop="ownDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.ownDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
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
            v-hasPermi="['bus:salesMarkup:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesMarkup:remove']"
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

    <!-- 添加或修改销售加价对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="客户id" prop="customerId">
          <el-input v-model="form.customerId" placeholder="请输入客户id" />
        </el-form-item>
        <el-form-item label="客户名称" prop="customerName">
          <el-input v-model="form.customerName" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="材质id" prop="materialId">
          <el-input v-model="form.materialId" placeholder="请输入材质id" />
        </el-form-item>
        <el-form-item label="材质" prop="material">
          <el-input v-model="form.material" placeholder="请输入材质" />
        </el-form-item>
        <el-form-item label="收货地址" prop="deliveryAddress">
          <el-input v-model="form.deliveryAddress" placeholder="请输入收货地址" />
        </el-form-item>
        <el-form-item label="参考区域+钢厂" prop="referenceRegionMill">
          <el-input v-model="form.referenceRegionMill" placeholder="请输入参考区域+钢厂" />
        </el-form-item>
        <el-form-item label="每日400E网价" prop="daily400ePrice">
          <el-input v-model="form.daily400ePrice" placeholder="请输入每日400E网价" />
        </el-form-item>
        <el-form-item label="销售加价" prop="salesMarkupAmount">
          <el-input v-model="form.salesMarkupAmount" placeholder="请输入销售加价" />
        </el-form-item>
        <el-form-item label="销售发货运费" prop="salesShippingFee">
          <el-input v-model="form.salesShippingFee" placeholder="请输入销售发货运费" />
        </el-form-item>
        <el-form-item label="仓库id" prop="warehouseId">
          <el-input v-model="form.warehouseId" placeholder="请输入仓库id" />
        </el-form-item>
        <el-form-item label="仓库" prop="warehouse">
          <el-input v-model="form.warehouse" placeholder="请输入仓库" />
        </el-form-item>
        <el-form-item label="销售加价总和(网价+加价+运费)" prop="totalMarkup">
          <el-input v-model="form.totalMarkup" placeholder="请输入销售加价总和(网价+加价+运费)" />
        </el-form-item>
        <el-form-item label="所属时间，2020-01-01" prop="ownDate">
          <el-date-picker clearable
            v-model="form.ownDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择所属时间，2020-01-01">
          </el-date-picker>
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
import { listSalesMarkup, getSalesMarkup, delSalesMarkup, addSalesMarkup, updateSalesMarkup } from "@/api/bus/salesMarkup";

export default {
  name: "SalesMarkup",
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
      // 销售加价表格数据
      salesMarkupList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        customerId: null,
        customerName: null,
        materialId: null,
        material: null,
        deliveryAddress: null,
        referenceRegionMill: null,
        daily400ePrice: null,
        salesMarkupAmount: null,
        salesShippingFee: null,
        warehouseId: null,
        warehouse: null,
        totalMarkup: null,
        ownDate: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        customerId: [
          { required: true, message: "客户id不能为空", trigger: "blur" }
        ],
        customerName: [
          { required: true, message: "客户名称不能为空", trigger: "blur" }
        ],
        materialId: [
          { required: true, message: "材质id不能为空", trigger: "blur" }
        ],
        material: [
          { required: true, message: "材质不能为空", trigger: "blur" }
        ],
        deliveryAddress: [
          { required: true, message: "收货地址不能为空", trigger: "blur" }
        ],
        referenceRegionMill: [
          { required: true, message: "参考区域+钢厂不能为空", trigger: "blur" }
        ],
        daily400ePrice: [
          { required: true, message: "每日400E网价不能为空", trigger: "blur" }
        ],
        salesMarkupAmount: [
          { required: true, message: "销售加价不能为空", trigger: "blur" }
        ],
        salesShippingFee: [
          { required: true, message: "销售发货运费不能为空", trigger: "blur" }
        ],
        ownDate: [
          { required: true, message: "所属时间，2020-01-01不能为空", trigger: "blur" }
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
    /** 查询销售加价列表 */
    getList() {
      this.loading = true;
      listSalesMarkup(this.queryParams).then(response => {
        this.salesMarkupList = response.rows;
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
        customerId: null,
        customerName: null,
        materialId: null,
        material: null,
        deliveryAddress: null,
        referenceRegionMill: null,
        daily400ePrice: null,
        salesMarkupAmount: null,
        salesShippingFee: null,
        warehouseId: null,
        warehouse: null,
        totalMarkup: null,
        ownDate: null,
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
      this.title = "添加销售加价";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesMarkup(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改销售加价";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesMarkup(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesMarkup(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除销售加价编号为"' + ids + '"的数据项？').then(function() {
        return delSalesMarkup(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesMarkup/export', {
        ...this.queryParams
      }, `salesMarkup_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
