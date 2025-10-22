<template>
  <div class="apply-info">
    <!-- 第一部分：详情信息 -->
    <div class="detail-section">
      <h3>基本信息</h3>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="本方公司">{{
          detailData.deptName
        }}</el-descriptions-item>
        <el-descriptions-item label="客户名称">{{
          detailData.customerName
        }}</el-descriptions-item>
        <el-descriptions-item label="销售订单编号">{{
          detailData.salesOrderNo
        }}</el-descriptions-item>
        <el-descriptions-item label="项目名称">{{
          detailData.projectName
        }}</el-descriptions-item>
        <el-descriptions-item label="创建人">{{
          detailData.createdBy
        }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{
          parseTime(detailData.createdTime)
        }}</el-descriptions-item>
      </el-descriptions>
    </div>

    <!-- 上传采购合同 -->
    <div class="contract-section" style="margin-top: 20px">
      <h3>采购合同</h3>
      <el-upload
        class="upload-demo"
        action="#"
        :on-preview="handlePreview"
        :on-remove="handleRemove"
        :before-remove="beforeRemove"
        multiple
        :limit="10"
        :on-exceed="handleExceed"
        :file-list="fileList"
      >
        <el-button size="small" type="primary">点击上传</el-button>
        <div slot="tip" class="el-upload__tip">
          支持上传多个采购合同文件，单个文件不超过10MB
        </div>
      </el-upload>
    </div>

    <!-- 第二部分：待采明细 -->
    <div class="pending-section" style="margin-top: 30px">
      <div class="section-header">
        <h3>待采明细</h3>
        <div class="header-actions">
          <el-button size="small" type="primary" @click="exportPending"
            >导出</el-button
          >
          <el-select
            v-model="selectedSupplier"
            placeholder="选择供应商"
            size="small"
            style="width: 200px; margin-left: 10px"
          >
            <el-option
              v-for="item in supplierOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
      </div>
      <el-table
        :data="pendingList"
        border
        style="width: 100%; margin-top: 15px"
      >
        <el-table-column
          type="index"
          label="序号"
          width="60"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="variety"
          label="品种"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="material"
          label="材质"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="specification"
          label="规格"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="length"
          label="米数"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="requiredPieces"
          label="需采购件数"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="requiredWeight"
          label="需采购重量"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="costPrice"
          label="采购成本单价"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="totalPrice"
          label="采购总价"
          align="center"
        ></el-table-column>
      </el-table>
    </div>

    <!-- 第三部分：已采明细 -->
    <div class="completed-section" style="margin-top: 30px">
      <h3>已采明细</h3>
      <el-table
        :data="completedList"
        border
        style="width: 100%; margin-top: 15px"
      >
        <el-table-column
          type="index"
          label="序号"
          width="60"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="variety"
          label="品种"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="material"
          label="材质"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="specification"
          label="规格"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="length"
          label="米数"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="requiredWeight"
          label="需采购重量"
          align="center"
        ></el-table-column>
        <el-table-column prop="purchasePrice" label="采购价" align="center">
          <template slot-scope="scope">
            <el-input
              v-model="scope.row.purchasePrice"
              size="mini"
              @blur="handlePriceEdit(scope.row)"
              placeholder="请输入采购价"
            >
            </el-input>
          </template>
        </el-table-column>
        <el-table-column
          prop="totalPrice"
          label="采购总价"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="costPrice"
          label="采购成本单价"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="areaSteelMill"
          label="区域+钢厂"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="basePrice"
          label="钢铁网400E基价"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="difference"
          label="极差"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="purchaseMarkup"
          label="采购加价"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="tenDayRebate"
          label="旬补差"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="monthRebate"
          label="月返"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="quarterRebate"
          label="季度返"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="yearRebate"
          label="年返"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="transportSubsidy"
          label="运补"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="other"
          label="其他"
          align="center"
        ></el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import { parseTime } from "@/utils/ruoyi";

export default {
  name: "ApplyInfo",
  props: {
    detailData: {
      type: Object,
      default: () => ({
        deptName: "",
        customerName: "",
        salesOrderNo: "",
        projectName: "",
        createdBy: "",
        createdTime: "",
      }),
    },
  },
  data() {
    return {
      // 文件上传列表
      fileList: [],
      // 选择的供应商
      selectedSupplier: "",
      // 供应商选项
      supplierOptions: [
        { label: "供应商A", value: "1" },
        { label: "供应商B", value: "2" },
        { label: "供应商C", value: "3" },
      ],
      // 待采明细数据
      pendingList: [
        {
          variety: "螺纹钢",
          material: "HRB400E",
          specification: "Φ12",
          length: "12",
          requiredPieces: 100,
          requiredWeight: 12.5,
          costPrice: 3800,
          totalPrice: 47500,
        },
        {
          variety: "螺纹钢",
          material: "HRB400E",
          specification: "Φ16",
          length: "12",
          requiredPieces: 80,
          requiredWeight: 15.2,
          costPrice: 3750,
          totalPrice: 57000,
        },
      ],
      // 已采明细数据
      completedList: [
        {
          variety: "螺纹钢",
          material: "HRB400E",
          specification: "Φ12",
          length: "12",
          requiredWeight: 12.5,
          purchasePrice: 3850,
          totalPrice: 48125,
          costPrice: 3800,
          areaSteelMill: "华东+沙钢",
          basePrice: 3800,
          difference: 50,
          purchaseMarkup: 100,
          tenDayRebate: 20,
          monthRebate: 50,
          quarterRebate: 100,
          yearRebate: 200,
          transportSubsidy: 30,
          other: 10,
        },
      ],
    };
  },
  methods: {
    parseTime(time) {
      if (!time) return "";
      return parseTime(time, "{y}-{m}-{d} {h}:{i}:{s}");
    },
    // 文件上传相关方法
    handleRemove(file, fileList) {
      console.log(file, fileList);
    },
    handlePreview(file) {
      console.log(file);
    },
    handleExceed(files, fileList) {
      this.$message.warning(
        `当前限制选择 10 个文件，本次选择了 ${files.length} 个文件，共选择了 ${
          files.length + fileList.length
        } 个文件`
      );
    },
    beforeRemove(file, fileList) {
      return this.$confirm(`确定移除 ${file.name}？`);
    },
    // 导出待采明细
    exportPending() {
      this.$message.success("导出功能待实现");
    },
    // 处理采购价编辑
    handlePriceEdit(row) {
      console.log("编辑采购价:", row);
      // 这里可以添加保存逻辑
    },
  },
};
</script>

<style lang="scss" scoped>
.apply-info {
  padding: 20px;
}

.detail-section,
.contract-section,
.pending-section,
.completed-section {
  h3 {
    margin-bottom: 15px;
    color: #303133;
    font-size: 16px;
    font-weight: 600;
  }
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-actions {
  display: flex;
  align-items: center;
}

.upload-demo {
  margin-top: 10px;
}

.el-upload__tip {
  margin-top: 10px;
  color: #909399;
  font-size: 12px;
}
</style>
