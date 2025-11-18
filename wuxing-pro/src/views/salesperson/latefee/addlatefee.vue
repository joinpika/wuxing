<template>
  <el-dialog
    title="业务员滞纳金和扣款"
    :visible.sync="dialogVisible"
    width="900px"
    :before-close="handleClose"
    append-to-body
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="100px">
      <!-- 第一行：本方公司、客户 -->
      <el-row>
        <el-col :span="12">
          <el-form-item label="本方公司:" prop="ourCompany" required>
            <el-select
              v-model="form.ourCompany"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                v-for="item in ourCompanyOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="客户:" prop="customer" required>
            <el-select
              v-model="form.customer"
              placeholder="请选择"
              style="width: 100%"
              @change="handleCustomerChange"
            >
              <el-option
                v-for="item in customerOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第三行：金额信息 -->
      <el-row class="amount-info">
        <el-col :span="6">
          <span class="amount-label">应收款:</span>
          <span class="amount-value red">200,000.00</span>
        </el-col>
        <el-col :span="6">
          <span class="amount-label">已收款:</span>
          <span class="amount-value">49,000.00</span>
        </el-col>
        <el-col :span="6">
          <span class="amount-label">已开票:</span>
          <span class="amount-value">49,000.00</span>
        </el-col>
        <el-col :span="6">
          <span class="amount-label">未开票:</span>
          <span class="amount-value">49,000.00</span>
        </el-col>
      </el-row>

      <!-- 第四行：业务员和部门 -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="业务员:" prop="salesperson" required>
            <el-select
              v-model="form.salesperson"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="1" value="1" />
              <el-option label="张三" value="张三" />
              <el-option label="李四" value="李四" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="部门:" prop="department">
            <el-select
              v-model="form.department"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="1" value="1" />
              <el-option label="销售部" value="销售部" />
              <el-option label="业务部" value="业务部" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第五行：滞纳金总额 -->
      <el-row>
        <el-col :span="24">
          <el-form-item label="滞纳金总额:" prop="totalLateFee" required>
            <el-input
              v-model="form.totalLateFee"
              placeholder="6,000.00"
              style="width: 100%"
              disabled
            />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第六行：备注 -->
      <el-row>
        <el-col :span="24">
          <el-form-item label="备注:" prop="remark">
            <el-input
              v-model="form.remark"
              type="textarea"
              placeholder="请输入"
              :rows="3"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第七行：其他扣款 -->
      <el-row>
        <el-col :span="24">
          <el-form-item label="其他扣款:" prop="otherDeduction">
            <el-input
              v-model="form.otherDeduction"
              placeholder="1,000.00"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 第八行：附件 -->
      <el-row>
        <el-col :span="24">
          <el-form-item label="附件:" prop="attachment">
            <el-upload
              class="upload-demo"
              action="#"
              :on-preview="handlePreview"
              :on-remove="handleRemove"
              :file-list="fileList"
              :auto-upload="false"
            >
              <el-button size="small" type="primary">上传</el-button>
              <div slot="tip" class="el-upload__tip">
                支持上传jpg,jpeg,png,pdf
              </div>
            </el-upload>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-form-item>
          <!-- 滞纳金明细表格 -->
          <div class="detail-section">
            <h4>滞纳金明细</h4>
            <el-table :data="detailList" border style="width: 100%">
              <el-table-column
                prop="projectName"
                label="项目名称"
                align="center"
              />
              <el-table-column
                prop="salesOrderNumber"
                label="销售订单编号"
                align="center"
              />
              <el-table-column
                prop="deliveryDate"
                label="下单日期"
                align="center"
              />
              <el-table-column
                prop="planDate"
                label="计划日期"
                align="center"
              />
              <el-table-column prop="rate" label="利率" align="center" />
              <el-table-column
                prop="lateFeeAmount"
                label="滞纳金金额"
                align="center"
              >
                <template slot-scope="{ row }">
                  <el-input
                    v-model="row.lateFeeAmount"
                    placeholder="3,000.00"
                    style="width: 100%"
                  />
                </template>
              </el-table-column>
              <el-table-column label="操作" align="center">
                <template slot-scope="scope">
                  <el-button
                    type="text"
                    size="small"
                    style="color: red"
                    @click="handleDelete(scope.$index)"
                    >删除</el-button
                  >
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-form-item>
      </el-row>
    </el-form>

    <div slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleSubmit">提交</el-button>
      <el-button @click="handleClose">取消</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { listOurCompanyAll } from "@/api/bus/index.js";
import { listCustomer } from "@/api/bus/customer.js";

export default {
  name: "AddLatefeeDialog",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      dialogVisible: false,
      ourCompanyOptions: [],
      customerOptions: [],
      form: {
        ourCompany: "",
        customer: "",
        salesperson: "1",
        department: "1",
        totalLateFee: "6,000.00",
        remark: "",
        otherDeduction: "1,000.00",
        attachment: "",
      },
      rules: {
        ourCompany: [
          { required: true, message: "请选择本方公司", trigger: "change" },
        ],
        customer: [
          { required: true, message: "请选择客户", trigger: "change" },
        ],
        salesperson: [
          { required: true, message: "请选择业务员", trigger: "change" },
        ],
        totalLateFee: [
          { required: true, message: "请输入滞纳金总额", trigger: "blur" },
        ],
      },
      fileList: [],
      detailList: [
        {
          projectName: "项目1",
          salesOrderNumber: "389983883",
          deliveryDate: "2025-08-11",
          planDate: "日利率",
          rate: "4%",
          lateFeeAmount: "3,000.00",
        },
        {
          projectName: "项目1",
          salesOrderNumber: "389983883",
          deliveryDate: "2025-08-11",
          planDate: "日利率",
          rate: "4%",
          lateFeeAmount: "3,000.00",
        },
      ],
    };
  },
  watch: {
    visible(val) {
      this.dialogVisible = val;
    },
    dialogVisible(val) {
      this.$emit("update:visible", val);
    },
  },
  created() {
    this.getOurCompanyOptions();
    this.getCustomerOptions();
  },
  methods: {
    // 获取本方公司选项
    getOurCompanyOptions() {
      listOurCompanyAll()
        .then((response) => {
          if (response.code === 200) {
            this.ourCompanyOptions = response.data.map((item) => ({
              label: item.deptName,
              value: item.deptId,
            }));
          }
        })
        .catch((error) => {
          console.error("获取本方公司列表失败:", error);
          this.$message.error("获取本方公司列表失败");
        });
    },
    // 获取客户选项
    getCustomerOptions() {
      listCustomer()
        .then((response) => {
          if (response.rows && response.rows.length > 0) {
            this.customerOptions = response.rows.map((item) => ({
              label: item.customerName,
              value: item.customerName,
            }));
          }
        })
        .catch((error) => {
          console.error("获取客户列表失败:", error);
        });
    },
    handleCustomerChange(value) {
      // 客户变更时的处理逻辑
      console.log("客户变更:", value);
    },
    handlePreview(file) {
      console.log("预览文件:", file);
    },
    handleRemove(file, fileList) {
      console.log("删除文件:", file);
    },
    handleDelete(index) {
      this.detailList.splice(index, 1);
    },
    handleClose() {
      this.dialogVisible = false;
      this.resetForm();
    },
    handleSubmit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          // 提交逻辑
          this.$message.success("提交成功");
          this.$emit("success");
          this.handleClose();
        } else {
          this.$message.error("请完善必填信息");
        }
      });
    },
    resetForm() {
      this.$refs.form && this.$refs.form.resetFields();
      this.fileList = [];
    },
  },
};
</script>

<style scoped>
.amount-info {
  /* width: 90%; */
  margin: 0 auto;
  background-color: #f5f5f5;
  padding: 15px;
  margin: 15px 0;
  border-radius: 4px;
}

.amount-label {
  font-weight: bold;
  margin-right: 8px;
}

.amount-value {
  font-weight: bold;
  font-size: 16px;
}

.amount-value.red {
  color: #f56c6c;
}

.detail-section {
  margin-top: 20px;
}

.detail-section h4 {
  margin-bottom: 10px;
  font-weight: bold;
}

.dialog-footer {
  text-align: center;
}

.el-upload__tip {
  color: #999;
  font-size: 12px;
  margin-top: 5px;
}

.el-form-item {
  margin-bottom: 18px;
}

.el-dialog__body {
  padding: 20px 25px;
}
</style>
