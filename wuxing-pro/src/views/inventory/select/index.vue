<template>
  <div class="app-container">
    <el-tabs v-model="activeName">
      <el-tab-pane label="自有库存" name="first">
        <div class="ownInventory">
          <!-- 统计区域 -->
          <div class="panel">
            <el-card v-for="item in panelList" :key="item.label" class="cell pointer" shadow="hover">
              <div class="value">{{ item.value }}</div>
              <div class="label">{{ item.label }}</div>
            </el-card>
          </div>
          <!-- 搜索区域 -->
          <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" :label-width="labelWidth">
            <el-form-item label="本方公司" prop="deptId">
              <el-select v-model="queryParams.deptId" placeholder="请选择" class="form-input" clearable>
                <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId" />
              </el-select>
            </el-form-item>
            <el-form-item label="钢厂" prop="steelMillId">
              <el-select v-model="queryParams.steelMillId" placeholder="请选择" class="form-input">
                <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item label="仓库" prop="warehouseId">
              <el-select v-model="queryParams.warehouseId" placeholder="请选择" class="form-input">
                <el-option v-for="item in optionsWarehouse" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item label="产品名称" prop="productId">
              <el-select v-model="queryParams.productId" placeholder="请选择" class="form-input">
                <el-option v-for="item in optionsProduct" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item label=" ">
              <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQueryOwn">搜索</el-button>
              <el-button icon="el-icon-refresh" size="mini" @click="resetQueryOwn">重置</el-button>
            </el-form-item>
          </el-form>
          <!-- 导出区域 -->
          <div class="mb-20">
            <el-row :gutter="10">
              <el-col :span="1.5">
                <el-button v-hasPermi="['system:user:export']" class="form-btn" type="primary" plain
                  icon="el-icon-download" @click="handleExport">导出</el-button>
              </el-col>
              <el-col :span="1.5">
                <el-button v-hasPermi="['system:user:import']" class="form-btn-plus" type="info" plain
                  icon="el-icon-upload" @click="handleImport">初始库存导入</el-button>
              </el-col>
            </el-row>
          </div>
          <!-- 表格区域 -->
          <el-table :data="ownWareHouseList" show-summary style="width: 100%"
            :header-cell-style="{ backgroundColor: '#f5f7fa' }">
            <el-table-column prop="deptName" align="center" label="本方公司" width="140" />
            <el-table-column prop="steelMillName" align="center" label="钢厂" width="140" />
            <el-table-column prop="warehouseName" align="center" label="仓库" width="140" />
            <el-table-column prop="" align="center" label="类型" />
            <el-table-column prop="productType" align="center" label="品种" />
            <el-table-column prop="material" align="center" label="库存材质" width="120" />
            <el-table-column prop="specification" align="center" label="规格" width="120" />
            <el-table-column prop="length" align="center" label="米数" width="100" />
            <el-table-column prop="" align="center" label="件重" width="100" />
            <el-table-column prop="" align="center" label="件数" />
            <el-table-column prop="" align="center" label="总重量" />
            <el-table-column prop="lockQuantity" align="center" label="冻结数量" />
            <el-table-column prop="quantityAfter" align="center" label="可用数量" width="100" />
            <el-table-column prop="" align="center" label="库存成本总金额" width="130" fixed="right" />
          </el-table>

          <pagination :total="totalOwn" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getListOwn" />
          <!-- <div class="text-right mt-10">
            <el-pagination
              layout="total, sizes, prev, pager, next, jumper"
              :total="total"
              :page-size.sync="queryParams.pageSize"
              :current-page.sync="queryParams.pageNum"
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
            />
          </div> -->
        </div>
      </el-tab-pane>
      <el-tab-pane label="钢厂库存" name="second">
        <div class="steelInventory">
          <!-- 统计区域 -->
          <div class="steelPanel">
            <el-card  v-for="item in panelListSteel" :key="item.label" class="steelCell pointer" shadow="hover">
              <div class="value">{{ item.value }}</div>
              <div class="label">{{ item.label }}</div>
            </el-card >
          </div>
          <!-- 搜索区域 -->
          <el-form ref="queryFormSteel" :inline="true" :model="queryParamsSteel" size="small" :label-width="labelWidth">
            <el-form-item label="钢厂" prop="steelMillId">
              <el-select v-model="queryParamsSteel.steelMillId" placeholder="请选择" class="form-input">
                <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item label="仓库" prop="warehouseId">
              <el-select v-model="queryParamsSteel.warehouseId" placeholder="请选择" class="form-input">
                <el-option v-for="item in optionsWarehouse" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item label="产品名称" prop="productId">
              <el-select v-model="queryParamsSteel.productId" placeholder="请选择" class="form-input">
                <el-option v-for="item in optionsProduct" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item label=" ">
              <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuerySteel">搜索</el-button>
              <el-button icon="el-icon-refresh" size="mini" @click="resetQuerySteel">重置</el-button>
            </el-form-item>
          </el-form>
          <!-- 导出区域 -->
          <div class="mb-20">
            <el-row :gutter="10" class="mb8">
              <el-col :span="1.5">
                <el-button v-hasPermi="['system:user:export']" type="primary" plain icon="el-icon-download"
                  @click="handleExportGc">导出</el-button>
              </el-col>
              <el-col :span="1.5">
                <el-button v-hasPermi="['system:user:import']" type="info" plain icon="el-icon-refresh"
                  @click="handleImportGc">库存更新</el-button>
              </el-col>
            </el-row>
          </div>
          <!-- 表格区域 -->
          <el-table :data="steelWareHouseList" show-summary style="width: 100%"
            :header-cell-style="{ backgroundColor: '#f5f7fa' }">
            <el-table-column prop="steelMillName" align="center" label="钢厂" width="150" />
            <el-table-column prop="warehouseName" align="center" label="仓库" width="160" />
            <el-table-column prop="" align="center" label="品种" />
            <el-table-column prop="material" align="center" label="库存材质" width="130" />
            <el-table-column prop="specification" align="center" label="规格" width="130" />
            <el-table-column prop="length" align="center" label="米数" width="100" />
            <el-table-column prop="" align="center" label="件重" width="100" />
            <el-table-column prop="" align="center" label="件数" width="150">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.pieceCount" size="small" class="form-input" />
              </template>
            </el-table-column>
            <el-table-column prop="" align="center" label="总重量" width="150">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.totalWeight" size="small" class="form-input" />
              </template>
            </el-table-column>
            <el-table-column prop="" align="center" label="计划生产量" width="150">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.plannedProductionQuantity" size="small" class="form-input" />
              </template>
            </el-table-column>
            <el-table-column prop="" align="center" label="已生产量" width="150">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.producedQuantity" size="small" class="form-input" />
              </template>
            </el-table-column>
            <el-table-column prop="" align="center" label="未生产量" />
            <el-table-column prop="" align="center" label="计划生产日期" width="250">
              <template slot-scope="scope">
                <el-date-picker v-model="scope.row.plannedProductionDate" type="date" class="form-input"
                  placeholder="请选择" />
              </template>
            </el-table-column>
            <el-table-column prop="" align="center" label="异常情况说明" width="160">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.abnormalSituationDescription" size="small" type="textarea"
                  class="form-input" />
              </template>
            </el-table-column>
            <el-table-column fixed="right" align="center" label="操作" width="130">
              <template slot-scope="scope">
                <el-button type="text" size="small" @click="saveClick(scope.row)">保存</el-button>
                <el-button type="text" size="small" @click="updateClick(scope.row)">编辑</el-button>
                <el-button type="text" size="small">取消</el-button>
              </template>
            </el-table-column>
          </el-table>

          <pagination :total="totalSteel" :page.sync="queryParamsSteel.pageNum" :limit.sync="queryParamsSteel.pageSize"
            @pagination="getListSteel" />
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 用户导入对话框 -->
    <el-dialog :title="upload.title" :visible.sync="upload.open" width="400px" append-to-body>
      <el-upload ref="upload" :limit="1" accept=".xlsx, .xls" :headers="upload.headers"
        :action="upload.url + '?updateSupport=' + upload.updateSupport" :disabled="upload.isUploading"
        :on-progress="handleFileUploadProgress" :on-success="handleFileSuccess" :auto-upload="false" drag>
        <i class="el-icon-upload" />
        <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
        <div slot="tip" class="el-upload__tip text-center">
          <div slot="tip" class="el-upload__tip">
            <el-checkbox v-model="upload.updateSupport" />是否更新已经存在的用户数据
          </div>
          <span>仅允许导入xls、xlsx格式文件。</span>
          <el-link type="primary" :underline="false" style="font-size: 12px; vertical-align: baseline"
            @click="importTemplate">下载模板</el-link>
        </div>
      </el-upload>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitFileForm">确 定</el-button>
        <el-button @click="upload.open = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
// import { listLedger } from '@/api/statistics/ledger'
import { getToken } from '@/utils/auth'
import { listSteelMill } from '@/api/bus/steelMill.js'
import { listWarehouse } from '@/api/bus/warehouse.js'
import { listOurCompanyAll, getProductAll } from '@/api/bus/index.js'

export default {
  data() {
    return {
      companyOptions: [],
      optionsProduct: [
        {
          label: '产品1',
          value: '1'
        },
        {
          label: '产品2',
          value: '2'
        },
      ],
      queryParams: {
        deptId: null,
        steelMillId: null,
        warehouseId: null,
        productId: null,
        pageNum: 1,
        pageSize: 10,
      },
      // 自有库存
      // 统计
      panelList: [
        { value: '100', label: '总件数' },
        { value: '100', label: '总重量' },
        { value: '100', label: '冻结重量' },
        { value: '100', label: '可用重量' },
        { value: '100', label: '总金额' }
      ],
      // 本方公司
      companyData: [
        { value: '1', label: '公司1' },
        { value: '2', label: '公司2' }
      ],
      // 仓库
      // 钢厂
      // 产品名称
      labelWidth: '100px',
      // 标签页
      activeName: 'first',
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        ownCompany: '',
        steel: '',
        warehouse: '',
        productName: ''
      },
      totalOwn: 0,

      // 日期范围
      // dateRange: [],
      // 自有库存数据
      ownWareHouseList: [{
        'id': 1,
        'ownCompany': '宝山钢铁集团有限公司',
        'steelMill': '宝山钢铁集团有限公司',
        'warehouse': '保税仓库A区',
        'variety': '热轧卷板',
        'material': 'Q235B',
        'specification': '3.0 * 1250*C',
        'meterCount': 1250.50,
        'pieceWeight': 2850.75,
        'pieceCount': 0,
        'totalWeight': 0,
        'plannedProductionQuantity': 0,
      }],
      // 用户导入参数
      upload: {
        // 是否显示弹出层（用户导入）
        open: false,
        // 弹出层标题（用户导入）
        title: '',
        // 是否禁用上传
        isUploading: false,
        // 是否更新已经存在的用户数据
        updateSupport: 0,
        // 设置上传的请求头部
        headers: { Authorization: 'Bearer ' + getToken() },
        // 上传的地址
        url: process.env.VUE_APP_BASE_API + '/system/user/importData'
      },

      // 钢厂库存
      panelListSteel: [
        { value: '1000', label: '总件数' },
        { value: '1000', label: '总重量' }
      ],
      // 查询参数
      queryParamsSteel: {
        pageNum: 1,
        pageSize: 10,
        steel: '',
        warehouse: '',
        productName: ''
      },
      totalSteel: 0,
      optionsSteelMill: [],  // 钢厂
      optionsWarehouse: [],  // 仓库
      steelWareHouseList: [{
        'id': 1,
        'ownCompany': '宝山钢铁集团有限公司',
        'steelMill': '宝山钢铁集团有限公司',
        'warehouse': '保税仓库A区',
        'variety': '热轧卷板',
        'material': 'Q235B',
        'specification': '3.0 * 1250*C',
        'meterCount': 1250.50,
        'pieceWeight': 2850.75,
        'pieceCount': 0,
        'totalWeight': 0,
        'plannedProductionQuantity': 0,
      }]
    }
  },
  created() {
    this.getListOwn()
    this.getListSteelMill()
    this.getWarehouse()


    this.getCompanyList()
    // this.getProductList()
  },
  methods: {
    /** 查询列表 */
    // getList() {
    //   this.loading = true
    //   console.log('this.queryParams :>> ', this.queryParams)
    //   listLedger(this.queryParams).then(response => {
    //     this.ledgerList = response.rows
    //     this.total = response.total
    //     this.loading = false
    //   })
    // },
    getCompanyList() {
      listOurCompanyAll().then(res => {
        console.log(res, '========所有本方公司')
        if (res.code == 200) {
          this.companyOptions = res.data
        }
      })
    },
    // 获取钢厂全部数据
    getListSteelMill() {
      listSteelMill().then(res => {
        console.log(res, '钢厂全部数据')
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsSteelMill = res.rows.map(item => ({
            label: item.supplierName,
            value: item.id
          }))
        }
      })
    },
    // 获取仓库全部数据
    getWarehouse() {
      listWarehouse().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          console.log('仓库 :>> ', res.rows)
          this.optionsWarehouse = res.rows.map(item => ({
            label: item.warehouseName,
            value: item.id
          }))
        }
      })
    },
    // 获取产品全部数据
    getProductList() {
      getProductAll().then(res => {
        console.log(res, '产品全部数据')
        // if (res.code === 200 && res.rows.length > 0) {
        //   this.optionsProduct = res.rows.map(item => ({
        //     label: item.productName,
        //     value: item.id
        //   }))
        // }
      })
    },
    // 获取统计数据
    getpanelList() {
      console.log('暂未实现 :>> ', 暂未实现)
    },
    getListOwn() {
      console.log(this.queryParams)
    },
    getListSteel() {
      console.log(this.queryParamsSteel)
    },
    /** 搜索按钮操作 */
    handleQueryOwn() {
      this.queryParams.pageNum = 1
      this.getListOwn()
    },

    handleQuerySteel() {
      this.queryParamsSteel.pageNum = 1
      this.getListSteel()
    },
    /** 重置按钮操作 */
    resetQueryOwn() {
      this.queryParams = {
        deptId: null,
        steelMillId: null,
        warehouseId: null,
        productId: null,
        pageNum: 1,
        pageSize: 10,
      }
      this.handleQueryOwn()
    },
    resetQuerySteel() {
      this.resetForm('queryParamsSteel')
      this.handleQuerySteel()
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/warehouseSnapshot/export', {
        ...this.queryParams
      }, `warehouseSnapshot_${new Date().getTime()}.xlsx`)
    },
    // 操作列
    // 保存
    saveClick(row) {
      console.log('11 :>> ', row)
    },
    // 编辑
    updateClick(row) {
      console.log('22 :>> ', row)
    },
    /** 导入按钮操作 */
    handleImport() {
      this.upload.title = '初始库存导入'
      this.upload.open = true
    },
    /** 下载模板操作 */
    importTemplate() {
      this.download('system/user/importTemplate', {
      }, `user_template_${new Date().getTime()}.xlsx`)
    },
    // 文件上传中处理
    handleFileUploadProgress(event, file, fileList) {
      this.upload.isUploading = true
    },
    // 文件上传成功处理
    handleFileSuccess(response, file, fileList) {
      this.upload.open = false
      this.upload.isUploading = false
      this.$refs.upload.clearFiles()
      this.$alert("<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" + response.msg + '</div>', '导入结果', { dangerouslyUseHTMLString: true })
      this.getListOwn()
    },
    // 提交上传文件
    submitFileForm() {
      this.$refs.upload.submit()
    }
  }
}
</script>
<style scoped>
.panel {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  font-size: 14px;
}

.steelPanel {
  width:40%;
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  font-size: 14px;
}

.cell {
  flex: 1;
  background: #fff;
  border-radius: 4px;
  padding: 16px;
  text-align: center;
  border: 1px solid #ddd;
}

.steelCell {
  flex: 1;
  background: #fff;
  border-radius: 4px;
  padding: 16px;
  text-align: center;
  border: 1px solid #ddd;
}

.cell .value {
  margin-bottom: 10px;
}

.steelCell .value {
  margin-bottom: 10px;
}
</style>
