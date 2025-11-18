<template>
    <div class="container">
        <div class="form-table">
            <el-form :inline="true" :model="returnForm" :label-width="labelWidth">
                <el-form-item label="客户名称：" prop="customerId">
                    <el-select v-model="returnForm.customerId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                            :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：" prop="projectId">
                    <el-select v-model="returnForm.projectId" placeholder="请输入查询" class="form-input" clearable
                        filterable :remote="true" :remote-method="remoteMethod" :loading="loading"
                        @change="getProject($event)">
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="销售订单：" prop="salesOrderId">
                    <!-- :disabled="!returnForm.customerId || !returnForm.projectId" -->
                    <el-select v-model="returnForm.salesOrderId" placeholder="请选择" class="form-input"
                        @change="changeOrder($event)">
                        <el-option v-for="item in salesOrderOptions" :key="item.id" :label="item.orderSerialNo"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="选择结算单：" prop="settleId">
                    <el-select v-model="returnForm.settleId" placeholder="请选择" class="form-input"
                        @change="changeSettlement($event)">
                        <el-option v-for="item in settlementOptions" :key="item.id" :label="item.settlNo"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="物流公司：" prop="logisticsCompanyId">
                    <el-select v-model="returnForm.logisticsCompanyId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in logisticsOptions" :key="item.id" :label="item.companyName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
            </el-form>
            <div class="form-desc">
                <el-row class="mb-10">
                    <el-col :span="6">
                        结算金额：20000元
                    </el-col>
                    <el-col :span="6">
                        收款金额：200元
                    </el-col>
                    <el-col :span="6">
                        应收款：222元
                    </el-col>
                    <el-col :span="6">
                        未开票：2200元
                    </el-col>
                </el-row>
                <el-row class="mb-10">
                    <el-col :span="6">
                        账期：20000元
                    </el-col>
                    <el-col :span="6">
                        额度：200元
                    </el-col>
                    <el-col :span="6">
                        滞纳金：222元
                    </el-col>
                </el-row>
            </div>
            <div class="form-table">
                <h4 class="mb-10">本次退货明细</h4>
                <el-table :data="returnData" style="width: 100%" show-summary
                    :header-cell-style="{ background: '#f5f7fa' }">
                    <el-table-column label="序号" width="60" align="center" type="index" />
                    <el-table-column label="品种" align="center" prop="productType" />
                    <el-table-column label="库存材质" align="center" prop="material" />
                    <el-table-column label="合同材质" align="center" prop="contractMaterial" />
                    <el-table-column label="规格" align="center" prop="specification" />
                    <el-table-column label="米数" align="center" prop="length" />
                    <el-table-column label="钢厂" align="center" prop="steelMill" />
                    <el-table-column label="仓库" align="center" prop="warehouse" />
                    <el-table-column label="结算件数" align="center" prop="settleQuantity" />
                    <el-table-column label="结算重量/T" align="center" prop="settleWeight" width="150" />
                    <el-table-column label="退货件数" align="center" prop="returnQuantity" width="150">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.returnQuantity" placeholder="请输入" />
                        </template>
                    </el-table-column>
                    <el-table-column label="退货重量" align="center" prop="returnWeight" width="150">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.returnWeight" placeholder="请输入" />
                        </template>
                    </el-table-column>
                    <el-table-column label="退货仓库" align="center" prop="returnWarehouse" width="150">
                        <template slot-scope="scope">
                            <el-select v-model="scope.row.returnWarehouse" placeholder="请选择">
                                <el-option v-for="item in warehouseIdList" :key="item.id" :label="item.warehouseName"
                                    :value="item.id" />
                            </el-select>
                        </template>
                    </el-table-column>
                    <el-table-column label="仓库种类" align="center" prop="warehouseType" width="150">
                        <template slot-scope="scope">
                            <el-select v-model="scope.row.warehouseType" placeholder="请选择">
                                <el-option v-for="item in warehouseTypeOptions" :key="item.value" :label="item.label"
                                    :value="item.value">
                                </el-option>
                            </el-select>
                        </template>
                    </el-table-column>
                    <el-table-column label="销售单价" align="center" prop="saleUnitPrice" width="150" />
                    <el-table-column label="结算总金额" align="center" prop="settlementAmount" width="150" />
                    <el-table-column label="退货运费单价" align="center" prop="freightUnitPrice" width="150">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.freightUnitPrice" placeholder="请输入" />
                        </template>
                    </el-table-column>
                    <el-table-column label="运费结算单价" align="center" prop="freightUnitPrice" width="150" />
                    <el-table-column label="运费结算总价" align="center" prop="freightTotal" width="150" fixed="right" />
                </el-table>
            </div>
            <div class="form-table">
                <h4 class="mb-10">结算明细</h4>
                <el-form :inline="true" :model="settleForm" label-width="150px">
                    <el-form-item label="品种：">
                        <el-select v-model="settleForm.productType" placeholder="请选择" class="form-input">
                            <el-option v-for="item in productTypeList" :key="item.value" :label="item.label"
                                :value="item.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="材质：">
                        <el-select v-model="settleForm.inventoryMaterial" placeholder="请选择" class="form-input">
                            <el-option v-for="item in materialList" :key="item.value" :label="item.label"
                                :value="item.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="规格：">
                        <el-select v-model="settleForm.specification" placeholder="请选择" class="form-input">
                            <el-option v-for="item in guigeList" :key="item.value" :label="item.label"
                                :value="item.value" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="钢厂：">
                        <el-select v-model="settleForm.steelMillId" placeholder="请选择" class="form-input">
                            <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName"
                                :value="item.id" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="仓库：">
                        <el-select v-model="settleForm.warehouseId" placeholder="请选择" class="form-input">
                            <el-option v-for="item in warehouseIdList" :key="item.id" :label="item.warehouseName"
                                :value="item.id" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label=" ">
                        <el-button type="primary" @click="getUnshippedList">查询</el-button>
                        <el-button type="primary" @click="handleReset">重置</el-button>
                    </el-form-item>
                </el-form>
                <el-button type="primary" icon="el-icon-plus" @click="handleReturn">加入退货</el-button>
                <el-table :data="settleData" style="width: 100%;margin:10px 0 80px;"
                    :header-cell-style="{ background: '#f5f7fa' }" @selection-change="handleSelectionChange">
                    <el-table-column width="60" align="center" type="selection" />
                    <el-table-column label="品种" align="center" prop="productType" />
                    <el-table-column label="库存材质" align="center" prop="material" />
                    <el-table-column label="合同材质" align="center" prop="contractMaterial" />
                    <el-table-column label="规格" align="center" prop="specification" />
                    <el-table-column label="米数" align="center" prop="length" />
                    <el-table-column label="钢厂" align="center" prop="steelMill" />
                    <el-table-column label="仓库" align="center" prop="warehouse" />
                    <el-table-column label="结算件数" align="center" prop="settleQuantity" />
                    <el-table-column label="结算重量/T" align="center" prop="settleWeight" width="150" />
                    <el-table-column label="销售单价" align="center" prop="saleUnitPrice" width="150" />
                    <el-table-column label="结算总金额" align="center" prop="settlementAmount" width="150" />
                    <el-table-column label="运价单价" align="center" prop="freightUnitPrice" width="150" />
                    <el-table-column label="运价总价" align="center" prop="freightTotal" fixed="right" width="150" />
                </el-table>
                <div class="text-right mt-10">
                    <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                        :page-size.sync="settleForm.pageSize" :current-page.sync="settleForm.pageNum"
                        @size-change="handleSizeChange" @current-change="handleCurrentChange" />
                </div>
            </div>
            <div class="form-submit">
                <el-button class="mb-10 mr-10 form-btn" @click="onBack">返回</el-button>
                <el-button type="primary" class="mb-10" @click="handleSubmit">提交退货</el-button>
            </div>
        </div>
    </div>
</template>
<script>
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listSteelMillAll, listCustomerAll, listOurCompanyAll, listOrderNoAll } from '@/api/bus/index.js'
import { listSalesSettle } from '@/api/bus/salesSettle.js'
import { listDetailBySettleId } from '@/api/bus/salesSettleDetail.js'
import { listProductType, listProductSpec, listProductMaterial } from '@/api/bus/product.js'
import { listWarehouse } from '@/api/bus/warehouse.js'
import { listBusLogisticsCompany } from '@/api/bus/busLogisticsCompany.js'
import { addSalesReturn } from '@/api/bus/salesReturn.js'
export default {
    data() {
        return {
            returnForm: {
                customerId: null,
                projectId: null,
                settleId: null,
                orderId: null,
                logisticsCompanyId: null,

            },
            returnData: [],
            labelWidth: '120px',
            customerOptions: [],
            projectOptions: [],
            settlementOptions: [],
            warehouseTypeOptions: [
                {
                    value: 1,
                    label: '良品库',
                }, {
                    value: 2,
                    label: '不良品库',
                }
            ],
            loading: false,
            productTypeList: [],
            materialList: [],
            guigeList: [],
            steelMillOptions: [],
            warehouseIdList: [],
            settleData: [
                // {
                //     contractMaterial: "HG6",
                //     createBy: null,
                //     createByName: null,
                //     createTime: null,
                //     deliveryDetailId: 2,
                //     deliveryNo: "FH20251111152906812",
                //     deliveryQuantity: 1,
                //     deliveryTime: "2025-11-18 11:08:43",
                //     deliveryWeight: 1,
                //     freightTotal: 11,
                //     freightUnitPrice: 11,
                //     id: 7,
                //     invoiceAmount: null,
                //     invoiceStatus: 1,
                //     invoiceUnitPrice: null,
                //     length: 1,
                //     material: "HG6",
                //     needInvoice: null,
                //     orderNo: null,
                //     productId: 6,
                //     productType: "螺纹",
                //     projectId: 2,
                //     projectName: null,
                //     remark: null,
                //     saleUnitPrice: 0,
                //     salesOrderId: 7,
                //     salesOrderItemId: 7,
                //     settleDate: "2025-11-14 16:49:40",
                //     settleId: 12,
                //     settleNo: "JS20251114164939844",
                //     settleQuantity: 1,
                //     settleUnitPrice: 11,
                //     settleWeight: 2,
                //     settlementAmount: 22,
                //     specification: "12",
                //     steelMill: "马钢",
                //     steelMillId: 1,
                //     updateBy: null,
                //     updateTime: null,
                //     warehouse: "总仓",
                //     warehouseDeptId: 1,
                //     warehouseId: 1,
                // }
            ],
            settleForm: {
                productType: null,
                inventoryMaterial: null,
                specifications: null,
                steelMillId: null,
                warehouseId: null,
                salesOrderId: null,
                pageNum: 1,
                pageSize: 10,
            },
            selectingList: [],
            salesOrderOptions: [],
            total: 0,
            logisticsOptions: [],
        };
    },
    created() {
        this.getCustomerList()
        this.getlistProductType()
        this.getlistProductMaterial()
        this.getlistProductSpec()
        this.getMill()
        this.getWarehouse()
        this.getLogistics()
    },
    methods: {
        getCustomerList() {
            listCustomerAll().then(res => {
                console.log(res, '========所有客户')
                if (res.code == 200) {
                    this.customerOptions = res.rows
                }
            })
        },
        getLogistics() {
            listBusLogisticsCompany().then(res => {
                console.log(res, '======res物流公司')
                if (res.code == 200) {
                    this.logisticsOptions = res.rows
                }
            })
        },
        getProject($event) {
            console.log($event, '======$event', this.returnForm.customerId)
            this.getSalenum()
        },
        getSalenum() {
            let params = {
                projectId: this.returnForm.projectId,
                customerId: this.returnForm.customerId,
            }
            listOrderNoAll(params).then(res => {
                console.log(res, '======res销售单号')
                if (res.code == 200) {
                    this.salesOrderOptions = res.data
                }
            })
        },
        // 销售订单change
        changeOrder($event) {
            console.log($event, '======$event')
            let params = {
                customerId: this.returnForm.customerId,
                projectId: this.returnForm.projectId,
                salesOrderId: this.returnForm.salesOrderId,
                pageNum: 1,
                pageSize: 500,
            }
            listSalesSettle(params).then(res => {
                console.log(res, '========订单结算单主列表')
                if (res.code == 200) {
                    this.settlementOptions = res.rows || []
                }
            })

        },
        // 结算单change
        changeSettlement($event) {
            console.log($event, '======$event')
            let params = {
                id: $event
            }
            listDetailBySettleId(params).then(res => {
                console.log(res, '========结算明细')
                if (res.code == 200) {
                    this.settleData = res.rows || []
                }
            })
        },
        // 获取产品品种
        getlistProductType() {
            listProductType().then(res => {
                console.log('res :>> =====品种', res)
                if (res.code === 200) {
                    this.productTypeList = res.data.map(item => ({
                        label: item,
                        value: item
                    }))
                }
            })
        },
        // 获取产品材质
        getlistProductMaterial() {
            listProductMaterial().then(res => {
                console.log(res, '======res材质')
                if (res.code === 200) {
                    this.materialList = res.data.map(item => ({
                        label: item,
                        value: item
                    }))
                }
            })
        },
        // 获取产品规格
        getlistProductSpec() {
            listProductSpec().then(res => {
                console.log(res, '======res规格')
                if (res.code === 200) {
                    this.guigeList = res.data.map(item => ({
                        label: item,
                        value: item
                    }))
                }
            })
        },
        getMill() {
            listSteelMillAll().then(res => {
                console.log(res, '======res钢厂')
                if (res.code == 200) {
                    this.steelMillOptions = res.rows
                }
            })
        },
        getWarehouse() {
            listWarehouse().then(res => {
                if (res.code === 200 && res.rows.length > 0) {
                    this.warehouseIdList = res.rows
                }
            })
        },
        remoteMethod(query) {
            // 如果查询条件为空，清空选项
            if (!query) {
                this.projectOptions = [];
                return;
            }
            // 设置加载状态
            this.loading = true;
            // 调用项目库接口查询数据
            listProjectLibrary({
                pageNum: 1,
                pageSize: 100,
                projectName: query
            }).then(res => {
                console.log(res, '========查询项目结果')
                if (res.code == 200) {
                    this.projectOptions = res.rows || [];
                } else {
                    this.projectOptions = [];
                }
            }).catch(error => {
                this.projectOptions = [];
            }).finally(() => {
                this.loading = false;
            });
        },
        getUnshippedList() { },
        handleReset() {
            this.returnForm = {
                productType: null,
                inventoryMaterial: null,
                specifications: null,
                steelMillId: null,
                warehouseId: null,
                salesOrderId: null, // 假设这是订单ID
                pageNum: 1,
                pageSize: 10,
            };
            this.getUnshippedList()
        },
        handleSizeChange(val) {
            this.settleForm.pageSize = val
            this.getUnshippedList()
        },
        handleCurrentChange(val) {
            this.settleForm.pageNum = val
            this.getUnshippedList()
        },
        handleSelectionChange(val) {
            this.selectingList = val
        },
        // 提交退货
        handleSubmit() {
            // 表单验证
            let isValid = true;
            let errorMsg = '';
            
            // 验证每一行数据
            for (let i = 0; i < this.returnData.length; i++) {
                const item = this.returnData[i];
                const rowNum = i + 1;
                
                // 验证退货件数
                if (!item.returnQuantity || Number(item.returnQuantity) <= 0) {
                    isValid = false;
                    errorMsg = `第${rowNum}行：退货件数必须大于0`;
                    break;
                }
                
                // 验证退货重量
                if (!item.returnWeight || Number(item.returnWeight) <= 0) {
                    isValid = false;
                    errorMsg = `第${rowNum}行：退货重量必须大于0`;
                    break;
                }
                
                // 验证退货仓库
                if (!item.returnWarehouse) {
                    isValid = false;
                    errorMsg = `第${rowNum}行：退货仓库不能为空`;
                    break;
                }
                
                // 验证仓库种类
                if (!item.warehouseType) {
                    isValid = false;
                    errorMsg = `第${rowNum}行：仓库种类不能为空`;
                    break;
                }
                
                // 验证退货运费单价
                if (!item.freightUnitPrice || Number(item.freightUnitPrice) <= 0) {
                    isValid = false;
                    errorMsg = `第${rowNum}行：退货运费单价必须大于0`;
                    break;
                }
            }
            
            // 如果验证不通过，显示错误信息并返回
            if (!isValid) {
                this.$message.error(errorMsg);
                return;
            }
            
            let params = {
                salesReturn: {
                    customerId: this.returnForm.customerId,
                    projectId: this.returnForm.projectId,
                    settleId: this.returnForm.settleId,
                    salesOrderId: this.returnForm.salesOrderId,
                    logisticsCompanyId: this.returnForm.logisticsCompanyId,
                },
            }
            params.details = this.returnData.map(item => ({
                settleDetailId: item.id,
                productId: item.productId,
                contractMaterial: item.contractMaterial,
                steelMill: item.steelMillId,
                returnWarehouseId:item.returnWarehouse,
                warehouseId: item.warehouseId,
                returnQuantity: Number(item.returnQuantity) || 0,
                returnWeight: Number(item.returnWeight) || 0,
                salesUnitPrice: Number(item.saleUnitPrice) || 0,
                warehouseType: item.warehouseType,
                orderId: item.salesOrderId,
                freightUnitPrice: Number(item.freightUnitPrice) || 0,
                settleId: item.settleId,
            }))
            addSalesReturn(params).then(res => {
                console.log(res, '======新增退货单')
                if (res.code === 200) {
                    this.$message({
                        type: 'success',
                        message: '新增退货单成功'
                    })
                    this.$router.go(-1)
                }
            })
        },
        onBack() {
            this.$router.go(-1)
        },
        handleReturn() {
            if (!this.selectingList.length) {
                this.$message({
                    type: 'warning',
                    message: '请选择未发货明细数据！'
                })
                return
            }
            this.returnData.push(this.selectingList[0]);
        },
    }
}
</script>
<style scoped>
.form-desc {
    background-color: #f2f2f2;
    border-radius: 10px;
    padding: 10px 20px;
    font-size: 14px;
}
</style>