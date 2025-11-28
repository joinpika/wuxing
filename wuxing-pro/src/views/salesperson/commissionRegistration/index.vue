<template>
  <div class="app-container">
    <!-- 搜索表单 -->
    <el-form
      v-show="showSearch"
      ref="queryForm"
      :model="queryParams"
      size="small"
      :inline="true"
      label-width="80px"
    >
      <el-form-item label="公司名称:" prop="deptName">
        <el-input
          v-model="queryParams.deptName"
          placeholder="请输入公司名称"
          clearable
          style="width: 150px"
        />
      </el-form-item>
      <el-form-item label="登记月份:" prop="registrationMonth">
        <el-date-picker
          v-model="queryParams.registrationMonth"
          type="month"
          placeholder="选择月份"
          clearable
          style="width: 150px"
          value-format="yyyy-MM"
        />
      </el-form-item>
      <el-form-item label="登记状态:" prop="registrationStatus">
        <el-select
          v-model="queryParams.registrationStatus"
          placeholder="请选择"
          clearable
          style="width: 150px"
        >
          <el-option label="全部" value="" />
          <el-option label="未确认" value="0" />
          <el-option label="已确认" value="1" />
          <el-option label="已取消" value="2" />
        </el-select>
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
        <el-button type="primary" plain size="mini" @click="handleBatchRegister"
          >发起业务员提成</el-button
        >
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>

    <!-- 数据表格 -->
    <el-table
      v-loading="loading"
      :data="registrationList"
      border
      style="width: 100%"
    >
      <el-table-column
        label="登记月份"
        align="center"
        prop="registrationMonth"
      />
      <el-table-column label="单据编号" align="center" prop="registrationNo" />
      <el-table-column label="公司名称" align="center" prop="deptName" />
      <el-table-column
        label="登记状态"
        align="center"
        prop="registrationStatus"
      >
        <template slot-scope="scope">
          <span v-if="scope.row.registrationStatus === 0" class="warning"
            >未确认</span
          >
          <span v-else-if="scope.row.registrationStatus === 1" class="success"
            >已确认</span
          >
          <span v-else-if="scope.row.registrationStatus === 2" class="danger"
            >已取消</span
          >
          <span v-else>{{ scope.row.registrationStatus }}</span>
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
            icon="el-icon-view"
            @click="handleView(scope.row)"
            >查看</el-button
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
      <el-form
        :model="confirmForm"
        label-width="80px"
        class="confirm-form"
        :rules="rules"
      >
        <el-form-item label="公司:" prop="company">
          <el-select
            v-model="confirmForm.company"
            placeholder="请选择公司"
            style="width: 100%"
          >
            <el-option
              v-for="company in companyOptions"
              :key="company.deptId"
              :label="company.deptName"
              :value="company.deptId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="业务员:" prop="salesperson">
          <el-select
            v-model="confirmForm.salesperson"
            placeholder="请选择业务员"
            style="width: 100%"
            multiple
            filterable
          >
            <el-option
              v-for="user in userOptions"
              :key="user.userId"
              :label="user.nickName"
              :value="user.userId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="月份:" prop="month">
          <el-date-picker
            v-model="confirmForm.month"
            type="month"
            placeholder="选择月"
            style="width: 100%"
          />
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
import AddCommissionRegDialog from "./addCommissionReg.vue";
import {
  listSalesmanCommissionRegist,
  addSalesmanCommissionRegist,
} from "@/api/bus/salesmanCommissionRegist.js";
import { listSalesmanCommissionRegistDetail } from "@/api/bus/salesmanCommissionRegistDetail.js";
import { listUser } from "@/api/system/user.js";
import { listDept } from "@/api/system/dept.js";

export default {
  name: "CommissionRegistration",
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
        deptName: null,
        registrationMonth: null,
        registrationStatus: null,
      },
      // 批量登记表单验证
      rules: {
        company: [
          { required: true, message: "请选择登记日期", trigger: "change" },
        ],
        salesperson: [
          { required: true, message: "请选择业务员", trigger: "change" },
        ],
        month: [
          { required: true, message: "请选择时间范围", trigger: "change" },
        ],
      },
      dateRangeTime: [],
      // 确认对话框显示状态
      confirmDialogVisible: false,
      // 确认表单数据
      confirmForm: {
        company: "",
        salesperson: [],
        month: "",
      },
      // 用户选项数据
      userOptions: [],
      // 公司选项数据
      companyOptions: [],
    };
  },
  created() {
    this.getList();
    this.getUserOptions();
    this.getCompanyOptions();
  },
  methods: {
    /** 查询提成登记列表 */
    getList() {
      this.loading = true;
      listSalesmanCommissionRegist(this.queryParams)
        .then((response) => {
          this.registrationList = response.rows;
          this.total = response.total;
          this.loading = false;
        })
        .catch((error) => {
          console.error("获取提成登记列表失败:", error);
          this.$message.error("获取提成登记列表失败");
          this.loading = false;
        });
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
    /** 发起业务员提成 */
    handleBatchRegister() {
      this.confirmDialogVisible = true;
    },

    /** 获取用户选项 */
    getUserOptions() {
      listUser({
        pageNum: 1,
        pageSize: 1000,
      })
        .then((response) => {
          if (response.code === 200) {
            this.userOptions = response.rows.map((user) => ({
              userId: user.userId,
              nickName: user.nickName,
            }));
          }
        })
        .catch((error) => {
          console.error("获取用户列表失败:", error);
          this.$message.error("获取用户列表失败");
        });
    },

    /** 获取公司选项 */
    getCompanyOptions() {
      listDept()
        .then((response) => {
          if (response.code === 200) {
            // 过滤出公司类型的数据（companyType=1）
            this.companyOptions = response.data.filter(
              (item) => item.companyType === 1
            );
          }
        })
        .catch((error) => {
          console.error("获取公司列表失败:", error);
          this.$message.error("获取公司列表失败");
        });
    },
    /** 查看按钮操作 */
    handleView(row) {
      // 调用详情接口获取提成登记明细
      listSalesmanCommissionRegistDetail({ registId: row.id })
        .then((response) => {
          // 将详情数据传递给对话框组件
          this.$refs.openAddCommissionDialog.dialogVisible = true;
          this.$refs.openAddCommissionDialog.commissionData =
            response.rows || [];
        })
        .catch((error) => {
          console.error("获取提成登记明细失败:", error);
          this.$message.error("获取提成登记明细失败");
        });
    },
    /** 确认提交提成登记 */
    handleConfirmSubmit() {
      if (
        !this.confirmForm.company ||
        !this.confirmForm.salesperson ||
        !this.confirmForm.month
      ) {
        this.$message.error("请完善必填信息");
        return;
      }

      // 构建提交数据
      const submitData = {
        deptName: this.confirmForm.company,
        registrationMonth: this.confirmForm.month,
        registrationStatus: 0, // 默认未确认状态
        // 其他字段由后端自动生成
      };

      // 调用新增接口
      addSalesmanCommissionRegist(submitData)
        .then((response) => {
          this.$message.success("提成登记发起成功");
          this.confirmDialogVisible = false;
          this.getList();

          // 重置表单
          this.confirmForm = {
            company: "",
            salesperson: [],
            month: "",
          };
        })
        .catch((error) => {
          console.error("提成登记发起失败:", error);
          this.$message.error("提成登记发起失败");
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
