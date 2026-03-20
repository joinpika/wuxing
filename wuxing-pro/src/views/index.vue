<template>
  <div class="dashboard">
    <div class="dashboard-top">
      <!-- 待办/消息提醒 -->
      <div class="dashboard-card">
        <div class="dashboard-card-header">
          <span style="margin-left: 20px;">待办信息</span>
          <el-badge :value="totalPage" class="badge" type="danger" />
          <span class="dashboard-card-more" @click="handleMore('todo')">更多</span>
        </div>
        <!-- 添加loading效果 -->
        <div v-if="loading" class="loading-overlay">
          <i class="el-icon-loading" />
          <span>加载中...</span>
        </div>
        <el-divider />
        <div class="dashboard-card-content">
          <div v-for="(item, idx) in todoList" :key="idx" class="dashboard-card-item" @click="handleClick(item)">
            <el-row>
              <el-col :span="5" class="text-left form-ellipsis">
                <el-tooltip effect="dark" :content="`${item.startUserName}发起的${item.procDefName}`" placement="top">
                  <span class="dashboard-link pointer" style="color:#3E80F5">{{ item.startUserName }}发起的{{
                    item.procDefName
                  }}</span>
                </el-tooltip>
              </el-col>
              <el-col :span="15" class="text-left form-ellipsis" style="font-size: 14px;">
                <!-- order--销售下单    ||  salesReturn--销售退货  客户 -->
                <!-- || item.variables.processType === 'salesReturn' -->
                <el-tooltip v-if="item.variables.processType === 'order'" effect="dark"
                  :content="`客户：${item.variables.saleOrder.customerName}，收件地址：${item.variables.saleOrder.receiveRegion}，合计吨位：${item.variables.saleOrder.totalOrderWeight} ，采购金额：${item.variables.saleOrder.totalOrderAmount}元`"
                  placement="top">
                  <span>
                    客户：{{ item.variables.saleOrder.customerName }}，收件地址：{{
                      item.variables.saleOrder.receiveRegion
                    }}，合计吨位：{{ item.variables.saleOrder.totalOrderWeight }} ，订单金额：{{ item.variables.saleOrder.totalOrderAmount }}元
                    <span style="margin-left: 20px; color: #3E80F5;" v-if="item.variables.saleOrder.processSuccessCount > 0">
                      已处理：{{ item.variables.saleOrder.processSuccessCount }}次
                    </span>
                  </span>
                </el-tooltip>
                <!--  'purchase' 采购申请 -->
                <el-tooltip v-if="item.variables.processType === 'purchase'" effect="dark"
                  :content="`合计吨位：${item.variables.saleOrder.totalWeight}，采购金额：${item.variables.saleOrder.totalAmount} 元`"
                  placement="top">
                  <span>
                    合计吨位：{{ item.variables.saleOrder.totalWeight }}，
                    采购金额：{{ item.variables.saleOrder.totalAmount}}元
                  </span>
                </el-tooltip>
                <!-- inventoryTransfer--库存调拨   调拨类型 -->
                <!-- <span v-else-if="item.variables.processType === 'inventoryTransfer'">
                  调拨类型：{{ item.variables.inventoryTransfer.transferType }} 调出公司：{{ item.variables.inventoryTransfer.deptName }} 调入公司：{{ item.variables.inventoryTransfer.toDeptName }} 调拨件数：{{ item.variables.inventoryTransfer.totalQuantity }}，调拨重量：{{ item.variables.inventoryTransfer.totalWeight }}
                </span> -->
                 <el-tooltip v-if="item.variables.processType === 'inventoryTransfer'" effect="dark"
                  :content="`${item.variables.inventoryName}`"
                  placement="top">
                  <span>
                      {{ item.variables.inventoryName  }}
                  </span>
                </el-tooltip>
                <!-- purchasePayment--采购付款   供应商 -->
                <el-tooltip v-else-if="item.variables.processType === 'purchasePayment'" effect="dark"
                  :content="`供应商：${item.variables.saleOrder.steelMillName || '暂无'}，本方公司：${item.variables.saleOrder.deptName}， 付款金额：${item.variables.saleOrder.purchaseTotalAmount} 元`"
                  placement="top">
                  <span>
                    供应商：{{ item.variables.saleOrder.steelMillName || '暂无' }}，本方公司：{{
                      item.variables.saleOrder.deptName
                    }}， 付款金额：{{ item.variables.saleOrder.purchaseTotalAmount }} 元
                  </span>
                </el-tooltip>
                <!-- salesOrderInternal--内部销售订单   购买方 -->
                <el-tooltip v-else-if="item.variables.processType === 'salesOrderInternal'" effect="dark"
                  :content="`购买方：${item.variables.saleOrder.buyerDeptName}，出售方：${item.variables.saleOrder.deptName}，金额：${item.variables.saleOrder.totalAmount} 元，订单件数：${item.variables.saleOrder.salesPieces}件，订单重量：${item.variables.saleOrder.salesWeight}`"
                  placement="top">
                  <span>
                    购买方：{{ item.variables.saleOrder.buyerDeptName }}，出售方：{{
                      item.variables.saleOrder.deptName
                    }}，金额：{{ item.variables.saleOrder.totalAmount }} 元，订单件数：{{
                      item.variables.saleOrder.salesPieces
                    }}件，订单重量：{{ item.variables.saleOrder.salesWeight }}
                  </span>
                </el-tooltip>
                <!-- salesReturn -- 销售退货 -->
                <el-tooltip v-else-if="item.variables.processType === 'salesReturn'" effect="dark"
                  :content="`客户名称：${item.variables.saleOrder.customerName}，退回吨位：${item.variables.saleOrder.totalWeight}`"
                  placement="top">
                    <span style="text-align: left;">
                      客户名称：{{ item.variables.saleOrder.customerName }}， 退回吨位：{{ item.variables.saleOrder.totalWeight }}
                    </span>
                </el-tooltip>
                <el-tooltip v-else-if="item.variables.processType === 'acceptanceDiscount'">
                    <span style="text-align: left;">承兑贴息审批</span>
                </el-tooltip>
                <el-tooltip v-else-if="item.variables.processType === 'customerLateFee'">
                    <span style="text-align: left;">滞纳金审批</span>
                </el-tooltip>
                <el-tooltip v-else-if="item.variables.processType === 'logisticsFeeSettle'">
                    <span style="text-align: left;">物流运费结算</span>
                </el-tooltip>
                <el-tooltip v-else-if="item.variables.processType === 'financeRebate'">
                    <span style="text-align: left;">返利审批</span>
                </el-tooltip>
                <el-tooltip v-else-if="item.variables.processType === 'financeRefund'">
                    <span style="text-align: left;">销售退款申请</span>
                </el-tooltip>
              </el-col>
              <el-col :span="4" class="text-right form-ellipsis">
                <span class="dashboard-card-date">{{ item.createTime }}</span>
              </el-col>
            </el-row>
          </div>
        </div>
        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum"
          :limit.sync="queryParams.pageSize" :page-sizes="[10, 20, 30, 50, 100]" @pagination="getTodoList" />
      </div>
      <!-- <div class="dashboard-card">
        <div class="dashboard-card-header">
          <span>消息提醒</span>
          <el-badge :value="2" class="badge" type="danger"></el-badge>
          <span class="dashboard-card-more" @click="handleMore('msg')">更多</span>
          <el-button size="mini" class="dashboard-card-btn" plain>标记已读</el-button>
        </div>
        <el-divider></el-divider>
        <div class="dashboard-card-content">
          <div class="dashboard-card-item" v-for="(item, idx) in msgList" :key="idx">
            <span class="dashboard-link pointer">{{ item.title }}</span>
            <span class="dashboard-card-date">{{ item.date }}</span>
          </div>
        </div>
      </div> -->
    </div>
    <!-- 常用菜单 -->
    <div class="dashboard-menu">
      <div class="dashboard-menu-title">常用菜单</div>
      <div class="dashboard-menu-list">
        <div v-for="(menu, idx) in menuList" :key="idx" :class="['dashboard-menu-item', { active: menu.active }]">
          <div class="dashboard-menu-icon">
            <i v-if="menu.icon" :class="menu.icon" />
            <span v-else>+</span>
          </div>
          <div class="dashboard-menu-label">{{ menu.label }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { listTodoTask,getWarehouseName } from '@/api/bus/index'

export default {
  name: 'Index',
  data() {
    return {
      todoList: [],
      totalPage: 0,
      loading: false, // 添加loading状态
      queryParams: {
        pageNum: 1,
        pageSize: 10
      },
      total: 0,
      menuList: [
        { label: '采购申请', icon: '', active: false },
        { label: '采购入库', icon: '', active: true },
        { label: '采购入库凭票', icon: '', active: false },
        { label: '新增', icon: '', active: false }
      ]
    }
  },
  created() {
    this.getTodoList()
  },
  activated() {
    this.getTodoList()
  },
  methods: {
    getTodoList() {
      this.loading = true // 开始加载
      const params = {
        pageNum: this.queryParams.pageNum,
        pageSize: this.queryParams.pageSize
      }
      listTodoTask(params).then(res => {
        if (res.code === 200) {
          this.todoList = res.data.records || []
          console.log(this.todoList,'======列表数据')
          this.todoList.forEach(item => {
            if (item.variables.processType === 'inventoryTransfer') {
              this.getWareName(item.variables.id).then(res => {
                if (res) {
                  this.$set(item.variables, 'inventoryName', res)
                }
              })
            }
          })
          this.total = res.data.total
          this.totalPage = res.data.total
        }
      }).finally(() => {
        this.loading = false // 无论成功或失败都结束加载
      })
    },
    getWareName(id){
      return getWarehouseName(id).then(res => {
        if (res.code === 200) {
          return res.msg
        }
      })
    },
    handleClick(item) {
      console.log(item, '======item')
      // console.log('item2222 :>> ', typeof item)
      const processType = item.variables.processType
      console.log('processType :>> ', processType)
      if (processType === 'inventoryTransfer') { // 库存调拨
        console.log('库存调拨 :>> ')
        this.$router.push({
          path: '/inventory/checkPurchase/index/' + item.variables.id,
          query: {
            item: JSON.stringify(item)
          }
        })
      } else if (processType === 'order') { // 销售下单
        console.log('销售下单 :>> ')
        this.$router.push({
          path: '/salesManagement/orderApproval/index/' + item.variables.id,
          query: {
            item: JSON.stringify(item)
          }
        })
      } else if (processType === 'purchase') { // 采购申请
        console.log('采购申请 :>> ')
        this.$router.push({
          path: '/procurement/applyDetail',
          query: {
            item: JSON.stringify(item)
          }
        })
      } else if (processType === 'purchasePayment') { // 采购付款
        console.log('采购付款 :>> ')
        this.$router.push({
          path: '/procurement/paymentInfo',
          query: {
            item: JSON.stringify(item)
          }
        })
      } else if (processType === 'salesOrderInternal') { // 内部销售订单
        console.log('内部销售订单 :>> ')
        // this.$router.push({
        //   path: '/salesManagement/review',
        //   query: {
        //     item: JSON.stringify(item)
        //   }
        // })
      } else if (processType === 'salesReturn') { // 销售退货
        console.log('销售退货 :>> ')
        this.$router.push({
          path: '/salesOthers/returnApproval',
          query: {
            item: JSON.stringify(item),
            id:item.variables.id
          }
        })
      }
      // this.$router.push({
      //   path: '/salesManagement/review',
      //   query: {
      //     item: JSON.stringify(item)
      //   }
      // })
    },
    handleMore(type) {
      // 跳转更多
      this.$router.push({
        path: '/task/todo'
      })
    }
  }
}
</script>

<style scoped lang="scss">
.dashboard {
  padding: 24px;
  background: #f6f6f6;
  min-height: 100vh;
  box-sizing: border-box;

  .loading-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.8);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    border-radius: 6px;

    i {
      font-size: 24px;
      color: #409EFF;
      margin-bottom: 8px;
    }

    span {
      color: #666;
      font-size: 14px;
    }
  }

  .dashboard-top {
    display: flex;
    gap: 24px;
    margin-bottom: 32px;

    .dashboard-card {
      background: #fff;
      border-radius: 6px;
      flex: 1;
      padding: 20px 24px 16px 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
      min-width: 380px;
      position: relative;

      .dashboard-card-header {
        display: flex;
        align-items: center;
        font-size: 16px;
        font-weight: 500;

        .badge {
          margin: -14px 0 0 -7px;
        }

        .dashboard-card-more {
          margin-left: auto;
          color: #409EFF;
          font-size: 14px;
          cursor: pointer;
        }

        .dashboard-card-btn {
          margin-left: 12px;
        }
      }

      .dashboard-card-content {
        margin-top: 12px;
        margin-left: 20px;

        .dashboard-card-item {
          // display: flex;
          align-items: center;
          // justify-content: space-between;
          padding: 7px 0;
          border-bottom: 1px solid #DCDCDC;

          &:last-child {
            border-bottom: none;
          }

          .dashboard-link {
            text-decoration: none;
            font-size: 14px;

            &:hover {
              // text-decoration: underline;
              color: #409EFF;
            }
          }

          .dashboard-card-date {
            color: #999;
            font-size: 14px;
            margin-left: 16px;
            white-space: nowrap;
          }
        }

      }
    }
  }

  .dashboard-menu {
    background: #fff;
    border-radius: 6px;
    padding: 24px;

    .dashboard-menu-title {
      font-size: 16px;
      font-weight: 500;
      margin-bottom: 24px;
    }

    .dashboard-menu-list {
      display: flex;
      gap: 48px;

      .dashboard-menu-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: pointer;

        .dashboard-menu-icon {
          width: 48px;
          height: 48px;
          background: #f2f2f2;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          color: #bbb;
          margin-bottom: 8px;
          border: 2px solid transparent;
        }

        &.active .dashboard-menu-icon {
          border-color: #409EFF;
          background: #fff;
        }

        .dashboard-menu-label {
          font-size: 14px;
          color: #333;
        }
      }
    }
  }
}
</style>
