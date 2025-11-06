<!-- 订单结算-结算明细修改 -->
<template>
    <div class="container">
        <div class="form-content-wrapper">
            <div class="form-head">
            <el-form :model="searchForm" :inline="true" ref="searchFormRef" :label-width="labelWidth">
                <el-form-item label="本方公司：" prop="ownCompany">
                    <el-select v-model="searchForm.ownCompany" disabled placeholder="请选择" class="form-input">
                        <el-option v-for="item in companyOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="客户名称：" prop="customerName">
                    <el-select v-model="searchForm.customerName" disabled placeholder="请选择" class="form-input">
                        <el-option v-for="item in customerOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：" prop="projectName">
                    <el-select v-model="searchForm.projectName" placeholder="请选择" class="form-input">
                        <el-option v-for="item in projectOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="业务员：" prop="salesman">
                    <el-input v-model="searchForm.salesman" placeholder="请输入" class="form-input" />
                </el-form-item>
                <el-form-item label="回单信息：">
                    <div class="text-line mainColor">HT3627637236273.pdf</div>
                </el-form-item>
                <el-form-item label="是否审核：">
                    <el-radio-group v-model="searchForm.isAudit" disabled>
                        <el-radio :label="true">已审核</el-radio>
                        <el-radio :label="false">未审核</el-radio>
                    </el-radio-group>
                </el-form-item>
            </el-form>
        </div>
        <div class="form-function">
            <el-button type="primary" @click="handleExport" icon="el-icon-download" class="form-btn">导出</el-button>
        </div>
        <div class="form-table">
            <el-table :data="tableData" show-summary style="width: 100%"
                :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column type="index" label="序号" width="55" align="center" />
                <el-table-column prop="deliveryNo" align="center" label="发货时间" width="170" />
                <el-table-column prop="productName" align="center" label="品种" width="120" />
                <el-table-column prop="stockMaterial" align="center" label="库存材质" width="120" />
                <el-table-column prop="contractMaterial" align="center" label="合同材质" width="120" />
                <el-table-column prop="ownCompany" align="center" label="钢厂" width="120" />
                <el-table-column prop="warehouseName" align="center" label="仓库" width="120" />
                <el-table-column prop="specification" align="center" label="规格" width="100" />
                <el-table-column prop="pickUpNum" align="center" label="发货件数" width="100" />
                <el-table-column prop="pickUpWeight" align="center" label="发货重量/T" width="100" />
                <el-table-column prop="settlementNum" align="center" label="本次结算件数" width="140" />
                <el-table-column prop="settlementWeight" align="center" label="本次结算重量/T" width="140" />
                <el-table-column prop="salesPrice" align="center" label="销售单价" width="100" />
                <el-table-column prop="freightTotalPrice" align="center" label="销售总金额" width="120" />
                <el-table-column prop="salesOrderNo" align="center" label="结算运费单价" width="120" />
                <el-table-column prop="deliveryNo" align="center" label="结算运费总价" width="120" />
                <el-table-column prop="deliveryNo" align="center" label="销售订单编号" width="200" />
                <el-table-column prop="deliveryNo" align="center" label="发货编号" fixed="right" width="200" />
            </el-table>
            </div>
        </div>
        <div class="form-foot">
            <el-button @click="handleBack" class="form-btn">返回</el-button>
            <el-button type="primary" @click="handleSubmit"  class="form-btn-plus">确认修改项目</el-button>
        </div>
    </div>
</template>
<script>
export default {
    data() {
        return {
            labelWidth: '120px',
            searchForm: {
                ownCompany: '',
                customerName: '',
                projectName: '',
                salesOrderNo: '',
                deliveryTime: '',
                deliveryNo: '',
                productName: '',
                brandName: '',
                specification: '',
                isAudit: '',
                isUpload: '',
            },
            companyOptions: [
                { label: '本方公司A', value: 'companyA' },
                { label: '本方公司B', value: 'companyB' },
            ],
            customerOptions: [
                { label: '客户A', value: 'customerA' },
                { label: '客户B', value: 'customerB' },
            ],
            projectOptions: [
                { label: '项目A', value: 'projectA' },
                { label: '项目B', value: 'projectB' },
            ],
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
        };
    },
    methods: {
        getList() {
            this.$message.success('查询成功！');
        },
        handleReset() {
            this.searchForm = {
                ownCompany: '',
                customerName: '',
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
        handleExport() {
            this.$message.success('导出成功！');
        },
        handleBack() {
            this.$message.success('返回成功！');
        },
        handleSubmit() {
            this.$message.success('确认修改项目成功！');
        },
    },
};
</script>
<style scoped>
.form-input {
    width: 220px;
}
</style>