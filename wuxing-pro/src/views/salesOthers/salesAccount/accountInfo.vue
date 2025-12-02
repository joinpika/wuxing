<!-- 订单结算-发起结算 -->
<template>
    <div class="container">
        <h4>结算信息</h4>
        <div class="form-head">
            <el-form :model="settleForm" :inline="true" ref="settleForm" :rules="rules" :label-width="labelWidth">
                <el-form-item label="本方公司：" prop="deptId">
                    <el-select v-model="settleForm.deptId" :disabled="isDisabled" placeholder="请选择" class="form-input"
                        clearable>
                        <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId" />
                    </el-select>
                </el-form-item>
                <el-form-item label="客户名称：" prop="customerId">
                    <el-select v-model="settleForm.customerId" :disabled="isDisabled" placeholder="请选择" clearable
                        class="form-input">
                        <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                            :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：" prop="projectId">
                    <el-select v-model="settleForm.projectId" :disabled="isDisabled" placeholder="请输入查询"
                        class="form-input" clearable filterable :remote="true" :remote-method="remoteMethod"
                        :loading="loading" @change="getProject($event)">
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <transition name="collapse-fade">
                    <div v-show="isCollapsed" key="collapse">
                        <el-form-item label="销售订单编号：" prop="salesOrderId">
                            <!-- :disabled="isDisabled" -->
                            <el-select v-model="settleForm.salesOrderId"
                                :disabled="!settleForm.deptId || !settleForm.customerId || !settleForm.projectId"
                                placeholder="请选择" class="form-input" @change="changeOrder($event)">
                                <el-option v-for="item in salesOrderOptions" :key="item.id" :label="item.orderSerialNo"
                                    :value="item.id" />
                            </el-select>
                        </el-form-item>
                        <el-form-item label="发货时间：" prop="deliveryDate">
                            <el-date-picker v-model="deliveryDate" type="daterange" range-separator="-"
                                value-format="yyyy-MM-dd" placeholder="请选择" start-placeholder="开始日期"
                                end-placeholder="结束日期" class="form-input" />
                        </el-form-item>
                        <el-form-item label="发货单号：" prop="deliveryNo">
                            <el-input v-model="settleForm.deliveryNo" placeholder="请输入" class="form-input" />
                        </el-form-item>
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
                        <el-form-item label="是否审核：" prop="isBlueHidden">
                            <el-radio-group v-model="settleForm.isBlueHidden" class="form-input">
                                <el-radio label="1">是</el-radio>
                                <el-radio label="0">否</el-radio>
                            </el-radio-group>
                        </el-form-item>
                        <el-form-item label="上传回单：" prop="deliveryReceipt">
                            <single-upload v-model="settleForm.deliveryReceipt" accept=".jpg,.jpeg,.png,.pdf" />
                        </el-form-item>
                    </div>
                </transition>
                <el-form-item label=" ">
                    <el-button @click="handleCollapse" :icon="isCollapsed ? 'el-icon-arrow-down' : 'el-icon-arrow-up'">
                        {{ isCollapsed ? '收起' : '展开' }}
                    </el-button>
                    <el-button type="primary" icon="el-icon-search" @click="getList">查询</el-button>
                    <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div class="form-function">
            <el-button type="primary" @click="handleExport" class="form-btn" icon="el-icon-download">导出</el-button>
            <el-button type="primary" @click="handleImport" class="form-btn" icon="el-icon-upload">导入</el-button>
        </div>
        <div class="form-table">
            <el-table :data="tableData" show-summary style="width: 100%"
                :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column type="index" label="序号" width="55" align="center" />
                <el-table-column prop="deliveryDate" align="center" label="发货时间" width="170" />
                <el-table-column prop="productType" align="center" label="品种" width="120" />
                <el-table-column prop="contractMaterial" align="center" label="库存材质" width="120" />
                <el-table-column prop="contractMaterial" align="center" label="合同材质" width="120" />
                <el-table-column prop="steelMillName" align="center" label="钢厂" width="120" />
                <el-table-column prop="warehouseName" align="center" label="仓库" width="120" />
                <el-table-column prop="specification" align="center" label="规格" width="100" />
                <el-table-column prop="deliveryQuantity" align="center" label="发货件数" width="100" />
                <el-table-column prop="deliveryWeight" align="center" label="发货重量/T" width="100" />
                <el-table-column prop="pieceWeight" align="center" label="件重" width="100" />
                <el-table-column prop="settleUnitPrice" align="center" label="结算单价" width="100">
                    <template slot-scope="{ row }">
                        <el-input v-model="row.settleUnitPrice" placeholder="请输入" />
                    </template>
                </el-table-column>
                <el-table-column prop="settledQuantity" align="center" label="本次结算件数" width="140">
                    <template slot-scope="{ row }">
                        <el-input v-model="row.settledQuantity" placeholder="请输入"
                            @input="handleSettledQuantityChange(row)" />
                    </template>
                </el-table-column>
                <el-table-column prop="settledWeight" align="center" label="本次结算重量/T" width="140">
                    <template #default="{ row }">
                        <el-input v-model="row.settledWeight" placeholder="请输入" />
                    </template>
                </el-table-column>
                <el-table-column prop="salesUnitPrice" align="center" label="销售单价" width="100" />
                <el-table-column prop="salesAmount" align="center" label="销售总金额" width="120" />
                <el-table-column prop="freightUnitPrice" align="center" label="结算运费单价" width="120" />
                <el-table-column prop="freightTotal" align="center" label="结算运费总价" width="120" />
                <el-table-column prop="salesOrderNo" align="center" label="销售订单编号" width="200" />
                <el-table-column prop="deliveryNo" align="center" label="发货编号" fixed="right" width="200" />
            </el-table>
        </div>
        <div class="form-submit">
            <el-button class="mb-10 mr-10 form-btn" @click="goBack">返回</el-button>
            <el-button type="primary" class="mb-10 form-btn" @click="confirmSettlement">确认结算</el-button>
        </div>
    </div>
</template>
<script>
import SingleUpload from '@/components/upload/index.vue';
import { listOurCompanyAll, listCustomerAll, listOrderNoAll } from '@/api/bus/index.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { addSalesSettle, unSettleList } from '@/api/bus/salesSettle.js'
import { listProductType, listProductSpec, listProductMaterial } from '@/api/bus/product.js'
export default {
    components: {
        SingleUpload,
    },
    data() {
        return {
            labelWidth: '130px',
            settleForm: {
                deptId: null,
                customerId: null,
                projectId: null,
                salesOrderId: null,
                deliveryNo: '',
                productType: null,
                specification: '',
                isBlueHidden: '0',
                deliveryReceipt: '',
                beginTime: '',
                endTime: '',
                pageNum: 1,
                pageSize: 10,
            },
            rules: {
                deptId: [{ required: true, message: '请选择本方公司', trigger: 'blur' }],
                customerId: [{ required: true, message: '请选择客户', trigger: 'blur' }],
                projectId: [{ required: true, message: '请选择项目', trigger: 'blur' }],
                salesOrderId: [{ required: true, message: '请选择销售订单编号', trigger: 'blur' }],
                // deliveryNo: [{ required: true, message: '请输入发货编号', trigger: 'blur' }],
                // productType: [{ required: true, message: '请选择品种', trigger: 'blur' }],
                // specification: [{ required: true, message: '请输入规格', trigger: 'blur' }],
            },
            deliveryDate: [],
            guigeList: [],
            materialList: [],
            productTypeList: [],
            salesOrderOptions: [],
            companyOptions: [],
            customerOptions: [],
            projectOptions: [],
            isCollapsed: true,
            tableData: [],
            total: 0,
            loading: false,
            isDisabled: false,
            queryType: '',
        };
    },
    created() {
        this.getCompanyList()
        this.getCustomerList()
        this.getlistProductSpec()
        this.getlistProductType()
        this.getlistProductMaterial()
        this.queryType = this.$route.query.type || '';
        console.log(this.queryType, '====opopop');
        this.isDisabled = this.queryType !== 'add';
    },
    methods: {
        getList() {
            this.$refs.settleForm.validate((valid) => {
                if (valid) {
                    let params = {
                        salesOrderId: this.settleForm.salesOrderId,
                        pageNum: this.settleForm.pageNum,
                        pageSize: this.settleForm.pageSize,
                    }
                    unSettleList(params).then(res => {
                        console.log(res, '====res待结算表数据')
                        if (res.code == 200) {
                            this.tableData = res.rows || []
                            this.total = res.total || 0
                            // 初始化计算所有行的结算重量
                            this.tableData.forEach(row => {
                                this.handleSettledQuantityChange(row);
                            });
                        }
                    })
                } else {
                    return false;
                }
            })
        },
        getCompanyList() {
            listOurCompanyAll().then(res => {
                // console.log(res, '========所有本方公司')
                if (res.code == 200) {
                    this.companyOptions = res.data
                }
            })
        },
        getCustomerList() {
            listCustomerAll().then(res => {
                // console.log(res, '========所有客户')
                if (res.code == 200) {
                    this.customerOptions = res.rows
                }
            })
        },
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
        changeOrder($event) {
            console.log($event, '======$event')
            this.getList($event)
        },
        getProject($event) {
            console.log($event, '======$event', this.settleForm.customerId)
            this.getSalenum()
        },
        getSalenum() {
            let params = {
                deptId: this.settleForm.deptId,
                projectId: this.settleForm.projectId,
                customerId: this.settleForm.customerId,
            }
            listOrderNoAll(params).then(res => {
                console.log(res, '======res销售单号')
                if (res.code == 200) {
                    this.salesOrderOptions = res.data
                }
            })
        },
        handleReset() {
            this.settleForm = {
                deptId: null,
                customerId: null,
                projectName: '',
                salesOrderId: null,
                deliveryTime: '',
                deliveryNo: '',
                productType: null,
                specification: '',
                isAudit: '',
                isUpload: '',
                beginTime: '',
                endTime: '',
                isBlueHidden: '0',
            };
        },
        goBack() {
            this.$router.go(-1);
        },
        confirmSettlement() {
            // addSalesSettle
            let params = {
                settle: {
                    deptId: this.settleForm.deptId,
                    customerId: this.settleForm.customerId,
                    projectId: this.settleForm.projectId,
                    salesOrderId: this.settleForm.salesOrderId,
                    salesOrderNo: this.salesOrderOptions.find(item => item.id == this.settleForm.salesOrderId)?.orderSerialNo || '',
                    isBlueHidden: Number(this.settleForm.isBlueHidden),
                    deliveryReceipt: this.settleForm.deliveryReceipt,
                    salesDeliveryId: 2,    // 发货单号（对接发货单主表）
                    settleType:1,   // 默认蓝字结算

                },
                details: []
            }
            this.tableData.map(item => {
                params.details.push({
                    deliveryDetailId: item.id,
                    productId: item.productId,
                    contractMaterial: item.contractMaterial,
                    // steelMill: item.steelMill,      
                    steelMillId: item.steelMillId,
                    warehouse: item.warehouse,
                    warehouseId: item.warehouseId,
                    warehouseDeptId: item.warehouseDeptId,
                    // settleDate: this.settleForm.settleDate,   // 结算时间
                    settleQuantity: Number(item.settledQuantity),
                    settleWeight: Number(item.settledWeight),
                    // invoiceStatus: item.invoiceStatus,   // 开票状态
                    settleUnitPrice: Number(item.freightUnitPrice),
                    settlementWeight: Number(item.settledWeight),
                    settlementAmount: Number(item.freightTotal),
                    salesOrderItemId: Number(item.salesOrderItemId),
                    salesOrderId:item.salesOrderId
                })
            })
            console.log(params, '======params')
            addSalesSettle(params).then(res => {
                console.log(res, '======res结算')
                if(res.code == 200) {
                    this.$message.success('结算成功！');
                    this.$router.push({
                        path: '/salesOthers/salesAccount',
                        // query: {
                        //     id: res.data.salesSettleId,
                        // }
                    })
                }
            })
        },
        handleCollapse() {
            this.isCollapsed = !this.isCollapsed;
        },
        handleExport() {
            this.$message.success('导出成功！');
        },
        handleImport() {
            this.$message.success('导入成功！');
        },
        // 处理结算件数变化，实时计算结算重量
        handleSettledQuantityChange(row) {
            const settledQuantity = parseFloat(row.settledQuantity) || 0;
            const pieceWeight = parseFloat(row.pieceWeight) || 0;
            row.settledWeight = (settledQuantity * pieceWeight).toFixed(3);
        },
    },
};
</script>
<style scoped>
.form-input {
    width: 220px;
}

.collapse-fade-enter-active,
.collapse-fade-leave-active {
    transition: all 0.5s cubic-bezier(.55, 0, .1, 1);
}

.collapse-fade-enter,
.collapse-fade-leave-to {
    opacity: 0;
    max-height: 0;
    transform: translateY(-10px);
}

.collapse-fade-enter-to,
.collapse-fade-leave {
    opacity: 1;
    max-height: 1000px;
    transform: translateY(0);
}
</style>