<!-- 内部销售订单-详情审核 -->
<template>
  <div class="container">
    <div class="padding-form">
      <h4>项目基础信息</h4>
      <h5>提交时间：{{ projectBaseInfo.submitTime }}</h5>

      <!-- 第一行 -->
      <div class="mb-10 mt-10">
        <el-row :gutter="10">
          <el-col :span="5">
            项目立项编号：{{ projectBaseInfo.projectNo }}
          </el-col>
          <el-col :span="5">
            登记人：{{ projectBaseInfo.registrant }}
          </el-col>
          <el-col :span="5">
            部门：{{ projectBaseInfo.department }}
          </el-col>
          <el-col :span="5">
            公司：{{ projectBaseInfo.company }}
          </el-col>
          <el-col :span="4">
            是否适用：<span :class="projectBaseInfo.applicable ? 'color-green' : 'color-red'">{{ projectBaseInfo.applicable ? '是' : '否' }}</span>
          </el-col>
        </el-row>
      </div>

      <!-- 第二行 -->
      <div class="mb-10 mt-10">
        <el-row :gutter="10">
          <el-col :span="6">
            项目分类：{{ projectBaseInfo.projectCategory }}
          </el-col>
          <el-col :span="6">
            产品：{{ projectBaseInfo.product }}
          </el-col>
          <el-col :span="6">
            项目类型：{{ projectBaseInfo.projectType }}
          </el-col>
          <el-col :span="6">
            项目状态：{{ projectBaseInfo.projectStatus }}
          </el-col>
        </el-row>
      </div>

      <!-- 第三行 -->
      <div class="mb-10 mt-10">
        <el-row :gutter="10">
          <el-col :span="8">
            项目名称：{{ projectBaseInfo.projectName }}
          </el-col>
          <el-col :span="8">
            主导客户：{{ projectBaseInfo.leadingCustomer }}
          </el-col>
          <el-col :span="8">
            项目地址：{{ projectBaseInfo.projectAddress }}
          </el-col>
        </el-row>
      </div>

      <!-- 第四行 -->
      <div class="mb-10 mt-10">
        <el-row :gutter="10">
          <el-col :span="6">
            结构负责人：{{ projectBaseInfo.structureCharge }}
          </el-col>
          <el-col :span="6">
            结构负责人态度：<span :class="projectBaseInfo.structureAttitude === '支持' ? 'color-green' : 'color-red'">{{ projectBaseInfo.structureAttitude }}</span>
          </el-col>
          <el-col :span="6">
            项目承接人：{{ projectBaseInfo.projectUndertaker }}
          </el-col>
          <el-col :span="6">
            项目承接人态度：<span :class="projectBaseInfo.undertakerAttitude === '支持' ? 'color-green' : 'color-red'">{{ projectBaseInfo.undertakerAttitude }}</span>
          </el-col>
        </el-row>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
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
        projectAddress: '安徽省 / 亳州市 / 谯城区 / 安徽亳州工业园区 曹洪路与槐花路交口',
        structureCharge: '徐联欢',
        structureAttitude: '支持',
        projectUndertaker: '孙彪',
        undertakerAttitude: '支持'
      }
    }
  },
  created() {
    // 这里调接口把 projectBaseInfo 换成真实数据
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
</style>
