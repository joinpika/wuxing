<!-- 供应商信息 -->
<template>
  <div class="container">
    <!-- 搜索区域 -->
    <div class="form-head mb-10">
      <el-form :inline="true" :model="searchForm" :label-width="labelWidth" @submit.native.prevent>
        <el-form-item label="供应商名称：">
          <el-input v-model="searchForm.supplierName" placeholder="请输入" class="form-input" @keyup.enter.native.prevent="getList" />
        </el-form-item>
        <el-form-item label=" ">
          <el-button type="primary" icon="el-icon-search" @click="getList">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="form-function">
      <el-button
        type="primary"
        icon="el-icon-plus"
        class="form-btn"
        mini
        plain
        @click="handleEdit('add', '')"
      >新增</el-button>
      <el-button
        type="danger"
        mini
        plain
        style="margin-right: 18px;"
        icon="el-icon-delete"
        @click="handleDelete"
      >批量删除</el-button>
    </div>

    <!-- 产品信息表格 -->
    <div class="form-table">
      <el-table ref="mainTable" border :data="tableData" :header-cell-style="{ backgroundColor: '#f5f7fa' }" max-height="600" @selection-change="handleSelectionChange">
        <el-table-column type="selection" align="center"/>
        <el-table-column prop="supplierName" label="供应商简称" align="center">
          <template slot-scope="scope">
            <el-link type="primary" @click="handleDetail(scope.row)">{{ scope.row.supplierName }}</el-link>
          </template>
        </el-table-column>
        <el-table-column prop="supplierFullName" label="供应商全称" align="center" />
        <el-table-column prop="supplierCode" label="供应商编码" align="center" />
        <el-table-column prop="contactPerson" label="联系人" align="center"  />
        <el-table-column prop="contactPhone" label="联系电话" align="center" />
        <el-table-column prop="bankName" label="开户行名称" align="center" />
        <el-table-column prop="publicAccount" label="对公账号" align="center" />
        <el-table-column prop="bankAddress" label="开户行地址" align="center" />
        <el-table-column prop="companyNames" label="本方公司" align="center"  />
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column prop="createTime" label="创建时间" align="center"/>
        <el-table-column label="操作" fixed="right" width="150" align="center">
          <template slot-scope="scope">
            <el-button size="small" type="text" @click="handleView(scope.row)">查看</el-button>
            <el-button size="small" type="text" @click="handleEdit('edit', scope.row)">编辑</el-button>
            <el-button size="small" type="text" style="color: #f56c6c;" @click="handleDelete(scope.row)">删除</el-button>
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
    <!-- 新增 -->
    <add-supplier ref="addSupplierRef" @success="handleDialogSuccess" />
  </div>
</template>

<script>
import { listSteelMill, delSteelMill } from '@/api/bus/steelMill.js'
import addSupplier from './components/addSupplier.vue'
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'
export default {
  name: 'Supplier',
  components: {
    addSupplier
  },
  mixins: [useColumnAutoWidth],
  data() {
    return {
      labelWidth: '120px',
      searchForm: {
        supplierName: '',
        pageNum: 1,
        pageSize: 100
      },
      total: 0,
      tableData: [],
      selectedIds: [] // 保存选中的供应商ID
    }
  },
  watch: {
    tableData: {
      handler() {
        this.autoFitColumns('tableData')
      },
      deep: true
    }
  },
  created() {
    this.getList()
  },
  mounted() {
    this.autoFitColumns('mainTable')
  },
  methods: {
    // 弹窗（新增/编辑）成功后的回调：先清空搜索条件，再刷新列表
    handleDialogSuccess() {
      if (this.searchForm.supplierName) {
        this.searchForm.supplierName = ''
      }
      this.getList()
    },
    // 搜索功能
    getList() {
      listSteelMill(this.searchForm).then(res => {
        console.log(res, '=======resssss')
        this.tableData = res.rows
        this.total = res.total
        this.autoFitColumns('mainTable')
      })
    },
    // 重置搜索条件
    handleReset() {
      this.searchForm = {
        supplierName: '',
        pageNum: 1,
        pageSize: 100
      }
      this.getList()
    },
    handleDetail(row) {
      this.$router.push({
        path: '/basicInfo/supplierDetail',
        query: {
          id: row.id
        }
      })
    },
    // 编辑客户
    handleEdit(type, row) {
      // 新增时把 row 置为 null，确保 openDialog 能识别
      const realRow = type === 'add' ? null : row
      this.$refs.addSupplierRef.openDialog(type, realRow)
    },
    // 查看产品
    handleView(row) {
      this.$router.push({
        path: '/basicInfo/supplierDetail',
        query: {
          id: row.id
        }
      })
    },
    handlePreview(row) {
      this.$message.info('预览功能待实现')
    },
    handleDownload(row) {
      this.$message.info('下载模板功能待实现')
    },
    // 表格多选事件
    handleSelectionChange(selection) {
      this.selectedIds = selection.map(item => item.id)
    },
    // 删除产品
    handleDelete(row) {
      const isBatch = !row || !row.id
      const ids = isBatch ? this.selectedIds.join(',') : row.id
      const count = isBatch ? this.selectedIds.length : 1

      if (!ids) {
        this.$message.warning('请先勾选需要删除的数据！')
        return
      }

      const confirmMsg = isBatch ? `确定要删除选中的 ${count} 个供应商吗？` : '确定要删除该供应商吗？'

      this.$confirm(confirmMsg, '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        delSteelMill(ids).then(res => {
          console.log(res, '=======删除')
          if (res.code === 200) {
            this.$message.success('删除成功')
            this.getList()
            if (isBatch) {
              this.selectedIds = []
            }
          }
        })
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },
    // 标记功能
    handleExport() {
      this.$message.info('标记功能待实现')
    },
    // 导入功能
    handleImport() {
      this.$message.info('导入功能待实现')
    },
    handleSizeChange(val) {
      this.searchForm.pageSize = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.searchForm.pageNum = val
      this.getList()
    }
  }
}
</script>

<style scoped>
.form-input {
  width: 220px;
}
.el-button {
    margin-right: 10px;
}

.upload-button {
    width: 100px;
}

.form-font {
    font-weight: bold;
    color: #000;
    margin-bottom: 10px;
}
</style>
