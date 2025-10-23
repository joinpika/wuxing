<!-- 销售发货-发货 -->
<template>
    <div class="container">
        <div class="form-head">
            <el-form :inline="true" :model="searchForm" label-width="150px">
                <el-form-item label="客户名称：">
                    <el-select v-model="searchForm.customerName" disabled placeholder="请选择" class="form-input">
                        <el-option v-for="item in customerOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：">
                    <el-select v-model="searchForm.projectName" disabled placeholder="请选择" class="form-input">
                        <el-option v-for="item in projectOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="销售单号：">
                    <el-select v-model="searchForm.salesOrderNo" disabled placeholder="请选择" class="form-input">
                        <el-option v-for="item in salesOrderOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="发货时间：">
                    <el-date-picker v-model="searchForm.shippingDate" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
                        placeholder="请选择" class="form-input" />
                </el-form-item>
                <el-form-item label="预计到货时间：">
                    <el-date-picker v-model="searchForm.shippingReachDate" type="date" value-format="yyyy-MM-dd"
                        placeholder="请选择" class="form-input" />
                </el-form-item>
                <el-form-item label="收货地址：">
                    <el-input v-model="searchForm.shippingAddress" placeholder="请输入" class="form-input-plus" />
                </el-form-item>
                <el-form-item label="收货单位：">
                    <el-input v-model="searchForm.shippingUnit" placeholder="请输入" class="form-input-plus" />
                </el-form-item>
                <el-form-item label="收货联系人/电话：">
                    <el-input v-model="searchForm.shippingContact" placeholder="请输入" class="form-input-plus" />
                </el-form-item>
                <el-form-item label="发货要求：">
                    <el-input v-model="searchForm.shippingRequirements" placeholder="请输入" class="form-input-plus" />
                </el-form-item>
                <el-form-item label="物流公司：">
                    <el-select v-model="searchForm.ownCompany" placeholder="请选择" class="form-input">
                        <el-option v-for="item in companyOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="结算运费地址：">
                    <el-input v-model="searchForm.settlementAddress" placeholder="请输入" class="form-input-plus" />
                </el-form-item>
            </el-form>
        </div>
        <div class="form-table">
            <h4 class="mb-10">发货明细</h4>
            <el-table :data="shipData" style="width: 100%" header-cell-style="background-color:#f5f7fa">
                <el-table-column label="序号" width="60" align="center" type="index"></el-table-column>
                <el-table-column label="库存材质" align="center" prop="kucz" />
                <el-table-column label="合同材质" align="center" prop="hetz" />
                <el-table-column label="规格" align="center" prop="guige" />
                <el-table-column label="米数" align="center" prop="mishu" />
                <el-table-column label="钢厂" align="center" prop="steelFactory" />
                <el-table-column label="仓库" align="center" prop="warehouse" />
                <el-table-column label="订单件数" align="center" prop="orderQuantity" />
                <el-table-column label="订单重量" align="center" prop="orderWeight" width="150" />
                <el-table-column label="库存可用重量" align="center" prop="availableWeight" width="150" />
                <el-table-column label="订单总重量/T" align="center" prop="totalWeight" width="150" />
                <el-table-column label="结算运费单价" align="center" prop="settlementPrice" width="150" />
                <el-table-column label="结算运费总价" align="center" prop="settlementTotalPrice" width="150" />
                <el-table-column label="操作" align="center" fixed="right">
                    <template slot-scope="scope">
                        <el-button type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>
        <div class="form-table">
            <h4 class="mb-10">未发货明细</h4>
            <el-form :inline="true" :model="searchForm" label-width="150px">
                <el-form-item label="品种：">
                    <el-select v-model="searchForm.variety" placeholder="请选择" class="form-input">
                        <el-option v-for="item in varietyOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="材质：">
                    <el-select v-model="searchForm.material" placeholder="请选择" class="form-input">
                        <el-option v-for="item in materialOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="规格：">
                    <el-select v-model="searchForm.guige" placeholder="请选择" class="form-input">
                        <el-option v-for="item in guigeOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="钢厂：">
                    <el-select v-model="searchForm.steelFactory" placeholder="请选择" class="form-input">
                        <el-option v-for="item in steelFactoryOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="仓库：">
                    <el-select v-model="searchForm.warehouse" placeholder="请选择" class="form-input">
                        <el-option v-for="item in warehouseOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary">查询</el-button>
                    <el-button type="primary">重置</el-button>
                </el-form-item>
            </el-form>
            <el-button type="primary">加入发货</el-button>
            <el-table :data="unshipData" style="width: 100%;margin:10px 0 80px;"
                header-cell-style="background-color:#f5f7fa">
                <el-table-column label="序号" width="60" align="center" type="index"></el-table-column>
                <el-table-column label="库存材质" align="center" prop="kucz" />
                <el-table-column label="合同材质" align="center" prop="hetz" />
                <el-table-column label="规格" align="center" prop="guige" />
                <el-table-column label="米数" align="center" prop="mishu" />
                <el-table-column label="钢厂" align="center" prop="steelFactory" />
                <el-table-column label="仓库" align="center" prop="warehouse" />
                <el-table-column label="订单件数" align="center" prop="orderQuantity" />
                <el-table-column label="订单总重量/T" align="center" prop="orderWeight" width="150" />
                <el-table-column label="库存重量" align="center" prop="availableWeight" width="150" />
                <el-table-column label="已发货重量/T" align="center" prop="availableWeight" width="150" />
                <el-table-column label="未发货重量" align="center" prop="availableWeight" width="150" />
            </el-table>
        </div>
        <div class="form-submit">
            <el-button type="info" class="mb-10 mr-10">返回</el-button>
            <el-button type="primary" class="mb-10">确认发货</el-button>
        </div>
    </div>
</template>
<script>
export default {
    data() {
        return {
            searchForm: {
                customerName: '',
                projectName: '',
                salesOrderNo: '',
                shippingDate: '',
                shippingReachDate: '',
                shippingAddress: '',
                ownCompany: '',
                settlementAddress: '',
                variety: '',
                material: '',
                guige: '',
                steelFactory: '',
                warehouse: '',
            },
            customerOptions: [
                { value: '1', label: '客户1' },
                { value: '2', label: '客户2' },
                { value: '3', label: '客户3' }
            ],
            projectOptions: [
                { value: '1', label: '项目1' },
                { value: '2', label: '项目2' },
                { value: '3', label: '项目3' }
            ],
            salesOrderOptions: [
                { value: '1', label: '销售单1' },
                { value: '2', label: '销售单2' },
                { value: '3', label: '销售单3' }
            ],
            companyOptions: [
                { value: '1', label: '物流公司1' },
                { value: '2', label: '物流公司2' },
                { value: '3', label: '物流公司3' }
            ],
            varietyOptions: [
                { value: '1', label: '品种1' },
                { value: '2', label: '品种2' },
                { value: '3', label: '品种3' }
            ],
            materialOptions: [
                { value: '1', label: '材质1' },
                { value: '2', label: '材质2' },
                { value: '3', label: '材质3' }
            ],
            guigeOptions: [
                { value: '1', label: '规格1' },
                { value: '2', label: '规格2' },
                { value: '3', label: '规格3' }
            ],
            steelFactoryOptions: [
                { value: '1', label: '钢厂1' },
                { value: '2', label: '钢厂2' },
                { value: '3', label: '钢厂3' }
            ],
            warehouseOptions: [
                { value: '1', label: '仓库1' },
                { value: '2', label: '仓库2' },
                { value: '3', label: '仓库3' }
            ],
            shipData: [
                {
                    kucz: '材质1',
                    hetz: '材质1',
                    guige: '规格1',
                    mishu: '米数1',
                    steelFactory: '钢厂1',
                    warehouse: '仓库1',
                    orderQuantity: '件数1',
                    orderWeight: '重量1',
                    availableWeight: '可用重量1',
                    totalWeight: '总重量1',
                    settlementPrice: '单价1',
                    settlementTotalPrice: '总价1',
                },
                {
                    kucz: '材质1',
                    hetz: '材质1',
                    guige: '规格1',
                    mishu: '米数1',
                    steelFactory: '钢厂1',
                    warehouse: '仓库1',
                    orderQuantity: '件数1',
                    orderWeight: '重量1',
                    availableWeight: '可用重量1',
                    totalWeight: '总重量1',
                    settlementPrice: '单价1',
                    settlementTotalPrice: '总价1',
                },
                {
                    kucz: '材质1',
                    hetz: '材质1',
                    guige: '规格1',
                    mishu: '米数1',
                    steelFactory: '钢厂1',
                    warehouse: '仓库1',
                    orderQuantity: '件数1',
                    orderWeight: '重量1',
                    availableWeight: '可用重量1',
                    totalWeight: '总重量1',
                    settlementPrice: '单价1',
                    settlementTotalPrice: '总价1',
                },
            ],
            unshipData: [
                {
                    kucz: '材质1',
                    hetz: '材质1',
                    guige: '规格1',
                    mishu: '米数1',
                    steelFactory: '钢厂1',
                    warehouse: '仓库1',
                    orderQuantity: '件数1',
                    orderWeight: '重量1',
                    availableWeight: '可用重量1',
                    totalWeight: '总重量1',
                    settlementPrice: '单价1',
                    settlementTotalPrice: '总价1',
                },
                {
                    kucz: '材质1',
                    hetz: '材质1',
                    guige: '规格1',
                    mishu: '米数1',
                    steelFactory: '钢厂1',
                    warehouse: '仓库1',
                    orderQuantity: '件数1',
                    orderWeight: '重量1',
                    availableWeight: '可用重量1',
                    totalWeight: '总重量1',
                    settlementPrice: '单价1',
                    settlementTotalPrice: '总价1',
                },
            ]
        }
    },
}
</script>
<style scoped>
.form-input-plus {
    width: 300px;
}

.form-submit {
    padding: 10px;
    background-color: #fff;
    text-align: center;
    position: fixed;
    bottom: 0;
    left: 5%;
    width: 100%;
    line-height: 50px;
    border-top: 1px solid #e4e7ed;
    z-index: 1000;
}
</style>