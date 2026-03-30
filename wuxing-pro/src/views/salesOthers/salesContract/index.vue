<!-- 销售合同 -->
<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWith">
        <el-form-item label="合同编号：">
          <el-input v-model="searchForm.contractNo" placeholder="请输入" class="form-input-mini" @keyup.enter.native="getList" />
        </el-form-item>
        <el-form-item label="本方公司：">
          <el-select v-model="searchForm.deptId" placeholder="请选择" class="form-input-mini" filterable clearable>
            <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName" :value="item.deptId" />
          </el-select>
        </el-form-item>
        <el-form-item label="客户名称：">
          <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input-mini" filterable clearable>
            <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="">
          <el-button type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function btn-group">
      <el-button type="primary" icon="el-icon-plus" class="form-btn" plain @click="handleEdit('add', '')">新增</el-button>
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table ref="mainTable" border :data="tableData" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600">
        <el-table-column prop="contractNo" label="合同编号" align="center" />
        <el-table-column prop="contractName" label="合同名称" align="center" />
        <el-table-column prop="deptName" label="本方公司" align="center" />
        <el-table-column prop="customerName" label="客户名称" align="center" />
        <el-table-column prop="frameContract" label="是否框架合同" align="center">
          <template slot-scope="scope">
            {{ scope.row.frameContract === 2 ? '锁价合同' : (scope.row.frameContract === 1 ? '是' : '否') }}
          </template>
        </el-table-column>
        <el-table-column prop="lockDate" label="锁定日期" align="center" > 
          <template slot-scope="scope">
            {{ scope.row.lockDate ? scope.row.lockDate : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="effectiveStatus" label="是否在有效期内" align="center">
          <template slot-scope="scope">
            {{ scope.row.effectiveStatus === 1 ? '是' : '否' }}
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建日期" align="center" />
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column label="操作" fixed="right" align="center">
          <template slot-scope="scope">
            <!-- <el-button size="small" type="text" @click="handleView(scope.row)">查看</el-button> -->
            <el-button size="small" type="text" @click="handleEdit('edit', scope.row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="text-right mt-10">
        <el-pagination
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :page-size.sync="searchForm.pageSize"
          :current-page.sync="searchForm.pageNum"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!-- 编辑/新增对话框 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="drawer"
      :before-close="handleClose"
      width="60%"
      append-to-body
    >
      <el-form style="margin-left: 30px; " ref="dialogFormRef" :inline="true" :model="dialogForm" :rules="formRules" :label-width="labelWithDialog">
        <el-row>
          <el-col :span="12" >
            <el-form-item label="合同编号：" prop="contractNo">
              <el-input v-model="dialogForm.contractNo" placeholder="请输入" class="form-input" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="合同名称：" prop="contractName">
              <el-input v-model="dialogForm.contractName" placeholder="请输入" class="form-input" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="本方公司：" prop="deptId">
              <el-select v-model="dialogForm.deptId" placeholder="请选择" class="form-input" filterable clearable>
                <el-option
                  v-for="item in companyOptions"
                  :key="item.deptId"
                  :label="item.deptName"
                  :value="item.deptId"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="客户名称：" prop="customerId">
              <el-select v-model="dialogForm.customerId" placeholder="请选择" class="form-input" filterable clearable>
                <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="合同开始日期：" prop="effectiveDate">
              <el-date-picker
                v-model="dialogForm.effectiveDate"
                type="date"
                value-format="yyyy-MM-dd"
                placeholder="请选择"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="合同结束日期：" prop="expirationDate">
              <el-date-picker
                v-model="dialogForm.expirationDate"
                type="date"
                value-format="yyyy-MM-dd"
                placeholder="请选择"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="合同附件：" prop="fileName">
              <single-upload v-model="dialogForm.fileName" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="是否是框架合同：" prop="frameContract">
              <el-radio-group v-model="dialogForm.frameContract" @change="onFrameContractChange">
                <el-radio label="1">是</el-radio>
                <el-radio label="0">否</el-radio>
                <el-radio label="2">锁价合同</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="dialogForm.frameContract === '2'">
          <el-col :span="12">
            <el-form-item label="锁定日期：" prop="lockDate">
              <el-select v-model="dialogForm.lockDate" placeholder="请选择" class="form-input" filterable clearable>
                <el-option v-for="d in lockDateOptions" :key="d" :label="d" :value="d" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="合同简介：" prop="introduction">
              <el-input
                v-model="dialogForm.introduction"
                type="textarea"
                :rows="4"
                class="form-input-plus"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer" style="text-align: center;">
        <el-button class="form-btn" @click="handleClose">返回</el-button>
        <el-button type="primary" class="form-btn" @click="handleSubmit">保存</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
// import { getToken } from '@/utils/auth'
// import { listSalesPricing, listSalesPricingArea, listBusDayPricingHistory, importBusDayPricing } from '@/api/bus/salesPricing'
// import { listDayPricing, updateDayPricing, delDayPricing, } from '@/api/bus/dayPricing.js'

import { listBusSalesOrderContract, addBusSalesOrderContract, updateBusSalesOrderContract } from '@/api/bus/busSalesOrderContract.js'
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index.js'
import SingleUpload from '@/components/upload/index.vue'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
import { listBackupDateList } from '@/api/bus/dayPricing.js'
// import SingleUpload from '@/components/upload/multipleUpload.vue';

export default {
  name:'SalesContract',
  components: {
    SingleUpload
  },
  mixins: [useColumnAutoWidth],
  data() {
    return {
      labelWith: '100px',
      labelWithDialog: '140px',
      searchForm: {
        contractNo: '',
        deptId: null,
        customerId: null,
        pageNum: 1,
        pageSize: 100
      },
      total: 0,
      companyOptions: [],
      customerOptions: [],
      tableData: [],
      formRules: {
        contractNo: [
          { required: true, message: '请输入合同编号', trigger: 'blur' }
        ],
        contractName: [
          { required: true, message: '请输入合同名称', trigger: 'blur' }
        ],
        deptId: [
          { required: true, message: '请选择本方公司', trigger: 'blur' }
        ],
        customerId: [
          { required: true, message: '请选择客户', trigger: 'blur' }
        ],
        effectiveDate: [
          { required: true, message: '请选择合同开始日期', trigger: 'blur' }
        ],
        expirationDate: [
          { required: true, message: '请选择合同结束日期', trigger: 'blur' }
        ],
        fileName: [
          { required: true, message: '请上传合同附件', trigger: 'blur' }
        ],
        frameContract: [
          { required: true, message: '请选择是否是框架合同', trigger: 'blur' }
        ],
        lockDate: [
          { required: true, message: '请选择锁定日期', trigger: 'change' }
        ]
      },
      dialogForm: {
        contractNo: '',
        contractName: '',
        fileName: '',
        deptId: null,
        customerId: null,
        effectiveDate: '',
        expirationDate: '',
        introduction: '',
        frameContract: '1',
        lockDate: ''
      },
      dialogTitle: '',
      dialogVisible: false,
      currentProduct: null,
      drawer: false,
      direction: 'rtl',
      lockDateOptions: []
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
    this.getCompanyList() // 本方单位
    this.getCustomerList() // 客户名称

    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    getCompanyList() {
      listOurCompanyAll().then(res => {
        console.log(res, '========所有本方公司')
        if (res.code === 200) {
          this.companyOptions = res.data
        }
      })
    },
    getCustomerList() {
      listCustomerAll().then(res => {
        console.log(res, '========所有客户')
        if (res.code === 200) {
          this.customerOptions = res.rows
        }
      })
    },

    // 搜索功能
    getList() {
      listBusSalesOrderContract(this.searchForm).then(res => {
        console.log(res, '====主表')
        if (res.code === 200) {
          this.tableData = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable')
        }
      })
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        material: null,
        receiveRegion: null,
        pageNum: 1,
        pageSize: 100 // 每页条数
      }
      this.getList()
    },
    handleSubmit() {
      this.$refs.dialogFormRef.validate((valid) => {
        if (valid) {
          console.log(this.dialogForm.fileContract, '===2222=')
          const params = {
            contractNo: this.dialogForm.contractNo,
            contractName: this.dialogForm.contractName,
            deptId: this.dialogForm.deptId,
            customerId: this.dialogForm.customerId,
            effectiveDate: this.dialogForm.effectiveDate,
            expirationDate: this.dialogForm.expirationDate,
            introduction: this.dialogForm.introduction,
            frameContract: Number(this.dialogForm.frameContract),
            fileName: this.dialogForm.fileName,
            lockDate: this.dialogForm.frameContract === '2' ? this.dialogForm.lockDate : ''
          }
          if (this.dialogTitle === '新增') {
            addBusSalesOrderContract(params).then(res => {
              if (res.code === 200) {
                this.$message.success('新增成功')
                this.handleClose()
                this.getList()
              }
            })
          } else {
            params.id = this.dialogForm.id
            updateBusSalesOrderContract(params).then(res => {
              if (res.code === 200) {
                this.$message.success('更新成功')
                this.handleClose()
                this.getList()
              }
            })
          }
        }
      })
    },
    handleView() {

    },
    handleEdit(type, row) {
      this.drawer = true
      this.dialogTitle = type === 'add' ? '新增' : '编辑'
      this.$refs.dialogFormRef && this.$refs.dialogFormRef.resetFields()
       this.fetchLockDateOptions()
      // 新增时重置为默认表单，但保留默认值
      if (type === 'add') {
        this.dialogForm = {
          contractNo: '',
          contractName: '',
          fileName: '',
          deptId: null,
          customerId: null,
          effectiveDate: '',
          expirationDate: '',
          introduction: '',
          frameContract: '1',
          lockDate: ''
        }
      } else {
        console.log('编辑row :>> ', row)
        this.dialogForm = { ...row }
        this.dialogForm.frameContract = String(row.frameContract) 
        console.log('this.dialogForm :>> ', this.dialogForm)
      }
    },
    handleClose() {
      this.drawer = false
      this.dialogForm = {
        contractNo: '',
        contractName: '',
        fileName: '',
        deptId: null,
        customerId: null,
        effectiveDate: '',
        expirationDate: '',
        introduction: '',
        frameContract: '1',
        lockDate: ''
      }
      this.lockDateOptions = []
    },
    handleUpload() {
      this.$message.info('上传功能待实现')
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = Number(val)
      this.getList()
    },
    onFrameContractChange(val) {
      if (val === '2') {
        this.dialogForm.lockDate = ''
        this.fetchLockDateOptions()
      } else {
        this.dialogForm.lockDate = ''
        this.lockDateOptions = []
      }
    },
    fetchLockDateOptions() {
      listBackupDateList().then(res => {
        if (res.code === 200) {
          const list = Array.isArray(res.data) ? res.data : (Array.isArray(res.rows) ? res.rows : [])
          this.lockDateOptions = list
        }
      })
    }
  }
}
</script>

<style scoped>
.btn-group {
  display: flex;
}

.form-input {
  width: 220px;
}

.form-input-plus {
  width: 600px;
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
