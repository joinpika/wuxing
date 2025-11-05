<template>
  <div class="app-container">
    <!-- 搜索表单 -->
    <el-form
      v-show="showSearch"
      ref="queryForm"
      :model="queryParams"
      size="small"
      :inline="true"
      label-width="60px"
    >
      <el-form-item label="业务员:" prop="salesmanName">
        <el-input
          v-model="queryParams.salesmanName"
          placeholder="请输入业务员姓名"
          clearable
          style="width: 150px"
        />
      </el-form-item>
      <el-form-item label="项目:" prop="projectName">
        <el-input
          v-model="queryParams.projectName"
          placeholder="请输入项目名称"
          clearable
          style="width: 150px"
        />
      </el-form-item>
      <el-form-item label="所属日期:" prop="ownDate">
        <el-date-picker
          v-model="queryParams.ownDate"
          type="date"
          placeholder="选择日期"
          clearable
          style="width: 150px"
        />
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          icon="el-icon-search"
          size="mini"
          @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
          >重置</el-button
        >
      </el-form-item>
    </el-form>

    <!-- 操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          >新增</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          >导出</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="info"
          plain
          icon="el-icon-upload2"
          size="mini"
          @click="handleImport"
          >导入</el-button
        >
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>

    <!-- 数据表格 -->
    <el-table
      v-loading="loading"
      :data="commissionList"
      border
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" align="center" />
      <el-table-column label="规则编号" align="center" prop="ruleNo" />
      <el-table-column label="业务员姓名" align="center" prop="salesmanName" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column
        label="材质类别"
        align="center"
        prop="materialCategory"
      />
      <el-table-column
        label="提成前期单价"
        align="center"
        prop="earlyStagePrice"
      />
      <el-table-column
        label="提成后期单价"
        align="center"
        prop="lateStagePrice"
      />
      <el-table-column label="所属日期" align="center" prop="ownDate">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.ownDate, "{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" align="center" prop="createdTime">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, "{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" align="center" prop="createdBy" />
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            >编辑</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改提成规则对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="业务员姓名:" prop="salesmanName">
          <el-input
            v-model="form.salesmanName"
            placeholder="请输入业务员姓名"
          />
        </el-form-item>
        <el-form-item label="项目名称:" prop="projectName">
          <el-select
            v-model="form.projectName"
            placeholder="请选择项目"
            style="width: 100%"
          >
            <el-option
              v-for="item in projectOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="材质类别:" prop="materialCategory">
          <el-select
            v-model="form.materialCategory"
            placeholder="请选择材质"
            style="width: 100%"
          >
            <el-option
              v-for="item in materialOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="提成前期单价:" prop="earlyStagePrice">
          <el-input
            v-model="form.earlyStagePrice"
            placeholder="请输入提成前期单价"
          />
        </el-form-item>
        <el-form-item label="提成后期单价:" prop="lateStagePrice">
          <el-input
            v-model="form.lateStagePrice"
            placeholder="请输入提成后期单价"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="submitForm">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listSalesmanCommissionRule, addSalesmanCommissionRule, updateSalesmanCommissionRule } from "@/api/bus/salesmanCommissionRule.js";
import { listProjectAll } from "@/api/bus/index.js";
import { listProduct } from "@/api/bus/product.js";

export default {
  name: "CommissionRules",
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
      // 提成规则表格数据
      commissionList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        salesmanName: null,
        projectName: null,
        ownDate: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        salesmanName: [
          { required: true, message: "业务员姓名不能为空", trigger: "blur" },
        ],
        projectName: [
          { required: true, message: "项目名称不能为空", trigger: "change" },
        ],
        materialCategory: [
          { required: true, message: "材质类别不能为空", trigger: "change" },
        ],
        earlyStagePrice: [
          { required: true, message: "提成前期单价不能为空", trigger: "blur" },
        ],
      },
      value2: "",
      // 项目选项
      projectOptions: [],
      // 材质选项
      materialOptions: [],
    };
  },
  created() {
    this.getList();
    this.getProjectOptions();
    this.getMaterialOptions();
  },
  methods: {
    /** 查询提成规则列表 */
    getList() {
      this.loading = true;
      listSalesmanCommissionRule(this.queryParams)
        .then((response) => {
          if (response.code === 200) {
            this.commissionList = response.rows;
            this.total = response.total;
          }
          this.loading = false;
        })
        .catch((error) => {
          console.error("获取提成规则列表失败:", error);
          this.loading = false;
          this.$message.error("获取提成规则列表失败");
        });
    },
    /** 获取项目选项 */
    getProjectOptions() {
      listProjectAll()
        .then((response) => {
          if (response.code === 200) {
            this.projectOptions = response.rows.map((item) => ({
              label: item.projectName,
              value: item.projectName,
            }));
          }
        })
        .catch((error) => {
          console.error("获取项目列表失败:", error);
          this.$message.error("获取项目列表失败");
        });
    },
    /** 获取材质选项 */
    getMaterialOptions() {
      listProduct()
        .then((response) => {
          if (response.code === 200) {
            // 去重获取材质类别

            this.materialOptions = response.rows.map((material) => ({
              label: material.material,
              value: material.material,
            }));
          }
        })
        .catch((error) => {
          console.error("获取材质列表失败:", error);
          this.$message.error("获取材质列表失败");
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
        salespersonName: null,
        projectName: null,
        material: null,
        commissionElementQty: null,
        commissionElementPrice: null,
        month: null,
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
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "新增";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      // 直接使用当前行的数据
      this.form = { ...row };
      this.open = true;
      this.title = '修改';
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            // 修改逻辑
            updateSalesmanCommissionRule(this.form).then(response => {
              if (response.code === 200) {
                this.$modal.msgSuccess('修改成功');
                this.open = false;
                this.getList();
              } else {
                this.$modal.msgError(response.msg || '修改失败');
              }
            }).catch(error => {
              console.error('修改提成规则失败:', error);
              this.$modal.msgError('修改失败');
            });
          } else {
            // 新增逻辑
            const formData = {
              ...this.form,
              ownDate: new Date() // 设置所属日期为当前日期
            };
            addSalesmanCommissionRule(formData).then(response => {
              if (response.code === 200) {
                this.$modal.msgSuccess('新增成功');
                this.open = false;
                this.getList();
              } else {
                this.$modal.msgError(response.msg || '新增失败');
              }
            }).catch(error => {
              console.error('新增提成规则失败:', error);
              this.$modal.msgError('新增失败');
            });
          }
        }
      });
    },
    /** 导入按钮操作 */
    handleImport() {
      this.$message.info("导入功能待开发");
    },
  },
};
</script>

<style scoped>
.app-container {
  padding: 20px;
}

.mb8 {
  margin-bottom: 8px;
}

.el-table {
  font-size: 14px;
}

.el-form-item {
  margin-bottom: 18px;
}

.dialog-footer {
  text-align: center;
}
</style>
