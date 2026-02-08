<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="公司名称" prop="companyName">
        <el-input
          v-model="queryParams.companyName"
          placeholder="请输入公司名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目编号" prop="projectCode">
        <el-input
          v-model="queryParams.projectCode"
          placeholder="请输入项目编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="queryParams.projectName"
          placeholder="请输入项目名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目分类：辖区内、辖区外等" prop="projectCategory">
        <el-input
          v-model="queryParams.projectCategory"
          placeholder="请输入项目分类：辖区内、辖区外等"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目地址" prop="projectAddress">
        <el-input
          v-model="queryParams.projectAddress"
          placeholder="请输入项目地址"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="登记人" prop="registrant">
        <el-input
          v-model="queryParams.registrant"
          placeholder="请输入登记人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="部门" prop="dept">
        <el-input
          v-model="queryParams.dept"
          placeholder="请输入部门"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="主导客户" prop="leadingCustomer">
        <el-input
          v-model="queryParams.leadingCustomer"
          placeholder="请输入主导客户"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="是否适用" prop="isApplicable">
        <el-input
          v-model="queryParams.isApplicable"
          placeholder="请输入是否适用"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="图签设计院" prop="designInstitute">
        <el-input
          v-model="queryParams.designInstitute"
          placeholder="请输入图签设计院"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="施工图是否委外" prop="isOutsourced">
        <el-input
          v-model="queryParams.isOutsourced"
          placeholder="请输入施工图是否委外"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="副备案人" prop="deputyFilingPerson">
        <el-input
          v-model="queryParams.deputyFilingPerson"
          placeholder="请输入副备案人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结构负责人" prop="structureLeader">
        <el-input
          v-model="queryParams.structureLeader"
          placeholder="请输入结构负责人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结构负责人联系方式" prop="structureLeaderContactInfo">
        <el-input
          v-model="queryParams.structureLeaderContactInfo"
          placeholder="请输入结构负责人联系方式"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="结构负责人态度" prop="structureLeaderAttitude">
        <el-input
          v-model="queryParams.structureLeaderAttitude"
          placeholder="请输入结构负责人态度"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目承接人" prop="projectUndertaker">
        <el-input
          v-model="queryParams.projectUndertaker"
          placeholder="请输入项目承接人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目承接人联系方式" prop="projectUndertakerContactInfo">
        <el-input
          v-model="queryParams.projectUndertakerContactInfo"
          placeholder="请输入项目承接人联系方式"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目承接人态度" prop="projectUndertakerAttitude">
        <el-input
          v-model="queryParams.projectUndertakerAttitude"
          placeholder="请输入项目承接人态度"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="施工方名称" prop="constructionPartyName">
        <el-input
          v-model="queryParams.constructionPartyName"
          placeholder="请输入施工方名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="钢贸商名称及联系信息" prop="steelTraderName">
        <el-input
          v-model="queryParams.steelTraderName"
          placeholder="请输入钢贸商名称及联系信息"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目特殊情况概述" prop="projectOverview">
        <el-input
          v-model="queryParams.projectOverview"
          placeholder="请输入项目特殊情况概述"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="主备案人" prop="projectMainEmp">
        <el-input
          v-model="queryParams.projectMainEmp"
          placeholder="请输入主备案人"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="主备案人提成比例" prop="mainCommissionRate">
        <el-input
          v-model="queryParams.mainCommissionRate"
          placeholder="请输入主备案人提成比例"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="副备案人1" prop="deputyEmp1">
        <el-input
          v-model="queryParams.deputyEmp1"
          placeholder="请输入副备案人1"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="副备案人提成比例1" prop="deputyCommissionRate1">
        <el-input
          v-model="queryParams.deputyCommissionRate1"
          placeholder="请输入副备案人提成比例1"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="副备案人2" prop="deputyEmp2">
        <el-input
          v-model="queryParams.deputyEmp2"
          placeholder="请输入副备案人2"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="副备案人提成比例2" prop="deputyCommissionRate2">
        <el-input
          v-model="queryParams.deputyCommissionRate2"
          placeholder="请输入副备案人提成比例2"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="副备案人3" prop="deputyEmp3">
        <el-input
          v-model="queryParams.deputyEmp3"
          placeholder="请输入副备案人3"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="副备案人提成比例3" prop="deputyCommissionRate3">
        <el-input
          v-model="queryParams.deputyCommissionRate3"
          placeholder="请输入副备案人提成比例3"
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
          v-hasPermi="['bus:projectLibrary:add']"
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
          v-hasPermi="['bus:projectLibrary:edit']"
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
          v-hasPermi="['bus:projectLibrary:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['bus:projectLibrary:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="projectLibraryList" show-summary :summary-method="getTableSummaries" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="公司名称" align="center" prop="companyName" />
      <el-table-column label="项目编号" align="center" prop="projectCode" />
      <el-table-column label="项目名称" align="center" prop="projectName" />
      <el-table-column label="产品" align="center" prop="productType" />
      <el-table-column label="项目分类：辖区内、辖区外等" align="center" prop="projectCategory" />
      <el-table-column label="项目类型：厂房、办公楼等" align="center" prop="projectType" />
      <el-table-column label="项目状态：完工、在建、规划等" align="center" prop="projectStatus" />
      <el-table-column label="项目地址" align="center" prop="projectAddress" />
      <el-table-column label="登记人" align="center" prop="registrant" />
      <el-table-column label="部门" align="center" prop="dept" />
      <el-table-column label="主导客户" align="center" prop="leadingCustomer" />
      <el-table-column label="是否适用" align="center" prop="isApplicable" />
      <el-table-column label="图签设计院" align="center" prop="designInstitute" />
      <el-table-column label="施工图是否委外" align="center" prop="isOutsourced" />
      <el-table-column label="副备案人" align="center" prop="deputyFilingPerson" />
      <el-table-column label="结构负责人" align="center" prop="structureLeader" />
      <el-table-column label="结构负责人联系方式" align="center" prop="structureLeaderContactInfo" />
      <el-table-column label="结构负责人态度" align="center" prop="structureLeaderAttitude" />
      <el-table-column label="项目承接人" align="center" prop="projectUndertaker" />
      <el-table-column label="项目承接人联系方式" align="center" prop="projectUndertakerContactInfo" />
      <el-table-column label="项目承接人态度" align="center" prop="projectUndertakerAttitude" />
      <el-table-column label="施工方名称" align="center" prop="constructionPartyName" />
      <el-table-column label="钢贸商名称及联系信息" align="center" prop="steelTraderName" />
      <el-table-column label="项目特殊情况概述" align="center" prop="projectOverview" />
      <el-table-column label="主备案人" align="center" prop="projectMainEmp" />
      <el-table-column label="主备案人提成比例" align="center" prop="mainCommissionRate" />
      <el-table-column label="副备案人1" align="center" prop="deputyEmp1" />
      <el-table-column label="副备案人提成比例1" align="center" prop="deputyCommissionRate1" />
      <el-table-column label="副备案人2" align="center" prop="deputyEmp2" />
      <el-table-column label="副备案人提成比例2" align="center" prop="deputyCommissionRate2" />
      <el-table-column label="副备案人3" align="center" prop="deputyEmp3" />
      <el-table-column label="副备案人提成比例3" align="center" prop="deputyCommissionRate3" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['bus:projectLibrary:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['bus:projectLibrary:remove']"
          >删除</el-button>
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

    <!-- 添加或修改项目库对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="公司名称" prop="companyName">
          <el-input v-model="form.companyName" placeholder="请输入公司名称" />
        </el-form-item>
        <el-form-item label="项目编号" prop="projectCode">
          <el-input v-model="form.projectCode" placeholder="请输入项目编号" />
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="项目分类：辖区内、辖区外等" prop="projectCategory">
          <el-input v-model="form.projectCategory" placeholder="请输入项目分类：辖区内、辖区外等" />
        </el-form-item>
        <el-form-item label="项目地址" prop="projectAddress">
          <el-input v-model="form.projectAddress" placeholder="请输入项目地址" />
        </el-form-item>
        <el-form-item label="登记人" prop="registrant">
          <el-input v-model="form.registrant" placeholder="请输入登记人" />
        </el-form-item>
        <el-form-item label="部门" prop="dept">
          <el-input v-model="form.dept" placeholder="请输入部门" />
        </el-form-item>
        <el-form-item label="主导客户" prop="leadingCustomer">
          <el-input v-model="form.leadingCustomer" placeholder="请输入主导客户" />
        </el-form-item>
        <el-form-item label="是否适用" prop="isApplicable">
          <el-input v-model="form.isApplicable" placeholder="请输入是否适用" />
        </el-form-item>
        <el-form-item label="图签设计院" prop="designInstitute">
          <el-input v-model="form.designInstitute" placeholder="请输入图签设计院" />
        </el-form-item>
        <el-form-item label="施工图是否委外" prop="isOutsourced">
          <el-input v-model="form.isOutsourced" placeholder="请输入施工图是否委外" />
        </el-form-item>
        <el-form-item label="副备案人" prop="deputyFilingPerson">
          <el-input v-model="form.deputyFilingPerson" placeholder="请输入副备案人" />
        </el-form-item>
        <el-form-item label="结构负责人" prop="structureLeader">
          <el-input v-model="form.structureLeader" placeholder="请输入结构负责人" />
        </el-form-item>
        <el-form-item label="结构负责人联系方式" prop="structureLeaderContactInfo">
          <el-input v-model="form.structureLeaderContactInfo" placeholder="请输入结构负责人联系方式" />
        </el-form-item>
        <el-form-item label="结构负责人态度" prop="structureLeaderAttitude">
          <el-input v-model="form.structureLeaderAttitude" placeholder="请输入结构负责人态度" />
        </el-form-item>
        <el-form-item label="项目承接人" prop="projectUndertaker">
          <el-input v-model="form.projectUndertaker" placeholder="请输入项目承接人" />
        </el-form-item>
        <el-form-item label="项目承接人联系方式" prop="projectUndertakerContactInfo">
          <el-input v-model="form.projectUndertakerContactInfo" placeholder="请输入项目承接人联系方式" />
        </el-form-item>
        <el-form-item label="项目承接人态度" prop="projectUndertakerAttitude">
          <el-input v-model="form.projectUndertakerAttitude" placeholder="请输入项目承接人态度" />
        </el-form-item>
        <el-form-item label="施工方名称" prop="constructionPartyName">
          <el-input v-model="form.constructionPartyName" placeholder="请输入施工方名称" />
        </el-form-item>
        <el-form-item label="钢贸商名称及联系信息" prop="steelTraderName">
          <el-input v-model="form.steelTraderName" placeholder="请输入钢贸商名称及联系信息" />
        </el-form-item>
        <el-form-item label="项目特殊情况概述" prop="projectOverview">
          <el-input v-model="form.projectOverview" placeholder="请输入项目特殊情况概述" />
        </el-form-item>
        <el-form-item label="主备案人" prop="projectMainEmp">
          <el-input v-model="form.projectMainEmp" placeholder="请输入主备案人" />
        </el-form-item>
        <el-form-item label="主备案人提成比例" prop="mainCommissionRate">
          <el-input v-model="form.mainCommissionRate" placeholder="请输入主备案人提成比例" />
        </el-form-item>
        <el-form-item label="副备案人1" prop="deputyEmp1">
          <el-input v-model="form.deputyEmp1" placeholder="请输入副备案人1" />
        </el-form-item>
        <el-form-item label="副备案人提成比例1" prop="deputyCommissionRate1">
          <el-input v-model="form.deputyCommissionRate1" placeholder="请输入副备案人提成比例1" />
        </el-form-item>
        <el-form-item label="副备案人2" prop="deputyEmp2">
          <el-input v-model="form.deputyEmp2" placeholder="请输入副备案人2" />
        </el-form-item>
        <el-form-item label="副备案人提成比例2" prop="deputyCommissionRate2">
          <el-input v-model="form.deputyCommissionRate2" placeholder="请输入副备案人提成比例2" />
        </el-form-item>
        <el-form-item label="副备案人3" prop="deputyEmp3">
          <el-input v-model="form.deputyEmp3" placeholder="请输入副备案人3" />
        </el-form-item>
        <el-form-item label="副备案人提成比例3" prop="deputyCommissionRate3">
          <el-input v-model="form.deputyCommissionRate3" placeholder="请输入副备案人提成比例3" />
        </el-form-item>
        <el-form-item label="删除标记：0-正常 1-删除" prop="delFlag">
          <el-input v-model="form.delFlag" placeholder="请输入删除标记：0-正常 1-删除" />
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
import { listProjectLibrary, getProjectLibrary, delProjectLibrary, addProjectLibrary, updateProjectLibrary } from "@/api/bus/projectLibrary";

export default {
  name: "ProjectLibrary",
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
      // 项目库表格数据
      projectLibraryList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        companyName: null,
        projectCode: null,
        projectName: null,
        productType: null,
        projectCategory: null,
        projectType: null,
        projectStatus: null,
        projectAddress: null,
        registrant: null,
        dept: null,
        leadingCustomer: null,
        isApplicable: null,
        designInstitute: null,
        isOutsourced: null,
        deputyFilingPerson: null,
        structureLeader: null,
        structureLeaderContactInfo: null,
        structureLeaderAttitude: null,
        projectUndertaker: null,
        projectUndertakerContactInfo: null,
        projectUndertakerAttitude: null,
        constructionPartyName: null,
        steelTraderName: null,
        projectOverview: null,
        projectMainEmp: null,
        mainCommissionRate: null,
        deputyEmp1: null,
        deputyCommissionRate1: null,
        deputyEmp2: null,
        deputyCommissionRate2: null,
        deputyEmp3: null,
        deputyCommissionRate3: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        companyName: [
          { required: true, message: "公司名称不能为空", trigger: "blur" }
        ],
        projectCode: [
          { required: true, message: "项目编号不能为空", trigger: "blur" }
        ],
        projectName: [
          { required: true, message: "项目名称不能为空", trigger: "blur" }
        ],
        productType: [
          { required: true, message: "产品不能为空", trigger: "change" }
        ],
        projectCategory: [
          { required: true, message: "项目分类：辖区内、辖区外等不能为空", trigger: "blur" }
        ],
        projectType: [
          { required: true, message: "项目类型：厂房、办公楼等不能为空", trigger: "change" }
        ],
        projectStatus: [
          { required: true, message: "项目状态：完工、在建、规划等不能为空", trigger: "change" }
        ],
        projectAddress: [
          { required: true, message: "项目地址不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询项目库列表 */
    getList() {
      this.loading = true;
      listProjectLibrary(this.queryParams).then(response => {
        this.projectLibraryList = response.rows;
        this.total = response.total;
        this.loading = false;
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
        companyName: null,
        projectCode: null,
        projectName: null,
        productType: null,
        projectCategory: null,
        projectType: null,
        projectStatus: null,
        projectAddress: null,
        registrant: null,
        dept: null,
        leadingCustomer: null,
        isApplicable: null,
        designInstitute: null,
        isOutsourced: null,
        deputyFilingPerson: null,
        structureLeader: null,
        structureLeaderContactInfo: null,
        structureLeaderAttitude: null,
        projectUndertaker: null,
        projectUndertakerContactInfo: null,
        projectUndertakerAttitude: null,
        constructionPartyName: null,
        steelTraderName: null,
        projectOverview: null,
        projectMainEmp: null,
        mainCommissionRate: null,
        deputyEmp1: null,
        deputyCommissionRate1: null,
        deputyEmp2: null,
        deputyCommissionRate2: null,
        deputyEmp3: null,
        deputyCommissionRate3: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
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
      this.title = "添加项目库";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getProjectLibrary(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改项目库";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateProjectLibrary(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addProjectLibrary(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除项目库编号为"' + ids + '"的数据项？').then(function() {
        return delProjectLibrary(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('bus/projectLibrary/export', {
        ...this.queryParams
      }, `projectLibrary_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
