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

    <!-- 批量登记对话框 -->
    <el-dialog title="批量业务员提成登记" :visible.sync="batchDialogVisible" width="800px" append-to-body>
      <el-form ref="batchForm" :model="batchForm" :rules="batchRules" label-width="120px">
        <el-form-item label="登记日期:" prop="registrationDate">
          <el-date-picker v-model="batchForm.registrationDate" type="date" placeholder="选择日期" value-format="yyyy-MM-dd" style="width: 100%"></el-date-picker>
        </el-form-item>
        <el-form-item label="业务员选择:" prop="selectedSalespeople">
          <el-select v-model="batchForm.selectedSalespeople" multiple placeholder="请选择业务员" style="width: 100%">
            <el-option label="张三" value="张三"></el-option>
            <el-option label="李四" value="李四"></el-option>
            <el-option label="王五" value="王五"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="时间范围:" prop="timeRange">
          <el-date-picker v-model="batchForm.timeRange" type="monthrange" range-separator="至" start-placeholder="开始月份" end-placeholder="结束月份" value-format="yyyy-MM" style="width: 100%"></el-date-picker>
        </el-form-item>
        <el-form-item label="备注:" prop="remark">
          <el-input v-model="batchForm.remark" type="textarea" placeholder="请输入备注信息" :rows="3" style="width: 100%"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="batchDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitBatchForm">确 定</el-button>
      </div>
    </el-dialog>

    <!-- 查看详情对话框 -->
    <el-dialog title="提成登记详情" :visible.sync="detailDialogVisible" width="600px" append-to-body>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="登记日期">{{ detailData.registrationDate }}</el-descriptions-item>
        <el-descriptions-item label="参照单号">{{ detailData.referenceNumber }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag v-if="detailData.status === '未确认'" type="warning">未确认</el-tag>
          <el-tag v-else-if="detailData.status === '已确认'" type="success">已确认</el-tag>
          <el-tag v-else type="info">{{ detailData.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="登记时间">{{ detailData.registrationTime }}</el-descriptions-item>
        <el-descriptions-item label="登记人">{{ detailData.registrar }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ detailData.remark || '无' }}</el-descriptions-item>
      </el-descriptions>
      <div slot="footer" class="dialog-footer">
        <el-button @click="detailDialogVisible = false">关 闭</el-button>
      </div>
    </el-dialog>

    <!-- 新增提成登记对话框 -->
    <AddCommissionRegDialog ref="openAddCommissionDialog" @success="getList" />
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
      // 批量登记对话框显示状态
      batchDialogVisible: false,
      // 详情对话框显示状态
      detailDialogVisible: false,
      // 批量登记表单
      batchForm: {
        registrationDate: null,
        selectedSalespeople: [],
        timeRange: null,
        remark: '',
      },
      // 批量登记表单验证
      batchRules: {
        registrationDate: [{ required: true, message: '请选择登记日期', trigger: 'change' }],
        selectedSalespeople: [{ required: true, message: '请选择业务员', trigger: 'change' }],
        timeRange: [{ required: true, message: '请选择时间范围', trigger: 'change' }],
      },
      // 详情数据
      detailData: {},
      // 新增提成登记对话框显示状态
      //   openAddCommissionDialog: false,
      // 时间范围选择器
      dateRangeTime: [],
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
      this.$refs.openAddCommissionDialog.dialogVisible = true;
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.detailData = { ...row };
      this.detailDialogVisible = true;
    },
    /** 重置批量登记表单 */
    resetBatchForm() {
      this.batchForm = {
        registrationDate: null,
        selectedSalespeople: [],
        timeRange: null,
        remark: '',
      };
      this.$refs.batchForm && this.$refs.batchForm.resetFields();
    },
    /** 提交批量登记表单 */
    submitBatchForm() {
      this.$refs.batchForm.validate(valid => {
        if (valid) {
          // 提交逻辑
          this.$message.success('批量登记成功');
          this.batchDialogVisible = false;
          this.getList();
        } else {
          this.$message.error('请完善必填信息');
        }
      });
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
</style>
