<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="物流公司" prop="logisticsCompanyId">
        <el-input
          v-model="queryParams.logisticsCompanyId"
          placeholder="请输入物流公司"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="物流公司" prop="logisticsCompany">
        <el-input
          v-model="queryParams.logisticsCompany"
          placeholder="请输入物流公司"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="钢厂" prop="steelMillId">
        <el-input
          v-model="queryParams.steelMillId"
          placeholder="请输入钢厂"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="仓库" prop="warehouseId">
        <el-input
          v-model="queryParams.warehouseId"
          placeholder="请输入仓库"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="目的地省份" prop="destinationProvince">
        <el-input
          v-model="queryParams.destinationProvince"
          placeholder="请输入目的地省份"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="目的地城市" prop="destinationCity">
        <el-input
          v-model="queryParams.destinationCity"
          placeholder="请输入目的地城市"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="目的地区县" prop="destinationDistrict">
        <el-input
          v-model="queryParams.destinationDistrict"
          placeholder="请输入目的地区县"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="完整目的地地址" prop="destinationFullAddress">
        <el-input
          v-model="queryParams.destinationFullAddress"
          placeholder="请输入完整目的地地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结算运费单价" prop="freightUnitPrice">
        <el-input
          v-model="queryParams.freightUnitPrice"
          placeholder="请输入结算运费单价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="单位：吨" prop="unit">
        <el-input
          v-model="queryParams.unit"
          placeholder="请输入单位：吨"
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
          v-hasPermi="['bus:logisticsFreightRule:add']"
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
          v-hasPermi="['bus:logisticsFreightRule:edit']"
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
          v-hasPermi="['bus:logisticsFreightRule:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:logisticsFreightRule:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="logisticsFreightRuleList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="物流公司" align="center" prop="logisticsCompanyId" />
      <el-table-column label="物流公司" align="center" prop="logisticsCompany" />
      <el-table-column label="钢厂" align="center" prop="steelMillId" />
      <el-table-column label="仓库" align="center" prop="warehouseId" />
      <el-table-column label="目的地省份" align="center" prop="destinationProvince" />
      <el-table-column label="目的地城市" align="center" prop="destinationCity" />
      <el-table-column label="目的地区县" align="center" prop="destinationDistrict" />
      <el-table-column label="完整目的地地址" align="center" prop="destinationFullAddress" />
      <el-table-column label="结算运费单价" align="center" prop="freightUnitPrice" />
      <el-table-column label="单位：吨" align="center" prop="unit" />
      <el-table-column label="备注" align="center" prop="remarks" />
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
            v-hasPermi="['bus:logisticsFreightRule:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:logisticsFreightRule:remove']"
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

    <!-- 添加或修改物流运费规则对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="物流公司" prop="logisticsCompanyId">
          <el-input v-model="form.logisticsCompanyId" placeholder="请输入物流公司" />
        </el-form-item>
        <el-form-item label="物流公司" prop="logisticsCompany">
          <el-input v-model="form.logisticsCompany" placeholder="请输入物流公司" />
        </el-form-item>
        <el-form-item label="钢厂" prop="steelMillId">
          <el-input v-model="form.steelMillId" placeholder="请输入钢厂" />
        </el-form-item>
        <el-form-item label="仓库" prop="warehouseId">
          <el-input v-model="form.warehouseId" placeholder="请输入仓库" />
        </el-form-item>
        <el-form-item label="目的地省份" prop="destinationProvince">
          <el-input v-model="form.destinationProvince" placeholder="请输入目的地省份" />
        </el-form-item>
        <el-form-item label="目的地城市" prop="destinationCity">
          <el-input v-model="form.destinationCity" placeholder="请输入目的地城市" />
        </el-form-item>
        <el-form-item label="目的地区县" prop="destinationDistrict">
          <el-input v-model="form.destinationDistrict" placeholder="请输入目的地区县" />
        </el-form-item>
        <el-form-item label="完整目的地地址" prop="destinationFullAddress">
          <el-input v-model="form.destinationFullAddress" placeholder="请输入完整目的地地址" />
        </el-form-item>
        <el-form-item label="结算运费单价" prop="freightUnitPrice">
          <el-input v-model="form.freightUnitPrice" placeholder="请输入结算运费单价" />
        </el-form-item>
        <el-form-item label="单位：吨" prop="unit">
          <el-input v-model="form.unit" placeholder="请输入单位：吨" />
        </el-form-item>
        <el-form-item label="备注" prop="remarks">
          <el-input v-model="form.remarks" type="textarea" placeholder="请输入内容" />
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
import { listLogisticsFreightRule, getLogisticsFreightRule, delLogisticsFreightRule, addLogisticsFreightRule, updateLogisticsFreightRule } from "@/api/bus/logisticsFreightRule";

export default {
  name: "LogisticsFreightRule",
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
      // 物流运费规则表格数据
      logisticsFreightRuleList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        logisticsCompanyId: null,
        logisticsCompany: null,
        steelMillId: null,
        warehouseId: null,
        destinationProvince: null,
        destinationCity: null,
        destinationDistrict: null,
        destinationFullAddress: null,
        freightUnitPrice: null,
        unit: null,
        remarks: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        logisticsCompanyId: [
          { required: true, message: "物流公司不能为空", trigger: "blur" }
        ],
        logisticsCompany: [
          { required: true, message: "物流公司不能为空", trigger: "blur" }
        ],
        steelMillId: [
          { required: true, message: "钢厂不能为空", trigger: "blur" }
        ],
        warehouseId: [
          { required: true, message: "仓库不能为空", trigger: "blur" }
        ],
        destinationProvince: [
          { required: true, message: "目的地省份不能为空", trigger: "blur" }
        ],
        destinationCity: [
          { required: true, message: "目的地城市不能为空", trigger: "blur" }
        ],
        destinationFullAddress: [
          { required: true, message: "完整目的地地址不能为空", trigger: "blur" }
        ],
        freightUnitPrice: [
          { required: true, message: "结算运费单价不能为空", trigger: "blur" }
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
    /** 查询物流运费规则列表 */
    getList() {
      this.loading = true;
      listLogisticsFreightRule(this.queryParams).then(response => {
        this.logisticsFreightRuleList = response.rows;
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
        logisticsCompanyId: null,
        logisticsCompany: null,
        steelMillId: null,
        warehouseId: null,
        destinationProvince: null,
        destinationCity: null,
        destinationDistrict: null,
        destinationFullAddress: null,
        freightUnitPrice: null,
        unit: null,
        remarks: null,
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
      this.title = "添加物流运费规则";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getLogisticsFreightRule(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改物流运费规则";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateLogisticsFreightRule(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addLogisticsFreightRule(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除物流运费规则编号为"' + ids + '"的数据项？').then(function() {
        return delLogisticsFreightRule(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/logisticsFreightRule/export', {
        ...this.queryParams
      }, `logisticsFreightRule_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
