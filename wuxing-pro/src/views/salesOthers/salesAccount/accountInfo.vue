<!-- 订单结算-发起结算 -->
<template>
    <div class="container">
        <h4>结算信息</h4>
        <div class="form-head">
            <el-form :model="searchForm" :inline="true" ref="searchFormRef" :label-width="labelWidth">
                <el-form-item label="本方公司：" prop="deptId">
                    <el-select v-model="searchForm.deptId" :disabled="isDisabled" placeholder="请选择" class="form-input"
                        clearable>
                        <el-option v-for="item in companyOptions" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId" />
                    </el-select>
                </el-form-item>
                <el-form-item label="客户名称：" prop="customerId">
                    <el-select v-model="searchForm.customerId" :disabled="isDisabled" placeholder="请选择"
                        class="form-input">
                        <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                            :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：" prop="projectName">
                    <el-select v-model="searchForm.projectName" :disabled="isDisabled" placeholder="请输入查询"
                        class="form-input" clearable filterable :remote="true" :remote-method="remoteMethod"
                        :loading="loading">
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <transition name="collapse-fade">
                    <div v-show="isCollapsed" key="collapse">
                        <el-form-item label="销售订单编号：" prop="salesOrderNo">
                            <el-input v-model="searchForm.salesOrderNo" :disabled="isDisabled" placeholder="请输入"
                                class="form-input" />
                        </el-form-item>
                        <el-form-item label="发货时间：" prop="deliveryTime">
                            <el-date-picker v-model="searchForm.deliveryTime" type="daterange" range-separator="-"
                                value-format="yyyy-MM-dd" placeholder="请选择" start-placeholder="开始日期"
                                end-placeholder="结束日期" class="form-input" />
                        </el-form-item>
                        <el-form-item label="发货单号：" prop="deliveryNo">
                            <el-input v-model="searchForm.deliveryNo" placeholder="请输入" class="form-input" />
                        </el-form-item>
                        <el-form-item label="产品名称：" prop="productName">
                            <el-select v-model="searchForm.productName" placeholder="请选择" class="form-input">
                                <el-option v-for="item in productOptions" :key="item.value" :label="item.label"
                                    :value="item.value" />
                            </el-select>
                        </el-form-item>
                        <el-form-item label="品牌：" prop="brandName">
                            <el-select v-model="searchForm.brandName" placeholder="请选择" class="form-input">
                                <el-option v-for="item in brandOptions" :key="item.value" :label="item.label"
                                    :value="item.value" />
                            </el-select>
                        </el-form-item>
                        <el-form-item label="规格：" prop="specification">
                            <el-select v-model="searchForm.specification" placeholder="请选择" class="form-input">
                                <el-option v-for="item in specificationOptions" :key="item.value" :label="item.label"
                                    :value="item.value" />
                            </el-select>
                        </el-form-item>
                        <el-form-item label="是否审核：" prop="isAudit">
                            <el-radio-group v-model="searchForm.isAudit" class="form-input">
                                <el-radio label="1">是</el-radio>
                                <el-radio label="0">否</el-radio>
                            </el-radio-group>
                        </el-form-item>
                        <el-form-item label="上传回单：" prop="isUpload">
                            <single-upload v-model="searchForm.fileContract" accept=".jpg,.jpeg,.png,.pdf" />
                        </el-form-item>
                    </div>
                </transition>
                <el-form-item label=" ">
                    <el-button @click="handleCollapse" :icon="isCollapsed ? 'el-icon-arrow-down' : 'el-icon-arrow-up'">
                        {{ isCollapsed ? '收起' : '展开' }}
                    </el-button>
                    <el-button type="primary" @click="getList">查询</el-button>
                    <el-button @click="handleReset">重置</el-button>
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
                <el-table-column prop="deliveryTime" align="center" label="发货时间" width="170" />
                <el-table-column prop="productName" align="center" label="品种" width="120" />
                <el-table-column prop="stockMaterial" align="center" label="库存材质" width="120" />
                <el-table-column prop="contractMaterial" align="center" label="合同材质" width="120" />
                <el-table-column prop="ownCompany" align="center" label="钢厂" width="120" />
                <el-table-column prop="warehouseName" align="center" label="仓库" width="120" />
                <el-table-column prop="specification" align="center" label="规格" width="100" />
                <el-table-column prop="pickUpNum" align="center" label="发货件数" width="100" />
                <el-table-column prop="pickUpWeight" align="center" label="发货重量/T" width="100" />
                <el-table-column prop="settlementNum" align="center" label="本次结算件数" width="140">
                    <template slot-scope="{ row }">
                        <el-input v-model="row.settlementNum" placeholder="请输入" />
                    </template>
                </el-table-column>
                <el-table-column prop="settlementWeight" align="center" label="本次结算重量/T" width="140">
                    <template #default="{ row }">
                        <el-input v-model="row.settlementWeight" placeholder="请输入" />
                    </template>
                </el-table-column>
                <el-table-column prop="salesPrice" align="center" label="销售单价" width="100" />
                <el-table-column prop="salesAmount" align="center" label="销售总金额" width="120" />
                <el-table-column prop="freightUnitPrice" align="center" label="结算运费单价" width="120" />
                <el-table-column prop="freightTotalPrice" align="center" label="结算运费总价" width="120" />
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
import { listOurCompanyAll, listCustomerAll } from '@/api/bus/index.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
export default {
    components: {
        SingleUpload,
    },
    data() {
        return {
            labelWidth: '120px',
            searchForm: {
                deptId: null,
                customerId: null,
                projectName: '',
                salesOrderNo: '',
                deliveryTime: '',
                deliveryNo: '',
                productName: '',
                brandName: '',
                specification: '',
                isAudit: '1',
                isUpload: '',
            },
            companyOptions: [],
            customerOptions: [],
            projectOptions: [],
            productOptions: [
                { label: '产品A', value: 'productA' },
                { label: '产品B', value: 'productB' },
            ],
            brandOptions: [
                { label: '品牌A', value: 'brandA' },
                { label: '品牌B', value: 'brandB' },
            ],
            specificationOptions: [
                { label: '规格A', value: 'specificationA' },
                { label: '规格B', value: 'specificationB' },
            ],
            isCollapsed: false,
            tableData: [
                {
                    deliveryTime: '2023-08-01',
                    productName: '品种A',
                    stockMaterial: '库存材质A',
                    contractMaterial: '合同材质A',
                    ownCompany: '本方公司A',
                    warehouseName: '仓库A',
                    specification: '规格A',
                    pickUpNum: 100,
                    pickUpWeight: 1000,
                    settlementNum: 80,
                    settlementWeight: 800,
                    salesPrice: 1000,
                    salesAmount: 80000,
                    freightUnitPrice: 50,
                    freightTotalPrice: 4000,
                    salesOrderNo: '销售订单A',
                    deliveryNo: '发货编号A',
                },
                {
                    deliveryTime: '2023-08-01',
                    productName: '品种A',
                    stockMaterial: '库存材质A',
                    contractMaterial: '合同材质A',
                    ownCompany: '本方公司A',
                    warehouseName: '仓库A',
                    specification: '规格A',
                    pickUpNum: 100,
                    pickUpWeight: 1000,
                    settlementNum: 80,
                    settlementWeight: 800,
                    salesPrice: 1000,
                    salesAmount: 80000,
                    freightUnitPrice: 50,
                    freightTotalPrice: 4000,
                    salesOrderNo: '销售订单A',
                    deliveryNo: '发货编号A',
                },
                {
                    deliveryTime: '2023-08-01',
                    productName: '品种A',
                    stockMaterial: '库存材质A',
                    contractMaterial: '合同材质A',
                    ownCompany: '本方公司A',
                    warehouseName: '仓库A',
                    specification: '规格A',
                    pickUpNum: 100,
                    pickUpWeight: 1000,
                    settlementNum: 80,
                    settlementWeight: 800,
                    salesPrice: 1000,
                    salesAmount: 80000,
                    freightUnitPrice: 50,
                    freightTotalPrice: 4000,
                    salesOrderNo: '销售订单A',
                    deliveryNo: '发货编号A',
                },
                {
                    deliveryTime: '2023-08-01',
                    productName: '品种A',
                    stockMaterial: '库存材质A',
                    contractMaterial: '合同材质A',
                    ownCompany: '本方公司A',
                    warehouseName: '仓库A',
                    specification: '规格A',
                    pickUpNum: 100,
                    pickUpWeight: 1000,
                    settlementNum: 80,
                    settlementWeight: 800,
                    salesPrice: 1000,
                    salesAmount: 80000,
                    freightUnitPrice: 50,
                    freightTotalPrice: 4000,
                    salesOrderNo: '销售订单A',
                    deliveryNo: '发货编号A',
                },
            ],
            total: 0,
            loading: false,
            isDisabled: false,
            queryType: '',
        };
    },
    created() {
        this.getCompanyList()
        this.getCustomerList()
        this.queryType = this.$route.query.type || '';
        console.log(this.queryType, '====opopop');
        this.isDisabled = this.queryType !== 'add';
    },
    methods: {
        getList() {
            this.$message.success('查询成功！');
        },
        getCompanyList() {
            listOurCompanyAll().then(res => {
                console.log(res, '========所有本方公司')
                if (res.code == 200) {
                    this.companyOptions = res.data
                }
            })
        },
        getCustomerList() {
            listCustomerAll().then(res => {
                console.log(res, '========所有客户')
                if (res.code == 200) {
                    this.customerOptions = res.rows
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
        handleReset() {
            this.searchForm = {
                deptId: null,
                customerId: null,
                projectName: '',
                salesOrderNo: '',
                deliveryTime: '',
                deliveryNo: '',
                productName: '',
                brandName: '',
                specification: '',
                isAudit: '',
                isUpload: '',
            };
        },
        goBack() {
            this.$router.go(-1);
        },
        confirmSettlement() {
            this.$message.success('结算已确认！');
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