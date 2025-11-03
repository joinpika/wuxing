<!-- 销售发货-发货明细 -->
<template>
    <div class="container">
        <div class="con-form-detail">
            <h4>发货明细</h4>
            <el-row class="mb-10">
                <el-col :span="6">
                    发货时间：2024-05-20 10:30:00
                </el-col>
                <el-col :span="6">
                    预计到货时间：2024-05-25 10:30:00
                </el-col>
                <el-col :span="6">
                    收货地址：北京市海淀区
                </el-col>
            </el-row>
            <el-row class="mb-10">
                <el-col :span="6">
                    收货单位：2024-05-20 10:30:00
                </el-col>
                <el-col :span="6">
                    收货联系人/电话：2024-05-25 10:30:00
                </el-col>
                <el-col :span="6">
                    发货要求：北京市海淀区
                </el-col>
            </el-row>
            <el-row class="mb-10">
                <el-col :span="6">
                    物流公司：2024-05-20 10:30:00
                </el-col>
                <el-col :span="6">
                    结算运费地址：2024-05-25 10:30:00
                </el-col>
            </el-row>
        </div>
        <div class="form-function">
            <el-button type="primary">导出</el-button>
        </div>
        <div class="form-table">
            <el-table :data="tableData" style="width: 100%">
                <el-table-column type="index" align="center" label="序号" width="60" />
                <el-table-column prop="productName" align="center" label="品种" />
                <el-table-column prop="stockMaterial" align="center" label="库存材质" width="120" />
                <el-table-column prop="contractMaterial" align="center" label="合同材质" width="100" />
                <el-table-column prop="specification" align="center" label="规格" width="100" />
                <el-table-column prop="deliveryMeters" align="center" label="米数" width="100" />
                <el-table-column prop="factoryName" align="center" label="钢厂" width="200" />
                <el-table-column prop="warehouseName" align="center" label="仓库" width="150" />
                <el-table-column prop="deliveryCount" align="center" label="发货件数" width="100" />
                <el-table-column prop="deliveryWeight" align="center" label="发货重量/T" width="100" />
                <el-table-column prop="num" align="center" label="发货编号" width="200" />
                <el-table-column prop="deliveryTime" align="center" label="发货时间" width="180" />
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



    }
}
</script>
<style scoped>
.con-form-detail {
    border-radius: 10px;
    background-color: #fff;
    padding: 10px 20px;
}
</style>