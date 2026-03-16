<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="queryParams.projectName"
          placeholder="请输入项目名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="别称" prop="projectAlias">
        <el-input
          v-model="queryParams.projectAlias"
          placeholder="请输入别称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8"> 
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['bus:busSalesOrderProjectAlias:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['bus:busSalesOrderProjectAlias:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:busSalesOrderProjectAlias:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table ref="table" v-loading="loading" border :data="busSalesOrderProjectAliasList" @selection-change="handleSelectionChange" @expand-change="handleExpandChange" @row-click="handleRowClick">
      <el-table-column type="expand">
        <template slot-scope="props">
          <div style="padding: 10px 20px;">
            <div style="margin-bottom: 10px;">
              <span style="margin-right: 20px;">客户：{{ (expandDataMap[props.row.orderId] && expandDataMap[props.row.orderId].order && expandDataMap[props.row.orderId].order.customerName) || '-' }}</span>
              <span style="margin-right: 20px;">项目别称：{{ props.row.projectAlias || '无' }}</span>
            </div>
            <el-row type="flex">
              <div v-if="expandDataMap[props.row.orderId] && expandDataMap[props.row.orderId].items && expandDataMap[props.row.orderId].items.length" style="border-top: 1px solid #EBEEF5; margin-top: 10px; padding-top: 10px;">
                <el-row v-for="(item, idx) in expandDataMap[props.row.orderId].items" :key="idx" style="margin-bottom: 8px; font-size: 14px; color: #606266;">
                  <el-col style="margin-right: 30px; width: 150px;">材质：{{ item.contractMaterial || '-' }}</el-col>
                  <el-col style="margin-right: 30px;  width: 100px;">规格：{{ item.specification || '-' }}</el-col>
                  <el-col style="color: #303133;  width: 100px;">米数：{{ item.length || '-' }}</el-col>
                </el-row>
              </div>
              <div v-else style="padding: 10px 0; color: #909399; font-size: 13px;">暂无明细数据</div>
              <div v-if="props.row.attachmentUrl" style="margin-bottom: 10px;">
                <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                  <div v-for="(u,idx) in splitUrls(props.row.attachmentUrl)" :key="idx">
                    <el-image v-if="isImage(u)" :src="fullUrl(u)" style="width: 100px; height: 100px;" fit="cover" :preview-src-list="splitUrls(props.row.attachmentUrl).map(fullUrl)"></el-image>
                    <el-link v-else :href="fullUrl(u)" target="_blank" type="primary">{{ fileBaseName(u) }}</el-link>
                  </div>
                </div>
              </div>
            </el-row>
            <div style="margin-top: 10px; display: flex; align-items: center;">
                <span style="margin-right: 10px;">关联项目：</span>
                <el-select
                  v-model="props.row.projectId"
                  filterable
                  remote
                  reserve-keyword
                  placeholder="请输入项目名称"
                  :remote-method="remoteProjectMethod"
                  :loading="projectLoading"
                  style="width: 300px; margin-right: 10px;"
                  size="small"
                >
                  <el-option
                    v-for="item in projectOptions"
                    :key="item.id"
                    :label="item.projectName"
                    :value="item.id"
                  >
                  </el-option>
                </el-select>
                <el-button type="primary" size="small" @click="handleConfirmUpdate(props.row)">确认关联</el-button>
              </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键" align="center" prop="id" />
      <el-table-column label="订单ID" align="center" prop="orderId" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="项目别称" align="center" prop="projectAlias" />
      <el-table-column label="备注" align="center" prop="remark" />
      <!-- <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:busSalesOrderProjectAlias:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:busSalesOrderProjectAlias:remove']"
          >删除</el-button>
        </template>
      </el-table-column> -->
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改订单项目别称附件对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="订单ID" prop="orderId">
          <el-input v-model="form.orderId" placeholder="请输入订单ID" />
        </el-form-item>
        <el-form-item label="项目id" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目id" />
        </el-form-item>
        <el-form-item label="项目别称" prop="projectAlias">
          <el-input v-model="form.projectAlias" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="附件URL" prop="attachmentUrl">
          <el-input v-model="form.attachmentUrl" type="textarea" placeholder="请输入内容" />
        </el-form-item> 
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listBusSalesOrderProjectAlias, getBusSalesOrderProjectAlias, delBusSalesOrderProjectAlias, addBusSalesOrderProjectAlias, updateBusSalesOrderProjectAlias } from "@/api/bus/busSalesOrderProjectAlias";
import { getSalesOrder } from '@/api/bus/salesOrder'
import { listSalesOrderItem } from '@/api/bus/salesOrderItem'
import { listProjectLibrary } from "@/api/bus/projectLibrary";
import useColumnAutoWidth from '@/utils/useColumnAutoWidth.js'

export default {
  name: "BusSalesOrderProjectAlias",
  mixins: [useColumnAutoWidth],
  data() {
    return {
      // 遮罩层
      loading: true,
      projectOptions: [],
      projectLoading: false,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 订单项目别称附件表格数据
      busSalesOrderProjectAliasList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        orderId: null,
        projectId: null,
        projectName: '无',
        projectAlias: null,
        attachmentUrl: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        orderId: [
          { required: true, message: "订单ID不能为空", trigger: "blur" }
        ],
        delFlag: [
          { required: true, message: "删除标志不能为空", trigger: "blur" }
        ]
      },
      expandDataMap: {}
    };
  },
  watch: {
    busSalesOrderProjectAliasList: {
      handler() {
        this.autoFitColumns('table')
      },
      deep: true
    }
  },
  created() {
    this.getList();
  },
  mounted() {
    this.autoFitColumns('table')
  },
  methods: {
    splitUrls(val) {
      if (!val) return []
      if (Array.isArray(val)) return val
      return String(val).split(',').filter(Boolean)
    },
    isImage(url) {
      const u = (url || '').toLowerCase()
      return u.endsWith('.png') || u.endsWith('.jpg') || u.endsWith('.jpeg') || u.endsWith('.gif') || u.endsWith('.bmp') || u.endsWith('.webp') || u.includes('imageView2')
    },
    fullUrl(url) {
      if (!url) return ''
      if (url.startsWith('http')) return url
      return process.env.VUE_APP_BASE_API + url
    },
    fileBaseName(url) {
      const s = String(url || '')
      const i = s.lastIndexOf('/')
      return i >= 0 ? s.slice(i + 1) : s
    },
    handleExpandChange(row, expanded) {
      const orderId = row.orderId
      if (!orderId) return
      if (this.expandDataMap[orderId] && this.expandDataMap[orderId].loaded) return
      this.$set(this.expandDataMap, orderId, { loading: true, order: null, items: [], loaded: false })
      Promise.all([
        getSalesOrder(orderId),
        listSalesOrderItem({ salesOrderId: orderId, pageNum: 1, pageSize: 999 })
      ]).then(([orderRes, itemRes]) => {
        const order = orderRes && orderRes.data ? orderRes.data : {}
        const items = itemRes && itemRes.rows ? itemRes.rows : []
        this.$set(this.expandDataMap, orderId, { loading: false, order, items, loaded: true })
      }).catch(() => {
        this.$set(this.expandDataMap, orderId, { loading: false, order: {}, items: [], loaded: true })
      })
    },
    /** 点击行展开/收起 */
    handleRowClick(row, column, event) {
      this.$refs.table.toggleRowExpansion(row);
    },
    /** 查询订单项目别称附件列表 */
    getList() {
      this.loading = true;
      listBusSalesOrderProjectAlias(this.queryParams).then(response => {
        this.busSalesOrderProjectAliasList = response.rows;
        this.total = response.total;
        this.loading = false;
        this.autoFitColumns('table')
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        orderId: null,
        projectId: null,
        projectAlias: null,
        attachmentUrl: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        remark: null,
        delFlag: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加订单项目别称附件";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getBusSalesOrderProjectAlias(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改订单项目别称附件";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateBusSalesOrderProjectAlias(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addBusSalesOrderProjectAlias(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除订单项目别称附件编号为"' + ids + '"的数据项？').then(function() {
        return delBusSalesOrderProjectAlias(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 远程搜索项目 */
    remoteProjectMethod(query) {
      if (query !== '') {
        this.projectLoading = true;
        listProjectLibrary({ projectName: query, pageNum: 1, pageSize: 20 }).then(response => {
          this.projectLoading = false;
          this.projectOptions = response.rows;
        });
      } else {
        this.projectOptions = [];
      }
    },
    /** 确认关联项目 */
    handleConfirmUpdate(row) {
      if (!row.projectId) {
        this.$modal.msgError("请先选择项目");
        return;
      }
      const data = {
        id: row.id,
        projectId: row.projectId,
        orderId: row.orderId,
        projectAlias: row.projectAlias,
        attachmentUrl: row.attachmentUrl,
        remark: row.remark
      };
      updateBusSalesOrderProjectAlias(data).then(response => {
        this.$modal.msgSuccess("修改成功");
        this.getList();
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/busSalesOrderProjectAlias/export', {
        ...this.queryParams
      }, `busSalesOrderProjectAlias_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
