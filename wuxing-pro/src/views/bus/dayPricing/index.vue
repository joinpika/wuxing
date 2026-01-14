<template>
  <div class="app-container">
    <el-form v-show="showSearch" ref="queryForm" :model="queryParams" size="small" :inline="true" label-width="68px">
      <el-form-item label="材质" prop="material">
        <el-input
          v-model="queryParams.material"
          placeholder="请输入材质"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收货区域" prop="receiveRegion">
        <el-input
          v-model="queryParams.receiveRegion"
          placeholder="请输入收货区域"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="规格" prop="specification">
        <el-input
          v-model="queryParams.specification"
          placeholder="请输入规格"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="当日参考价--网价+基础价+运费+极差" prop="dailyReferencePrice">
        <el-input
          v-model="queryParams.dailyReferencePrice"
          placeholder="请输入当日参考价--网价+基础价+运费+极差"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="参考区域+钢厂" prop="referenceRegionMill">
        <el-input
          v-model="queryParams.referenceRegionMill"
          placeholder="请输入参考区域+钢厂"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="每日400E网价" prop="daily400ePrice">
        <el-input
          v-model="queryParams.daily400ePrice"
          placeholder="请输入每日400E网价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="基础加价" prop="basePremium">
        <el-input
          v-model="queryParams.basePremium"
          placeholder="请输入基础加价"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="运费" prop="freightCost">
        <el-input
          v-model="queryParams.freightCost"
          placeholder="请输入运费"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="极差，极差为0的为标准，修改此条数据，另外规格的都变动" prop="priceGap">
        <el-input
          v-model="queryParams.priceGap"
          placeholder="请输入极差，极差为0的为标准，修改此条数据，另外规格的都变动"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="所属日期，2020-01-01" prop="ownDate">
        <el-date-picker
          v-model="queryParams.ownDate"
          clearable
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择所属日期，2020-01-01"
        />
      </el-form-item>
      <el-form-item label="更新人" prop="updatedBy">
        <el-input
          v-model="queryParams.updatedBy"
          placeholder="请输入更新人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="更新时间" prop="updatedTime">
        <el-date-picker
          v-model="queryParams.updatedTime"
          clearable
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择更新时间"
        />
      </el-form-item>
      <el-form-item label="创建人" prop="createdBy">
        <el-input
          v-model="queryParams.createdBy"
          placeholder="请输入创建人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="创建时间" prop="createdTime">
        <el-date-picker
          v-model="queryParams.createdTime"
          clearable
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择创建时间"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['bus:dayPricing:add']"
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['bus:dayPricing:edit']"
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['bus:dayPricing:remove']"
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          v-hasPermi="['bus:dayPricing:export']"
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
        >导出</el-button>
      </el-col>
      <right-toolbar :show-search.sync="showSearch" @queryTable="getList" />
    </el-row>

    <el-table ref="ownTable" v-loading="loading" :data="dayPricingList" @selection-change="handleSelectionChange" @row-click="handleRowClick">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="材质" align="center" prop="material" />
      <el-table-column label="收货区域" align="center" prop="receiveRegion" />
      <el-table-column label="规格" align="center" prop="specification" />
      <el-table-column label="当日参考价--网价+基础价+运费+极差" align="center" prop="dailyReferencePrice" />
      <el-table-column label="参考区域+钢厂" align="center" prop="referenceRegionMill" />
      <el-table-column label="每日400E网价" align="center" prop="daily400ePrice" />
      <el-table-column label="基础加价" align="center" prop="basePremium" />
      <el-table-column label="运费" align="center" prop="freightCost" />
      <el-table-column label="极差，极差为0的为标准，修改此条数据，另外规格的都变动" align="center" prop="priceGap" />
      <el-table-column label="所属日期，2020-01-01" align="center" prop="ownDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.ownDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" align="center" prop="updatedBy" />
      <el-table-column label="更新时间" align="center" prop="updatedTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.updatedTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" align="center" prop="createdBy" />
      <el-table-column label="创建时间" align="center" prop="createdTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createdTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            v-hasPermi="['bus:dayPricing:edit']"
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
          >修改</el-button>
          <el-button
            v-hasPermi="['bus:dayPricing:remove']"
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改每日销售定价对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="材质" prop="material">
          <el-input v-model="form.material" placeholder="请输入材质" />
        </el-form-item>
        <el-form-item label="收货区域" prop="receiveRegion">
          <el-input v-model="form.receiveRegion" placeholder="请输入收货区域" />
        </el-form-item>
        <el-form-item label="规格" prop="specification">
          <el-input v-model="form.specification" placeholder="请输入规格" />
        </el-form-item>
        <el-form-item label="当日参考价--网价+基础价+运费+极差" prop="dailyReferencePrice">
          <el-input v-model="form.dailyReferencePrice" placeholder="请输入当日参考价--网价+基础价+运费+极差" />
        </el-form-item>
        <el-form-item label="参考区域+钢厂" prop="referenceRegionMill">
          <el-input v-model="form.referenceRegionMill" placeholder="请输入参考区域+钢厂" />
        </el-form-item>
        <el-form-item label="每日400E网价" prop="daily400ePrice">
          <el-input v-model="form.daily400ePrice" placeholder="请输入每日400E网价" />
        </el-form-item>
        <el-form-item label="基础加价" prop="basePremium">
          <el-input v-model="form.basePremium" placeholder="请输入基础加价" />
        </el-form-item>
        <el-form-item label="运费" prop="freightCost">
          <el-input v-model="form.freightCost" placeholder="请输入运费" />
        </el-form-item>
        <el-form-item label="极差，极差为0的为标准，修改此条数据，另外规格的都变动" prop="priceGap">
          <el-input v-model="form.priceGap" placeholder="请输入极差，极差为0的为标准，修改此条数据，另外规格的都变动" />
        </el-form-item>
        <el-form-item label="所属日期，2020-01-01" prop="ownDate">
          <el-date-picker
            v-model="form.ownDate"
            clearable
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择所属日期，2020-01-01"
          />
        </el-form-item>
        <el-form-item label="更新人" prop="updatedBy">
          <el-input v-model="form.updatedBy" placeholder="请输入更新人" />
        </el-form-item>
        <el-form-item label="更新时间" prop="updatedTime">
          <el-date-picker
            v-model="form.updatedTime"
            clearable
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择更新时间"
          />
        </el-form-item>
        <el-form-item label="创建人" prop="createdBy">
          <el-input v-model="form.createdBy" placeholder="请输入创建人" />
        </el-form-item>
        <el-form-item label="创建时间" prop="createdTime">
          <el-date-picker
            v-model="form.createdTime"
            clearable
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择创建时间"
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
import { listDayPricing, getDayPricing, delDayPricing, addDayPricing, updateDayPricing } from '@/api/bus/dayPricing'

export default {
  name: 'DayPricing',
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
      // 每日销售定价表格数据
      dayPricingList: [],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        material: null,
        receiveRegion: null,
        specification: null,
        dailyReferencePrice: null,
        referenceRegionMill: null,
        daily400ePrice: null,
        basePremium: null,
        freightCost: null,
        priceGap: null,
        ownDate: null,
        updatedBy: null,
        updatedTime: null,
        createdBy: null,
        createdTime: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        material: [
          { required: true, message: '材质不能为空', trigger: 'blur' }
        ],
        receiveRegion: [
          { required: true, message: '收货区域不能为空', trigger: 'blur' }
        ],
        specification: [
          { required: true, message: '规格不能为空', trigger: 'blur' }
        ],
        daily400ePrice: [
          { required: true, message: '每日400E网价不能为空', trigger: 'blur' }
        ],
        createdBy: [
          { required: true, message: '创建人不能为空', trigger: 'blur' }
        ]
      }
    }
  },
  created() {
    this.getList()
  },
  methods: {
    handleRowClick(row, column, event) {
      // 通过ref获取表格实例，切换当前行的选中状态
      this.$refs.ownTable.toggleRowSelection(row)
    },
    /** 查询每日销售定价列表 */
    getList() {
      this.loading = true
      listDayPricing(this.queryParams).then(response => {
        this.dayPricingList = response.rows
        this.total = response.total
        this.loading = false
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
        material: null,
        receiveRegion: null,
        specification: null,
        dailyReferencePrice: null,
        referenceRegionMill: null,
        daily400ePrice: null,
        basePremium: null,
        freightCost: null,
        priceGap: null,
        ownDate: null,
        updatedBy: null,
        updatedTime: null,
        createdBy: null,
        createdTime: null,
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
      this.title = '添加每日销售定价'
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset()
      const id = row.id || this.ids
      getDayPricing(id).then(response => {
        this.form = response.data
        this.open = true
        this.title = '修改每日销售定价'
      })
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateDayPricing(this.form).then(response => {
              this.$modal.msgSuccess('修改成功')
              this.open = false
              this.getList()
            })
          } else {
            addDayPricing(this.form).then(response => {
              this.$modal.msgSuccess('新增成功')
              this.open = false
              this.getList()
            })
          }
        }
      })
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids
      this.$modal.confirm('是否确认删除每日销售定价编号为"' + ids + '"的数据项？').then(function() {
        return delDayPricing(ids)
      }).then(() => {
        this.getList()
        this.$modal.msgSuccess('删除成功')
      }).catch(() => {})
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/dayPricing/export', {
        ...this.queryParams
      }, `dayPricing_${new Date().getTime()}.xlsx`)
    }
  }
}
</script>
