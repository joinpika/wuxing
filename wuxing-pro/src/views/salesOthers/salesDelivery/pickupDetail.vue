<!-- 销售发货-发货单提货单详情 -->
<template>
    <div class="container">
        <div class="form-function">
            <h4>提货明细</h4>
            <div class="ml-10">
                <el-row class="mb-10">
                    <el-col :span="6">
                        <span class="font-gray">提货时间：</span>{{ infoData.pickupDate }}
                    </el-col>
                    <el-col :span="6">
                        <span class="font-gray">预计到货时间：</span>{{ infoData.estimatedArrivalDate }}
                    </el-col>
                    <el-col :span="6">
                        <span class="font-gray">收货地址：</span>{{ infoData.receiverAddress }}
                    </el-col>
                </el-row>
                <el-row class="mb-10">
                    <el-col :span="6">
                        <span class="font-gray">联系人：</span>{{ infoData.receiverContact || '--' }}
                    </el-col>
                    <el-col :span="6">
                        <span class="font-gray">联系电话：</span>{{ infoData.receiverPhone || '--' }}
                    </el-col>
                    <el-col :span="6">
                        <span class="font-gray">提货单位：</span>{{ infoData.pickupCompanyName || '--' }}
                    </el-col>
                </el-row>
            </div>
        </div>
        <div class="form-function">
            <div v-for="item in carList" :key="item.id" class="mb-10">
                <h4>{{ item.carName }}</h4>
                <el-input placeholder="请输入" v-model="item.carInfo" class="mb-10">
                    <template slot="prepend">车辆信息</template>
                </el-input>
                <el-table :data="item.tableData" show-summary style="width: 100%"
                    :header-cell-style="{ background: '#f5f7fa' }">      
                    <el-table-column type="index" label="序号" width="50" align="center" />
                    <el-table-column prop="productType" label="产品名称" width="180" align="center" />
                    <el-table-column prop="" label="库存品牌" width="180" align="center" />
                    <el-table-column prop="" label="合同品牌" width="180" align="center" />
                    <el-table-column prop="specification" label="规格" align="center" />
                    <el-table-column prop="steelMillName" label="钢厂" align="center" />
                    <el-table-column prop="warehouse" label="仓库" width="180" align="center" />
                    <el-table-column prop="pickQuantity" label="提单件数" width="100" align="center" />
                    <el-table-column prop="pickupWeight" label="提单件重" width="100" align="center" />
                    <el-table-column prop="" label="订单总重量/T" width="120" fixed="right" align="center" />
                </el-table>
            </div>
        </div>
        <div class="foot-btn">
            <el-button @click="onBack" style="width:120px">返回</el-button>
        </div>
    </div>
</template>
<script>
import { getSalesPickup } from '@/api/bus/salesPickup.js'
import { listSalesPickupDetail } from '@/api/bus/salesPickupDetail.js'
export default {
    data() {
        return {
            pickupId: Number(this.$route.query.id) || null,
            infoData: {},
            carList: [
                // {
                //     carInfo: '皖A88888 张三 13800000000',
                //     tableData: [
                //         { productName: '产品1', stockBrand: '品牌1', contractBrand: '品牌1', specification: '规格1', factory: '钢厂1', warehouse: '仓库1', pickUpNum: 10, pickUpWeight: 100, totalWeight: 1000 },
                //         { productName: '产品2', stockBrand: '品牌2', contractBrand: '品牌2', specification: '规格2', factory: '钢厂2', warehouse: '仓库2', pickUpNum: 20, pickUpWeight: 200, totalWeight: 2000 },
                //         { productName: '产品3', stockBrand: '品牌3', contractBrand: '品牌3', specification: '规格3', factory: '钢厂3', warehouse: '仓库3', pickUpNum: 30, pickUpWeight: 300, totalWeight: 3000 },
                //     ]
                // },
                // {
                //     carInfo: '皖A99999 李四 13900000000',
                //     tableData: [
                //         { productName: '产品4', stockBrand: '品牌4', contractBrand: '品牌4', specification: '规格4', factory: '钢厂4', warehouse: '仓库4', pickUpNum: 40, pickUpWeight: 400, totalWeight: 4000 },
                //         { productName: '产品5', stockBrand: '品牌5', contractBrand: '品牌5', specification: '规格5', factory: '钢厂5', warehouse: '仓库5', pickUpNum: 50, pickUpWeight: 500, totalWeight: 5000 },
                //         { productName: '产品6', stockBrand: '品牌6', contractBrand: '品牌6', specification: '规格6', factory: '钢厂6', warehouse: '仓库6', pickUpNum: 60, pickUpWeight: 600, totalWeight: 6000 },
                //     ]
                // },
            ]

        };
    },
    created() {
        this.getMianDetail()
        this.getSubDetail()
    },
    methods: {
        onBack() {

        },
        getMianDetail() {
            getSalesPickup(this.pickupId).then(res => {
                console.log(res, '========提货主详情')
                if (res.code == 200) {
                    this.infoData = res.data
                }
            })
        },
        getSubDetail() {
            listSalesPickupDetail(this.pickupId).then(res => {
                console.log(res, '========提货副详情')
                if (res.code == 200) {
                    // 假设res.data或res.rows是类似dataRes的结构
                    const dataRes = res.data || {};
                    // 转换dataRes为carList格式
                    this.carList = Object.keys(dataRes).map(carNumber => ({
                        carName: carNumber, // 车牌号作为车辆名称
                        carInfo: carNumber, // 初始化时只设置车牌号，用户可编辑
                        tableData: dataRes[carNumber] || []
                    }));
                    // 如果没有数据，保持默认数据
                    if (this.carList.length === 0) {
                        console.log('暂无车辆数据，使用默认数据');
                    }
                }
            }).catch(error => {
                console.error('获取提货副详情失败:', error);
            });
        },
    },
};
</script>
<style scoped>
.foot-btn {
    text-align: right;
}
</style>