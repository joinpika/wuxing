<template>
  <div class="app-container">
    <el-form v-show="showSearch" ref="queryForm" :model="queryParams" size="small" :inline="true" label-width="68px">
      <el-form-item label="退货单号" prop="returnNo">
        <el-input
          v-model="queryParams.returnNo"
          placeholder="请输入退货单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="关联的结算单号" prop="settleId">
        <el-input
          v-model="queryParams.settleId"
          placeholder="请输入关联的结算单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售单号" prop="salesOrderId">
        <el-input
          v-model="queryParams.salesOrderId"
          placeholder="请输入销售单号"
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
      <el-form-item label="退货日期" prop="returnDate">
        <el-date-picker
          v-model="queryParams.returnDate"
          clearable
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择退货日期"
        />
      </el-form-item>
      <el-form-item label="退货原因" prop="returnReason">
        <el-input
          v-model="queryParams.returnReason"
          placeholder="请输入退货原因"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="退货总金额" prop="totalReturnAmount">
        <el-input
          v-model="queryParams.totalReturnAmount"
          placeholder="请输入退货总金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="运费总金额" prop="totalFreightAmount">
        <el-input
          v-model="queryParams.totalFreightAmount"
          placeholder="请输入运费总金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="提交时间" prop="submittedTime">
        <el-date-picker
          v-model="queryParams.submittedTime"
          clearable
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择提交时间"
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
        <el-date-picker
          v-model="queryParams.createdTime"
          clearable
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择创建时间"
        />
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
        <el-date-picker
          v-model="queryParams.updatedTime"
          clearable
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择更新时间"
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
          v-hasPermi="['bus:salesReturn:add']"
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['bus:salesReturn:edit']"
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['bus:salesReturn:remove']"
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['bus:salesReturn:export']"
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
        >导出</el-button>
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>

    <el-table ref="ownTable" v-loading="loading" :data="salesReturnList" @selection-change="handleSelectionChange" @row-click="handleRowClick">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="退货单号" align="center" prop="returnNo" />
      <el-table-column label="关联的结算单号" align="center" prop="settleId" />
      <el-table-column label="销售单号" align="center" prop="salesOrderId" />
      <el-table-column label="客户ID" align="center" prop="customerId" />
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="项目ID" align="center" prop="projectId" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="退货日期" align="center" prop="returnDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.returnDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="退货原因" align="center" prop="returnReason" />
      <el-table-column label="退货总金额" align="center" prop="totalReturnAmount" />
      <el-table-column label="运费总金额" align="center" prop="totalFreightAmount" />
      <el-table-column label="审核状态：1-草稿 2-待审核 3-审核通过 4-审核拒绝" align="center" prop="auditStatus" />
      <el-table-column label="提交时间" align="center" prop="submittedTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.submittedTime, '{y}-{m}-{d}') }}</span>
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
            v-hasPermi="['bus:salesReturn:edit']"
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
          >修改</el-button>
          <el-button
            v-hasPermi="['bus:salesReturn:remove']"
            size="mini"
            type="text"
            style="color: #f56c6c;"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      :page-sizes="[10, 20, 30, 50, 100]"
      @pagination="getList"
    />
    <!-- 添加或修改退货单主对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="退货单号" prop="returnNo">
          <el-input v-model="form.returnNo" placeholder="请输入退货单号" />
        </el-form-item>
        <el-form-item label="关联的结算单号" prop="settleId">
          <el-input v-model="form.settleId" placeholder="请输入关联的结算单号" />
        </el-form-item>
        <el-form-item label="销售单号" prop="salesOrderId">
          <el-input v-model="form.salesOrderId" placeholder="请输入销售单号" />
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
        <el-form-item label="退货日期" prop="returnDate">
          <el-date-picker
            v-model="form.returnDate"
            clearable
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择退货日期"
          />
        </el-form-item>
        <el-form-item label="退货原因" prop="returnReason">
          <el-input v-model="form.returnReason" placeholder="请输入退货原因" />
        </el-form-item>
        <el-form-item label="退货总金额" prop="totalReturnAmount">
          <el-input v-model="form.totalReturnAmount" placeholder="请输入退货总金额" />
        </el-form-item>
        <el-form-item label="运费总金额" prop="totalFreightAmount">
          <el-input v-model="form.totalFreightAmount" placeholder="请输入运费总金额" />
        </el-form-item>
        <el-form-item label="提交时间" prop="submittedTime">
          <el-date-picker
            v-model="form.submittedTime"
            clearable
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择提交时间"
          />
        </el-form-item>
        <el-form-item label="创建人" prop="createdBy">
          <el-input v-model="form.createdBy" placeholder="请输入创建人" />
        </el-form-item>
        <el-form-item label="创建时间" prop="createdTime">
          <el-date-picker
            v-model="form.createdTime"
            clearable
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择创建时间"
          />
        </el-form-item>
        <el-form-item label="更新人" prop="updatedBy">
          <el-input v-model="form.updatedBy" placeholder="请输入更新人" />
        </el-form-item>
        <el-form-item label="更新时间" prop="updatedTime">
          <el-date-picker
            v-model="form.updatedTime"
            clearable
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择更新时间"
          />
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
import { listSalesReturn, getSalesReturn, delSalesReturn, addSalesReturn, updateSalesReturn } from '@/api/bus/salesReturn'

export default {
  name: 'SalesReturn',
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
      // 退货单主表格数据
      salesReturnList: [],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        returnNo: null,
        settleId: null,
        salesOrderId: null,
        customerId: null,
        customerName: null,
        projectId: null,
        projectName: null,
        returnDate: null,
        returnReason: null,
        totalReturnAmount: null,
        totalFreightAmount: null,
        auditStatus: null,
        submittedTime: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        returnNo: [
          { required: true, message: '退货单号不能为空', trigger: 'blur' }
        ],
        settleId: [
          { required: true, message: '关联的结算单号不能为空', trigger: 'blur' }
        ],
        salesOrderId: [
          { required: true, message: '销售单号不能为空', trigger: 'blur' }
        ],
        customerId: [
          { required: true, message: '客户ID不能为空', trigger: 'blur' }
        ],
        customerName: [
          { required: true, message: '客户名称不能为空', trigger: 'blur' }
        ],
        returnDate: [
          { required: true, message: '退货日期不能为空', trigger: 'blur' }
        ],
        auditStatus: [
          { required: true, message: '审核状态：1-草稿 2-待审核 3-审核通过 4-审核拒绝不能为空', trigger: 'change' }
        ],
        createdBy: [
          { required: true, message: '创建人不能为空', trigger: 'blur' }
        ]
      }
    }
  },
  created() {
    this.getList()
  },
  methods: {
    handleRowClick(row, column, cell, event) {
      this.$refs.ownTable.toggleRowSelection(row)
    },
    /** 查询退货单主列表 */
    getList() {
      this.loading = true
      listSalesReturn(this.queryParams).then(response => {
        this.salesReturnList = response.rows
        this.total = response.total
        this.loading = false
      })
    },
    // 取消按钮
    cancel() {
      this.open = false
      this.reset()
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        returnNo: null,
        settleId: null,
        salesOrderId: null,
        customerId: null,
        customerName: null,
        projectId: null,
        projectName: null,
        returnDate: null,
        returnReason: null,
        totalReturnAmount: null,
        totalFreightAmount: null,
        auditStatus: null,
        submittedTime: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
        delFlag: null
      }
      this.resetForm('form')
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm')
      this.handleQuery()
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset()
      this.open = true
      this.title = '添加退货单主'
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset()
      const id = row.id || this.ids
      getSalesReturn(id).then(response => {
        this.form = response.data
        this.open = true
        this.title = '修改退货单主'
      })
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesReturn(this.form).then(response => {
              this.$modal.msgSuccess('修改成功')
              this.open = false
              this.getList()
            })
          } else {
            addSalesReturn(this.form).then(response => {
              this.$modal.msgSuccess('新增成功')
              this.open = false
              this.getList()
            })
          }
        }
      })
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids
      this.$modal.confirm('是否确认删除退货单主编号为"' + ids + '"的数据项？').then(function() {
        return delSalesReturn(ids)
      }).then(() => {
        this.getList()
        this.$modal.msgSuccess('删除成功')
      }).catch(() => {})
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesReturn/export', {
        ...this.queryParams
      }, `salesReturn_${new Date().getTime()}.xlsx`)
    }
  }
}
</script>
