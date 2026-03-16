<template>
  <div class="container">
    <!-- 搜索组件 -->
    <div class="form-head mb-10">
      <el-form
        v-show="showSearch"
        ref="queryForm"
        :model="queryForm"
        size="small"
        :inline="true"
        :label-width="labelWidth"
      >
        <el-form-item label="项目名称:" prop="projectId">
          <el-select
            v-model="queryForm.projectId"
            placeholder="请输入查询"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loadingPro"
          >
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="时间段:" prop="ruleMonth">
          <el-date-picker v-model="queryForm.ruleMonth" type="month" placeholder="开始时间" value-format="yyyy-MM" />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 表格上方按钮 -->
    <div class="form-function btn-group">
      <el-button
        v-hasPermi="['finance:projectCost:add']"
        class="form-btn"
        type="primary"
        plain
        icon="el-icon-plus"
        size="mini"
        @click="handleAdd"
      >新增</el-button>
    </div>

    <!-- 数据表格 -->
    <div class="form-table">
      <el-table ref="mainTable" show-summary :summary-method="getTableSummaries" v-loading="loading" :data="projectCostList" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600" border>
        <el-table-column label="月份" align="center" prop="ruleMonth" />
        <el-table-column label="项目名称" align="center" prop="projectName" />
        <el-table-column label="材质" align="center" prop="materialType" />
        <el-table-column label="设计费单价" align="center" prop="designFeeUnitPrice">
          <template slot-scope="scope">
            <!-- v-if="scope.row.editing" -->
            <el-input v-model="scope.row.designFeeUnitPrice" size="small" placeholder="请输入" />
            <!-- <span v-else>{{ scope.row.designFeeUnitPrice || '0.00' }}</span> -->
          </template>
        </el-table-column>
        <el-table-column label="佣金单价" align="center" prop="commissionUnitPrice">
          <template slot-scope="scope">
            <!-- v-if="scope.row.editing" -->
            <el-input v-model="scope.row.commissionUnitPrice" size="small" placeholder="请输入" />
            <!-- <span v-else>{{ scope.row.commissionUnitPrice || '0.00' }}</span> -->
          </template>
        </el-table-column>
        <el-table-column label="其他费用单价" align="center" prop="otherFeeUnitPrice">
          <template slot-scope="scope">
            <!-- v-if="scope.row.editing" -->
            <el-input v-model="scope.row.otherFeeUnitPrice" size="small" placeholder="请输入" />
            <!-- <span v-else>{{ scope.row.otherFeeUnitPrice || '0.00' }}</span> -->
          </template>
        </el-table-column>
        <el-table-column label="创建人" align="center" prop="createByName" />
        <el-table-column label="创建时间" align="center" prop="createTime" />
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <!-- 编辑状态显示保存和取消按钮 -->
            <!-- v-if="scope.row.editing" -->
            <template>
              <el-button size="mini" type="text" icon="el-icon-check" @click="handleSave(scope.row)">保存</el-button>
              <el-button size="mini" type="text" icon="el-icon-close" @click="handleCancel(scope.row)">取消</el-button>
            </template>
            <!-- 非编辑状态显示编辑按钮 -->
            <template>
              <!-- v-else -->
              <el-button
                v-hasPermi="['finance:projectCost:edit']"
                size="mini"
                type="text"
                icon="el-icon-edit"
                @click="handleEdit(scope.row)"
              >编辑</el-button>
            </template>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页组件 -->
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryForm.pageNum"
        :limit.sync="queryForm.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList"
      />
    </div>

    <!-- 新增项目费用对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body :before-close="handleClose">
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="项目名称:" prop="projectId">
          <el-select
            v-model="form.projectId"
            placeholder="请输入查询"
            style="width:100%;"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loading"
          >
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="规则:" prop="ruleNo">
          <el-checkbox-group v-model="form.ruleNo" style="width: 100%">
            <el-checkbox label="designFee">设计费</el-checkbox>
            <el-checkbox label="commissionFee">佣金</el-checkbox>
            <el-checkbox label="otherFee">其他费用</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="月份：">
          <el-date-picker v-model="form.ruleMonth" type="month" value-format="yyyy-MM" placeholder="请选择" />
        </el-form-item>
        <el-form-item v-if="form.ruleNo.includes('designFee')" label="设计费单价" prop="designFeeUnitPrice">
          <el-input v-model="form.designFeeUnitPrice" placeholder="请输入" style="width: 100%" />
        </el-form-item>
        <el-form-item v-if="form.ruleNo.includes('commissionFee')" label="佣金单价" prop="commissionUnitPrice">
          <el-input v-model="form.commissionUnitPrice" placeholder="请输入" style="width: 100%" />
        </el-form-item>
        <el-form-item v-if="form.ruleNo.includes('otherFee')" label="其他费用单价" prop="otherFeeUnitPrice">
          <el-input v-model="form.otherFeeUnitPrice" placeholder="请输入" style="width: 100%" />
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="handleClose">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { addProjectFeeRule, listProjectFeeRule, updateProjectFeeRule } from '@/api/bus/projectFeeRule.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  name: 'ProjectCost',
  mixins: [useColumnAutoWidth],
  data() {
    return {
      // 遮罩层
      labelWidth: '120px',
      loading: true,
      loadingPro: false,
      queryForm: {
        projectId: null,
        ruleMonth: '',
        pageNum: 1,
        pageSize: 100
      },
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 项目费用表格数据
      projectCostList: [],
      // 项目选项
      projectOptions: [],
      // 查询参数

      ruleList: [
        { label: '设计费', value: 1 },
        { label: '佣金', value: 2 },
        { label: '其他费用', value: 3 }
      ],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      // 表单参数
      form: {
        projectId: null,
        ruleNo: ['designFee'],
        designFee: null,
        commissionFee: null,
        otherFee: null,
        otherFeeUnitPrice: null,
        ruleMonth: ''
      },
      // 表单校验
      rules: {
        projectName: [
          { required: true, message: '项目名称不能为空', trigger: 'change' }
        ],
        rules: [
          { required: true, message: '请至少选择一项规则', trigger: 'change' }
        ],
        designFee: [
          {
            pattern: /^\d+(\.\d{1,2})?$/,
            message: '请输入正确的金额格式',
            trigger: 'blur'
          }
        ],
        commissionFee: [
          {
            pattern: /^\d+(\.\d{1,2})?$/,
            message: '请输入正确的金额格式',
            trigger: 'blur'
          }
        ],
        otherFee: [
          {
            pattern: /^\d+(\.\d{1,2})?$/,
            message: '请输入正确的金额格式',
            trigger: 'blur'
          }
        ]
      }
    }
  },
  created() {
    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loadingPro = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        pageNum: 1,
        pageSize: 100,
        projectName: query
      }).then(res => {
        console.log(res, '========查询项目结果')
        if (res.code == 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(error => {
        this.projectOptions = []
      }).finally(() => {
        this.loadingPro = false
      })
    },
    /** 查询项目费用列表 */
    getList() {
      this.loading = true
      // 模拟数据，实际项目中需要调用API
      listProjectFeeRule(this.queryForm).then((res) => {
        console.log(res, '========查询项目费用结果')
        if (res.code === 200) {
          this.projectCostList = res.rows
          this.total = res.total
          this.loading = false
          this.autoFitColumns('mainTable')
        }
      })
    },

    /** 搜索按钮操作 */
    handleQuery() {
      this.queryForm.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm')
      this.handleQuery()
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.open = true
      this.title = '新增项目费用'
    },
    /** 编辑按钮操作 */
    handleEdit(row) {
      // 进入编辑状态
      row.editing = true

      // row.designFeeUnitPrice = row.designFeeUnitPrice;
      // row.commissionUnitPrice = row.commissionUnitPrice;
      // row.otherFeeUnitPrice = row.otherFeeUnitPrice;
    },
    /** 保存按钮操作 */
    handleSave(row) {
      // // 验证输入
      // if (!this.validateFeeInput(row.editDesignFee) ||
      //   !this.validateFeeInput(row.editCommissionFee) ||
      //   !this.validateFeeInput(row.editOtherFee)) {
      //   this.$message.error("请输入正确的金额格式");
      //   return;
      // }

      // // 保存数据
      // row.designFee = row.editDesignFee;
      // row.commissionFee = row.editCommissionFee;
      // row.otherFee = row.editOtherFee;
      // row.editing = false;

      updateProjectFeeRule(row).then((res) => {
        console.log(res, '========更新项目费用结果')
        if (res.code == 200) {
          this.$message.success('编辑成功')
          this.getList()
        }
      })
    },
    /** 取消按钮操作 */
    handleCancel(row) {
      // 取消编辑，恢复原值
      row.editing = false
      row.editDesignFee = ''
      row.editCommissionFee = ''
      row.editOtherFee = ''
    },
    /** 验证金额输入 */
    validateFeeInput(value) {
      if (!value) return true // 允许为空
      const pattern = /^\d+(\.\d{1,2})?$/
      return pattern.test(value.replace(/,/g, ''))
    },

    /** 取消按钮 */
    handleClose() {
      this.open = false
      this.form = {
        projectId: null,
        ruleNo: ['designFee'],
        designFee: null,
        commissionFee: null,
        otherFee: null,
        otherFeeUnitPrice: null,
        ruleMonth: ''
      }
    },

    /** 提交表单 */
    submitForm() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          // 验证选中的规则对应的金额是否填写
          // if (this.form.rules.includes('designFee') && !this.form.designFee) {
          //   this.$message.error("请填写设计费单价");
          //   return;
          // }
          // if (this.form.rules.includes('commissionFee') && !this.form.commissionFee) {
          //   this.$message.error("请填写佣金单价");
          //   return;
          // }
          // if (this.form.rules.includes('otherFee') && !this.form.otherFee) {
          //   this.$message.error("请填写其他费用单价");
          //   return;
          // }

          // 模拟提交数据，实际项目中需要调用API
          // const currentMonth = new Date().toISOString().slice(0, 7); // 获取当前月份 YYYY-MM

          // // 创建新的项目费用记录
          // const newRecord = {
          //   id: Date.now(),
          //   month: currentMonth,
          //   projectName: this.form.projectName,
          //   designFee: this.form.designFee || "0.00",
          //   commissionFee: this.form.commissionFee || "0.00",
          //   otherFee: this.form.otherFee || "0.00",
          //   createdBy: "当前用户", // 实际项目中应该获取当前登录用户
          //   createdTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
          //   editing: false,
          //   editDesignFee: "",
          //   editCommissionFee: "",
          //   editOtherFee: "",
          // };

          // 添加到表格数据
          // this.projectCostList.unshift(newRecord);
          // this.total = this.projectCostList.length;

          const params = {
            projectId: this.form.projectId,
            ruleMonth: this.form.ruleMonth,
            designFeeUnitPrice: Number(this.form.designFeeUnitPrice),
            commissionUnitPrice: Number(this.form.commissionUnitPrice),
            otherFeeUnitPrice: Number(this.form.otherFeeUnitPrice)
          }
          console.log(params, '=====params')
          addProjectFeeRule(params).then((res) => {
            console.log(res, '=====res')
            if (res.code == 200) {
              this.$modal.msgSuccess('新增成功')
              this.open = false
              this.getList()
            }
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.project-cost-table {
  margin-top: 20px;
}

.el-table .cell {
  white-space: nowrap;
}

.el-input {
  width: 100%;
}
</style>
