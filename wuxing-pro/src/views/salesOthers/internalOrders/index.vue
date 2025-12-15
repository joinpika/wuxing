<!-- 内部销售订单 -->
<template>
  <div class="container">
    <div class="padding-form">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="全部" name="first" />
        <el-tab-pane label="待审核" name="second" />
        <el-tab-pane label="审核通过" name="third" />
        <el-tab-pane label="审核驳回" name="fourth" />
        <el-tab-pane label="作废" name="fifth" />
      </el-tabs>
      <div>
        <el-form :inline="true" :model="searchForm" :label-width="labelWith">
          <el-form-item label="销售方：">
            <el-select v-model="searchForm.deptId" placeholder="请选择" class="form-input">
              <el-option v-for="item in buyUnitList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="购买方：">
            <el-select v-model="searchForm.deptId" placeholder="请选择" class="form-input">
              <el-option v-for="item in buyUnitList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="订单编号：">
            <el-input v-model="searchForm.contractNo" placeholder="请输入" class="form-input" />
          </el-form-item>
          <el-form-item label="项目名称">
            <el-select
              v-model="searchForm.projectName"
              placeholder="请输入查询"
              class="form-input"
              clearable
              filterable
              :remote="true"
              :remote-method="remoteMethod"
              :loading="loading"
            >
              <el-option
                v-for="item in projectOptions"
                :key="item.id"
                :label="item.projectName"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="开单日期：">
            <el-date-picker
              v-model="searchForm.createTime"
              type="daterange"
              value-format="yyyy-MM-dd"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              class="form-input"
            />
          </el-form-item>
          <el-form-item label=" ">
            <el-button icon="el-icon-search" type="primary" @click="getList">查询</el-button>
            <el-button icon="el-icon-refresh" @click="onReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function">
      <!-- <el-button type="primary" icon="el-icon-plus" class="form-btn" @click="handleAdd('add', '')">新增</el-button> -->
      <el-button type="primary" icon="el-icon-plus" class="form-btn" @click="handleAdd">新增</el-button>
      <el-button type="primary" icon="el-icon-download" class="form-btn" @click="handleExport">导出</el-button>
      <el-button icon="el-icon-upload" class="form-btn" @click="handleCancel">作废</el-button>
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column prop="contractNo" label="内部订单编号" align="center" width="180" />
        <el-table-column prop="auditStatus" label="状态" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.auditStatus === 0">待审核</span>
            <span v-else-if="scope.row.auditStatus === 1">审核通过</span>
            <span v-else-if="scope.row.auditStatus === 2">审核驳回</span>
            <span v-else-if="scope.row.auditStatus === 3">作废</span>
          </template>
        </el-table-column>
        <el-table-column prop="saleUnit" label="销售方" align="center" />
        <el-table-column prop="buyUnit" label="购买方" align="center" />
        <el-table-column prop="saleQty" label="销售件数" align="center" />
        <el-table-column prop="saleWeight" label="销售重量(吨)" align="center" />
        <el-table-column prop="saleAmount" label="销售总金额(元)" align="center" />
        <el-table-column prop="invoiceAmount" label="已开票金额(元)" align="center" />
        <el-table-column prop="unInvoiceAmount" label="未开票金额(元)" align="center" />
        <el-table-column prop="deptName" label="创建时间" align="center" />
        <el-table-column label="操作" align="center" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" @click="handleView(scope.row)">查看详情</el-button>
            <el-button type="text" @click="handleInvoice(scope.row)">开票记录</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import { listProjectLibrary } from '@/api/bus/projectLibrary'
import { listOurCompanyAll } from '@/api/bus/index'

export default {
  data() {
    return {
      buyUnitList: [],
      projectOptions: [],
      loading: false,
      activeName: 'first',
      labelWith: '120px',
      searchForm: {
        contractNo: '',
        projectName: '',
        customerName: '',
        orderNo: '',
        createTime: '',
        pageNum: 1,
        pageSize: 10
      },
      tableData: [
        {
          contractNo: 'NDD-20251214001',
          relContractNo: 'SDD-20251213002',
          projectName: '上海虹桥枢纽项目',
          auditStatus: 0,
          saleUnit: '江苏钢铁销售有限公司',
          buyUnit: '上海建工集团',
          saleQty: 100,
          saleWeight: 256.35,
          saleAmount: 1281750.00,
          invoiceAmount: 0,
          unInvoiceAmount: 1281750.00,
          createTime: '2025-12-14 10:20:33'
        },
        {
          contractNo: 'NDD-20251214001',
          relContractNo: 'SDD-20251213002',
          projectName: '上海虹桥枢纽项目',
          auditStatus: 1,
          saleUnit: '江苏钢铁销售有限公司',
          buyUnit: '上海建工集团',
          saleQty: 100,
          saleWeight: 256.35,
          saleAmount: 1281750.00,
          invoiceAmount: 0,
          unInvoiceAmount: 1281750.00,
          createTime: '2025-12-14 10:20:33'
        }
      ]
    }
  },
  created() {
    this.getCompanyList()
  },
  methods: {
    handleView(row) {
      console.log('查看详情 :>> ', row)
      if (row.auditStatus === 1) {
        this.$router.push({ path: '/salesOthers/internalDetails', query: { id: row.id, type: 1 }})
      } else if (row.auditStatus === 0) {
        this.$router.push({
          path: '/salesOthers/internalDetail',
          query: {
            id: row.id
          }
        })
      }
    },
    handleInvoice(row) {
      this.$router.push({ path: '/salesOthers/internalDetails', query: { id: row.id, type: 2 }})
    },

    // 获取本方单位
    getCompanyList() {
      listOurCompanyAll().then(res => {
        if (res.code === 200) {
          this.buyUnitList = res.data.map(item => ({
            label: item.deptName,
            value: item.deptId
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
      this.loading = true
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
        this.loading = false
      })
    },
    getList() {
      const params = { ...this.searchForm }
      console.log(params)
    },
    onReset() {
      this.searchForm = {
        contractNo: '',
        projectName: '',
        saleUnit: '',
        buyUnit: '',
        createTime: ''
      }
      this.getList()
    },
    handleClick(tab, event) {
      console.log(tab, event)
    },
    handleAdd() {
      this.$router.push({ path: '/salesOthers/addInternal' })
    },

    handleEdit(type, row) {
      console.log(type, row)
      this.$router.push({
        path: '/salesOthers/internalAdd',
        query: {
          type,
          ...row
        }
      })
    },
    handleExport() {
      console.log('导出')
    },
    handleCancel() {
      console.log('作废')
    },
    handleChack(row) {
      console.log(row)
    }
  }
}
</script>
<style scoped>
.form-input {
    width: 220px;
}
</style>
