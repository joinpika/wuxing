<template>
  <div class="app-container">
    <el-tabs v-model="activeName">
      <el-tab-pane label="自有库存" name="first">
        <div class="ownInventory">
          <!-- 统计区域 -->
          <div class="panel">
            <div v-for="item in panelList" :key="item.label" class="cell">
              <div class="value">{{ item.value }}</div>
              <div class="label">{{ item.label }}</div>
            </div>
          </div>
          <!-- 搜索区域 -->
          <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" label-width="labelWidth">
            <el-form-item label="本方公司" prop="ownCompany">
              <el-select v-model="queryParams.ownCompany" placeholder="请选择本方公司">
                <el-option
                  v-for="item in companyData"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>

            <el-form-item label="钢厂" prop="steel">
              <el-select v-model="queryParams.steel" placeholder="请选择钢厂">
                <el-option
                  v-for="item in optionsSteelMill"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>

            <el-form-item label="仓库" prop="warehouse">
              <el-select v-model="queryParams.warehouse" placeholder="请选择仓库">
                <el-option
                  v-for="item in optionsWarehouse"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>

            <el-form-item label="产品名称" prop="productName">
              <el-input
                v-model="queryParams.productName"
                placeholder="请输入产品名称"
                @keyup.enter.native="handleQueryOwn"
              />
            </el-form-item>

            <el-form-item>
              <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQueryOwn">搜索</el-button>
              <el-button icon="el-icon-refresh" size="mini" @click="resetQueryOwn">重置</el-button>
            </el-form-item>

          </el-form>
          <!-- 导出区域 -->
          <el-row :gutter="10" class="mb8">
            <el-col :span="1.5">
              <el-button v-hasPermi="['system:user:export']" type="primary" plain icon="el-icon-download" @click="handleExport">导出</el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button v-hasPermi="['system:user:import']" type="info" plain icon="el-icon-upload2" @click="handleImport">初始库存导入</el-button>
            </el-col>

            <right-toolbar :show-search.sync="showSearch" @queryTable="getListOwn" />
          </el-row>
          <!-- 表格区域 -->
          <el-table :data="ownWareHouseList" border show-summary style="width: 100%">
            <el-table-column prop="ourCompany" align="center" label="本方公司" width="160" />
            <el-table-column prop="steelMill" align="center" label="钢厂" width="160" />
            <el-table-column prop="warehouse" align="center" label="仓库" width="160" />
            <el-table-column prop="type" align="center" label="类型" />
            <el-table-column prop="variety" align="center" label="品种" />
            <el-table-column prop="material" align="center" label="库存材质" width="100" />
            <el-table-column prop="specification" align="center" label="规格" />
            <el-table-column prop="meterCount" align="center" label="米数" width="100" />
            <el-table-column prop="pieceWeight" align="center" label="件重" width="100" />
            <el-table-column prop="pieceCount" align="center" label="件数" />
            <el-table-column prop="totalWeight" align="center" label="总重量" />
            <el-table-column prop="frozenQuantity" align="center" label="冻结数量" />
            <el-table-column prop="availableQuantity" align="center" label="可用数量" width="100" />
            <el-table-column prop="inventoryCostAmount" align="center" label="库存成本总金额" width="130" fixed="right" />
          </el-table>

          <pagination
            :total="totalOwn"
            :page.sync="queryParams.pageNum"
            :limit.sync="queryParams.pageSize"
            @pagination="getListOwn"
          />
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
        </div></el-tab-pane>
      <el-tab-pane label="钢厂库存" name="second">
        <div class="steelInventory">
          <!-- 统计区域 -->
          <div class="steelPanel">
            <div v-for="item in panelListSteel" :key="item.label" class="steelCell">
              <div class="value">{{ item.value }}</div>
              <div class="label">{{ item.label }}</div>
            </div>
          </div>
          <!-- 搜索区域 -->
          <el-form ref="queryFormSteel" :inline="true" :model="queryParamsSteel" size="small" label-width="labelWidth">

            <el-form-item label="钢厂" prop="steel">
              <el-input
                v-model="queryParams.steel"
                placeholder="请输入钢厂"
                @keyup.enter.native="handleQuerySteel"
              />
            </el-form-item>

            <el-form-item label="仓库" prop="warehouse">
              <el-select v-model="queryParamsSteel.warehouse" placeholder="请选择仓库">
                <el-option
                  v-for="item in optionsWarehouse"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>

            <el-form-item label="产品名称" prop="productName">
              <el-input
                v-model="queryParamsSteel.productName"
                placeholder="请输入产品名称"
                @keyup.enter.native="handleQuerySteel"
              />
            </el-form-item>

            <el-form-item>
              <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuerySteel">搜索</el-button>
              <el-button icon="el-icon-refresh" size="mini" @click="resetQuerySteel">重置</el-button>
            </el-form-item>

          </el-form>
          <!-- 导出区域 -->
          <el-row :gutter="10" class="mb8">
            <el-col :span="1.5">
              <el-button v-hasPermi="['system:user:export']" type="primary" plain icon="el-icon-download" @click="handleExport">导出</el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button v-hasPermi="['system:user:import']" type="info" plain icon="el-icon-upload2" @click="handleImport">库存更新</el-button>
            </el-col>

            <right-toolbar :show-search.sync="showSearch" @queryTable="getListOwn" />
          </el-row>
          <!-- 表格区域 -->
          <el-table :data="steelWareHouseList" border show-summary style="width: 100%">
            <el-table-column prop="steelMill" align="center" label="钢厂" width="180" />
            <el-table-column prop="warehouse" align="center" label="仓库" width="160" />
            <el-table-column prop="variety" align="center" label="品种" />
            <el-table-column prop="material" align="center" label="库存材质" width="100" />
            <el-table-column prop="specification" align="center" label="规格" />
            <el-table-column prop="meterCount" align="center" label="米数" width="100" />
            <el-table-column prop="pieceWeight" align="center" label="件重" width="100" />
            <el-table-column prop="pieceCount" align="center" label="件数">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.pieceCount" size="small" style="width: 80px;" />
              </template>
            </el-table-column>
            <el-table-column prop="totalWeight" align="center" label="总重量">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.totalWeight" size="small" style="width: 80px;" />
              </template>
            </el-table-column>
            <el-table-column prop="plannedProductionQuantity" align="center" label="计划生产量">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.plannedProductionQuantity" size="small" style="width: 80px;" />
              </template>
            </el-table-column>
            <el-table-column prop="producedQuantity" align="center" label="已生产量">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.producedQuantity" size="small" style="width: 80px;" />
              </template>
            </el-table-column>
            <el-table-column prop="unproducedQuantity" align="center" label="未生产量" />
            <el-table-column prop="plannedProductionDate" align="center" label="计划生产日期" width="130">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.plannedProductionDate" size="small" style="width: 80px;" />
              </template>
            </el-table-column>
            <el-table-column prop="abnormalSituationDescription" align="center" label="异常情况说明" width="160">
              <template slot-scope="scope">
                <el-input v-model.number="scope.row.abnormalSituationDescription" size="small" style="width: 80px;" />
              </template>
            </el-table-column>
            <!-- <el-table-column prop="inventoryCostAmount" align="center" label="库存成本总金额" width="130" fixed="right" /> -->
            <el-table-column fixed="right" align="center" label="操作" width="130">
              <template slot-scope="scope">
                <el-button type="text" size="small" @click="saveClick(scope.row)">保存</el-button>
                <el-button type="text" size="small" @click="updateClick(scope.row)">编辑</el-button>
                <el-button type="text" size="small">取消</el-button>
              </template>
            </el-table-column>
          </el-table>

          <pagination
            :total="totalSteel"
            :page.sync="queryParamsSteel.pageNum"
            :limit.sync="queryParamsSteel.pageSize"
            @pagination="getListSteel"
          />
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 用户导入对话框 -->
    <el-dialog :title="upload.title" :visible.sync="upload.open" width="400px" append-to-body>
      <el-upload ref="upload" :limit="1" accept=".xlsx, .xls" :headers="upload.headers" :action="upload.url + '?updateSupport=' + upload.updateSupport" :disabled="upload.isUploading" :on-progress="handleFileUploadProgress" :on-success="handleFileSuccess" :auto-upload="false" drag>
        <i class="el-icon-upload" />
        <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
        <div slot="tip" class="el-upload__tip text-center">
          <div slot="tip" class="el-upload__tip">
            <el-checkbox v-model="upload.updateSupport" />是否更新已经存在的用户数据
          </div>
          <span>仅允许导入xls、xlsx格式文件。</span>
          <el-link type="primary" :underline="false" style="font-size: 12px; vertical-align: baseline" @click="importTemplate">下载模板</el-link>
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

export default {
  // 库存查询
  name: 'Select',
  data() {
    return {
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
        'ourCompany': '上海钢铁有限公司',
        'steelMill': '宝山钢铁集团',
        'warehouse': '上海外高桥仓库A区',
        'type': '型材',
        'variety': '螺纹钢',
        'material': 'HRB400E',
        'specification': 'Φ25mm',
        'meterCount': 1250.5,
        'pieceWeight': 2850.75,
        'pieceCount': 150,
        'totalWeight': 427612.5,
        'frozenQuantity': 30,
        'availableQuantity': 120,
        'inventoryCostAmount': 2565675.00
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
      // 钢厂
      optionsSteelMill: [
        { value: '1', label: '无锡' },
        { value: '2', label: '江阴' }
      ],
      // 仓库
      optionsWarehouse: [
        { value: '1', label: '无锡' },
        { value: '2', label: '江阴' }
      ],
      steelWareHouseList: [{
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
        'producedQuantity': 0,
        'unproducedQuantity': 150,
        'plannedProductionDate': '',
        'abnormalSituationDescription': ''
      }]
    }
  },
  created() {
    this.getListOwn()
    this.getListSteelMill()
  },
  mounted() {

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
    // 获取钢厂全部数据
    getListSteelMill() {
      listSteelMill().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsSteelMill = res.rows.map(item => ({
            label: item.supplierName,
            value: item.supplierCode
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
      this.resetForm('queryParams')
      this.handleQueryOwn()
    },
    resetQuerySteel() {
      this.resetForm('queryParamsSteel')
      this.handleQuerySteel()
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('system/post/export', {
        ...this.queryParams
      }, `post_${new Date().getTime()}.xlsx`)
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
.panel{
  display: flex;
gap: 16px;
margin-bottom: 20px;
font-size: 14px;
}
.steelPanel{
display: flex;
gap: 16px;
margin-bottom: 20px;
font-size: 14px;
}
.cell{
  flex:1;
  background: #fff;
  border-radius: 4px;
  padding: 16px;
  text-align: center;
  border:1px solid #ddd;
}
.steelCell{
   flex:1;
  background: #fff;
  border-radius: 4px;
  padding: 16px;
  text-align: center;
  border:1px solid #ddd;
}
.cell .value{
  margin-bottom: 10px;
}
.steelCell .value{
  margin-bottom: 10px;
}
</style>
