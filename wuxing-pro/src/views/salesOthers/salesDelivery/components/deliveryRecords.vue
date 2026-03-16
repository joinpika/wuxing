<!-- 销售发货-提货记录 -->
<template>
  <div class="form-con">
    <div class="form-bg-gray">
      <el-button
        v-if="pickBy === 0"
        type="primary"
        icon="el-icon-plus"
        class="form-btn-plus"
        @click="handleEdit('add', '')"
      >新增提货</el-button>

      <el-button
        v-if="pickBy === 1"
        type="primary"
        icon="el-icon-refresh"
        @click="handlePickByPangMao"
      >刷新胖猫发车记录</el-button>
    </div>
    <div class="mt-10 mb-10" v-if="pickBy === 1">
      <el-table ref="pangMaoTable" border :data="tableDataPangMao" style="width: 100%;" :header-cell-style="{ backgroundColor: '#f5f7fa' }" default-expand-all>
        <el-table-column type="expand">
          <template slot-scope="props">
            <div v-for="(pickItem, index) in props.row.parsedPickList" :key="index">
              <div v-for="(vehicle, vIndex) in pickItem.driverVehicleList" :key="vIndex" style="margin-bottom: 20px; border: 1px solid #eee; padding: 10px;">
                <el-row :gutter="20" class="mb-10">
                  <el-col :span="6">车牌号: <span style="font-weight: bold; color: #409EFF; font-size: 15px;">{{ vehicle.vehicleNumber }}</span></el-col>
                  <el-col :span="6">司机: {{ vehicle.driverName }}</el-col>
                  <el-col :span="6">运费: <span style="font-weight: bold; color: #F56C6C; font-size: 15px;">{{ vehicle.expenses }}</span></el-col>
                  <el-col :span="6">杂费: <span style="font-weight: bold; color: #F56C6C; font-size: 15px;">{{ vehicle.incidentalExpenses }}</span></el-col>
                </el-row>
                <el-table :data="vehicle.goodsList || []" style="width: 100%;" border size="mini">
                  <el-table-column prop="productName" label="库存材质" align="center" />
                  <el-table-column prop="materialName" label="合同材质" align="center" />
                  <el-table-column prop="specName" label="规格" align="center" />
                  <el-table-column prop="quantity" label="数量" align="center" />
                  <el-table-column prop="weight" label="重量" align="center" />
                </el-table>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="goodsSourceCode" align="center" label="胖猫货单号" />
        <el-table-column prop="createTime" align="center" label="创建时间" />
        <el-table-column prop="status" align="center" label="状态">
           <template slot-scope="scope">
            <span>{{ scope.row.status === 1 ? '有效' : '无效' }}</span>
           </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="mt-10 mb-10" v-if="pickBy === 0">
      <el-table ref="mainTable" border :data="tableData" style="width: 100%;" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column type="index" align="center" label="序号" width="60" />
        <el-table-column prop="pickupOrderNo" align="center" label="提货单号" />
        <el-table-column prop="pickupCompanyName" align="center" label="提货单位" />
        <el-table-column prop="receiverAddress" align="center" label="收货单位" />
        <el-table-column prop="receiverAddress" align="center" label="地址" />
        <el-table-column prop="receiverContact" align="center" label="联系人" />
        <el-table-column prop="receiverPhone" align="center" label="联系电话" />
        <el-table-column prop="pickupQuantity" align="center" label="提货件数" />
        <el-table-column prop="pickupWeight" align="center" label="提货重量/T" />
        <el-table-column prop="pickupDate" align="center" label="提货时间" />
        <el-table-column prop="estimatedArrivalDate" align="center" label="预计到货时间" />
        <el-table-column prop="createByName" align="center" label="提货人" />
        <el-table-column align="center" label="操作" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="mini" @click="handleEdit('edit', scope.row)">编辑</el-button>
            <el-button type="text" size="mini" @click="handleCheck(scope.row)">查看</el-button>
            <el-button type="text" size="mini" @click="handlePrint(scope.row)">预览</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="mt-10">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :page-size="searchForm.pageSize"
          :current-page="searchForm.pageNum"
          :page-sizes="[10, 20, 30, 50, 100]"
          style="margin-top: 20px; text-align: right;"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
      <div class="record-info">
        <el-button class="btn-back" @click="handleBack">返回</el-button>
      </div>
    </div>

    <!-- 生成合同对话框 -->
    <el-dialog title="打印提货单" :visible.sync="visible" width="800px">
      <!-- 基础合同模板 -->
      <div class="section">
        <div class="section-title">提货单模板</div>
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
      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { listSalesPickup, generatePickupPDF, generatePickup, createZhaogangOrder, flushPangMao, pangmaoPick } from '@/api/bus/salesPickup.js'
import { listShippingTemplate } from '@/api/bus/salesDelivery'
import { previewFileWithKKFileView } from '@/utils/filePreview.js'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  props: {
    id: {
      type: Number,
      default: null
    },
    deliveryNo: {
      type: String,
      default: ''
    },
    customerId: {
      type: Number,
      default: null
    },
    pickBy: {
      type: Number,
      default: 0
    }
  },
  mixins: [useColumnAutoWidth],
  data() {
    return {
      tableData: [],
      tableDataPangMao: [],
      parsedPickList: [],
      templateList: [],
      visible: false,
      searchForm: {
        pageNum: 1,
        pageSize: 100
      },
      //提货类型：0-自主发货，1-胖猫。
      total: 0
    }
  },
  created() {
    /* 初始加载 */
    this.fetchData()
  },
  activated() {
    /* 从缓存恢复时加载 */
    this.fetchData()
  },
  mounted() {
    this.autoFitColumns('mainTable')
    this.autoFitColumns('pangMaoTable', 'tableDataPangMao')
  },
  watch: {
    '$route.query.refresh': {
      handler(newVal) {
        if (newVal && this.$route.path === '/salesManagement/shipped') {
          this.fetchData()
        }
      }
    },
    tableData: {
      handler() {
        this.autoFitColumns('mainTable')
      },
      deep: true
    },
    tableDataPangMao: {
      handler() {
        this.autoFitColumns('pangMaoTable', 'tableDataPangMao')
      },
      deep: true
    }
  },
  methods: {
    fetchData() {
      // 避免取不到最新值
      const currentPickBy = this.$route.query.pickBy !== undefined ? Number(this.$route.query.pickBy) : this.pickBy;
      if (currentPickBy === 1) {
        this.getPangMaoList()
      } else {
        this.getThList()
      }
    },
    // 预览
    handlePreview(row) {
      console.log('=====预览=====', row)
      generatePickupPDF(row.id, row.orderId).then(res => {
        console.log('res2========预览==', res)
        if (res.code === 200) {
          const url = res.msg
          // 使用kkfileview预览文件
          previewFileWithKKFileView(url)
        }
      })
    },
    // 使用
    handleUse(row) {
      console.log('使用', row)
      generatePickup(row.id, row.orderId).then(res => {
        console.log('res2========使用==', res)
        if (res.code === 200) {
          const url = res.msg
          window.open(url, '_blank')
        }
      })
    },
    // 获取提货单模板
    getTemplateQuery(id) {
      // listShippingTemplate().then(res => {
      listShippingTemplate({ category: 2 }).then(res => {
        console.log('发货单模板res', res)
        if (res.code === 200) {
          const list = res.rows.map(item => ({ ...item, hover: false, orderId: id }))
          this.templateList = list
          // this.templateList = list.filter(item => item.category === 1)
          // this.specialList = list.filter(item => item.templateType === 2)
        }
      })
    },
    // 打开生成合同弹框
    handlePrint(row) {
      // this.getTemplateQuery(row.customerId, row.id)
      this.getTemplateQuery(row.id)
      this.visible = true
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getThList()
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = val
      this.getThList()
    },
    handleEdit(type, row) {
      this.$router.push({
        path: '/salesOthers/pickuplist',
        query: { id: this.id, type: type, deliveryNo: this.deliveryNo, customerId: this.customerId }
      })
    },
    handleBack() {
      // this.$router.push({ path: '/salesOthers/salesDelivery' });
    },
    handleCheck(row) {
      this.$router.push({
        path: '/salesOthers/pickupDetail',
        query: { id: row.id }
      })
    },
    getThList() {
      listSalesPickup({ deliveryId: this.id }).then(res => {
        console.log(res, '========提货记录表')
        if (res.code == 200) {
          this.tableData = res.rows
          this.total = res.total
          this.autoFitColumns('mainTable')
        }
      })
    },
    getPangMaoList() {
      pangmaoPick(this.id).then(res => {
        if (res.code === 200) {
          const list = res.data || []
          list.forEach(item => {
            try {
              item.parsedPickList = item.pickList ? JSON.parse(item.pickList) : []
            } catch (e) {
              item.parsedPickList = []
            }
          })
          this.tableDataPangMao = list
          this.autoFitColumns('pangMaoTable', 'tableDataPangMao')
        }
      })
    },
    handlePickByPangMao() {
      const loading = this.$loading({
        lock: true,
        text: '正在刷新胖猫发车记录...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      flushPangMao(this.id).then(res => {
        loading.close()
        if (res.code === 200) {
          this.$message.success('刷新成功')
          this.getPangMaoList()
        }
      }).catch(() => {
        loading.close()
      })
    }
  }
}
</script>
<style scoped>
.record-info {
    text-align: center;
    position: absolute;
    left: 45%;
    bottom: 10%;
}

.btn-back {
    width: 120px;
    height: 35px;
}

.form-con {
    position: relative;
    min-height: 80vh;
}
.picAll {
  display: grid;
  grid-template-columns: repeat(auto-fill, 120px);
  gap: 20px;
  justify-content: space-between;
  margin: 20px 15px 0 15px;
}

.tem-pic {
  /* width: 128px;
  height: 163px; */
  max-width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  /* margin-bottom: 10px; */
  /* border-radius: 4px; */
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
