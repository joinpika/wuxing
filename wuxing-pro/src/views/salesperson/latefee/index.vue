<template>
  <div class="app-container">
    <!-- 搜索表单 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="80px">
      <el-form-item label="客户名称:" prop="customerName">
        <el-select v-model="queryParams.customerName" placeholder="全部" clearable style="width: 150px">
          <el-option label="全部" value=""></el-option>
          <el-option label="客户A" value="客户A"></el-option>
          <el-option label="客户B" value="客户B"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="审核状态:" prop="applyStatus">
        <el-select v-model="queryParams.applyStatus" placeholder="全部" clearable style="width: 150px">
          <el-option label="全部" value=""></el-option>
          <el-option label="待审核" value="1"></el-option>
          <el-option label="已通过" value="2"></el-option>
          <el-option label="已拒绝" value="3"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="结算状态:" prop="settlementStatus">
        <el-select v-model="queryParams.settlementStatus" placeholder="全部" clearable style="width: 150px">
          <el-option label="全部" value=""></el-option>
          <el-option label="未结算" value="1"></el-option>
          <el-option label="已结算" value="2"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate">导出</el-button>
      </el-col>
      <!-- <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar> -->
    </el-row>

    <!-- 数据表格 -->
    <el-table v-loading="loading" :data="latefeeList" @selection-change="handleSelectionChange" border>
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="本方公司" align="center" prop="workCompany" />
      <el-table-column label="业务员名称" align="center" prop="businessManager" />
      <el-table-column label="部门" align="center" prop="quantity" />
      <el-table-column label="审核状态" align="center" prop="auditStatus">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.auditStatus === '待审核'" type="warning">待审核</el-tag>
          <el-tag v-else-if="scope.row.auditStatus === '审核通过'" type="success">审核通过</el-tag>
          <el-tag v-else-if="scope.row.auditStatus === '已拒绝'" type="danger">已拒绝</el-tag>
          <el-tag v-else type="info">{{ scope.row.auditStatus }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="总扣款金额" align="center" prop="accountingEntry" />
      <el-table-column label="备注" align="center" prop="remark" width="100" />
      <el-table-column label="结算状态" align="center" prop="businessStatus">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.businessStatus === '未结算'" type="warning">未结算</el-tag>
          <el-tag v-else-if="scope.row.businessStatus === '已结算'" type="success">已结算</el-tag>
          <el-tag v-else-if="scope.row.businessStatus === '已清算'" type="info">已清算</el-tag>
          <el-tag v-else type="info">{{ scope.row.businessStatus }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建人" align="center" prop="includePerson" />
      <el-table-column label="创建时间" align="center" prop="createTime">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="审批人" align="center" prop="applicant" />
      <el-table-column label="审批时间" align="center" prop="applyTime">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.applyTime, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-view" @click="handleView(scope.row)">查看</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize" @pagination="getList" />
    <!-- 提示信息
    <div class="notice-area" style="margin-top: 20px; text-align: center; color: #f56c6c;">
      <p>已结算——业务员确认</p>
      <p>冻结——已经登记到业务员确认的中间状态</p>
    </div> -->

    <!-- 新增滞纳金弹框 -->
    <AddLatefeeDialog :visible.sync="openAddDialog" ref="addLateFeeRef" @success="getList" />
  </div>
</template>

<script>
import AddLatefeeDialog from './addlatefee.vue';

export default {
  name: 'SalespersonLatefee',
  components: {
    AddLatefeeDialog,
  },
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
      // 滞纳金表格数据
      latefeeList: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        customerName: null,
        applyStatus: null,
        settlementStatus: null,
      },
      // 新增弹框显示状态
      //   openAddDialog: false,
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询滞纳金列表 */
    getList() {
      this.loading = true;
      // 模拟数据
      setTimeout(() => {
        this.latefeeList = [
          {
            id: 1,
            customerName: 'XXX',
            workCompany: '青兴',
            businessManager: '张三',
            quantity: '钢筋部',
            auditStatus: '待审核',
            accountingEntry: 'XXX',
            remark: '备注',
            businessStatus: '未结算',
            includePerson: '张三',
            createTime: '2025-08-19',
            applicant: '李四',
            applyTime: '2025-08-10 19:0 0:00',
          },
          {
            id: 2,
            customerName: 'XXX',
            workCompany: '青兴',
            businessManager: '张三',
            quantity: '钢筋部',
            auditStatus: '审核通过',
            accountingEntry: 'XXX',
            remark: '备注',
            businessStatus: '已结算',
            includePerson: '张三',
            createTime: '2025-08-19',
            applicant: '李四',
            applyTime: '2025-08-10 19:0 0:00',
          },
          {
            id: 3,
            customerName: 'XXX',
            workCompany: '青兴',
            businessManager: '张三',
            quantity: '钢筋部',
            auditStatus: '已拒绝',
            accountingEntry: 'XXX',
            remark: '备注',
            businessStatus: '已清算',
            includePerson: '张三',
            createTime: '2025-08-19',
            applicant: '李四',
            applyTime: '2025-08-10 19:0 0:00',
          },
        ];
        this.total = this.latefeeList.length;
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
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      //   this.openAddDialog = true;
      this.$refs.addLateFeeRef.dialogVisible = true;
    },
    /** 修改按钮操作 */
    handleUpdate() {
      this.$message.info('导出功能待开发');
    },
    /** 查看按钮操作 */
    handleView(row) {
      this.$message.info(`查看 ${row.customerName} 的详细信息`);
    },
  },
};
</script>

<style scoped>
.notice-area {
  background-color: #fef0f0;
  border: 1px solid #fbc4c4;
  border-radius: 4px;
  padding: 15px;
  margin-top: 20px;
}

.notice-area p {
  margin: 5px 0;
  font-size: 14px;
}
</style>
