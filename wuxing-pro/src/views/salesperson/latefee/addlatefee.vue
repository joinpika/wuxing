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
          <el-form-item label="业务员:" prop="salespersonId" required>
            <el-select
              v-model="form.salespersonId"
              placeholder="请选择业务员"
              style="width: 100%"
              filterable
              @change="handleSalespersonChange"
            >
              <el-option
                v-for="item in userOptions"
                :key="item.userId"
                :label="item.nickName"
                :value="item.userId"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="部门:" prop="departmentId">
            <treeselect
              v-model="form.departmentId"
              :options="deptOptions"
              :normalizer="normalizer"
              placeholder="请选择部门"
            />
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
import { listUser } from "@/api/system/user.js";
import { treeselect } from "@/api/system/dept.js";
import { addSalesmanLateFee } from "@/api/bus/salesmanLateFee.js";
import { listSalesmanLateFeeDetail } from "@/api/bus/salesmanLateFeeDetail.js";

import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
  name: "AddLatefeeDialog",
  components: { Treeselect },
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
      userOptions: [],
      deptOptions: [],
      form: {
        ourCompany: "",
        customer: "",
        salespersonId: "", // 业务员ID
        salespersonName: "", // 业务员姓名
        departmentId: undefined, // 部门ID
        departmentName: undefined, // 部门名称
        totalLateFee: "6,000.00",
        remark: "",
        otherDeduction: "1,000.00",
        attachment: "",
      },
      rules: {
        ourCompany: [
          { required: true, message: "请选择本方公司", trigger: "change" },
        ],
        departmentId: [
          { required: true, message: "请选择部门", trigger: "change" },
        ],
        salespersonId: [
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
    this.getUserOptions();
    this.getDeptOptions();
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
    // 获取用户选项
    getUserOptions() {
      listUser({
        pageNum: 1,
        pageSize: 1000,
      })
        .then((response) => {
          if (response.code === 200) {
            this.userOptions = response.rows.map((user) => ({
              userId: user.userId,
              nickName: user.nickName,
            }));
          }
        })
        .catch((error) => {
          console.error("获取用户列表失败:", error);
          this.$message.error("获取用户列表失败");
        });
    },
    // 处理业务员选择变化
    handleSalespersonChange(value) {
      // 根据选择的业务员ID找到对应的业务员姓名
      const selectedUser = this.userOptions.find(
        (user) => user.userId === value
      );
      if (selectedUser) {
        this.form.salespersonName = selectedUser.nickName;
        
        // 如果选择了业务员，调用滞纳金明细接口获取数据
        if (value) {
          this.getSalesmanLateFeeDetail(value);
        } else {
          // 如果没有选择业务员，清空明细数据
          this.detailList = [];
        }
      }
    },
    // 获取部门选项
    getDeptOptions() {
      treeselect()
        .then((response) => {
          if (response.code === 200) {
            this.deptOptions = response.data;
          }
        })
        .catch((error) => {
          console.error("获取部门列表失败:", error);
          this.$message.error("获取部门列表失败");
        });
    },
    
    // 获取业务员滞纳金明细数据
    getSalesmanLateFeeDetail(salesmanId) {
      listSalesmanLateFeeDetail({ salesmanId: salesmanId })
        .then((response) => {
          if (response.code === 200 && response.rows) {
            // 将获取到的明细数据赋值给detailList
            this.detailList = response.rows.map((item) => ({
              projectName: item.projectName || "",
              salesOrderNumber: item.salesOrderNumber || "",
              deliveryDate: item.deliveryDate || "",
              planDate: item.planDate || "",
              rate: item.rate || "",
              lateFeeAmount: item.lateFeeAmount || ""
            }));
          } else {
            // 如果没有数据，清空明细列表
            this.detailList = [];
          }
        })
        .catch((error) => {
          console.error("获取滞纳金明细失败:", error);
          this.$message.error("获取滞纳金明细失败");
          // 出错时清空明细列表
          this.detailList = [];
        });
    },
    // 转换部门数据结构
    normalizer(node) {
      if (node.children && !node.children.length) {
        delete node.children;
      }
      return {
        id: node.id,
        label: node.label,
        children: node.children,
      };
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
          // 准备提交数据
          const submitData = {
            ourCompany: this.form.ourCompany,
            customer: this.form.customer,
            salespersonId: this.form.salespersonId,
            salespersonName: this.form.salespersonName,
            departmentId: this.form.departmentId,
            departmentName: this.form.departmentName,
            totalLateFee: this.form.totalLateFee,
            remark: this.form.remark,
            otherDeduction: this.form.otherDeduction,
            attachment: this.form.attachment,
            detailList: this.detailList
          };
          
          // 调用API接口提交数据
          addSalesmanLateFee(submitData)
            .then((response) => {
              if (response.code === 200) {
                this.$message.success("提交成功");
                // 触发成功事件，通知父组件刷新表格
                this.$emit("success");
                this.handleClose();
              } else {
                this.$message.error(response.msg || "提交失败");
              }
            })
            .catch((error) => {
              console.error("提交失败:", error);
              this.$message.error("提交失败，请稍后重试");
            });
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
