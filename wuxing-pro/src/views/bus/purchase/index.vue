<template>
  <div class="app-container">
    <el-form v-show="showSearch" ref="queryForm" :model="queryParams" size="small" :inline="true" label-width="68px">
      <el-form-item label="采购申请单编号" prop="applicationNo">
        <el-input
          v-model="queryParams.applicationNo"
          placeholder="请输入采购申请单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售订单编号" prop="salesOrderNo">
        <el-input
          v-model="queryParams.salesOrderNo"
          placeholder="请输入销售订单编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="销售订单ID" prop="salesOrderId">
        <el-input
          v-model="queryParams.salesOrderId"
          placeholder="请输入销售订单ID"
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
      <el-form-item label="供应商ID" prop="supplierId">
        <el-input
          v-model="queryParams.supplierId"
          placeholder="请输入供应商ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="供应商名称" prop="supplierName">
        <el-input
          v-model="queryParams.supplierName"
          placeholder="请输入供应商名称"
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
      <el-form-item label="采购总件数" prop="totalPieces">
        <el-input
          v-model="queryParams.totalPieces"
          placeholder="请输入采购总件数"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="采购总重量/T" prop="totalWeight">
        <el-input
          v-model="queryParams.totalWeight"
          placeholder="请输入采购总重量/T"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="采购总金额" prop="totalAmount">
        <el-input
          v-model="queryParams.totalAmount"
          placeholder="请输入采购总金额"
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
          v-hasPermi="['bus:purchase:add']"
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['bus:purchase:edit']"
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
          v-hasPermi="['bus:purchase:remove']"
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
          v-hasPermi="['bus:purchase:export']"
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
        >导出</el-button>
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>

    <el-table ref="ownTable" v-loading="loading" :data="purchaseList" @selection-change="handleSelectionChange" @row-click="handleRowClick">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="采购申请单编号" align="center" prop="applicationNo" />
      <el-table-column label="销售订单编号" align="center" prop="salesOrderNo" />
      <el-table-column label="销售订单ID" align="center" prop="salesOrderId" />
      <el-table-column label="本方公司ID" align="center" prop="deptId" />
      <el-table-column label="本方公司名称" align="center" prop="deptName" />
      <el-table-column label="供应商ID" align="center" prop="supplierId" />
      <el-table-column label="供应商名称" align="center" prop="supplierName" />
      <el-table-column label="项目ID" align="center" prop="projectId" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="采购总件数" align="center" prop="totalPieces" />
      <el-table-column label="采购总重量/T" align="center" prop="totalWeight" />
      <el-table-column label="采购总金额" align="center" prop="totalAmount" />
      <el-table-column label="审核状态：1-待审核 2-审核通过 3-审核驳回" align="center" prop="auditStatus" />
      <el-table-column label="付款申请单状态：1-未下推 2-已下推" align="center" prop="paymentApplicationStatus" />
      <el-table-column label="付款状态：1-未付款 2-付款中 3-已付款" align="center" prop="paymentStatus" />
      <el-table-column label="入库状态：1-未入库 2-入库中 3-已入库" align="center" prop="storageStatus" />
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
            v-hasPermi="['bus:purchase:edit']"
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
          >修改</el-button>
          <el-button
            v-hasPermi="['bus:purchase:remove']"
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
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

    <!-- 添加或修改采购申请主对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="采购申请单编号" prop="applicationNo">
          <el-input v-model="form.applicationNo" placeholder="请输入采购申请单编号" />
        </el-form-item>
        <el-form-item label="销售订单编号" prop="salesOrderNo">
          <el-input v-model="form.salesOrderNo" placeholder="请输入销售订单编号" />
        </el-form-item>
        <el-form-item label="销售订单ID" prop="salesOrderId">
          <el-input v-model="form.salesOrderId" placeholder="请输入销售订单ID" />
        </el-form-item>
        <el-form-item label="本方公司ID" prop="deptId">
          <el-input v-model="form.deptId" placeholder="请输入本方公司ID" />
        </el-form-item>
        <el-form-item label="本方公司名称" prop="deptName">
          <el-input v-model="form.deptName" placeholder="请输入本方公司名称" />
        </el-form-item>
        <el-form-item label="供应商ID" prop="supplierId">
          <el-input v-model="form.supplierId" placeholder="请输入供应商ID" />
        </el-form-item>
        <el-form-item label="供应商名称" prop="supplierName">
          <el-input v-model="form.supplierName" placeholder="请输入供应商名称" />
        </el-form-item>
        <el-form-item label="项目ID" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目ID" />
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="采购总件数" prop="totalPieces">
          <el-input v-model="form.totalPieces" placeholder="请输入采购总件数" />
        </el-form-item>
        <el-form-item label="采购总重量/T" prop="totalWeight">
          <el-input v-model="form.totalWeight" placeholder="请输入采购总重量/T" />
        </el-form-item>
        <el-form-item label="采购总金额" prop="totalAmount">
          <el-input v-model="form.totalAmount" placeholder="请输入采购总金额" />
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
import { listPurchase, getPurchase, delPurchase, addPurchase, updatePurchase } from '@/api/bus/purchase'

export default {
  name: 'Purchase',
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
      // 采购申请主表格数据
      purchaseList: [],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        applicationNo: null,
        salesOrderNo: null,
        salesOrderId: null,
        deptId: null,
        deptName: null,
        supplierId: null,
        supplierName: null,
        projectId: null,
        projectName: null,
        totalPieces: null,
        totalWeight: null,
        totalAmount: null,
        auditStatus: null,
        paymentApplicationStatus: null,
        paymentStatus: null,
        storageStatus: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        applicationNo: [
          { required: true, message: '采购申请单编号不能为空', trigger: 'blur' }
        ],
        deptId: [
          { required: true, message: '本方公司ID不能为空', trigger: 'blur' }
        ],
        deptName: [
          { required: true, message: '本方公司名称不能为空', trigger: 'blur' }
        ],
        supplierId: [
          { required: true, message: '供应商ID不能为空', trigger: 'blur' }
        ],
        supplierName: [
          { required: true, message: '供应商名称不能为空', trigger: 'blur' }
        ],
        totalPieces: [
          { required: true, message: '采购总件数不能为空', trigger: 'blur' }
        ],
        totalWeight: [
          { required: true, message: '采购总重量/T不能为空', trigger: 'blur' }
        ],
        totalAmount: [
          { required: true, message: '采购总金额不能为空', trigger: 'blur' }
        ],
        auditStatus: [
          { required: true, message: '审核状态：1-待审核 2-审核通过 3-审核驳回不能为空', trigger: 'change' }
        ],
        paymentApplicationStatus: [
          { required: true, message: '付款申请单状态：1-未下推 2-已下推不能为空', trigger: 'change' }
        ],
        paymentStatus: [
          { required: true, message: '付款状态：1-未付款 2-付款中 3-已付款不能为空', trigger: 'change' }
        ],
        storageStatus: [
          { required: true, message: '入库状态：1-未入库 2-入库中 3-已入库不能为空', trigger: 'change' }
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
    handleRowClick(row, column, event) {
      // 通过ref获取表格实例，切换当前行的选中状态
      this.$refs.ownTable.toggleRowSelection(row)
    },
    /** 查询采购申请主列表 */
    getList() {
      this.loading = true
      listPurchase(this.queryParams).then(response => {
        this.purchaseList = response.rows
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
        applicationNo: null,
        salesOrderNo: null,
        salesOrderId: null,
        deptId: null,
        deptName: null,
        supplierId: null,
        supplierName: null,
        projectId: null,
        projectName: null,
        totalPieces: null,
        totalWeight: null,
        totalAmount: null,
        auditStatus: null,
        paymentApplicationStatus: null,
        paymentStatus: null,
        storageStatus: null,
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
      this.title = '添加采购申请主'
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset()
      const id = row.id || this.ids
      getPurchase(id).then(response => {
        this.form = response.data
        this.open = true
        this.title = '修改采购申请主'
      })
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updatePurchase(this.form).then(response => {
              this.$modal.msgSuccess('修改成功')
              this.open = false
              this.getList()
            })
          } else {
            addPurchase(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除采购申请主编号为"' + ids + '"的数据项？').then(function() {
        return delPurchase(ids)
      }).then(() => {
        this.getList()
        this.$modal.msgSuccess('删除成功')
      }).catch(() => {})
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/purchase/export', {
        ...this.queryParams
      }, `purchase_${new Date().getTime()}.xlsx`)
    }
  }
}
</script>
