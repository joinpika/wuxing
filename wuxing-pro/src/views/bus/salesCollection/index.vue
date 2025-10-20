<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="收款单号" prop="collectionNo">
        <el-input
          v-model="queryParams.collectionNo"
          placeholder="请输入收款单号"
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
      <el-form-item label="客户ID" prop="companyId">
        <el-input
          v-model="queryParams.companyId"
          placeholder="请输入客户ID"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="companyName">
        <el-input
          v-model="queryParams.companyName"
          placeholder="请输入客户名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收款金额" prop="collectionAmount">
        <el-input
          v-model="queryParams.collectionAmount"
          placeholder="请输入收款金额"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收款时间" prop="collectionDate">
        <el-date-picker clearable
          v-model="queryParams.collectionDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择收款时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="是否承兑，0否，1是" prop="isAcceptance">
        <el-input
          v-model="queryParams.isAcceptance"
          placeholder="请输入是否承兑，0否，1是"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="承兑主体" prop="acceptanceSubject">
        <el-input
          v-model="queryParams.acceptanceSubject"
          placeholder="请输入承兑主体"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="到期日" prop="maturityDate">
        <el-input
          v-model="queryParams.maturityDate"
          placeholder="请输入到期日"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="承兑银行" prop="acceptanceBank">
        <el-input
          v-model="queryParams.acceptanceBank"
          placeholder="请输入承兑银行"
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
          v-hasPermi="['bus:salesCollection:add']"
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
          v-hasPermi="['bus:salesCollection:edit']"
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
          v-hasPermi="['bus:salesCollection:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:salesCollection:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="salesCollectionList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="收款单号" align="center" prop="collectionNo" />
      <el-table-column label="本方公司ID" align="center" prop="deptId" />
      <el-table-column label="本方公司名称" align="center" prop="deptName" />
      <el-table-column label="客户ID" align="center" prop="companyId" />
      <el-table-column label="客户名称" align="center" prop="companyName" />
      <el-table-column label="收款金额" align="center" prop="collectionAmount" />
      <el-table-column label="收款时间" align="center" prop="collectionDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.collectionDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否承兑，0否，1是" align="center" prop="isAcceptance" />
      <el-table-column label="承兑类型：bank-银行承兑 commercial-商业承兑" align="center" prop="acceptanceType" />
      <el-table-column label="承兑主体" align="center" prop="acceptanceSubject" />
      <el-table-column label="到期日" align="center" prop="maturityDate" />
      <el-table-column label="承兑银行" align="center" prop="acceptanceBank" />
      <el-table-column label="备注" align="center" prop="remarks" />
      <el-table-column label="收款状态：1-待确认 2-已确认 3-已取消" align="center" prop="collectionStatus" />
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
            v-hasPermi="['bus:salesCollection:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:salesCollection:remove']"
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

    <!-- 添加或修改销售收款主对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="收款单号" prop="collectionNo">
          <el-input v-model="form.collectionNo" placeholder="请输入收款单号" />
        </el-form-item>
        <el-form-item label="本方公司ID" prop="deptId">
          <el-input v-model="form.deptId" placeholder="请输入本方公司ID" />
        </el-form-item>
        <el-form-item label="本方公司名称" prop="deptName">
          <el-input v-model="form.deptName" placeholder="请输入本方公司名称" />
        </el-form-item>
        <el-form-item label="客户ID" prop="companyId">
          <el-input v-model="form.companyId" placeholder="请输入客户ID" />
        </el-form-item>
        <el-form-item label="客户名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="收款金额" prop="collectionAmount">
          <el-input v-model="form.collectionAmount" placeholder="请输入收款金额" />
        </el-form-item>
        <el-form-item label="收款时间" prop="collectionDate">
          <el-date-picker clearable
            v-model="form.collectionDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择收款时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="是否承兑，0否，1是" prop="isAcceptance">
          <el-input v-model="form.isAcceptance" placeholder="请输入是否承兑，0否，1是" />
        </el-form-item>
        <el-form-item label="承兑主体" prop="acceptanceSubject">
          <el-input v-model="form.acceptanceSubject" placeholder="请输入承兑主体" />
        </el-form-item>
        <el-form-item label="到期日" prop="maturityDate">
          <el-input v-model="form.maturityDate" placeholder="请输入到期日" />
        </el-form-item>
        <el-form-item label="承兑银行" prop="acceptanceBank">
          <el-input v-model="form.acceptanceBank" placeholder="请输入承兑银行" />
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
import { listSalesCollection, getSalesCollection, delSalesCollection, addSalesCollection, updateSalesCollection } from "@/api/bus/salesCollection";

export default {
  name: "SalesCollection",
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
      // 销售收款主表格数据
      salesCollectionList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        collectionNo: null,
        deptId: null,
        deptName: null,
        companyId: null,
        companyName: null,
        collectionAmount: null,
        collectionDate: null,
        isAcceptance: null,
        acceptanceType: null,
        acceptanceSubject: null,
        maturityDate: null,
        acceptanceBank: null,
        remarks: null,
        collectionStatus: null,
        createdBy: null,
        createdTime: null,
        updatedBy: null,
        updatedTime: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        collectionNo: [
          { required: true, message: "收款单号不能为空", trigger: "blur" }
        ],
        deptId: [
          { required: true, message: "本方公司ID不能为空", trigger: "blur" }
        ],
        deptName: [
          { required: true, message: "本方公司名称不能为空", trigger: "blur" }
        ],
        companyId: [
          { required: true, message: "客户ID不能为空", trigger: "blur" }
        ],
        companyName: [
          { required: true, message: "客户名称不能为空", trigger: "blur" }
        ],
        collectionAmount: [
          { required: true, message: "收款金额不能为空", trigger: "blur" }
        ],
        collectionDate: [
          { required: true, message: "收款时间不能为空", trigger: "blur" }
        ],
        isAcceptance: [
          { required: true, message: "是否承兑，0否，1是不能为空", trigger: "blur" }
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
    /** 查询销售收款主列表 */
    getList() {
      this.loading = true;
      listSalesCollection(this.queryParams).then(response => {
        this.salesCollectionList = response.rows;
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
        collectionNo: null,
        deptId: null,
        deptName: null,
        companyId: null,
        companyName: null,
        collectionAmount: null,
        collectionDate: null,
        isAcceptance: null,
        acceptanceType: null,
        acceptanceSubject: null,
        maturityDate: null,
        acceptanceBank: null,
        remarks: null,
        collectionStatus: null,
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
      this.title = "添加销售收款主";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSalesCollection(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改销售收款主";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateSalesCollection(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSalesCollection(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除销售收款主编号为"' + ids + '"的数据项？').then(function() {
        return delSalesCollection(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/salesCollection/export', {
        ...this.queryParams
      }, `salesCollection_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
