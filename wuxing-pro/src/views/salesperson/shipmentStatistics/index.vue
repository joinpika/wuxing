<template>
  <div class="app-container">
    <!-- 搜索表单 -->
    <el-form
      v-show="showSearch"
      ref="queryForm"
      :model="queryParams"
      size="small"
      :inline="true"
      label-width="60px"
    >
      <el-form-item label="日期:" prop="dateRange">
        <!-- <el-date-picker v-model="dateRange" style="width: 240px" value-format="timestamp" type="daterange" range-separator="-" start-placeholder="开始时间" end-placeholder="结束时间" ></el-date-picker> -->
        <!-- <el-date-picker v-model="dateRangeTime" style="width: 240px" value-format="timestamp" type="datetimerange" range-separator="-" start-placeholder="开始时间" end-placeholder="结束时间" :default-time="['00:00:00', '23:59:59']"></el-date-picker> -->
        <el-date-picker
          v-model="dateRangeTime"
          style="width: 240px"
          value-format="timestamp"
          type="daterange"
          range-separator="-"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
        />
      </el-form-item>
      <el-form-item label="业务员:" prop="salesperson">
        <el-select
          v-model="queryParams.salesperson"
          placeholder="请选择"
          clearable
          style="width: 150px"
        >
          <el-option label="全部" value="" />
          <el-option label="张三" value="张三" />
          <el-option label="李四" value="李四" />
        </el-select>
      </el-form-item>
      <el-form-item label="公司:" prop="company">
        <el-select
          v-model="queryParams.company"
          placeholder="请选择"
          clearable
          style="width: 150px"
        >
          <el-option label="全部" value="" />
          <el-option label="青兴" value="青兴" />
          <el-option label="青兴2" value="青兴2" />
        </el-select>
      </el-form-item>
      <el-form-item label="项目:" prop="project">
        <el-select
          v-model="queryParams.project"
          placeholder="请选择"
          clearable
          style="width: 150px"
        >
          <el-option label="全部" value="" />
          <el-option label="项目1" value="项目1" />
          <el-option label="项目2" value="项目2" />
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
        <el-button
          type="primary"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          >导出</el-button
        >
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>

    <!-- 统计表格 -->
    <el-table
      v-loading="loading"
      :data="statisticsList"
      border
      style="width: 100%"
      :span-method="arraySpanMethod"
      show-summary
      :summary-method="getSummaries"
    >
      <el-table-column
        label="业务员姓名"
        align="center"
        prop="salespersonName"
      />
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
  </div>
</template>

<script>
export default {
  name: "ShipmentStatistics",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 统计表格数据
      statisticsList: [],
      // 查询参数
      queryParams: {
        dateRange: "",
        salesperson: null,
        company: null,
        project: null,
      },
      // 合并单元格的配置
      spanArr: [],
      pos: 0,
      dateRangeTime: [],
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询统计列表 */
    getList() {
      this.loading = true;
      // 模拟数据
      setTimeout(() => {
        this.statisticsList = [
          {
            id: 1,
            salespersonName: "张三",
            department: "业务1部",
            company: "同力",
            projectName: "项目1",
            weight: 400,
            rowspan: 3,
            isFirst: true,
          },
          {
            id: 2,
            salespersonName: "张三",
            department: "销售部",
            company: "吾兴运营管理",
            projectName: "项目1",
            weight: 400,
            rowspan: 0,
            isFirst: false,
          },
          {
            id: 3,
            salespersonName: "李四",
            department: "业务1部",
            company: "同力",
            projectName: "项目1",
            weight: 400,
            rowspan: 0,
            isFirst: false,
          },
          {
            id: 4,
            salespersonName: "李四",
            department: "业务1部",
            company: "同力",
            projectName: "项目2",
            weight: 600,
            rowspan: 1,
            isFirst: true,
          },
        ];
        this.loading = false;
        this.getSpanArr();
      }, 500);
    },

    /** 计算合并单元格 */
    getSpanArr() {
      this.spanArr = [];
      this.pos = 0;

      for (let i = 0; i < this.statisticsList.length; i++) {
        if (i === 0) {
          // 初始化第一个元素
          this.spanArr.push([1, 1, 1]); // [salespersonName, department, company]
          this.pos = 0;
        } else {
          // 判断当前元素与上一个元素是否相同
          const current = this.statisticsList[i];
          const previous = this.statisticsList[i - 1];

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
