<!-- 客户信息 -->
<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWidth">
        <el-form-item label="客户名称：">
          <el-input
            v-model="searchForm.customerName"
            placeholder="请输入"
            class="form-input"
            @keyup.enter.native="getList"
          />
        </el-form-item>
        <!-- <el-form-item label="本方公司" prop="deptId">
          <el-select
            v-model="searchForm.deptId"
            placeholder="请选择本方公司"
            filterable
            clearable
            size="small"
            class="form-input"
          >
            <el-option v-for="item in deptOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item> -->
        <el-form-item label="应收款金额：">
          <el-select v-model="searchForm.receiveAmount" filterable clearable placeholder="请选择" class="form-input">
            <el-option v-for="item in receiveAmountType" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- <el-card shadow="hover" style="width:200px;text-align: center;">
      <div style="font-weight: bold;font-size: 18px;margin-bottom: 10px;"> {{ receivableNum }} </div>
      <div style="font-size: 14px;">应收款</div>
    </el-card> -->

    <!-- 操作按钮区域 -->
    <div class="form-function" style="display: flex;">
      <el-button
        type="primary"
        icon="el-icon-plus"
        plain
        mini
        class="form-btn"
        @click="handleAdd('add', '')"
      >新增</el-button>
      <el-button
        type="primary"
        icon="el-icon-download"
        plain
        mini
        style="margin-right: 18px;"
        class="form-btn"
        @click="handleExport"
      >导出</el-button>
      <el-upload
        v-loading="uploadLoading"
        action="none"
        :before-upload="beforeUpload"
        :auto-upload="true"
        :show-file-list="false"
        :http-request="upLoadExcel"
        class="inline-block"
        :file-list="fileList"
        :headers="headersObj"
        accept=".xlsx,.xls"
      >
        <el-button type="primary" class="form-btn" plain mini icon="el-icon-upload">
          导入
        </el-button>
      </el-upload>
      <el-button type="warning" icon="el-icon-download" plain @click="handleImportTemplate">导入模板</el-button>
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table
        ref="mainTable"
        :data="tableData"
        border
        :header-cell-style="{ backgroundColor: '#f5f7fa' }"
        max-height="600"
        show-summary
        :summary-method="getTableSummaries"
      >
        <el-table-column prop="customerName" label="客户名称" align="center">
          <template slot-scope="scope">
            <el-link type="primary" @click="handleDetail(scope.row)">{{ scope.row.customerName }}</el-link>
          </template>
        </el-table-column>
        <el-table-column prop="accountPeriod" label="账期" align="center" />
        <el-table-column prop="financingLimit" label="垫资额度（万）" align="center" />
        <el-table-column prop="interestRuleType" label="计息规则" align="center" >
          <template slot-scope="scope">
            <span>{{ getInterestType(scope.row.interestRuleType) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="interestRate" label="利率/单价" align="center">
          <template slot-scope="scope">
            <span>{{ getInterestRateLabel(scope.row.interestRate,scope.row.interestRuleType) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="shouldReceiveAmount" label="应收款金额" align="center">
          <!-- <template slot-scope="scope">
            <span v-if="scope.row.shouldReceiveAmount > 0">大于0</span>
            <span v-else-if="scope.row.shouldReceiveAmount < 0">小于0</span>
            <span v-else-if="scope.row.shouldReceiveAmount === 0">等于0</span>
          </template> -->
        </el-table-column>
        <el-table-column prop="overdueReceiveAmount" label="逾期应收款金额" align="center" />
        <el-table-column prop="accountAge" label="账龄" align="center" />
        <el-table-column prop="totalLatFee" label="违约金总额" align="center" />
        <el-table-column prop="settledLatFee" label="客户违约金已结算" align="center"/>
        <el-table-column prop="unsettledLatFee" label="客户违约金未结算" align="center"  />
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column prop="createTime" label="创建时间" align="center" />
        <el-table-column prop="detailedAddress" label="地址" align="center" />
        <el-table-column label="操作" width="120" fixed="right" align="center">
          <template slot-scope="scope">
            <el-button size="small" type="text" @click="handleDetail(scope.row)">查看</el-button>
            <el-button size="small" type="text" @click="handleAdd('edit', scope.row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="text-right mt-10">
        <!-- <el-pagination
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :page-size.sync="searchForm.pageSize"
          :current-page.sync="searchForm.pageNum"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        /> -->
        <pagination
          v-show="total > 0"
          :total="total"
          :page.sync="searchForm.pageNum"
          :limit.sync="searchForm.pageSize"
          :page-sizes="[10, 20, 30, 50, 100]"
          @pagination="getList"
        />
      </div>
    </div>

    <!-- 新增客户 -->
    <add-info ref="addInfoRef" />

    <!-- 用于Excel导出的组件，默认隐藏 -->
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="exportData"
      :fields="excelFields"
      :name="'import_result_' + new Date().getTime() + '.xlsx'"
      worksheet="导入结果"
      class="hidden"
    />
  </div>
</template>

<script>
import { listCustomer, getCustomerReceivable, importCustomer } from '@/api/bus/customer.js'
import { getToken } from '@/utils/auth'
import VueJsonExcel from 'vue-json-excel'
import { listOurCompanyAll } from '@/api/bus/index.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'


import AddInfo from './components/addInfo.vue'
export default {
  name:'Customer',
  components: {
    AddInfo,
    VueJsonExcel
  },
  mixins: [useColumnAutoWidth],
  data() {
    return {
      // 本方公司选项
      deptOptions: [],
      labelWidth: '120px',
      searchForm: {
        customerName: '',
        receiveAmount: null,
        deptId: null,
        pageNum: 1,
        pageSize: 100
      },
      total: 0,
      receivableNum: null,
      receiveAmountType: [
        { value: 1, label: '大于0' },
        { value: 2, label: '小于0' },
        { value: 3, label: '等于0' }
      ],
      tableData: [],
      dialogVisible: false,

      // 导入
      uploadLoading: false,
      fileList: [],
      headersObj: {
        Authorization: 'Bearer ' + getToken()
      },
      // 导出相关配置
      showExcelExport: false,
      exportData: [],
      excelFields: {
        '客户编码': 'customerCode',
        '客户名称': 'customerName',
        '详细地址': 'detailedAddress',
        '发票抬头': 'invoiceTitle',
        '税号': 'taxNumber',
        '开户行': 'openingBank',
        '开户账号': 'bankAccount',
        '开户地址': 'bankAddress',
        '账期（天）': 'accountPeriod',
        '导入结果': 'importMsg'
      },
      optionsInterest: [
        { value: 0, label: '不计算利息' },
        { value: 1, label: '按年（利率）' },
        { value: 2, label: '按月（利率）' },
        { value: 3, label: '按日（利率）' },
        { value: 4, label: '按日（单价）' }
      ]
    }
  },
  watch: {
    tableData: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    }
  },
  created() {
    this.getList()
    //this.getDeptOptions()
    this.getPay()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    getOwnSummaries(param) {
      const { columns, data } = param
      const sums = []

      columns.forEach((column, index) => {
        // 类型、品种、库存材质、规格不参与合计
        if (column.property === 'deptName' ||
            column.property === 'accountPeriod' ||
            column.property === 'financingLimit' ||
            column.property === 'interestRuleType' ||
            column.property === 'interestRate' ||
            column.property === 'accountAge') {
          sums[index] = ''
          return
        }
        // 数值类型的列进行求和
        if (column.property === 'shouldReceiveAmount' ||
            column.property === 'overdueReceiveAmount' ||
            column.property === 'totalLatFee' ||
            column.property === 'settledLatFee' ||
            column.property === 'unsettledLatFee') {
          const values = data.map(item => Number(item[column.property] || 0))
          if (!values.every(value => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr)
              if (!isNaN(value)) {
                return prev + curr
              } else {
                return prev
              }
            }, 0)
            // 保留两位小数
            sums[index] = sums[index].toFixed(2)
          } else {
            sums[index] = ''
          }
        } else {
          sums[index] = ''
        }
      })

      // 设置合计行的标题
      sums[0] = '合计'
      return sums
    },
    /** 获取本方公司选项 */
    getDeptOptions() {
      listOurCompanyAll()
        .then((response) => {
          this.deptOptions = response.data.map((item) => ({
            label: item.deptName,
            value: item.deptId
          }))
        })
        .catch((error) => {
          console.error('获取本方公司列表失败:', error)
          // 备用模拟数据
          this.deptOptions = [
            { value: 1, label: '本公司' },
            { value: 2, label: '分公司A' },
            { value: 3, label: '分公司B' }
          ]
        })
    },
    beforeUpload(file) {
      const that = this
      this.$nextTick(function() {
        that.uploadLoading = true
      })

      if (file.size >= 10971520) {
        this.$message.warning('文件大小不超过10M')
        this.$nextTick(function() {
          that.uploadLoading = false
        })
        return false
      }
      const typeList = ['xls', 'xlsx']

      if (!typeList.includes(file.name.split('.').pop())) {
        this.$message.warning('请检查上传的文件格式')
        this.$nextTick(function() {
          that.uploadLoading = false
        })
        return false
      }
    },
    upLoadExcel(file) {
      const that = this
      const formData = new FormData()
      formData.append('file', file.file)
      if (file.file) {
        const uploadPromise = importCustomer(formData)
        const timeoutPromise = new Promise(
          (_, reject) => setTimeout(() => reject(new Error('请求超时')), 180000) // 180000 毫秒 = 3 分钟
        )
        Promise.race([uploadPromise, timeoutPromise])
          .then((res) => {
            if (res !== undefined) {
              this.getList()

              // 导入成功后将返回的数据导出到Excel
              if (res.data && Array.isArray(res.data)) {
                this.$message.error(res.msg || '导入数据失败')
                this.exportData = res.data
                this.showExcelExport = true
                this.$nextTick(() => {
                  // 触发导出按钮的点击事件
                  if (this.$refs.excelExport) {
                    this.$refs.excelExport.$el.click()
                  }
                  // 重置导出状态
                  setTimeout(() => {
                    this.showExcelExport = false
                    this.exportData = []
                  }, 1000)
                })
              } else {
                this.$message.success('导入数据成功！')
              }

              that.$nextTick(function() {
                that.uploadLoading = false
              })
            }
          })
          .catch((error) => {
            that.$nextTick(function() {
              that.uploadLoading = false
            })
            if (error.message === '请求超时') {
              this.$message.error('导入数据超时，请稍后重试。')
            } else {
              this.$message.error('导入失败')
            }
          })
      } else {
        this.$message.error('导入失败')
      }
    },
    // 搜索功能
    getList() {
      listCustomer(this.searchForm).then(res => {
        if (res.code === 200) {
          this.tableData = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable')
        }
      })
    },
    getPay() {
      const params = { id: null }
      getCustomerReceivable(params).then(res => {
        if (res.code === 200) {
          this.receivableNum = res.data || 0
        }
      })
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        customerName: '',
        receiveAmount: null,
        deptId: null,
        pageNum: 1,
        pageSize: 100
      }
      this.getList()
    },
    // 新增客户
    handleAdd(type, row) {
      this.$refs.addInfoRef.open(type, row)
    },
    handlePreview(row) {
      this.$message.info('预览功能待实现')
    },
    handleDownload(row) {
      this.$message.info('下载模板功能待实现')
    },
    // 导出
    handleExport() {
      this.download('bus/customer/export', {
        ...this.searchForm
      }, `客户信息_${new Date().getTime()}.xlsx`)
    },
    handleImportTemplate() {
      this.download('bus/customer/importTemplate', {
      }, `客户导入模板_${new Date().getTime()}.xlsx`)
    },
    // 导入功能
    handleImport() {
      this.$message.info('导入功能待实现')
    },

    handleUpload() {
      this.$message.info('上传功能待实现')
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = val
      this.getList()
    },
    handleDetail(row) {
      this.$router.push({
        path: '/basicInfo/customerDetail/index/' + row.id,
        query: {
          id: row.id
        }
      })
    },
    // 根据 interestRate 值获取对应的标签
    getInterestRateLabel(value, type) {
      if (type === 0) {
        return '--'
      }
      return type == 4 ? value + ' 元/吨/天' : value + ' %'
    },
    getInterestType(value) {
      const option = this.optionsInterest.find(item => item.value === Number(value))
      return option ? option.label : ''
    }

  }
}
</script>

<style scoped>
.form-input {
  width: 220px;
}

.form-input-full {
  width: 96%;
}

.product-info-container {
  padding: 20px;
  background-color: #fff;
}

.search-section {
  padding: 25px 15px 0 15px;
  margin-bottom: 20px;
  border-radius: 10px;
  background-color: #f8f8f9;
}

.el-button {
  margin-right: 10px;
}

.upload-button {
  width: 100px;
}
</style>
