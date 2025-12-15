<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form ref="queryForm" :inline="true" :model="queryParams" size="small" :label-width="labelWidth">
        <el-form-item label="销售方：">
          <el-select v-model="queryParams.warehouseDeptId" placeholder="请选择" class="form-input">
            <el-option v-for="item in buyUnitList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="购买方：">
          <el-select v-model="queryParams.buyerDeptId" placeholder="请选择" class="form-input">
            <el-option v-for="item in buyUnitList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="结算时间：">
          <el-date-picker
            v-model="dateRange"
            class="form-input"
            value-format=" yyyy-MM-dd"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" size="mini" @click="getList">搜索</el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 表格区域 -->
    <div class="form-con">
      <div class="ship-title mt-10 mb-10">
        <!-- <div class="title-line" /> -->
        <div>结算单明细</div>
      </div>
      <div class="form-table">
        <el-table :data="sendList" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
          <el-table-column type="index" align="center" label="序号" width="50" />
          <el-table-column prop="productType" align="center" label="品种" />
          <el-table-column prop="material" align="center" label="库存材质" />
          <el-table-column prop="specification" align="center" label="规格" />
          <el-table-column prop="length" align="center" label="米数" />
          <el-table-column prop="steelMill" align="center" label="钢厂" />
          <el-table-column prop="warehouse" align="center" label="仓库" />
          <el-table-column prop="pieceWeight" align="center" label="件重" />
          <el-table-column prop="settleQuantity" align="center" label="件数" />
          <el-table-column prop="settleWeight" align="center" label="重量" />
          <el-table-column prop="settleUnitPrice" align="center" label="结算单价/元" />
          <el-table-column prop="settlementAmount" align="center" label="总价/元" />
          <el-table-column prop="settleType" align="center" label="类型">
            <template slot-scope="scope">
              <span v-if="scope.row.settleType === 1">蓝字结算单</span>
              <span v-if="scope.row.settleType === 2">红字结算单</span>
            </template>
          </el-table-column>
          <el-table-column prop="settleId" align="center" label="结算单号" />
          <el-table-column prop="createTime" align="center" label="创建时间" fixed="right" />
        </el-table>
        <pagination
          :total="total"
          :page.sync="queryParams.pageNum"
          :limit.sync="queryParams.pageSize"
          @pagination="getList"
        />

        <div class="action-buttons">
          <el-button @click="returnBack">取消</el-button>
          <el-button type="primary" @click="settleGo">提交审核</el-button>

        </div>
      </div>
    </div>
    <!-- 用于Excel导出的组件，默认隐藏 -->
    <vue-json-excel
      v-if="showExcelExport"
      ref="excelExport"
      :data="exportData"
      :fields="excelFields"
      :filename="'import_result_' + new Date().getTime()"
      worksheet="导入结果"
      class="hidden"
    />
  </div>
</template>

<script>
import { listByKeys } from '@/api/bus/salesSettleDetail'

// import { listLedger } from '@/api/statistics/ledger'
import { listSalesDeliveryDetail, getSalesDeliveryDetailExport } from '@/api/bus/salesDeliveryDetail.js'
import { listWarehouse } from '@/api/bus/warehouse.js'
import { listOurCompanyAll, listCustomerAll, getProductAll } from '@/api/bus/index.js'
import { listProductType, listProductMaterial, listProductSpec } from '@/api/bus/product.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary'
import { getToken } from '@/utils/auth'

export default {
  // 发库明细
  name: 'Send',
  data() {
    return {
      isEdit: false,
      buyUnitList: [],
      specificationOptions: [],
      materialOptions: [],
      projectOptions: [],
      customerOptions: [],
      optionsWarehouse: [],
      companyOptions: [],
      optionsProduct: [],
      loading: false,
      loading2: false,
      total: 0,
      labelWidth: '120px',
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        buyerDeptId: undefined, // 购买方
        warehouseDeptId: undefined // 销售方
      },
      // 日期范围
      dateRange: [],
      // 出库表格数据
      sendList: [{
        serialNumber: 1,
        ourCompany: '示例钢铁集团',
        customerName: '某某建设有限公司',
        projectName: '城市中心项目',
        sendTime: '2024-10-27',
        variety: '螺纹钢',
        inventoryMaterial: 'HRB400E',
        contractMaterial: 'HRB400E',
        specification: 'Φ25mm*12m',
        meterCount: 1200,
        steelMill: '华东钢铁厂',
        warehouse: '一号中心仓库',
        sendPieceCount: 100,
        sendWeight: 28.5,
        sendNum: 3850.00
      }],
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
        '客户': 'customerName',
        '材质': 'material',
        '收货地址': 'deliveryAddress',
        '参考区域+钢厂': 'referenceRegionMill',
        '销售加价总和': 'salesMarkupAmount',
        '每日400E网价': 'dailyFourEPrice',
        '销售加价': 'salesMarkupAmount',
        '销售发货运费': 'salesShippingFee',
        '钢厂': 'steelMillName'
      }
    }
  },
  created() {
    this.getList()
    // this.getMaterial()
    // this.getCustomer()
    // this.getWarehouse()
    // this.getProductList()
    this.getCompanyList()
    // this.getSpecification()
  },
  mounted() {

  },
  methods: {
    settleGo() {
      this.$router.push({ path: '/salesManagement/internalOrders' })
    },
    getList() {
      this.loading = true
      listByKeys(this.queryParams).then(response => {
        this.sendList = response.rows
        this.total = response.total
        this.loading = false
      })
    },
    // 查询销售方
    getWarehouse() {
    },
    returnBack() {
      this.$router.push({ path: '/salesManagement/internalOrders' })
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
        const uploadPromise = importWarehouse(formData)
        const timeoutPromise = new Promise(
          (_, reject) => setTimeout(() => reject(new Error('请求超时')), 180000) // 180000 毫秒 = 3 分钟
        )
        Promise.race([uploadPromise, timeoutPromise])
          .then((res) => {
            if (res !== undefined) {
              this.getList()
              this.$message.success('导入数据成功！')

              // 导入成功后将返回的数据导出到Excel
              if (res.data && Array.isArray(res.data)) {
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
    /** 查询列表 */
    getList() {
      this.loading = true
      const params = {
        ...this.queryParams,
        beginTime: this.dateRange[0],
        endTime: this.dateRange[1]
      }
      listByKeys(params).then(response => {
        this.sendList = response.rows
        this.total = response.total
        this.loading = false
      })
    },

    // 查询产品规格
    getSpecification() {
      listProductSpec().then(res => {
        if (res.code === 200) {
          this.specificationOptions = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 查询产品材质
    getMaterial() {
      listProductMaterial().then(res => {
        if (res.code === 200) {
          this.materialOptions = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    // 获取项目
    remoteMethod(query) {
      // 如果查询条件为空，清空选项
      if (!query) {
        this.projectOptions = []
        return
      }
      // 设置加载状态
      this.loading2 = true
      // 调用项目库接口查询数据
      listProjectLibrary({
        pageNum: 1,
        pageSize: 100,
        projectName: query
      }).then(res => {
        if (res.code === 200) {
          this.projectOptions = res.rows || []
        } else {
          this.projectOptions = []
        }
      }).catch(() => {
        this.projectOptions = []
      }).finally(() => {
        this.loading2 = false
      })
    },
    // 获取客户信息
    getCustomer() {
      // 这里可以添加搜索逻辑
      listCustomerAll().then(res => {
        if (res.code === 200) {
          this.customerOptions = res.rows.map(item => ({
            label: item.customerName,
            value: item.id
          }))
        }
      })
    },
    // 获取仓库全部数据
    getWarehouse() {
      listWarehouse().then(res => {
        if (res.code === 200 && res.rows.length > 0) {
          this.optionsWarehouse = res.rows.map(item => ({
            label: item.warehouseName,
            value: item.id
          }))
        }
      })
    },
    // 本方公司
    getCompanyList() {
      listOurCompanyAll().then(res => {
        if (res.code === 200) {
          this.buyUnitList = res.data.map(item => ({
            label: item.deptName,
            value: item.deptId
          }))
          console.log('this.buyUnitList', this.buyUnitList)
        }
      })
    },
    // 获取产品品种
    getProductList() {
      listProductType().then(res => {
        if (res.code === 200 && res.data.length > 0) {
          this.optionsProduct = res.data.map(item => ({
            label: item,
            value: item
          }))
        }
      })
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1
      this.getList()
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.dateRange = []
      this.queryParams = {
        pageNum: 1,
        pageSize: 10,
        buyerDeptId: undefined,
        warehouseDeptId: undefined
      }
      this.$nextTick(() => {
        this.getList()
      })
    },
    /** 导出按钮操作 */
    async handleExport() {
      const params = {
        ...this.queryParams,
        beginTime: this.dateRange[0],
        endTime: this.dateRange[1]
      }
      try {
        const res = await getSalesDeliveryDetailExport(params)
        this.downloadFile(res) // 复用上面的通用下载方法
      } catch (e) {
        console.error(e)
        this.$message.error('导出失败')
      }
    },
    downloadFile(axiosRes) {
      const blob = axiosRes.data || axiosRes // 兼容只传 Blob
      const fileName = `发货明细_${new Date().getTime()}.xlsx` // 后端没给文件名时默认

      if (window.navigator && window.navigator.msSaveOrOpenBlob) {
        // IE/Edge
        window.navigator.msSaveOrOpenBlob(blob, fileName)
      } else {
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.style.display = 'none'
        link.href = url
        link.download = fileName
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
      }
      this.$message.success('导出成功')
    }

  }
}
</script>
<style scoped>
.form-input {
  width: 220px;
}
.form-con {
  padding: 10px 20px;
  background-color: #fff;
  border-radius: 10px;
  margin-bottom: 10px;
}
.action-buttons {
  margin-top: 30px;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  gap: 15px; /* 按钮间距 */
  padding: 20px 0;
}
.action-buttons .el-button {
  min-width: 100px;
  padding: 12px 24px;
}
</style>
