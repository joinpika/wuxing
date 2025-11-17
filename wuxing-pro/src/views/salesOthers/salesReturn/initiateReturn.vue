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
                        filterable :remote="true" :remote-method="remoteMethod" :loading="loading">
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="选择结算单：" prop="settlementId">
                    <el-select v-model="returnForm.settlementId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in settlementOptions" :key="item.id" :label="item.settlementNo"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="销售订单：" prop="orderId">
                    <el-select v-model="returnForm.orderId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in orderOptions" :key="item.id" :label="item.orderNo" :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="物流公司：" prop="logisticsCompanyId">
                    <el-select v-model="returnForm.logisticsCompanyId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in logisticsCompanyOptions" :key="item.id"
                            :label="item.logisticsCompanyName" :value="item.id" />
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
                    <el-table-column label="库存材质" align="center" prop="inventoryMaterial" />
                    <el-table-column label="合同材质" align="center" prop="contractMaterial" />
                    <el-table-column label="规格" align="center" prop="specifications" />
                    <el-table-column label="米数" align="center" prop="meterage" />
                    <el-table-column label="钢厂" align="center" prop="steelMill" />
                    <el-table-column label="仓库" align="center" prop="warehouse" />
                    <el-table-column label="结算件数" align="center" prop="quantity" />
                    <el-table-column label="结算重量/T" align="center" prop="weight" width="150" />
                    <el-table-column label="退货件数" align="center" prop="availableWeight" width="150">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.availableWeight" placeholder="请输入" />
                        </template>
                    </el-table-column>
                    <el-table-column label="退货重量" align="center" prop="deliveryedWeight" width="150">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.deliveryedWeight" placeholder="请输入" />
                        </template>
                    </el-table-column>
                    <el-table-column label="退货仓库" align="center" prop="returnWarehouse" width="150">
                        <template slot-scope="scope">
                            <el-select v-model="scope.row.returnWarehouse" placeholder="请选择" class="form-input">
                                <el-option v-for="item in warehouseOptions" :key="item.id" :label="item.warehouseName"
                                    :value="item.id" />
                            </el-select>
                        </template>
                    </el-table-column>
                    <el-table-column label="仓库种类" align="center" prop="warehouseType" width="150">
                        <template slot-scope="scope">
                            <el-select v-model="scope.row.warehouseType" placeholder="请选择" class="form-input">
                                <el-option v-for="item in warehouseTypeOptions" :key="item.id"
                                    :label="item.warehouseName" :value="item.id" />
                            </el-select>
                        </template>
                    </el-table-column>
                    <el-table-column label="销售单价" align="center" prop="unDeliveredWeight" width="150" />
                    <el-table-column label="结算总金额" align="center" prop="totalWeight" width="150" />
                    <el-table-column label="退货运费单价" align="center" prop="freightUnitPrice" width="150">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.freightUnitPrice" placeholder="请输入" />
                        </template>
                    </el-table-column>
                    <el-table-column label="运费结算单价" align="center" prop="freightTotal" width="150" />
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
                    <el-table-column label="库存材质" align="center" prop="inventoryMaterial" />
                    <el-table-column label="合同材质" align="center" prop="contractMaterial" />
                    <el-table-column label="规格" align="center" prop="specifications" />
                    <el-table-column label="米数" align="center" prop="length" />
                    <el-table-column label="钢厂" align="center" prop="steelMill" />
                    <el-table-column label="仓库" align="center" prop="warehouse" />
                    <el-table-column label="结算件数" align="center" prop="quantity" />
                    <el-table-column label="结算重量/T" align="center" prop="weight" width="150" />
                    <el-table-column label="销售单价" align="center" prop="availableWeight" width="150" />
                    <el-table-column label="结算总金额" align="center" prop="lockWeight" width="150" />
                    <el-table-column label="运价单价" align="center" prop="lockQuantity" width="150" />
                    <el-table-column label="运价总价" align="center" prop="unDeliveredQuantity" fixed="right" width="150" />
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
export default {
    data() {
        return {
            returnForm: {
                customerId: null,
                projectId: null,
                settlementId: null,
                orderId: null,
                logisticsCompanyId: null,

            },
            returnData: [],
            labelWidth: '120px',
            customerOptions: [],
            projectOptions: [],
            settlementOptions: [
                {
                    id: 1,
                    settlementNo: 'S001',
                }, {
                    id: 2,
                    settlementNo: 'S002',
                }
            ],
            orderOptions: [
                {
                    id: 1,
                    orderNo: 'O001',
                }, {
                    id: 2,
                    orderNo: 'O002',
                }
            ],
            logisticsCompanyOptions: [
                {
                    id: 1,
                    logisticsCompanyName: '顺丰速运',
                }, {
                    id: 2,
                    logisticsCompanyName: '圆通速递',
                }
            ],
            warehouseOptions: [
                {
                    id: 1,
                    warehouseName: '仓库A',
                }, {
                    id: 2,
                    warehouseName: '仓库B',
                }
            ],
            warehouseTypeOptions: [
                {
                    id: 1,
                    warehouseTypeName: '普通仓库',
                }, {
                    id: 2,
                    warehouseTypeName: '特殊仓库',
                }
            ],
            loading: false,
            productTypeList: [],
            materialList: [],
            guigeList: [],
            steelMillOptions: [],
            warehouseIdList: [],
            settleData: [],
            settleForm: {
                productType: null,
                inventoryMaterial: null,
                specifications: null,
                steelMillId: null,
                warehouseId: null,
                salesOrderId: 6,
                pageNum: 1,
                pageSize: 10,
            },
            selectingList: [],
            total: 0,
        };
    },
    methods: {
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
                salesOrderId: 6, // 假设这是订单ID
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
        handleSubmit() {

        },
        onBack() {
            this.$router.go(-1)
        },
        handleReturn() {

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