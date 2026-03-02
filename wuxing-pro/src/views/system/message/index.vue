<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="消息名称" prop="messageName">
        <el-input
          v-model="queryParams.messageName"
          placeholder="请输入消息名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="路由地址" prop="routeUrl">
        <el-input
          v-model="queryParams.routeUrl"
          placeholder="请输入路由地址"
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
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['system:SysMessageConfig:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['system:SysMessageConfig:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <!-- <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['system:SysMessageConfig:remove']"
        >删除</el-button> -->
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['system:SysMessageConfig:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="SysMessageConfigList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="配置ID" align="center" prop="id" />
      <el-table-column label="消息名称" align="center" prop="messageName" />
      <el-table-column label="消息类型" align="center" prop="messageType" />
      <el-table-column label="消息接收人" align="center" prop="receiverIds">
        <template slot-scope="scope">
          <span>{{ getReceiverNames(scope.row.receiverIds) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="路由地址" align="center" prop="routeUrl" />
      <!-- <el-table-column label="状态" align="center" prop="status" /> -->
      <el-table-column label="备注" align="center" prop="remark" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['system:SysMessageConfig:edit']"
          >修改</el-button>
          <!-- <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['system:SysMessageConfig:remove']"
          >删除</el-button> -->
        </template>
      </el-table-column>
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改消息配置对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="700px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="消息名称" prop="messageName">
          <el-input v-model="form.messageName" placeholder="请输入消息名称" />
        </el-form-item>
        <el-form-item label="消息类型" prop="messageType">
          <el-input v-model="form.messageType" placeholder="请输入消息类型" :disabled="!!form.id" />
        </el-form-item>
        <el-form-item label="消息接收人" prop="receiverIds">
          <el-select
            v-model="form.receiverIdsList"
            multiple
            filterable
            remote
            :remote-method="searchUsers"
            :loading="userLoading"
            placeholder="请输入用户名称查询"
            style="width: 100%;"
            clearable
          >
            <el-option
              v-for="u in userOptions"
              :key="u.userId"
              :label="u.nickName || u.userName || u.userId"
              :value="u.userId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="路由地址" prop="routeUrl">
          <el-input v-model="form.routeUrl" placeholder="请输入路由地址" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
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
import { listSysMessageConfig, getSysMessageConfig, delSysMessageConfig, addSysMessageConfig, updateSysMessageConfig } from "@/api/system/messageConfig";
import { listUser, getUser } from "@/api/system/user.js";

export default {
  name: "SysMessageConfig",
  data() {
    return {
      // 遮罩层
      loading: true,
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
      // 消息配置表格数据
      SysMessageConfigList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        messageName: null,
        messageType: null,
        receiverIds: null,
        routeUrl: null,
        status: null,
      },
      // 表单参数
      form: {},
      userOptions: [],
      userLoading: false,
      userMap: {},
      // 表单校验
      rules: {
        messageType: [
          { required: true, message: '请选择消息类型', trigger: 'blur' }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询消息配置列表 */
    getList() {
      this.loading = true;
      listSysMessageConfig(this.queryParams).then(response => {
        this.SysMessageConfigList = response.rows;
        this.total = response.total;
        this.loading = false;
        this.fetchMissingUsersFromList(response.rows);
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
        messageName: null,
        messageType: null,
        receiverIds: null,
        receiverIdsList: [],
        routeUrl: null,
        status: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        remark: null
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
      this.title = "添加消息配置";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getSysMessageConfig(id).then(response => {
        this.form = response.data;
        this.form.receiverIdsList = Array.isArray(this.form.receiverIds)
          ? this.form.receiverIds
          : (this.form.receiverIds ? String(this.form.receiverIds).split(',').filter(Boolean).map(v => isNaN(v) ? v : Number(v)) : []);
        this.open = true;
        this.title = "修改消息配置";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          this.form.receiverIds = Array.isArray(this.form.receiverIdsList) ? this.form.receiverIdsList.join(',') : this.form.receiverIdsList || '';
          if (this.form.id != null) {
            updateSysMessageConfig(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addSysMessageConfig(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    searchUsers(keyword) {
      this.userLoading = true;
      const params = {
        pageNum: 1,
        pageSize: 20
      };
      if (keyword) {
        params.userName = keyword;
      }
      listUser(params).then(res => {
        this.userOptions = (res && res.rows) ? res.rows : [];
        this.userLoading = false;
      }).catch(() => {
        this.userLoading = false;
      });
    },
    parseReceiverIds(str) {
      if (!str) return [];
      if (Array.isArray(str)) return str;
      return String(str).split(',').map(s => s.trim()).filter(Boolean);
    },
    getReceiverNames(str) {
      const ids = this.parseReceiverIds(str);
      if (!ids.length) return '-';
      const names = ids.map(id => {
        const key = String(id);
        return this.userMap[key] || key;
      });
      return names.join('、');
    },
    async fetchMissingUsersFromList(rows) {
      const idSet = new Set();
      rows.forEach(r => {
        const ids = this.parseReceiverIds(r.receiverIds);
        ids.forEach(id => {
          const key = String(id);
          if (!this.userMap[key]) idSet.add(key);
        });
      });
      const idsToFetch = Array.from(idSet);
      if (!idsToFetch.length) return;
      const tasks = idsToFetch.map(id =>
        getUser(id).then(res => {
          const name = res && res.data ? (res.data.nickName || res.data.userName || String(id)) : String(id);
          this.$set(this.userMap, String(id), name);
        }).catch(() => {
          this.$set(this.userMap, String(id), String(id));
        })
      );
      await Promise.all(tasks);
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除消息配置编号为"' + ids + '"的数据项？').then(function() {
        return delSysMessageConfig(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('system/SysMessageConfig/export', {
        ...this.queryParams
      }, `SysMessageConfig_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
