<template>
  <div class="app-container">
    <!-- 搜索表单 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="80px">
      <el-form-item label="业务员:" prop="salesperson">
        <el-select v-model="queryParams.salesperson" placeholder="请选择" clearable style="width: 150px">
          <el-option label="全部" value=""></el-option>
          <el-option label="张三" value="张三"></el-option>
          <el-option label="李四" value="李四"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="时间段:" prop="timeRange">
        <el-date-picker v-model="dateRangeTime" style="width: 240px" value-format="timestamp" type="daterange" range-separator="-" start-placeholder="开始时间" end-placeholder="结束时间"></el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain size="mini" @click="handleBatchRegister">发起业务员提成</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <!-- 数据表格 -->
    <el-table v-loading="loading" :data="registrationList" border style="width: 100%">
      <el-table-column label="登记月份" align="center" prop="registrationDate" />
      <el-table-column label="单据编号" align="center" prop="referenceNumber" />
      <el-table-column label="状态" align="center" prop="status">
        <template slot-scope="scope">
          <span v-if="scope.row.status === '未确认'">未确认</span>
          <span v-else-if="scope.row.status === '已确认'" class="success">已确认</span>
          <span v-else class="warning">{{ scope.row.status }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作时间" align="center" prop="registrationTime">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.registrationTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作人" align="center" prop="registrar" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-view" @click="handleView(scope.row)">查看</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize" @pagination="getList" />
    <!-- 新增提成登记对话框 -->
    <AddCommissionRegDialog ref="openAddCommissionDialog" @success="getList" />

    <!-- 确认提成登记对话框 -->
    <el-dialog 
      title="请确认是否发起提成登记" 
      :visible.sync="confirmDialogVisible" 
      width="500px" 
      append-to-body
      class="confirm-dialog"
    >
      <el-form :model="confirmForm" label-width="80px" class="confirm-form" :rules="rules">
        <el-form-item label="公司:" prop="company">
          <el-select v-model="confirmForm.company" placeholder="默认全选" style="width: 100%">
            <el-option label="默认全选" value="默认全选"></el-option>
            <el-option label="青兴" value="青兴"></el-option>
            <el-option label="其他公司" value="其他公司"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="业务员:" prop="salesperson">
          <el-select v-model="confirmForm.salesperson" placeholder="全部" style="width: 100%" multiple>
            <el-option label="全部" value="全部"></el-option>
            <el-option label="张三" value="张三"></el-option>
            <el-option label="李四" value="李四"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="月份:" prop="month">
               <el-date-picker v-model="confirmForm.month" type="month" placeholder="选择月" style="width: 100%"></el-date-picker>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="confirmDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmSubmit">提交</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import AddCommissionRegDialog from './addCommissionReg.vue';

export default {
  name: 'CommissionRegistration',
  components: {
    AddCommissionRegDialog,
  },
  data() {
    return {
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 提成登记表格数据
      registrationList: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        salesperson: null,
        timeRange: null,
      },
      // 批量登记表单验证
      rules: {
        company: [{ required: true, message: '请选择登记日期', trigger: 'change' }],
        salesperson: [{ required: true, message: '请选择业务员', trigger: 'change' }],
        month: [{ required: true, message: '请选择时间范围', trigger: 'change' }],
      },
      dateRangeTime: [],
      // 确认对话框显示状态
      confirmDialogVisible: false,
      // 确认表单数据
      confirmForm: {
        company: '默认全选',
        salesperson: '全部',
        month: ''
      },
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询提成登记列表 */
    getList() {
      this.loading = true;
      // 模拟数据
      setTimeout(() => {
        this.registrationList = [
          {
            id: 1,
            registrationDate: '2025-08',
            referenceNumber: '5555555',
            status: '未确认',
            registrationTime: '2025-08-19',
            registrar: '',
            remark: '批量登记提成',
          },
          {
            id: 2,
            registrationDate: '2025-08',
            referenceNumber: '',
            status: '已确认',
            registrationTime: '2025-08-19',
            registrar: '',
            remark: '单独登记提成',
          },
        ];
        this.total = this.registrationList.length;
        this.loading = false;
      }, 500);
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm');
      this.handleQuery();
    },
    /** 发起业务员提成 */
    handleBatchRegister() {
      this.confirmDialogVisible = true;
    },
    /** 查看按钮操作 */
    handleView(row) {
       this.$refs.openAddCommissionDialog.dialogVisible = true;
    },
    /** 确认提交提成登记 */
    handleConfirmSubmit() {
      if (!this.confirmForm.company || !this.confirmForm.salesperson || !this.confirmForm.month) {
        this.$message.error('请完善必填信息');
        return;
      }
      
      // 提交逻辑
      this.$message.success('提成登记发起成功');
      this.confirmDialogVisible = false;
      this.getList();
      
      // 重置表单
      this.confirmForm = {
        company: '默认全选',
        salesperson: '全部',
        month: ''
      };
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

.el-descriptions {
  margin-top: 20px;
}
.success {
  color: #67c23a;
}
.warning {
  color: #e6a23c;
}
.danger {
  color: #f56c6c;
}

/* 确认对话框样式 */
.confirm-dialog .el-dialog__body {
  padding: 20px 25px;
  position: relative;
}

.confirm-form {
  margin-bottom: 20px;
}

.confirm-form .el-form-item {
  margin-bottom: 20px;
}

.dialog-footer {
  text-align: center;
  padding: 20px 0;
}

.confirm-dialog .el-dialog__header {
  padding: 20px 20px 10px;
}

.confirm-dialog .el-dialog__title {
  font-size: 16px;
  font-weight: bold;
}
</style>
