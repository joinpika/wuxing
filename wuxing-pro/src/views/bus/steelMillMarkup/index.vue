<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="供应商" prop="steelMillId">
        <el-input
          v-model="queryParams.steelMillId"
          placeholder="请输入供应商"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品id" prop="productId">
        <el-input
          v-model="queryParams.productId"
          placeholder="请输入产品id"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="区域+钢厂" prop="referenceRegionMill">
        <el-input
          v-model="queryParams.referenceRegionMill"
          placeholder="请输入区域+钢厂"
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
      <el-form-item label="下浮" prop="discountRate">
        <el-input
          v-model="queryParams.discountRate"
          placeholder="请输入下浮"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="采购加价" prop="purchaseMarkupAmount">
        <el-input
          v-model="queryParams.purchaseMarkupAmount"
          placeholder="请输入采购加价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="极差" prop="priceGap">
        <el-input
          v-model="queryParams.priceGap"
          placeholder="请输入极差"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="运补" prop="shippingSubsidy">
        <el-input
          v-model="queryParams.shippingSubsidy"
          placeholder="请输入运补"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="旬补差" prop="tenDaySubsidy">
        <el-input
          v-model="queryParams.tenDaySubsidy"
          placeholder="请输入旬补差"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="月返" prop="monthlyRebate">
        <el-input
          v-model="queryParams.monthlyRebate"
          placeholder="请输入月返"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="季度返" prop="quarterlyRebate">
        <el-input
          v-model="queryParams.quarterlyRebate"
          placeholder="请输入季度返"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="年返" prop="yearlyRebate">
        <el-input
          v-model="queryParams.yearlyRebate"
          placeholder="请输入年返"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="其他" prop="otherAllowance1">
        <el-input
          v-model="queryParams.otherAllowance1"
          placeholder="请输入其他"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="其他1" prop="otherAllowance2">
        <el-input
          v-model="queryParams.otherAllowance2"
          placeholder="请输入其他1"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="采购参考价" prop="totalMarkup">
        <el-input
          v-model="queryParams.totalMarkup"
          placeholder="请输入采购参考价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="生效日期-2020-01-01" prop="ownDate">
        <el-date-picker clearable
          v-model="queryParams.ownDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择生效日期-2020-01-01">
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
          v-hasPermi="['bus:steelMillMarkup:add']"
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
          v-hasPermi="['bus:steelMillMarkup:edit']"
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
          v-hasPermi="['bus:steelMillMarkup:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:steelMillMarkup:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="steelMillMarkupList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="供应商" align="center" prop="steelMillId" />
      <el-table-column label="产品id" align="center" prop="productId" />
      <el-table-column label="区域+钢厂" align="center" prop="referenceRegionMill" />
      <el-table-column label="每日400E网价" align="center" prop="daily400ePrice" />
      <el-table-column label="下浮" align="center" prop="discountRate" />
      <el-table-column label="采购加价" align="center" prop="purchaseMarkupAmount" />
      <el-table-column label="极差" align="center" prop="priceGap" />
      <el-table-column label="运补" align="center" prop="shippingSubsidy" />
      <el-table-column label="旬补差" align="center" prop="tenDaySubsidy" />
      <el-table-column label="月返" align="center" prop="monthlyRebate" />
      <el-table-column label="季度返" align="center" prop="quarterlyRebate" />
      <el-table-column label="年返" align="center" prop="yearlyRebate" />
      <el-table-column label="其他" align="center" prop="otherAllowance1" />
      <el-table-column label="其他1" align="center" prop="otherAllowance2" />
      <el-table-column label="采购参考价" align="center" prop="totalMarkup" />
      <el-table-column label="生效日期-2020-01-01" align="center" prop="ownDate" width="180">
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
            v-hasPermi="['bus:steelMillMarkup:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            style="color: #f56c6c;"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:steelMillMarkup:remove']"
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

    <!-- 添加或修改采购加价对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="供应商" prop="steelMillId">
          <el-input v-model="form.steelMillId" placeholder="请输入供应商" />
        </el-form-item>
        <el-form-item label="产品id" prop="productId">
          <el-input v-model="form.productId" placeholder="请输入产品id" />
        </el-form-item>
        <el-form-item label="区域+钢厂" prop="referenceRegionMill">
          <el-input v-model="form.referenceRegionMill" placeholder="请输入区域+钢厂" />
        </el-form-item>
        <el-form-item label="每日400E网价" prop="daily400ePrice">
          <el-input v-model="form.daily400ePrice" placeholder="请输入每日400E网价" />
        </el-form-item>
        <el-form-item label="下浮" prop="discountRate">
          <el-input v-model="form.discountRate" placeholder="请输入下浮" />
        </el-form-item>
        <el-form-item label="采购加价" prop="purchaseMarkupAmount">
          <el-input v-model="form.purchaseMarkupAmount" placeholder="请输入采购加价" />
        </el-form-item>
        <el-form-item label="极差" prop="priceGap">
          <el-input v-model="form.priceGap" placeholder="请输入极差" />
        </el-form-item>
        <el-form-item label="运补" prop="shippingSubsidy">
          <el-input v-model="form.shippingSubsidy" placeholder="请输入运补" />
        </el-form-item>
        <el-form-item label="旬补差" prop="tenDaySubsidy">
          <el-input v-model="form.tenDaySubsidy" placeholder="请输入旬补差" />
        </el-form-item>
        <el-form-item label="月返" prop="monthlyRebate">
          <el-input v-model="form.monthlyRebate" placeholder="请输入月返" />
        </el-form-item>
        <el-form-item label="季度返" prop="quarterlyRebate">
          <el-input v-model="form.quarterlyRebate" placeholder="请输入季度返" />
        </el-form-item>
        <el-form-item label="年返" prop="yearlyRebate">
          <el-input v-model="form.yearlyRebate" placeholder="请输入年返" />
        </el-form-item>
        <el-form-item label="其他" prop="otherAllowance1">
          <el-input v-model="form.otherAllowance1" placeholder="请输入其他" />
        </el-form-item>
        <el-form-item label="其他1" prop="otherAllowance2">
          <el-input v-model="form.otherAllowance2" placeholder="请输入其他1" />
        </el-form-item>
        <el-form-item label="采购参考价" prop="totalMarkup">
          <el-input v-model="form.totalMarkup" placeholder="请输入采购参考价" />
        </el-form-item>
        <el-form-item label="生效日期-2020-01-01" prop="ownDate">
          <el-date-picker clearable
            v-model="form.ownDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择生效日期-2020-01-01">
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
import { listSteelMillMarkup, getSteelMillMarkup, delSteelMillMarkup, addSteelMillMarkup, updateSteelMillMarkup } from "@/api/bus/steelMillMarkup";

export default {
  name: "SteelMillMarkup",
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
      // 采购加价表格数据
      steelMillMarkupList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        steelMillId: null,
        productId: null,
        referenceRegionMill: null,
        daily400ePrice: null,
        discountRate: null,
        purchaseMarkupAmount: null,
        priceGap: null,
        shippingSubsidy: null,
        tenDaySubsidy: null,
        monthlyRebate: null,
        quarterlyRebate: null,
        yearlyRebate: null,
        otherAllowance1: null,
        otherAllowance2: null,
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
        steelMillId: [
          { required: true, message: "供应商不能为空", trigger: "blur" }
        ],
        productId: [
          { required: true, message: "产品id不能为空", trigger: "blur" }
        ],
        ownDate: [
          { required: true, message: "生效日期-2020-01-01不能为空", trigger: "blur" }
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
    /** 查询采购加价列表 */
    getList() {
      this.loading = true;
      listSteelMillMarkup(this.queryParams).then(response => {
        this.steelMillMarkupList = response.rows;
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
        steelMillId: null,
        productId: null,
        referenceRegionMill: null,
        daily400ePrice: null,
        discountRate: null,
        purchaseMarkupAmount: null,
        priceGap: null,
        shippingSubsidy: null,
        tenDaySubsidy: null,
        monthlyRebate: null,
        quarterlyRebate: null,
        yearlyRebate: null,
        otherAllowance1: null,
        otherAllowance2: null,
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
      this.title = "添加采购加价";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSteelMillMarkup(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改采购加价";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSteelMillMarkup(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSteelMillMarkup(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除采购加价编号为"' + ids + '"的数据项？').then(function() {
        return delSteelMillMarkup(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/steelMillMarkup/export', {
        ...this.queryParams
      }, `steelMillMarkup_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
