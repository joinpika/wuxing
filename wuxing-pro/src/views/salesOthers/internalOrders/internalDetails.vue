<!-- 内部销售订单-详情审核 -->
<template>
  <div class="container">
    <div class="padding-form">
      <el-tabs v-model="activeNameNew">
        <el-tab-pane label="订单基础信息" name="first">
          <!-- <h3 style="font-weight: bold;">订单基础信息</h3> -->
          <div class="mb-10 mt-10">
            <el-row>
              <el-col :span="6">
                内部订单编号：{{ basicInfo.orderNo || '' }}
              </el-col>
              <el-col :span="6">
                创建时间：{{ basicInfo.createTime || '' }}
              </el-col>
              <el-col :span="6">
                创建人：{{ basicInfo.createByName || '' }}
              </el-col>
              <el-col :span="6">
                审核状态：{{ statusType(basicInfo.auditStatus) }}
              </el-col>
            </el-row>
          </div>
          <div class="mb-10 mt-10">
            <el-row>
              <el-col :span="6">
                销售方：{{ basicInfo.salesDeptName || '--' }}
              </el-col>
              <el-col :span="6">
                购买方：{{ basicInfo.buyerDeptName || '--' }}
              </el-col>
            </el-row>
          </div>
          <div class="mb-10 mt-10">
            <el-row>
              <el-col :span="24">
                <div v-if="!basicInfo.contractAttachment" style="display: flex; align-items: center; gap: 8px;">
                  <span>合同附件： </span>
                  <single-upload v-model="formData.filePath" @success="handleUploadSuccess" />
                  <!-- <el-button type="text" style="color: #409EFF;" @click="handleGenerateContract">下载合同模板</el-button> -->
                </div>

                <div v-if="basicInfo.contractAttachment" style="display: flex; align-items: center; gap: 8px;">
                  <!-- <a href="#" class="file-link">{{ detailData.filePath }}</a> -->
                  <span>合同附件： </span>
                  <a :href="file" class="file-link" target="_blank">{{ basicInfo.contractAttachment }}</a>
                </div>
              </el-col>
            </el-row>
          </div>
          <h4 style="font-weight: bold; margin-top:30px">产品基础信息</h4>
          <div class="form-table">
            <el-table
              :data="tableData"
              style="width: 100%"
              show-summary :summary-method="getTableSummaries"
              :header-cell-style="{ backgroundColor: '#f5f7fa' }"
            >
              <el-table-column type="index" label="序号" align="center" width="50" />
              <!-- <el-table-column prop="productType" label="品种" align="center" /> -->
              <el-table-column prop="material" label="库存材质" align="center" width="100" />
              <el-table-column prop="specification" label="规格" align="center" width="100" />
              <el-table-column prop="length" label="米数" align="center" width="100" />
              <el-table-column prop="steelMillName" label="钢厂" align="center" width="100" />
              <el-table-column prop="warehouseName" label="仓库" align="center" width="140" />
              <el-table-column prop="pieceWeight" label="件重" align="center" width="100" />
              <el-table-column prop="pieceCount" label="结算件数" align="center" width="120" />
              <el-table-column prop="totalWeight" label="结算重量" align="center" width="120" />
              <el-table-column prop="salesPrice" label="销售单价/元" align="center" width="120">
                <template slot-scope="scope">
                  <span v-if="!isEdit">{{ scope.row.salesPrice }}</span>
                  <el-input v-else v-model="scope.row.salesPrice" placeholder="请输入" />
                </template>
              </el-table-column>
              <el-table-column prop="totalPrice" label="总价/元" align="center" width="120" />
              <el-table-column prop="settleNo" label="结算单号" align="center" width="200" :show-overflow-tooltip="true" />
              <el-table-column prop="settleTime" label="结算时间" align="center" fixed="right" width="180" />
            </el-table>
          </div>
        </el-tab-pane>
        <el-tab-pane label="开票记录" name="second">
          <div class="mb-20 mt-20 add-button">
            <el-button type="primary" @click="handleView">新增发票</el-button>
          </div>

          <div class="mb-10 mt-10">
            <el-row>
              <el-col :span="6">
                购买方：{{ basicInfo.buyerDeptName || '--' }}
              </el-col>
            </el-row>
          </div>
          <div class="mb-10 mt-10">
            <el-row>
              <el-col :span="6">
                发票抬头：{{ recordsInfo.invoiceTitle || '--' }}
              </el-col>
              <el-col :span="6">
                税号：{{ recordsInfo.taxNumber || '--' }}
              </el-col>
              <el-col :span="6">
                开户行：{{ recordsInfo.bankName || '--' }}
              </el-col>
              <el-col :span="6">
                银行账户：{{ recordsInfo.bankAccount || '--' }}
              </el-col>
            </el-row>
          </div>

          <div class="form-table">
            <el-table :data="tableDataRecords" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
              <el-table-column prop="invoiceNo" label="发票号" align="center" />
              <el-table-column prop="invoiceAmount" label="发票金额" align="center" />
              <el-table-column prop="invoiceAttachment" label="附件" align="center">
                <template slot-scope="scope">
                  <el-button type="text" size="small" @click="handlePreview(scope.row)">查看</el-button>
                  <el-button type="text" size="small" @click="handleDownload(scope.row)">下载</el-button>
                </template>
              </el-table-column>
              <el-table-column prop="createBy" label="操作人" align="center" />
              <el-table-column prop="createTime" label="操作时间" align="center" />
            </el-table>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <!-- 生成合同对话框 -->
    <el-dialog title="生成合同" :visible.sync="visible" width="800px">
      <!-- 基础合同模板 -->
      <div class="section">
        <div class="section-title">基础合同模板</div>
        <div class="picAll">
          <div
            v-for="item in templateList"
            :key="item.id"
            class="tem-item"
            @mouseenter="item.hover = true"
            @mouseleave="item.hover = false"
          >
            <!-- 图片盒子（纯图+罩层） -->
            <div class="img-box">
              <img src="@/assets/fileImg2.png" alt="模板图片" class="tem-pic">
              <!-- 半透明罩 -->
              <transition name="fade">
                <div v-if="item.hover" class="mask">
                  <el-button size="mini" @click="handlePreview(item)">预览</el-button>
                  <el-button type="primary" size="mini" @click="handleUse(item)">下载</el-button>
                </div>
              </transition>
            </div>
            <!-- 文字独立放在盒子下方 -->
            <div class="title">{{ item.templateName }}</div>

          </div>
        </div>
      </div>

      <!-- 特定合同模板 -->
      <div class="section">
        <div class="section-title">特定合同模板</div>
        <div class="picAll">
          <div
            v-for="item in specialList"
            :key="item.id"
            class="tem-item"
            @mouseenter="item.hover = true"
            @mouseleave="item.hover = false"
          >
            <!-- 图片盒子（纯图+罩层） -->
            <div class="img-box">
              <img src="@/assets/fileImg2.png" alt="模板图片" class="tem-pic">
              <!-- 半透明罩 -->
              <transition name="fade">
                <div v-if="item.hover" class="mask">
                  <el-button size="mini" @click="handlePreview(item)">预览</el-button>
                  <el-button type="primary" size="mini" @click="handleUse(item)">使用</el-button>
                </div>
              </transition>
            </div>
            <!-- 文字独立放在盒子下方 -->
            <div class="title">{{ item.templateName }}</div>

          </div>
        </div>
      </div>

      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">关闭</el-button>
      </span>
    </el-dialog>

    <el-drawer title="开票记录" :visible.sync="tableVisible" direction="rtl" size="90%" :before-close="handleClose">
      <InternalInvoicing
        v-if="tableVisible"
        :info="basicInfo"
        :info-other="recordsInfo"
        @close="tableVisible = false"
        @success="handleAgree"
      />
    </el-drawer>
  </div>
</template>
<script>
import InternalInvoicing from './internalInvoicing.vue'
import SingleUpload from '@/components/upload/index.vue'
import { generateContract, generateContractPDF, listContractTemplate, getContractTemplateQuery, addBusSalesOrderInternal } from '@/api/bus/contractTemplate.js'
import { listInternalSalesOrderItem, getInternalSalesOrderInternal, listInternalInvoiceDetail } from '@/api/bus/salesInvoice.js'
import { previewFileWithKKFileView, getFileType } from '@/utils/filePreview.js'

export default {
  components: {
    InternalInvoicing,
    SingleUpload
  },
  data() {
    return {
      visible: false,
      formData: {
        filePath: ''
      },
      isEdit: false,
      tableVisible: false,
      activeNameNew: 'first',
      tableData: [],
      tableDataRecords: [],
      queryId: Number(this.$route.query.id) || null,
      row: {},
      type: null,
      templateList: [],
      specialList: [],
      basicInfo: {},
      recordsInfo: {}
    }
  },
  created() {
    this.type = this.$route.query.type
    this.row = this.$route.query.row
    console.log('first', this.$route.query)
    if (this.type === '1') {
      this.activeNameNew = 'first'
    } else if (this.type === '2') {
      this.activeNameNew = 'second'
    }
    this.getMainInfo()
    this.getList()
    this.getRecordList()
  },
  methods: {
    // 上传成功回调
    handleUploadSuccess(response) {
    // response 里一般包含后端返回的文件 URL / id
      console.log('附件上传成功', response)

      /* 调用你自己的接口 */
      addBusSalesOrderInternal({
        id: this.queryId, // 或 response.id 视后端而定
        contractAttachment: response
      }).then(res => {
        if (res.code === 200) {
          this.$message.success('合同附件已保存')
        }
      })
    },
    getMainInfo() {
      getInternalSalesOrderInternal({}, this.queryId).then(res => {
        console.log(res, '=======基础信息')
        if (res.code === 200) {
          this.basicInfo = res.data || {}
        }
      })
    },
    getList() {
      listInternalSalesOrderItem({ mainOrderId: this.queryId }).then(res => {
        console.log(res, '=======主表')
        if (res.code === 200) {
          this.tableData = res.rows || []
        }
      })
    },
    getRecordList() {
      listInternalInvoiceDetail({ contractTableId: this.queryId }).then(res => {
        console.log(res, '=======开票记录')
        if (res.code === 200) {
          this.recordsInfo = res.data.main || {}
          this.tableDataRecords = res.data.details || []
        }
      })
    },
    statusType(status) {
      switch (status) {
        case 0:
          return '未发起审批'
        case 1:
          return '待审核'
        case 2:
          return '审核通过'
        case 3:
          return '审核驳回'
        case 4:
          return '作废'
        default:
          return '--'
      }
    },
    handleGenerateContract() {
      // const customerId = this.headerInfo.customerId
      // this.listContractTemplate(customerId, this.id)
      //  this.getTemplateQuery(customerId, this.id)
      this.visible = true
    },
    // 获取合同模板
    getTemplateQuery(customerId, id) {
      getContractTemplateQuery(customerId).then(res => {
        console.log('合同模板res', res)
        if (res.code === 200) {
          const list = res.rows.map(item => ({ ...item, hover: false, orderId: id }))
          this.templateList = list.filter(item => item.templateType === 1)
          this.specialList = list.filter(item => item.templateType === 2)
        }
      })
    },
    handleAgree() {
      this.tableVisible = false
      this.getMainInfo()
      this.getRecordList()
    },
    handleView() {
      this.tableVisible = true
    },
    returnBack() {
      this.$router.push({ path: '/salesManagement/internalOrders' })
    },
    handleClose() {
      this.tableVisible = false
    },
    handlePreview(row) {
      const attachmentUrl = row.invoiceAttachment
      if (!attachmentUrl) {
        this.$message.warning('暂无附件可预览')
        return
      }

      // 获取文件类型
      const fileType = getFileType(attachmentUrl)

      if (fileType === 'image') {
        // 如果是图片文件，直接在新窗口打开预览
        window.open(attachmentUrl, '_blank')
      } else {
        // 对于其他类型的文件，使用KKFileView预览
        previewFileWithKKFileView(attachmentUrl)
      }
    },
    handleDownload(row) {
      const attachmentUrl = row.invoiceAttachment
      if (!attachmentUrl) {
        this.$message.warning('暂无附件可下载')
        return
      }

      const a = document.createElement('a')
      a.href = attachmentUrl
      a.download = row.invoiceNo
      a.style.display = 'none'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    }
  }
}
</script>
<style scoped>
  .file-link {
  color: #409eff;
  text-decoration: none;
}
.action-buttons {
  margin-top: 30px;
  display: flex;
  justify-content: center;
  /* 水平居中 */
  align-items: center;
  /* 垂直居中 */
  gap: 15px;
  /* 按钮间距 */
  padding: 20px 0;
}

.action-buttons .el-button {
  min-width: 100px;
  padding: 12px 24px;
}

.picAll {
  display: grid;
  grid-template-columns: repeat(auto-fill, 120px);
  gap: 20px;
  justify-content: space-between;
  margin: 20px 15px 0 15px;
}

.tem-pic {
  max-width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tem-item {
  width: 120px;
  /* 固定宽度，不放大不缩小 */
  text-align: center;
  overflow: hidden;
}

.img-box {
  position: relative;
  width: 120px;
  aspect-ratio: 120 / 139;
  /* 固定宽度，不放大不缩小 */
  margin: 0 auto;
  overflow: hidden;
  line-height: 0;
}

.mask {
  position: absolute;
  inset: 0;
  /* 上下左右 0，铺满容器 */
  background: rgba(0, 0, 0, .45);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* 让两个按钮同宽，看起来绝对居中 */
.mask .el-button {
  width: 60px;
  /* 统一宽度，可按需调 */
  margin: 0;
  /* 去掉按钮默认外边距 */
}

.title {
  margin-top: 8px;
  /* 与图片留点间距 */
  font-size: 12px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
