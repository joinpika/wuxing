<template>
  <div class="container">
    <!-- 搜索表单 -->
    <div class="form-head mb-10">
      <el-form v-show="showSearch" ref="queryForm" :model="queryParams" size="small" :inline="true"
        :label-width="labelWidth">
        <el-form-item label="日期:" prop="settleDateRange">
          <el-date-picker v-model="settleDateRange" class="form-input" value-format="timestamp" type="daterange"
            range-separator="-" start-placeholder="开始时间" end-placeholder="结束时间" />
        </el-form-item>
        <el-form-item label="业务员姓名:" prop="salesmanId">
          <el-select v-model="queryParams.salesmanId" placeholder="请输入查询" clearable class="form-input" filterable
            :remote="true" :remote-method="remoteUser" :loading="loadingUser">
            <el-option v-for="item in salesmanOptions" :key="item.userId" :label="item.nickName" :value="item.userId" />
          </el-select>
        </el-form-item>
        <el-form-item label="公司:" prop="deptId">
          <el-select v-model="queryParams.deptId" placeholder="请选择" class="form-input" clearable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目:" prop="projectId">
          <el-select v-model="queryParams.projectId" placeholder="请输入查询" class="form-input" clearable filterable
            :remote="true" :remote-method="remoteMethod" :loading="loadingSearch">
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
      <el-button type="primary" plain icon="el-icon-download" class="form-btn" size="mini"
        @click="handleExport">导出</el-button>
    </div>

    <!-- 统计表格 -->
    <div class="form-table">
      <el-table v-loading="loading" :data="tableData" style="width: 100%" :span-method="arraySpanMethod" show-summary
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
      </el-table>
      <!-- 分页 -->
      <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
        @pagination="getList" />
    </div>
  </div>
</template>

<script>
import { listCustomerAll, listSalesmanByName } from '@/api/bus/index.js'
import { listOurCompanyAll } from "@/api/bus/index";
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { getdeliveryStatistics } from '@/api/bus/salesmanDelivery.js'
export default {
  name: "ShipmentStatistics",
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
      tableData: [],
      // 查询参数
      queryParams: {
        salesmanId: null,
        deptId: null,
        projectId: null,
        beginTime: null,
        endTime: null,
        pageNum: 1,
        pageSize: 10,
      },
      // 合并单元格的配置
      spanArr: [],
      pos: 0,
      settleDateRange: [],
      total: 0,
    };
  },
  created() {
    this.getCompanyList()
    this.getList();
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
    /** 查询统计列表 */
    getList() {
      this.queryParams.beginTime = this.settleDateRange[0] ? this.settleDateRange[0] : ''
      this.queryParams.endTime = this.settleDateRange[1] ? this.settleDateRange[1] : ''
      getdeliveryStatistics(this.queryParams).then(res => {
        console.log(res, '======业务员发货统计')
        // if (res.code == 200) {
        //   this.tableData = res.data
        //   this.total = res.total
        //   this.loading = false
        //   this.getSpanArr()
        // }
      })
      // this.loading = true;
      // // 模拟数据
      // setTimeout(() => {
      //   this.tableData = [
      //     {
      //       id: 1,
      //       salespersonName: "张三",
      //       department: "业务1部",
      //       company: "同力",
      //       projectName: "项目1",
      //       weight: 400,
      //       rowspan: 3,
      //       isFirst: true,
      //     },
      //     {
      //       id: 2,
      //       salespersonName: "张三",
      //       department: "销售部",
      //       company: "吾兴运营管理",
      //       projectName: "项目1",
      //       weight: 400,
      //       rowspan: 0,
      //       isFirst: false,
      //     },
      //     {
      //       id: 3,
      //       salespersonName: "李四",
      //       department: "业务1部",
      //       company: "同力",
      //       projectName: "项目1",
      //       weight: 400,
      //       rowspan: 0,
      //       isFirst: false,
      //     },
      //     {
      //       id: 4,
      //       salespersonName: "李四",
      //       department: "业务1部",
      //       company: "同力",
      //       projectName: "项目2",
      //       weight: 600,
      //       rowspan: 1,
      //       isFirst: true,
      //     },
      //   ];
      //   this.loading = false;
      //   this.getSpanArr();
      // }, 500);
    },

    /** 计算合并单元格 */
    getSpanArr() {
      this.spanArr = [];
      this.pos = 0;

      for (let i = 0; i < this.tableData.length; i++) {
        if (i === 0) {
          // 初始化第一个元素
          this.spanArr.push([1, 1, 1]); // [salespersonName, department, company]
          this.pos = 0;
        } else {
          // 判断当前元素与上一个元素是否相同
          const current = this.tableData[i];
          const previous = this.tableData[i - 1];

          // 检查三个字段是否都相同
          const isSalespersonSame =
            current.salespersonName === previous.salespersonName;
          const isDepartmentSame = current.department === previous.department;
          const isCompanySame = current.company === previous.company;

          if (isSalespersonSame && isDepartmentSame && isCompanySame) {
            // 三个字段都相同，增加合并数
            this.spanArr[this.pos][0] += 1;
            this.spanArr[this.pos][1] += 1;
            this.spanArr[this.pos][2] += 1;
            this.spanArr.push([0, 0, 0]);
          } else {
            // 不完全相同，重新开始计数
            this.spanArr.push([1, 1, 1]);
            this.pos = i;
          }
        }
      }
    },

    /** 合并单元格方法 */
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      // 确保 spanArr 存在且有对应索引的数据
      if (!this.spanArr || !this.spanArr[rowIndex]) {
        return {
          rowspan: 1,
          colspan: 1,
        };
      }

      if (columnIndex === 0) {
        // 业务员姓名列
        const _row = this.spanArr[rowIndex][0];
        const _col = _row > 0 ? 1 : 0;
        return {
          rowspan: _row,
          colspan: _col,
        };
      } else if (columnIndex === 1) {
        // 部门列
        const _row = this.spanArr[rowIndex][1];
        const _col = _row > 0 ? 1 : 0;
        return {
          rowspan: _row,
          colspan: _col,
        };
      } else if (columnIndex === 2) {
        // 公司列
        const _row = this.spanArr[rowIndex][2];
        const _col = _row > 0 ? 1 : 0;
        return {
          rowspan: _row,
          colspan: _col,
        };
      }
    },

    /** 自定义合计行 */
    getSummaries(param) {
      const { columns, data } = param;
      const sums = [];
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计";
          return;
        }
        if (index === 4) {
          // 重量列
          const values = data.map((item) => Number(item.weight));
          if (!values.every((value) => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr);
              if (!isNaN(value)) {
                return prev + curr;
              } else {
                return prev;
              }
            }, 0);
          } else {
            sums[index] = "";
          }
          return;
        }
        sums[index] = "";
      });
      return sums;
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
    /** 搜索按钮操作 */
    handleQuery() {
      this.getList();
    },

    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },

    /** 导出按钮操作 */
    handleExport() {
      this.download(
        "bus/salesmanDeliveryStatistics/export",
        {
          ...this.queryParams,
        },
        `shipmentStatistics_${new Date().getTime()}.xlsx`
      );
    },
  },
};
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
