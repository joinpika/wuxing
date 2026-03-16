<template>
  <div class="container">
    <div class="padding-form pt-20">
      <el-form
        v-show="showSearch"
        ref="queryForm"
        :model="queryParams"
        size="small"
        :inline="true"
        :label-width="labelWidth"
        @submit.native.prevent
      >
        <el-form-item label="月份：" prop="ownMonth">
          <el-input
            v-model="queryParams.ownMonth"
            placeholder="请输入月份(YYYY-MM)"
            clearable
            @keyup.enter.native.prevent="handleQuery"
          />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['bus:BusProjectFeeSummary:add']">新增</el-button>
      </el-col>
    </el-row> -->
    <div class="form-table">
      <el-table ref="mainTable" v-loading="loading" show-summary :summary-method="getTableSummaries" :header-cell-style="{ backgroundColor: '#f5f7fa' }" :data="BusProjectFeeSummaryList" max-height="600" border @selection-change="handleSelectionChange" @row-click="handleRowClick">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="月份" align="center" prop="ownMonth" />
        <el-table-column label="费用名称" align="center" prop="feeName" />
        <el-table-column label="统计结果" align="center" prop="statResult" />
        <el-table-column label="是否确认" align="center" prop="confirmFlag">
          <template slot-scope="scope">
            <span>{{ scope.row.confirmFlag === 0 ? '否' : '是' }}</span>
          </template>
        </el-table-column>
        <el-table-column label="创建时间" align="center" prop="createTime" />
        <el-table-column label="确认时间" align="center" prop="confirmTime">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.confirmTime, '{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="确认人" align="center" prop="confirmUserId" />
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template slot-scope="scope">
            <el-button
              v-if="scope.row.confirmFlag == 0"
              v-hasPermi="['bus:BusProjectFeeSummary:edit']"
              size="mini"
              type="text"
              icon="el-icon-edit"
              @click="handleUpdate(scope.row)"
            >确认</el-button>
            <el-button
              v-hasPermi="['bus:BusProjectFeeSummary:remove']"
              size="mini"
              type="text"
              icon="el-icon-refresh"
              style="color: #f56c6c;"
              @click="handleDelete(scope.row)"
            >重新生成</el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="queryParams.pageNum"
        :limit.sync="queryParams.pageSize"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList"
      />
    </div>

    <!-- 添加或修改项目费用月度汇总对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="月份(YYYY-MM)" prop="ownMonth">
          <el-input v-model="form.ownMonth" placeholder="请输入月份(YYYY-MM)" />
        </el-form-item>
        <el-form-item label="费用名称" prop="feeName">
          <el-input v-model="form.feeName" placeholder="请输入费用名称" />
        </el-form-item>
        <el-form-item label="统计结果(已完成/处理中/...)" prop="statResult">
          <el-input v-model="form.statResult" placeholder="请输入统计结果(已完成/处理中/...)" />
        </el-form-item>
        <el-form-item label="是否确认：0-否 1-是" prop="confirmFlag">
          <el-input v-model="form.confirmFlag" placeholder="请输入是否确认：0-否 1-是" />
        </el-form-item>
        <el-form-item label="确认人ID" prop="confirmUserId">
          <el-input v-model="form.confirmUserId" placeholder="请输入确认人ID" />
        </el-form-item>
        <el-form-item label="确认时间" prop="confirmTime">
          <el-date-picker
            v-model="form.confirmTime"
            clearable
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择确认时间"
          />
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
import { listBusProjectFeeSummary, getBusProjectFeeSummary, resetBusProjectFeeSummary, delBusProjectFeeSummary, addBusProjectFeeSummary, updateBusProjectFeeSummary } from '@/api/bus/BusProjectFeeSummary'
import { getProjectFeeStatement, updateProjectFeeStatement } from '@/api/bus/projectFeeStatement.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
// summaryId  详情传
export default {
  name: 'BusProjectFeeSummary',
  mixins: [useColumnAutoWidth],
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
      // 项目费用月度汇总表格数据
      BusProjectFeeSummaryList: [],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      labelWidth: '120px',
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 100,
        ownMonth: null,
        feeName: null,
        statResult: null,
        confirmFlag: null,
        confirmUserId: null,
        confirmTime: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        ownMonth: [
          { required: true, message: '月份(YYYY-MM)不能为空', trigger: 'blur' }
        ],
        feeName: [
          { required: true, message: '费用名称不能为空', trigger: 'blur' }
        ],
        confirmFlag: [
          { required: true, message: '是否确认：0-否 1-是不能为空', trigger: 'blur' }
        ],
        delFlag: [
          { required: true, message: '删除标记：0-正常 1-删除不能为空', trigger: 'blur' }
        ]
      }
    }
  },
  watch: {
    BusProjectFeeSummaryList: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    handleRowClick(row, column, cell, event) {
      this.$refs.ownTable.toggleRowSelection(row)
    },
    /** 查询项目费用月度汇总列表 */
    getList() {
      this.loading = true
      listBusProjectFeeSummary(this.queryParams).then(res => {
        this.BusProjectFeeSummaryList = res.rows
        this.total = res.total
        this.loading = false
        this.autoFitColumns('mainTable')
      })
    },
    // 取消按钮
    cancel() {
      this.open = false
      this.reset()
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        ownMonth: null,
        feeName: null,
        statResult: null,
        confirmFlag: null,
        confirmUserId: null,
        confirmTime: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        delFlag: null
      }
      this.resetForm('form')
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm('queryForm')
      this.handleQuery()
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length !== 1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset()
      this.open = true
      this.title = '添加项目费用月度汇总'
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      // this.reset();
      const id = row.id || this.ids
      const params = {
        id: id,
        confirmFlag: 1 // 0 否 1 是
      }
      updateBusProjectFeeSummary(params).then(res => {
        // this.form = res.data;
        // this.open = true;
        // this.title = "修改项目费用月度汇总";
      })
    },
    submitForm() {
      console.log('first')
    },
    // /** 提交按钮 */
    // submitForm() {
    //   this.$refs["form"].validate(valid => {
    //     if (valid) {
    //       if (this.form.id != null) {
    //         updateBusProjectFeeSummary(this.form).then(res => {
    //           this.$modal.msgSuccess("修改成功");
    //           this.open = false;
    //           this.getList();
    //         });
    //       } else {
    //         addBusProjectFeeSummary(this.form).then(res => {
    //           this.$modal.msgSuccess("新增成功");
    //           this.open = false;
    //           this.getList();
    //         });
    //       }
    //     }
    //   });
    // },
    /** 删除按钮操作 */
    handleDelete(row) {
      // const ids = row.id || this.ids;
      // this.$modal.confirm('是否确认删除项目费用月度汇总编号为"' + ids + '"的数据项？').then(function () {
      //   return delBusProjectFeeSummary(ids);
      // }).then(() => {
      //   this.getList();
      //   this.$modal.msgSuccess("删除成功");
      // }).catch(() => { });
      resetBusProjectFeeSummary(row.id).then(res => {
        this.$modal.msgSuccess('重新生成成功')
        this.getList()
      })
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/BusProjectFeeSummary/export', {
        ...this.queryParams
      }, `BusProjectFeeSummary_${new Date().getTime()}.xlsx`)
    }
  }
}
</script>
