<template>
    <div>
        <el-row class="mb-10">
            <el-col :span="8">
                <span class="font-gray font-label">发货时间：</span>2024-05-20 10:30:00
            </el-col>
            <el-col :span="8">
                <span class="font-gray font-label">预计到货时间：</span>2024-05-25 10:30:00
            </el-col>
            <el-col :span="8">
                <span class="font-gray font-label">收货地址：</span>北京市海淀区
            </el-col>
        </el-row>
        <el-row class="mb-10">
            <el-col :span="8">
                <span class="font-gray font-label">收货单位：</span>2024-05-20 10:30:00
            </el-col>
            <el-col :span="8">
                <span class="font-gray font-label">收货联系人/电话：</span>2024-05-25 10:30:00
            </el-col>
            <el-col :span="8">
                <span class="font-gray font-label">发货要求：</span>北京市海淀区
            </el-col>
        </el-row>
        <el-row class="mb-10">
            <el-col :span="8">
                <span class="font-gray font-label">物流公司：</span>2024-05-20 10:30:00
            </el-col>
            <el-col :span="8">
                <span class="font-gray font-label">结算运费地址：</span>2024-05-25 10:30:00
            </el-col>
        </el-row>
        <div class="form-bg-gray">
            <el-button type="primary" icon="el-icon-download" class="form-btn" @click="handleExport">导出</el-button>
        </div>
        <div class="form-table">
            <el-table :data="tableData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column type="index" align="center" label="序号" width="60" />
                <el-table-column prop="productName" align="center" label="品种" />
                <el-table-column prop="stockMaterial" align="center" label="库存材质" width="120" />
                <el-table-column prop="contractMaterial" align="center" label="合同材质" width="100" />
                <el-table-column prop="specification" align="center" label="规格" width="150">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.specification" placeholder="请输入" />
                    </template>
                </el-table-column>
                <el-table-column prop="deliveryMeters" align="center" label="米数" width="100" />
                <el-table-column prop="factoryName" align="center" label="钢厂" width="120" />
                <el-table-column prop="warehouseName" align="center" label="仓库" width="120" />
                <el-table-column prop="deliveryCount" align="center" label="发货件数" width="150">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.deliveryCount" placeholder="请输入" />
                    </template>
                </el-table-column>
                <el-table-column prop="deliveryWeight" align="center" label="发货重量/T" width="150">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.deliveryWeight" placeholder="请输入" />
                    </template>
                </el-table-column>
                <el-table-column prop="num" align="center" label="发货编号" width="200" />
                <el-table-column prop="deliveryTime" align="center" label="发货时间" width="180" fixed="right" />
            </el-table>
        </div>


    </div>
</template>
<script>
export default {
    data() {
        return {
            tableData: [
                {
                    productName: '品种1',
                    stockMaterial: '库存材质1',
                    contractMaterial: '合同材质1',
                    specification: '规格1',
                    deliveryMeters: '1000',
                    factoryName: '钢厂1',
                    warehouseName: '仓库1',
                    deliveryCount: '100',
                    deliveryWeight: '1000',
                    num: '12345678901234567890123456789012',
                    deliveryTime: '2024-05-20 10:30:00',
                },
                {
                    productName: '品种1',
                    stockMaterial: '库存材质1',
                    contractMaterial: '合同材质1',
                    specification: '规格1',
                    deliveryMeters: '1000',
                    factoryName: '钢厂1',
                    warehouseName: '仓库1',
                    deliveryCount: '100',
                    deliveryWeight: '1000',
                    num: '12345678901234567890123456789012',
                    deliveryTime: '2024-05-20 10:30:00',
                },
                {
                    productName: '品种1',
                    stockMaterial: '库存材质1',
                    contractMaterial: '合同材质1',
                    specification: '规格1',
                    deliveryMeters: '1000',
                    factoryName: '钢厂1',
                    warehouseName: '仓库1',
                    deliveryCount: '100',
                    deliveryWeight: '1000',
                    num: '12345678901234567890123456789012',
                    deliveryTime: '2024-05-20 10:30:00',
                },
                {
                    productName: '品种1',
                    stockMaterial: '库存材质1',
                    contractMaterial: '合同材质1',
                    specification: '规格1',
                    deliveryMeters: '1000',
                    factoryName: '钢厂1',
                    warehouseName: '仓库1',
                    deliveryCount: '100',
                    deliveryWeight: '1000',
                    num: '12345678901234567890123456789012',
                    deliveryTime: '2024-05-20 10:30:00',
                }, {
                    productName: '品种1',
                    stockMaterial: '库存材质1',
                    contractMaterial: '合同材质1',
                    specification: '规格1',
                    deliveryMeters: '1000',
                    factoryName: '钢厂1',
                    warehouseName: '仓库1',
                    deliveryCount: '100',
                    deliveryWeight: '1000',
                    num: '12345678901234567890123456789012',
                    deliveryTime: '2024-05-20 10:30:00',
                }, {
                    productName: '品种1',
                    stockMaterial: '库存材质1',
                    contractMaterial: '合同材质1',
                    specification: '规格1',
                    deliveryMeters: '1000',
                    factoryName: '钢厂1',
                    warehouseName: '仓库1',
                    deliveryCount: '100',
                    deliveryWeight: '1000',
                    num: '12345678901234567890123456789012',
                    deliveryTime: '2024-05-20 10:30:00',
                }, {
                    productName: '品种1',
                    stockMaterial: '库存材质1',
                    contractMaterial: '合同材质1',
                    specification: '规格1',
                    deliveryMeters: '1000',
                    factoryName: '钢厂1',
                    warehouseName: '仓库1',
                    deliveryCount: '100',
                    deliveryWeight: '1000',
                    num: '12345678901234567890123456789012',
                    deliveryTime: '2024-05-20 10:30:00',
                },
            ],
        }
    },
    methods: {
        handleExport() {
        }
    }
}



</script>
<style scoped>
.font-label {
    font-size: 14px;
}
</style>