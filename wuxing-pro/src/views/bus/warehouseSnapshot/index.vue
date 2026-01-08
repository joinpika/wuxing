<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="${comment}" prop="productId">
        <el-input
          v-model="queryParams.productId"
          placeholder="请输入${comment}"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="${comment}" prop="warehouseId">
        <el-input
          v-model="queryParams.warehouseId"
          placeholder="请输入${comment}"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="库存可用件数" prop="quantityAfter">
        <el-input
          v-model="queryParams.quantityAfter"
          placeholder="请输入库存可用件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="库存可用重量" prop="weightAfter">
        <el-input
          v-model="queryParams.weightAfter"
          placeholder="请输入库存可用重量"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="单价，加权平均" prop="unitPriceAfter">
        <el-input
          v-model="queryParams.unitPriceAfter"
          placeholder="请输入单价，加权平均"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="版本号" prop="version">
        <el-input
          v-model="queryParams.version"
          placeholder="请输入版本号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="${comment}" prop="createdTime">
        <el-date-picker clearable
          v-model="queryParams.createdTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择${comment}">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="${comment}" prop="updatedTime">
        <el-date-picker clearable
          v-model="queryParams.updatedTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择${comment}">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="${comment}" prop="createdBy">
        <el-input
          v-model="queryParams.createdBy"
          placeholder="请输入${comment}"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="${comment}" prop="updatedBy">
        <el-input
          v-model="queryParams.updatedBy"
          placeholder="请输入${comment}"
          clearable
          @keyup.enter.native="handleQuery"
        />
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
          v-hasPermi="['bus:warehouseSnapshot:add']"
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
          v-hasPermi="['bus:warehouseSnapshot:edit']"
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
          v-hasPermi="['bus:warehouseSnapshot:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:warehouseSnapshot:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="warehouseSnapshotList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="${comment}" align="center" prop="id" />
      <el-table-column label="${comment}" align="center" prop="productId" />
      <el-table-column label="${comment}" align="center" prop="warehouseId" />
      <el-table-column label="库存可用件数" align="center" prop="quantityAfter" />
      <el-table-column label="库存可用重量" align="center" prop="weightAfter" />
      <el-table-column label="单价，加权平均" align="center" prop="unitPriceAfter" />
      <el-table-column label="版本号" align="center" prop="version" />
      <el-table-column label="${comment}" align="center" prop="createdTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="${comment}" align="center" prop="updatedTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.updatedTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="${comment}" align="center" prop="createdBy" />
      <el-table-column label="${comment}" align="center" prop="updatedBy" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:warehouseSnapshot:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            style="color: #f56c6c;"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:warehouseSnapshot:remove']"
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

    <!-- 添加或修改库存快照--记录每次出入库后，当前库存对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="${comment}" prop="productId">
          <el-input v-model="form.productId" placeholder="请输入${comment}" />
        </el-form-item>
        <el-form-item label="${comment}" prop="warehouseId">
          <el-input v-model="form.warehouseId" placeholder="请输入${comment}" />
        </el-form-item>
        <el-form-item label="库存可用件数" prop="quantityAfter">
          <el-input v-model="form.quantityAfter" placeholder="请输入库存可用件数" />
        </el-form-item>
        <el-form-item label="库存可用重量" prop="weightAfter">
          <el-input v-model="form.weightAfter" placeholder="请输入库存可用重量" />
        </el-form-item>
        <el-form-item label="单价，加权平均" prop="unitPriceAfter">
          <el-input v-model="form.unitPriceAfter" placeholder="请输入单价，加权平均" />
        </el-form-item>
        <el-form-item label="版本号" prop="version">
          <el-input v-model="form.version" placeholder="请输入版本号" />
        </el-form-item>
        <el-form-item label="${comment}" prop="createdTime">
          <el-date-picker clearable
            v-model="form.createdTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择${comment}">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="${comment}" prop="updatedTime">
          <el-date-picker clearable
            v-model="form.updatedTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择${comment}">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="${comment}" prop="createdBy">
          <el-input v-model="form.createdBy" placeholder="请输入${comment}" />
        </el-form-item>
        <el-form-item label="${comment}" prop="updatedBy">
          <el-input v-model="form.updatedBy" placeholder="请输入${comment}" />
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
import { listWarehouseSnapshot, getWarehouseSnapshot, delWarehouseSnapshot, addWarehouseSnapshot, updateWarehouseSnapshot } from "@/api/bus/warehouseSnapshot";

export default {
  name: "WarehouseSnapshot",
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
      // 库存快照--记录每次出入库后，当前库存表格数据
      warehouseSnapshotList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        productId: null,
        warehouseId: null,
        quantityAfter: null,
        weightAfter: null,
        unitPriceAfter: null,
        version: null,
        createdTime: null,
        updatedTime: null,
        createdBy: null,
        updatedBy: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        productId: [
          { required: true, message: "$comment不能为空", trigger: "blur" }
        ],
        warehouseId: [
          { required: true, message: "$comment不能为空", trigger: "blur" }
        ],
        quantityAfter: [
          { required: true, message: "库存可用件数不能为空", trigger: "blur" }
        ],
        weightAfter: [
          { required: true, message: "库存可用重量不能为空", trigger: "blur" }
        ],
        unitPriceAfter: [
          { required: true, message: "单价，加权平均不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询库存快照--记录每次出入库后，当前库存列表 */
    getList() {
      this.loading = true;
      listWarehouseSnapshot(this.queryParams).then(response => {
        this.warehouseSnapshotList = response.rows;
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
        productId: null,
        warehouseId: null,
        quantityAfter: null,
        weightAfter: null,
        unitPriceAfter: null,
        version: null,
        createdTime: null,
        updatedTime: null,
        createdBy: null,
        updatedBy: null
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
      this.title = "添加库存快照--记录每次出入库后，当前库存";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getWarehouseSnapshot(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改库存快照--记录每次出入库后，当前库存";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateWarehouseSnapshot(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addWarehouseSnapshot(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除库存快照--记录每次出入库后，当前库存编号为"' + ids + '"的数据项？').then(function() {
        return delWarehouseSnapshot(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/warehouseSnapshot/export', {
        ...this.queryParams
      }, `warehouseSnapshot_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
