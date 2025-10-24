<template>
  <div class="app-container">
    <!-- 搜索表单 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="90px">
      <el-form-item label="业务员姓名:" prop="salespersonName">
        <el-select v-model="queryParams.salespersonName" placeholder="1" clearable style="width: 150px">
          <el-option label="1" value="1"></el-option>
          <el-option label="张三" value="张三"></el-option>
          <el-option label="李四" value="李四"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="客户名称:" prop="customerName">
        <el-select v-model="queryParams.customerName" placeholder="1" clearable style="width: 150px">
          <el-option label="1" value="1"></el-option>
          <el-option label="客户A" value="客户A"></el-option>
          <el-option label="客户B" value="客户B"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="项目名称:" prop="projectName">
        <el-select v-model="queryParams.projectName" placeholder="1" clearable style="width: 150px">
          <el-option label="1" value="1"></el-option>
          <el-option label="项目A" value="项目A"></el-option>
          <el-option label="项目B" value="项目B"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="产品名称:" prop="productName">
        <el-select v-model="queryParams.productName" placeholder="1" clearable style="width: 150px">
          <el-option label="1" value="1"></el-option>
          <el-option label="产品A" value="产品A"></el-option>
          <el-option label="产品B" value="产品B"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="时间:" prop="timeRange">
        <el-date-picker v-model="dispatchTimeDown" style="width: 240px" value-format="timestamp" type="datetimerange" range-separator="-" start-placeholder="开始时间" end-placeholder="结束时间" :default-time="['00:00:00', '23:59:59']"></el-date-picker>
      </el-form-item>
      <el-form-item class="earchBox" label="登记状态:">
        <el-select v-model="queryParams.isServiceJiesuan" placeholder="请选择" clearable style="width: 240px">
          <el-option v-for="item in statusOption" :key="item.value" :label="item.label" :value="item.value" />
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
        <el-button type="primary" plain icon="el-icon-download" size="mini" @click="handleExport">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <!-- 数据表格 -->
    <el-table v-loading="loading" :data="shippingList" border style="width: 100%">
      <el-table-column label="业务员姓名" align="center" prop="salespersonName"  />
      <el-table-column label="部门" align="center" prop="department"  />
      <el-table-column label="公司" align="center" prop="company"  />
      <el-table-column label="客户名称" align="center" prop="customerName" />
      <el-table-column label="项目名称" align="center" prop="platformName" />
      <el-table-column label="品种" align="center" prop="brand" />
      <el-table-column label="材质" align="center" prop="material"  />
      <el-table-column label="重量" align="center" prop="weight" />
      <el-table-column label="类型" align="center" prop="type">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.type === '实车'" type="success">实车</el-tag>
          <el-tag v-else-if="scope.row.type === '代车'" type="warning">代车</el-tag>
          <el-tag v-else type="info">{{ scope.row.type }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="经算单号" align="center" prop="businessNumber" width="100" />
      <el-table-column label="经算日期" align="center" prop="businessDate" width="100">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.businessDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="提成登记状态" align="center" prop="businessStatus" width="100">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.businessStatus === '已结算'" type="success">已结算</el-tag>
          <el-tag v-else-if="scope.row.businessStatus === '未结算'" type="warning">未结算</el-tag>
          <el-tag v-else-if="scope.row.businessStatus === '未确定'" type="info">未确定</el-tag>
          <el-tag v-else type="info">{{ scope.row.businessStatus }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="设计费登记状态" align="center" prop="designStatus" width="120">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.designStatus === '已设计'" type="success">已设计</el-tag>
          <el-tag v-else-if="scope.row.designStatus === '未设计'" type="warning">未设计</el-tag>
          <el-tag v-else-if="scope.row.designStatus === '未确定'" type="info">未确定</el-tag>
          <el-tag v-else type="info">{{ scope.row.designStatus }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="佣金登记状态" align="center" prop="otherRequirements" width="120">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.otherRequirements === '已确定'" type="success">已确定</el-tag>
          <el-tag v-else-if="scope.row.otherRequirements === '未确定'" type="warning">未确定</el-tag>
          <el-tag v-else type="info">{{ scope.row.otherRequirements }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="其他费用登记状态" align="center" prop="otherRequirements" width="120">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.otherRequirements === '已确定'" type="success">已确定</el-tag>
          <el-tag v-else-if="scope.row.otherRequirements === '未确定'" type="warning">未确定</el-tag>
          <el-tag v-else type="info">{{ scope.row.otherRequirements }}</el-tag>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize" @pagination="getList" />
  </div>
</template>

<script>
export default {
  name: 'ShippingDetails',
  data() {
    return {
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 发货明细表格数据
      shippingList: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        salespersonName: null,
        customerName: null,
        projectName: null,
        productName: null,
        timeType: null,
        timeStatus: null,
      },
      dispatchTimeDown: [],
      statusOption: [
        { value: '已结算', label: '已结算' },
        { value: '未结算', label: '未结算' },
        { value: '未确定', label: '未确定' },
      ],
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询发货明细列表 */
    getList() {
      this.loading = true;
      // 模拟数据
      setTimeout(() => {
        this.shippingList = [
          {
            id: 1,
            salespersonName: '张三',
            department: '业务部',
            company: '青兴',
            customerName: 'XXX',
            platformName: 'XXX',
            brand: '德龙',
            material: 'HG567',
            weight: '400',
            type: '实车',
            businessNumber: '2938929',
            businessDate: '2025-08-19',
            businessStatus: '已结算',
            designStatus: '已设计',
            otherRequirements: '已确定',
          },
          {
            id: 2,
            salespersonName: '张三',
            department: '业务部',
            company: '青兴',
            customerName: 'XXX',
            platformName: 'XXX',
            brand: '德龙',
            material: 'HG568',
            weight: '400',
            type: '代车',
            businessNumber: '2938929',
            businessDate: '2025-08-19',
            businessStatus: '未结算',
            designStatus: '未设计',
            otherRequirements: '未确定',
          },
          {
            id: 3,
            salespersonName: '张三',
            department: '业务部',
            company: '青兴',
            customerName: 'XXX',
            platformName: 'XXX',
            brand: '德龙',
            material: 'HG567',
            weight: '400',
            type: '代车',
            businessNumber: '2938929',
            businessDate: '2025-08-19',
            businessStatus: '未结算',
            designStatus: '未确定',
            otherRequirements: '未确定',
          },
        ];
        this.total = this.shippingList.length;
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
    /** 导出按钮操作 */
    handleExport() {
      this.$message.info('导出功能待开发');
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
  font-size: 12px;
}

.el-table .cell {
  padding: 0 5px;
}

.el-form-item {
  margin-bottom: 10px;
}

.el-tag {
  font-size: 12px;
}
</style>
