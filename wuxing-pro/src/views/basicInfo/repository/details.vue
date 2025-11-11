<!-- 内部销售订单-详情审核 -->
<template>
  <div class="container">
    <div class="padding-form">
      <h4>项目基础信息</h4>
      <h5>提交时间：{{ projectBaseInfo.createTime }}</h5>

      <!-- 第一行 -->
      <el-row :gutter="10" class="mb-20">
        <el-col :span="5">
          项目立项编号：{{ projectBaseInfo.projectCode }}
        </el-col>
        <el-col :span="5">
          登记人：{{ projectBaseInfo.registrantId }}
        </el-col>
        <el-col :span="5">
          部门：{{ projectBaseInfo.dept }}
        </el-col>
        <el-col :span="5">
          公司：{{ projectBaseInfo.companyName }}
        </el-col>
        <el-col :span="4">
          是否适用：<span>{{ projectBaseInfo.applicable }}</span>
        </el-col>
      </el-row>
      <el-row :gutter="10" class="mb-20">
        <el-col :span="6">
          项目分类：{{ projectBaseInfo.projectCategory }}
        </el-col>
        <el-col :span="6">
          产品：{{ projectBaseInfo.productType }}
        </el-col>
        <el-col :span="6">
          项目类型：{{ projectBaseInfo.projectType }}
        </el-col>
        <el-col :span="6">
          项目状态：{{ projectBaseInfo.projectStatus }}
        </el-col>
      </el-row>

      <el-row :gutter="10" class="mb-20">
        <el-col :span="12">
          项目名称：{{ projectBaseInfo.projectName }}
        </el-col>
        <el-col :span="12">
          主导客户：{{ projectBaseInfo.leadingCustomer }}
        </el-col>
      </el-row>

      <el-row :gutter="10" class="mb-20">
        <el-col :span="12">
          图签设计院：{{ projectBaseInfo.designInstitute }}
        </el-col>
        <el-col :span="12">
          施工图是否委外：{{ projectBaseInfo.isOutsourced }}
        </el-col>
      </el-row>
      <el-row :gutter="10" class="mb-20">
        <el-col :span="12">
          项目地址：{{ projectBaseInfo.projectAddress }}
        </el-col>
        <el-col :span="12">
          副备案人：{{ projectBaseInfo.deputyFilingPerson }}
        </el-col>
      </el-row>
      <el-row :gutter="10" class="mb-20">
        <el-col :span="12">
          详细地址：{{ projectBaseInfo.detailedAddress }}
        </el-col>
      </el-row>
      <el-row :gutter="10" class="mb-20">
        <el-col :span="8">
          结构负责人：{{ projectBaseInfo.structureLeader }}
        </el-col>
        <el-col :span="8">
          联系方式：{{ projectBaseInfo.structureLeaderContactInfo }}
        </el-col>
        <el-col :span="8">
          结构负责人态度：<span>{{ projectBaseInfo.structureLeaderAttitude }}</span>
        </el-col>
      </el-row>
      <el-row :gutter="10" class="mb-20">
        <el-col :span="12">
          结构负责人所在单位：{{ projectBaseInfo.structureUnit }}
        </el-col>
        <el-col :span="12">
          是否备案：{{ projectBaseInfo.structureFiling ? '是' : '否' }}
        </el-col>
      </el-row>
      <!-- 第四行 -->
      <el-row :gutter="10" class="mb-20">
        <el-col :span="6">
          项目承接人：{{ projectBaseInfo.projectUndertaker }}
        </el-col>
        <el-col :span="6">
          联系方式：{{ projectBaseInfo.projectUndertakerContactInfo }}
        </el-col>
        <el-col :span="6">
          项目承接人态度：<span>{{ projectBaseInfo.projectUndertakerAttitude }}</span>
        </el-col>
      </el-row>
      <el-row :gutter="10" class="mb-20">
        <el-col :span="6">
          项目承接人所在单位：{{ projectBaseInfo.undertakerUnit }}
        </el-col>
        <el-col :span="6">
          是否备案：{{ projectBaseInfo.undertakerFiling ? '是' : '否' }}
        </el-col>
      </el-row>
      <el-row :gutter="10" class="mb-20">
        <el-col :span="12">
          业主名称：{{ projectBaseInfo.ownerName }}
        </el-col>
        <el-col :span="12">
          施工方名称：{{ projectBaseInfo.constructionPartyName }}
        </el-col>
      </el-row>
      <el-row :gutter="10" class="mb-20">
        <el-col :span="24">
          钢贸商名称及联系信息：{{ projectBaseInfo.steelTraderName }}
        </el-col>
      </el-row>
      <el-row :gutter="10" class="mb-20">
        <el-col :span="24">
          项目特殊情况概述(简洁)：{{ projectBaseInfo.projectOverview }}
        </el-col>
      </el-row>
    </div>
    <div class="card">
      <el-card>
        <div slot="header" class="clearfix">
          <h4>提成比例</h4>
        </div>
        <el-row :gutter="10" class="mb-20">
          <el-col :span="6">
            主备案人：{{ projectBaseInfo.projectMainEmp }}
          </el-col>
          <el-col :span="6">
            提成比例：{{ projectBaseInfo.mainCommissionRate }}
          </el-col>
          <el-col :span="6">
            副备案人1：{{ projectBaseInfo.deputyEmp1 }}
          </el-col>
          <el-col :span="6">
            提成比例1：{{ projectBaseInfo.deputyCommissionRate1 }}
          </el-col>
        </el-row>
        <el-row :gutter="10" class="mb-20">
          <el-col :span="6">
            副备案人2：{{ projectBaseInfo.deputyEmp2 }}
          </el-col>
          <el-col :span="6">
            提成比例2：{{ projectBaseInfo.deputyCommissionRate2 }}
          </el-col>
          <el-col :span="6">
            副备案人3：{{ projectBaseInfo.deputyEmp3 }}
          </el-col>
          <el-col :span="6">
            提成比例3：{{ projectBaseInfo.deputyCommissionRate3 }}
          </el-col>
        </el-row>
      </el-card>
    </div>
  </div>
</template>

<script>
import { getProjectLibrary } from '@/api/bus/projectLibrary.js'

export default {
  data() {
    return {
      id: '',
      // 项目基础信息（后端 JSON 直接赋值即可）
      projectBaseInfo: {
        submitTime: '2025-10-10 12:22:22',
        projectNo: 'XMLX-202501084591',
        registrant: '吴栋梁',
        department: '项目开发一部',
        company: '安徽吾兴',
        applicable: true,
        projectCategory: '建筑钢材',
        product: '螺纹钢',
        projectType: '辖区内项目',
        projectStatus: '项目开工',
        projectName: '中成药生产项目',
        leadingCustomer: '浙江耀华规划建筑设计有限公司安徽分公司亳州..',
        designInstitute: '华东建筑设计研究院',
        constructionDrawingOutsourced: true,
        projectAddress: '安徽省 / 亳州市 / 谯城区 / 安徽亳州工业园区 曹洪路与槐花路交口',
        deputyFiler: '李四',
        detailedAddress: '安徽省亳州市谯城区安徽亳州工业园区曹洪路与槐花路交口东北角',
        structureCharge: '徐联欢',
        structureContact: '138****8888',
        structureAttitude: '支持',
        structureUnit: '华东建筑设计研究院结构所',
        structureFiling: true,
        projectUndertaker: '孙彪',
        undertakerContact: '139****9999',
        undertakerAttitude: '支持',
        undertakerUnit: '安徽吾兴项目部',
        undertakerFiling: true,
        ownerName: '亳州市中医药集团',
        constructionCompany: '中建三局集团有限公司',
        steelTraderInfo: '安徽钢铁贸易有限公司，联系人：王经理，电话：136****7777',
        specialSituation: '项目工期紧张，需优先安排生产供应',

        // 提成比例相关字段
        mainFiler: '张三',
        mainCommissionRate: '15%',
        deputyFiler1: '李四',
        deputyCommissionRate1: '10%',
        deputyFiler2: '王五',
        deputyCommissionRate2: '8%',
        deputyFiler3: '赵六',
        deputyCommissionRate3: '5%'
      }
    }
  },
  created() {
    // 这里调接口把 projectBaseInfo 换成真实数据
    this.id = this.$route.query.id
    console.log('id :>> ', this.id)
    this.getProject()
  },
  methods: {
    // 获取项目详情
    async getProject() {
      try {
        const res = await getProjectLibrary(this.id)
        if (res.code === 200) {
          this.projectBaseInfo = res.data
        }
        const datas = res.data
        console.log('datas :>> ', datas)
      } catch (error) {
        console.log('error :>> ', error)
      }
    }
  }
}
</script>

<style scoped>
.container {
  padding: 20px;
  background-color: #f5f7fa;
}
.padding-form {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 10px;
}
.color-green {
  color: #67c23a;
}
.color-red {
  color: #f56c6c;
}
h4 {
  margin: 0 0 12px 0;
  font-size: 16px;
  font-weight: bold;
}
h5 {
  margin: 0 0 16px 0;
  font-size: 14px;
  color: #909399;
}
.clearfix:before,
.clearfix:after {
  display: table;
  content: "";
}
.clearfix:after {
  clear: both
}
</style>
