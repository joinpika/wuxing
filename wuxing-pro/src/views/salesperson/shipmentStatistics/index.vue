<template>
  <div class="container">
    <!-- 搜索表单 -->
    <div class="form-head mb-10">
      <el-form
        v-show="showSearch"
        ref="queryForm"
        :model="queryParams"
        size="small"
        :inline="true"
        :label-width="labelWidth"
      >
        <el-form-item label="日期:" prop="settleDateRange">
          <el-date-picker
            v-model="settleDateRange"
            class="form-input"
            value-format="timestamp"
            type="daterange"
            range-separator="-"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
          />
        </el-form-item>
        <el-form-item label="业务员姓名:" prop="salesmanId">
          <el-select
            v-model="queryParams.salesmanId"
            placeholder="请输入查询"
            clearable
            class="form-input"
            filterable
            :remote="true"
            :remote-method="remoteUser"
            :loading="loadingUser"
          >
            <el-option v-for="item in salesmanOptions" :key="item.userId" :label="item.nickName" :value="item.userId" />
          </el-select>
        </el-form-item>
        <el-form-item label="公司:" prop="deptId">
          <el-select v-model="queryParams.deptId" placeholder="请选择" class="form-input" filterable clearable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目:" prop="projectId">
          <el-select
            v-model="queryParams.projectId"
            placeholder="请输入查询"
            class="form-input"
            clearable
            filterable
            :remote="true"
            :remote-method="remoteMethod"
            :loading="loadingSearch"
          >
            <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮 -->
    <div class="form-function btn-group">
      <el-button
        type="primary"
        plain
        icon="el-icon-download"
        class="form-btn"
        size="mini"
        @click="handleExport"
      >导出</el-button>
    </div>

    <!-- 统计表格 -->
    <div class="form-table">
      <!-- <el-table v-loading="loading" :data="tableData" style="width: 100%" :span-method="arraySpanMethod" show-summary :summary-method="getTableSummaries"
        :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column label="业务员姓名" align="center" prop="salespersonName" />
        <el-table-column label="部门" align="center" prop="department" />
        <el-table-column label="公司" align="center" prop="company" />
        <el-table-column label="项目名称" align="center" prop="projectName" />
        <el-table-column label="重量" align="center" prop="weight">
          <template slot-scope="scope">
            <span :style="{ color: scope.row.isTotal ? '#409EFF' : '#606266' }">
              {{ scope.row.weight }}
            </span>
          </template>
</el-table-column>
</el-table> -->
      <el-table :data="tableData" border style="width: 100%" class="custom-table" :span-method="arraySpanMethod" max-height="600">
        <el-table-column prop="salesman" label="业务员姓名" align="center" />
        <el-table-column prop="phone" label="手机号" align="center" />
        <el-table-column prop="department" label="部门" align="center" />
        <el-table-column prop="company" label="公司" align="center" />
        <el-table-column prop="project" label="项目名称" align="center" />
        <el-table-column prop="weight" label="重量" align="center" />
      </el-table>
      <!-- 分页 -->
      <!-- <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
        @pagination="getList" /> -->
    </div>
  </div>
</template>

<script>
import { listCustomerAll, listSalesmanByName } from '@/api/bus/index.js'
import { listOurCompanyAll } from '@/api/bus/index'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { getdeliveryStatistics } from '@/api/bus/salesmanDelivery.js'
export default {
  name: 'ShipmentStatistics',
  data() {
    return {
      labelWidth: '100px',
      // 遮罩层
      loading: false,
      // 显示搜索条件
      showSearch: true,
      loadingUser: false,
      loadingSearch: false,
      salesmanOptions: [],
      companyOptions: [],
      projectOptions: [],
      // 统计表格数据
      tableData: [
        {
          id: 1,
          salesman: '张三',
          department: '业务1部',
          company: '周力',
          project: '项目1',
          weight: 400,
          phone: '13800000000'
        },
        {
          id: 1,
          salesman: '张三',
          department: '销售部',
          company: '周力',
          project: '项目1',
          weight: 400,
          phone: '13800000000'
        },
        {
          id: 2,
          salesman: '李四',
          department: '销售部',
          company: '否兴',
          project: '项目1',
          weight: 400,
          phone: '138000000001'
        },
        {
          id: 3,
          salesman: '李四',
          department: '业务1部',
          company: '周力',
          project: '项目2',
          weight: 600,
          phone: '138000000001'
        },
        {
          id: 1,
          salesman: '张三',
          department: '业务1部',
          company: '周力',
          project: '项目1',
          weight: 400,
          phone: '138000000000'
        },
        {
          id: 2,
          salesman: '李四',
          department: '销售部',
          company: '否兴',
          project: '项目1',
          weight: 400,
          phone: '138000000001'
        },
        {
          id: 3,
          salesman: '李五',
          department: '业务1部',
          company: '周力',
          project: '项目2',
          weight: 600,
          phone: '138000000002'
        },
        {
          id: 3,
          salesman: '李五',
          department: '业务1部',
          company: '周力',
          project: '项目2',
          weight: 600,
          phone: '138000000003'
        },
        {
          id: 3,
          salesman: '李五',
          department: '业务1部',
          company: '周力',
          project: '项目2',
          weight: 600,
          phone: '138000000002'
        },
        {
          id: 3,
          salesman: '李五',
          department: '业务1部',
          company: '周力',
          project: '项目2',
          weight: 600,
          phone: '138000000003'
        }

      ],
      // 查询参数
      queryParams: {
        salesmanId: null,
        deptId: null,
        projectId: null,
        beginTime: null,
        endTime: null,
        pageNum: 1,
        pageSize: 100
      },
      // 合并单元格的配置
      spanArr: [],
      pos: 0,
      settleDateRange: [],
      total: 0
    }
  },
  created() {
    this.getCompanyList()
    // this.getList();
    // 初始化时调用getSpanArr计算合并规则
    // this.getSpanArr();
  },
  methods: {
    getCompanyList() {
      listOurCompanyAll().then(res => {
        console.log(res, '========所有本方公司')
        if (res.code == 200) {
          this.companyOptions = res.data
        }
      })
    },
    // /** 查询统计列表 */
    // getList() {
    //   this.queryParams.beginTime = this.settleDateRange[0] ? this.settleDateRange[0] : ''
    //   this.queryParams.endTime = this.settleDateRange[1] ? this.settleDateRange[1] : ''
    //   getdeliveryStatistics(this.queryParams).then(res => {
    //     console.log(res, '======业务员发货统计')
    //     // if (res.code == 200) {
    //     //   this.tableData = res.data
    //     //   this.total = res.total
    //     //   this.loading = false
    //     //   this.getSpanArr()
    //     // }
    //   })

    //   // 调用getSpanArr方法计算合并规则（基于当前模拟数据）
    //   this.getSpanArr();
    // },

    arraySpanMethod() {

    },

    remoteUser(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.salesmanOptions = []
        return
      }
      // 设置加载状态
      this.loadingUser = true
      // 调用项目库接口查询数据
      listSalesmanByName({
        userName: query
      }).then(res => {
        console.log(res, '========查询业务员结果')
        if (res.code == 200) {
          this.salesmanOptions = res.rows || []
        } else {
          this.salesmanOptions = []
        }
      }).catch(error => {
        this.salesmanOptions = []
      }).finally(() => {
        this.loadingUser = false
      })
    },
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loadingSearch = true
      // 调用项目库接口查询数据
      listProjectLibrary({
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
        this.loadingSearch = false
      })
    },
    /** 搜索按钮操作 */
    handleQuery() {
      // this.getList();
      // 搜索时重新计算合并规则
      // this.getSpanArr();
    },

    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm')
      this.handleQuery()
    },

    /** 导出按钮操作 */
    handleExport() {
      this.download(
        'bus/salesmanDeliveryStatistics/export',
        {
          ...this.queryParams
        },
        `shipmentStatistics_${new Date().getTime()}.xlsx`
      )
    }
  }
}
</script>

<style scoped>
.form-input {
  width: 220px;
}

.mb8 {
  margin-bottom: 8px;
}

.el-table {
  font-size: 14px;
}

.el-form-item {
  margin-bottom: 10px;
}

/* 合计行样式 */
.el-table__footer-wrapper .el-table__footer .cell {
  font-weight: bold;
  color: #409eff;
}

/* 表格边框样式 */
.el-table--border .el-table__cell {
  border-right: 1px solid #ebeef5;
}

.el-table--border .el-table__header th:first-child .cell,
.el-table--border .el-table__body td:first-child .cell,
.el-table--border .el-table__footer td:first-child .cell {
  padding-left: 10px;
}
</style>
