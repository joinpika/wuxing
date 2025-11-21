<template>
  <div class="container">
    <div class="form-head mb-10">
      <el-form v-show="showSearch" ref="queryForm" :model="queryParams" :inline="true" :label-width="labelWidth">
        <el-form-item label="业务员" prop="salesmanId">
          <el-select v-model="queryParams.salesmanId" placeholder="请输入查询" clearable class="form-input" filterable
            :remote="true" :remote-method="remoteUser" :loading="loadingUser">
            <el-option v-for="item in salesmanOptions" :key="item.userId" :label="item.nickName" :value="item.userId" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目" prop="projectId">
          <el-select v-model="queryParams.projectId" placeholder="请输入查询" class="form-input" clearable filterable
            :remote="true" :remote-method="remoteMethod" :loading="loadingSearch">
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="月份" prop="ownDate">
          <el-date-picker v-model="queryParams.ownDate" type="month" placeholder="请选择" value-format="yyyy-MM"
            class="form-input" clearable />
        </el-form-item>
        <el-form-item label="前期提成是否推送" prop="earlyPush">
          <el-select v-model="queryParams.earlyPush" placeholder="请选择状态" clearable class="form-input">
            <el-option label="已推送" value="1" />
            <el-option label="未推送" value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label="后期提成是否推送" prop="latePush">
          <el-select v-model="queryParams.latePush" placeholder="请选择状态" clearable class="form-input">
            <el-option label="已推送" value="1" />
            <el-option label="未推送" value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="form-function btn-group">
      <el-button v-hasPermi="['salesperson:push:prePush']" type="primary" plain icon="el-icon-s-promotion" size="mini"
        @click="handlePrePush">前期提成推送</el-button>
      <el-button v-hasPermi="['salesperson:push:postPush']" type="success" plain icon="el-icon-s-promotion" size="mini"
        @click="handlePostPush">后期提成推送</el-button>
      <el-button v-hasPermi="['salesperson:push:export']" type="warning" plain icon="el-icon-download" size="mini"
        @click="handleExport">导出</el-button>
      <el-button v-hasPermi="['salesperson:push:import']" type="info" plain icon="el-icon-upload2" size="mini"
        @click="handleImport">导入</el-button>
    </div>

    <div class="form-table">
      <el-table v-loading="loading" :data="tableData" style="width: 100%" :scroll="{ x: 2000 }"
        @selection-change="handleSelectionChange">
        <el-table-column label="月份" align="center" prop="month" width="100" fixed="left" />
        <el-table-column label="业务员姓名" align="center" prop="salespersonName" width="120" fixed="left" />
        <el-table-column label="滞纳金和其他扣款" align="center" prop="lateFeeAndDeduction" width="150">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.lateFeeAndDeduction) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="公司" align="center" prop="company" width="120" />
        <el-table-column label="项目" align="center" prop="project" width="120" />
        <el-table-column label="发货量" align="center" prop="deliveryQuantity" width="100">
          <template slot-scope="scope">
            <span>{{ formatQuantity(scope.row.deliveryQuantity) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="提成前期单价" align="center" prop="preCommissionPrice" width="120">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.preCommissionPrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="前期金额" align="center" prop="preAmount" width="120">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.preAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="总金额" align="center" prop="totalAmount" width="120">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.totalAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="前期提成是否推送" align="center" prop="prePushStatus" width="140">
          <template slot-scope="scope">
            <el-tag :type="getPushStatusType(scope.row.prePushStatus)" effect="plain">
              {{ getPushStatusText(scope.row.prePushStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="提成后期单价" align="center" prop="postCommissionPrice" width="120">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.postCommissionPrice) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="后期金额" align="center" prop="postAmount" width="120">
          <template slot-scope="scope">
            <span>{{ formatAmount(scope.row.postAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="后期提成是否推送" align="center" prop="postPushStatus" width="140">
          <template slot-scope="scope">
            <el-tag :type="getPushStatusType(scope.row.postPushStatus)" effect="plain">
              {{ getPushStatusText(scope.row.postPushStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="业务员是否确认（前期）" align="center" prop="preConfirmStatus" width="160">
          <template slot-scope="scope">
            <el-tag :type="getConfirmStatusType(scope.row.preConfirmStatus)" effect="plain">
              {{ getConfirmStatusText(scope.row.preConfirmStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="业务员是否确认（后期）" align="center" prop="postConfirmStatus" width="160">
          <template slot-scope="scope">
            <el-tag :type="getConfirmStatusType(scope.row.postConfirmStatus)" effect="plain">
              {{ getConfirmStatusText(scope.row.postConfirmStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="150" fixed="right">
          <template slot-scope="scope">
            <el-button v-hasPermi="['salesperson:push:edit']" size="mini" type="text" icon="el-icon-edit"
              @click="handleEdit(scope.row)">编辑</el-button>
            <el-button v-hasPermi="['salesperson:push:view']" size="mini" type="text" icon="el-icon-view"
              @click="handleView(scope.row)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
        @pagination="getList" />
    </div>

  </div>
</template>

<script>
import { listSalesmanByName } from '@/api/bus/index.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { salesmanRegistDetail } from "@/api/bus/salesmanCommissionRegistDetail.js";

export default {
  name: "Push",
  data() {
    return {
      labelWidth: '150px',
      // 遮罩层
      loading: false,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 推送表格数据
      tableData: [],
      // 业务员选项
      salespersonOptions: [],
      loadingUser: false,
      loadingSearch: false,
      // 项目选项
      projectOptions: [],
      salesmanOptions: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        salesmanId: null,
        projectId: null,
        ownDate: '',
        earlyPush: null,
        latePush: null,
      },
      selectList: [],
    };
  },
  created() {
    this.getList();
    this.getSalespersonOptions();
    this.getProjectOptions();
  },
  methods: {
    /** 查询推送列表 */
    getList() {
      // this.loading = true;
      // 模拟数据，实际项目中需要调用API
      // setTimeout(() => {
      //   this.tableData = [
      //     {
      //       id: 1,
      //       month: "2024-01",
      //       salespersonName: "张三",
      //       lateFeeAndDeduction: 500.0,
      //       company: "本公司",
      //       project: "项目A",
      //       deliveryQuantity: 1000,
      //       preCommissionPrice: 10.0,
      //       preAmount: 10000.0,
      //       totalAmount: 15000.0,
      //       prePushStatus: "pushed",
      //       postCommissionPrice: 5.0,
      //       postAmount: 5000.0,
      //       postPushStatus: "not_pushed",
      //       preConfirmStatus: "confirmed",
      //       postConfirmStatus: "not_confirmed",
      //     },
      //     {
      //       id: 2,
      //       month: "2024-01",
      //       salespersonName: "李四",
      //       lateFeeAndDeduction: 300.0,
      //       company: "本公司",
      //       project: "项目B",
      //       deliveryQuantity: 800,
      //       preCommissionPrice: 8.0,
      //       preAmount: 6400.0,
      //       totalAmount: 9600.0,
      //       prePushStatus: "pushed",
      //       postCommissionPrice: 4.0,
      //       postAmount: 3200.0,
      //       postPushStatus: "pushed",
      //       preConfirmStatus: "confirmed",
      //       postConfirmStatus: "confirmed",
      //     },
      //     {
      //       id: 3,
      //       month: "2024-02",
      //       salespersonName: "王五",
      //       lateFeeAndDeduction: 200.0,
      //       company: "本公司",
      //       project: "项目A",
      //       deliveryQuantity: 1200,
      //       preCommissionPrice: 12.0,
      //       preAmount: 14400.0,
      //       totalAmount: 21600.0,
      //       prePushStatus: "not_pushed",
      //       postCommissionPrice: 6.0,
      //       postAmount: 7200.0,
      //       postPushStatus: "not_pushed",
      //       preConfirmStatus: "not_confirmed",
      //       postConfirmStatus: "not_confirmed",
      //     },
      //   ];
      //   this.total = this.tableData.length;
      //   this.loading = false;
      // }, 500);
      salesmanRegistDetail(this.queryParams).then(res => {
        console.log(res, '========查询推送结果')
        //   if (res.code == 200) {
        //     this.tableData = res.data || [];
        //     this.total = this.tableData.length;
        //     this.loading = false;
        //   } else {
        //     this.tableData = [];
        //     this.total = 0;
        //     this.loading = false;
        //   }
        // }).catch(error => {
        //   this.tableData = [];
        //   this.total = 0;
        //   this.loading = false;
      });
    },
    handlePrePush(row) {
      if (!this.selectList.length) {
        this.$message({
          message: '请选择前期要推送的记录',
          type: 'warning'
        })
        return
      }
    },
    handlePostPush(row) {
      if (!this.selectList.length) {
        this.$message({
          message: '请选择后期要推送的记录',
          type: 'warning'
        })
        return
      }

    },
    handleSelectionChange(selection) {
      this.selectList = selection
    },
    /** 获取业务员选项 */
    getSalespersonOptions() {
      // 模拟获取业务员列表，实际项目中需要调用API
      this.salespersonOptions = [
        { value: "张三", label: "张三" },
        { value: "李四", label: "李四" },
        { value: "王五", label: "王五" },
        { value: "赵六", label: "赵六" },
      ];
    },
    /** 获取项目选项 */
    getProjectOptions() {
      // 模拟获取项目列表，实际项目中需要调用API
      this.projectOptions = [
        { value: "项目A", label: "项目A" },
        { value: "项目B", label: "项目B" },
        { value: "项目C", label: "项目C" },
      ];
    },
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = [];
        return;
      }
      // 设置加载状态
      this.loadingSearch = true;
      // 调用项目库接口查询数据
      listProjectLibrary({
        projectName: query
      }).then(res => {
        console.log(res, '========查询项目结果')
        if (res.code == 200) {
          this.projectOptions = res.rows || [];
        } else {
          this.projectOptions = [];
        }
      }).catch(error => {
        this.projectOptions = [];
      }).finally(() => {
        this.loadingSearch = false;
      });
    },
    remoteUser(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.salesmanOptions = [];
        return;
      }
      // 设置加载状态
      this.loadingUser = true;
      // 调用项目库接口查询数据
      listSalesmanByName({
        userName: query
      }).then(res => {
        console.log(res, '========查询业务员结果')
        if (res.code == 200) {
          this.salesmanOptions = res.rows || [];
        } else {
          this.salesmanOptions = [];
        }
      }).catch(error => {
        this.salesmanOptions = [];
      }).finally(() => {
        this.loadingUser = false;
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
    /** 新增按钮操作 */
    handleAdd() {
      // 新增推送记录逻辑
      this.$message.info("新增推送记录功能待实现");
    },
    /** 导出按钮操作 */
    handleExport() {
      // 导出推送记录逻辑
      this.$message.info("导出推送记录功能待实现");
    },
    /** 导入按钮操作 */
    handleImport() {
      // 导入推送记录逻辑
      this.$message.info("导入推送记录功能待实现");
    },
    /** 编辑按钮操作 */
    handleEdit(row) {
      // 编辑推送记录逻辑
      this.$message.info(`编辑推送记录：${row.id}`);
    },
    /** 查看按钮操作 */
    handleView(row) {
      // 查看详情逻辑
      this.$message.info(`查看推送记录：${row.id}`);
    },
    /** 格式化金额 */
    formatAmount(amount) {
      if (!amount) return "0.00";
      return new Intl.NumberFormat("zh-CN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(amount);
    },
    /** 格式化数量 */
    formatQuantity(quantity) {
      if (!quantity) return "0";
      return new Intl.NumberFormat("zh-CN").format(quantity);
    },
    /** 获取推送状态类型 */
    getPushStatusType(status) {
      const statusMap = {
        pushed: "success",
        not_pushed: "warning",
      };
      return statusMap[status] || "info";
    },
    /** 获取推送状态文本 */
    getPushStatusText(status) {
      const statusMap = {
        pushed: "已推送",
        not_pushed: "未推送",
      };
      return statusMap[status] || "未知";
    },
    /** 获取确认状态类型 */
    getConfirmStatusType(status) {
      const statusMap = {
        confirmed: "success",
        not_confirmed: "warning",
      };
      return statusMap[status] || "info";
    },
    /** 获取确认状态文本 */
    getConfirmStatusText(status) {
      const statusMap = {
        confirmed: "已确认",
        not_confirmed: "未确认",
      };
      return statusMap[status] || "未知";
    },
  },
};
</script>

<style lang="scss" scoped></style>
