<template>
  <div class="receipt-register">
    <!-- 第一部分：基本信息 -->
    <el-card header="基本信息" style="margin-bottom: 20px;">
      <el-form :model="baseInfo" ref="baseInfoRef" label-width="120px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="本方公司">
              <el-input v-model="baseInfo.deptName" readonly />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="供应商名称">
              <el-input v-model="baseInfo.supplierName" readonly />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="开票日期" prop="invoiceDate">
              <el-date-picker
                v-model="baseInfo.invoiceDate"
                type="date"
                placeholder="选择开票日期"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 第二部分：票据明细 -->
    <el-card header="票据明细" style="margin-bottom: 20px;">
      <div style="margin-bottom: 20px;">
        <el-button type="primary" icon="el-icon-plus" size="mini" @click="handleAddInvoice">新增票据</el-button>
      </div>
      
      <el-table :data="invoiceList" border stripe>
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column label="发票号" prop="invoiceNo" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.invoiceNo" placeholder="请输入发票号" />
          </template>
        </el-table-column>
        <el-table-column label="发票金额" prop="invoiceAmount" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.invoiceAmount" placeholder="请输入发票金额" />
          </template>
        </el-table-column>
        <el-table-column label="附件" prop="attachment" align="center" width="200">
          <template slot-scope="scope">
            <el-upload
              class="upload-demo"
              action="#"
              :on-remove="(file) => handleRemoveAttachment(scope.row, file)"
              :file-list="scope.row.attachmentList"
              :auto-upload="false"
            >
              <el-button size="mini" type="primary">点击上传</el-button>
            </el-upload>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" width="120">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              icon="el-icon-delete"
              @click="handleDeleteInvoice(scope.$index)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 第三部分：待收票明细 -->
    <el-card header="待收票明细">
      <!-- 搜索区域 -->
      <el-form :model="searchParams" ref="searchForm" :inline="true" label-width="100px" style="margin-bottom: 20px;">
        <el-form-item label="入库时间">
          <el-date-picker
            v-model="searchParams.warehousingTimeRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
          />
        </el-form-item>
        <el-form-item label="入库单号">
          <el-input v-model="searchParams.warehousingNo" placeholder="请输入入库单号" />
        </el-form-item>
        <el-form-item label="产品名称">
          <el-select v-model="searchParams.productName" placeholder="请选择产品名称" clearable>
            <el-option label="螺纹钢" value="螺纹钢" />
            <el-option label="线材" value="线材" />
            <el-option label="圆钢" value="圆钢" />
          </el-select>
        </el-form-item>
        <el-form-item label="仓库">
          <el-select v-model="searchParams.warehouse" placeholder="请选择仓库" clearable>
            <el-option label="仓库A" value="仓库A" />
            <el-option label="仓库B" value="仓库B" />
            <el-option label="仓库C" value="仓库C" />
          </el-select>
        </el-form-item>
        <el-form-item label="材质">
          <el-select v-model="searchParams.material" placeholder="请选择材质" clearable>
            <el-option label="Q235" value="Q235" />
            <el-option label="Q345" value="Q345" />
            <el-option label="HRB400" value="HRB400" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="el-icon-search" @click="handleSearch">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 操作按钮 -->
      <div style="margin-bottom: 20px;">
        <el-button type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
        <el-button type="success" icon="el-icon-upload2" @click="handleImport">导入</el-button>
      </div>

      <!-- 待收票明细表格 -->
      <el-table :data="pendingReceiptList" border stripe>
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column label="入库单编号" prop="warehousingNo" align="center" />
        <el-table-column label="入库时间" prop="warehousingTime" align="center" />
        <el-table-column label="品种" prop="variety" align="center" />
        <el-table-column label="材质" prop="material" align="center" />
        <el-table-column label="规格" prop="specification" align="center" />
        <el-table-column label="米数" prop="meterLength" align="center" />
        <el-table-column label="钢厂" prop="steelMill" align="center" />
        <el-table-column label="仓库" prop="warehouse" align="center" />
        <el-table-column label="开票件数" prop="invoicePieces" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.invoicePieces" placeholder="请输入开票件数" />
          </template>
        </el-table-column>
        <el-table-column label="开票重量" prop="invoiceWeight" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.invoiceWeight" placeholder="请输入开票重量" />
          </template>
        </el-table-column>
        <el-table-column label="开票单价" prop="invoiceUnitPrice" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.invoiceUnitPrice" placeholder="请输入开票单价" />
          </template>
        </el-table-column>
        <el-table-column label="开票总金额" prop="invoiceTotalAmount" align="center">
          <template slot-scope="scope">
            {{ calculateInvoiceTotalAmount(scope.row) }}
          </template>
        </el-table-column>
        <el-table-column label="件重" prop="pieceWeight" align="center" />
        <el-table-column label="入库件数" prop="warehousingPieces" align="center" />
        <el-table-column label="入库重量" prop="warehousingWeight" align="center" />
      </el-table>
    </el-card>

    <div style="text-align: center; margin-top: 20px;">
      <el-button type="primary" @click="handleSubmit">提交</el-button>
      <el-button @click="handleClose">关闭</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: "ReceiptRegister",
  props: {
    info: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      // 基本信息
      baseInfo: {
        deptName: "",
        supplierName: "",
        invoiceDate: ""
      },
      // 票据明细列表
      invoiceList: [
        {
          invoiceNo: "",
          invoiceAmount: "",
          attachmentList: []
        }
      ],
      // 搜索参数
      searchParams: {
        warehousingTimeRange: [],
        warehousingNo: "",
        productName: "",
        warehouse: "",
        material: ""
      },
      // 待收票明细列表
      pendingReceiptList: [
        {
          warehousingNo: "WH20240001",
          warehousingTime: "2024-01-15",
          variety: "螺纹钢",
          material: "HRB400",
          specification: "Φ16",
          meterLength: "12米",
          steelMill: "宝钢",
          warehouse: "仓库A",
          invoicePieces: "",
          invoiceWeight: "",
          invoiceUnitPrice: "",
          pieceWeight: "2.5",
          warehousingPieces: 20,
          warehousingWeight: 1000
        },
        {
          warehousingNo: "WH20240002",
          warehousingTime: "2024-01-20",
          variety: "线材",
          material: "Q235",
          specification: "Φ12",
          meterLength: "9米",
          steelMill: "鞍钢",
          warehouse: "仓库B",
          invoicePieces: "",
          invoiceWeight: "",
          invoiceUnitPrice: "",
          pieceWeight: "1.8",
          warehousingPieces: 30,
          warehousingWeight: 1500
        }
      ]
    };
  },
  watch: {
    info: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.baseInfo.deptName = newVal.deptName || "";
          this.baseInfo.supplierName = newVal.supplierName || "";
        }
      }
    }
  },
  methods: {
    /** 新增票据 */
    handleAddInvoice() {
      this.invoiceList.push({
        invoiceNo: "",
        invoiceAmount: "",
        attachmentList: []
      });
    },
    /** 删除票据 */
    handleDeleteInvoice(index) {
      if (this.invoiceList.length > 1) {
        this.invoiceList.splice(index, 1);
      } else {
        this.$modal.msgWarning("至少保留一条票据记录");
      }
    },
    /** 处理附件删除 */
    handleRemoveAttachment(row, file) {
      const index = row.attachmentList.findIndex(item => item.uid === file.uid);
      if (index !== -1) {
        row.attachmentList.splice(index, 1);
      }
    },
    /** 搜索 */
    handleSearch() {
      this.$modal.msgSuccess("搜索功能待实现");
    },
    /** 重置搜索 */
    handleReset() {
      this.searchParams = {
        warehousingTimeRange: [],
        warehousingNo: "",
        productName: "",
        warehouse: "",
        material: ""
      };
    },
    /** 导出 */
    handleExport() {
      this.$modal.msgSuccess("导出功能待实现");
    },
    /** 导入 */
    handleImport() {
      this.$modal.msgSuccess("导入功能待实现");
    },
    /** 计算开票总金额 */
    calculateInvoiceTotalAmount(row) {
      const weight = parseFloat(row.invoiceWeight) || 0;
      const unitPrice = parseFloat(row.invoiceUnitPrice) || 0;
      return (weight * unitPrice).toFixed(2);
    },
    /** 提交 */
    handleSubmit() {
      // 验证基本信息
      if (!this.baseInfo.invoiceDate) {
        this.$modal.msgError("请选择开票日期");
        return;
      }
      
      // 验证票据明细
      for (let i = 0; i < this.invoiceList.length; i++) {
        const invoice = this.invoiceList[i];
        if (!invoice.invoiceNo) {
          this.$modal.msgError(`第${i + 1}条票据记录，发票号不能为空`);
          return;
        }
        if (!invoice.invoiceAmount) {
          this.$modal.msgError(`第${i + 1}条票据记录，发票金额不能为空`);
          return;
        }
      }
      
      this.$modal.msgSuccess("收票登记成功");
      this.handleClose();
    },
    /** 关闭 */
    handleClose() {
      this.$emit("close");
    }
  }
};
</script>

<style lang="scss" scoped>
.receipt-register {
  padding: 20px;
}
</style>
