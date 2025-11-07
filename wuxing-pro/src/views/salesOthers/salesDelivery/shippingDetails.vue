<!-- 销售发货-发货 -->
<template>
    <div class="container">
        <div class="form-table">
            <h4 class="mb-10">发货明细</h4>
            <el-form :inline="true" :model="searchForm" label-width="150px">
                <el-form-item label="客户名称：">
                    <!-- disabled -->
                    <el-select v-model="searchForm.customerId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in customerOptions" :key="item.id" :label="item.customerName"
                            :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：">
                    <!-- disabled -->
                    <el-select v-model="searchForm.projectId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="销售单号：">
                    <!-- disabled -->
                    <el-select v-model="searchForm.salesOrderId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in salesOrderOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="发货时间：">
                    <el-date-picker v-model="searchForm.deliveryDate" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
                        placeholder="请选择" class="form-input" />
                </el-form-item>
                <el-form-item label="预计到货时间：">
                    <el-date-picker v-model="searchForm.estimatedArrivalDate" type="datetime"
                        value-format="yyyy-MM-dd HH:mm:ss" placeholder="请选择" class="form-input" />
                </el-form-item>
                <el-form-item label="物流公司：">
                    <el-select v-model="searchForm.logisticsCompany" placeholder="请选择" class="form-input">
                        <el-option v-for="item in logisticsOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="收货地址：">
                    <el-input v-model="searchForm.receiverAddress" placeholder="请输入" class="form-input-plus" />
                </el-form-item>
                <el-form-item label="收货单位：">
                    <el-input v-model="searchForm.receiverName" placeholder="请输入" class="form-input-plus" />
                </el-form-item>
                <el-form-item label="收货联系人/电话：">
                    <el-input v-model="searchForm.receiverContact" placeholder="请输入" class="form-input-plus" />
                </el-form-item>
                <el-form-item label="发货要求：">
                    <el-input v-model="searchForm.shippingRequirement" placeholder="请输入" class="form-input-plus" />
                </el-form-item>
                <el-form-item label="结算运费地址：">
                    <el-input v-model="searchForm.settlementFreightAddress" placeholder="请输入" class="form-input-plus" />
                </el-form-item>
            </el-form>
        </div>
        <div class="form-table">
            <h4 class="mb-10">发货明细</h4>
            <el-table :data="shipData" style="width: 100%" show-summary :header-cell-style="{ background: '#f5f7fa' }">
                <el-table-column label="序号" width="60" align="center" type="index" />
                <el-table-column label="品种" align="center" prop="productType" />
                <el-table-column label="库存材质" align="center" prop="inventoryMaterial" />
                <el-table-column label="合同材质" align="center" prop="contractMaterial" />
                <el-table-column label="规格" align="center" prop="specifications" />
                <el-table-column label="米数" align="center" prop="meterage" />
                <el-table-column label="钢厂" align="center" prop="steelMill" />
                <el-table-column label="仓库" align="center" prop="warehouse" />
                <el-table-column label="订单件数" align="center" prop="quantity" />
                <el-table-column label="订单重量" align="center" prop="weight" width="150" />
                <el-table-column label="库存重量" align="center" prop="availableWeight" width="150" />
                <el-table-column label="已发货重量/T" align="center" prop="deliveryedWeight" width="150" />
                <el-table-column label="未发货重量" align="center" prop="unshippedWeight" width="150" />
                <el-table-column label="发货件数" align="center" prop="deliveryedQuantity" width="150">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.deliveryedQuantity" placeholder="请输入" />
                    </template>
                </el-table-column>
                <el-table-column label="发货重量" align="center" prop="deliveryWeight" width="150">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.deliveryWeight" placeholder="请输入" />
                    </template>
                </el-table-column>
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
            <el-form :inline="true" :model="unshippedForm" label-width="150px">
                <el-form-item label="品种：">
                    <el-select v-model="unshippedForm.productType" placeholder="请选择" class="form-input">
                        <el-option v-for="item in varietyOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="材质：">
                    <el-select v-model="unshippedForm.inventoryMaterial" placeholder="请选择" class="form-input">
                        <el-option v-for="item in materialOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="规格：">
                    <el-select v-model="unshippedForm.specification" placeholder="请选择" class="form-input">
                        <el-option v-for="item in guigeOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="钢厂：">
                    <el-select v-model="unshippedForm.steelMillId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in steelMillList" :key="item.id" :label="item.supplierName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="仓库：">
                    <el-select v-model="unshippedForm.warehouseId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in warehouseOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary" @click="getUnshippedList">查询</el-button>
                    <el-button type="primary" @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
            <el-button type="primary" @click="handleAdd">加入发货</el-button>
            <el-table :data="unshipData" style="width: 100%;margin:10px 0 80px;"
                :header-cell-style="{ background: '#f5f7fa' }" @selection-change="handleSelectionChange">
                <el-table-column width="60" align="center" type="selection" />
                <el-table-column label="品种" align="center" prop="productType" />
                <el-table-column label="库存材质" align="center" prop="inventoryMaterial" />
                <el-table-column label="合同材质" align="center" prop="contractMaterial" />
                <el-table-column label="规格" align="center" prop="specifications" />
                <el-table-column label="米数" align="center" prop="length" />
                <el-table-column label="钢厂" align="center" prop="steelMill" />
                <el-table-column label="仓库" align="center" prop="warehouse" />
                <el-table-column label="订单件数" align="center" prop="quantity" />
                <el-table-column label="订单总重量/T" align="center" prop="totalWeight" width="150" />
                <el-table-column label="库存重量" align="center" prop="availableWeight" width="150" />
                <el-table-column label="已发货重量/T" align="center" prop="deliveryedWeight" width="150" />
                <el-table-column label="未发货重量" align="center" prop="unshippedWeight" width="150" />
            </el-table>
            <div class="text-right mt-10">
                <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size.sync="unshippedForm.pageSize" :current-page.sync="unshippedForm.pageNum"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange" />
            </div>
        </div>
        <div class="form-submit">
            <el-button class="mb-10 mr-10 form-btn">返回</el-button>
            <el-button type="primary" class="mb-10" @click="handleSubmit">确认发货</el-button>
        </div>
    </div>
</template>
<script>
import { listSalesDetails, addSalesDelivery } from "@/api/bus/salesDelivery";  // 未发货明细
import { listSteelMillAll, listCustomerAll, listProjectAll } from '@/api/bus/index.js'
import { listBusLogisticsCompany } from '@/api/bus/busLogisticsCompany.js'

export default {
    data() {
        return {
            searchForm: {
                customerId: null,
                projectId: null,
                salesOrderId: null,
                deliveryDate: '',
                estimatedArrivalDate: '',
                logisticsCompany: null,
                receiverAddress: '',
                receiverName: '',
                receiverContact: '',
                shippingRequirement: '',
                settlementFreightAddress: '',
            },
            unshippedForm: {
                productType: null,
                inventoryMaterial: null,
                specifications: null,
                steelMillId: null,
                warehouseId: null,
                deliveryStatus: 0,  // 默认查询未发货
                pageNum: 1,
                pageSize: 10,
            },
            total: 0,
            customerOptions: [],
            projectOptions: [],
            salesOrderOptions: [
                { value: '1', label: '销售单1' },
                { value: '2', label: '销售单2' },
                { value: '3', label: '销售单3' }
            ],
            logisticsOptions: [],
            varietyOptions: [
                // { value: '1', label: '品种1' },
                // { value: '2', label: '品种2' },
                // { value: '3', label: '品种3' }
            ],
            materialOptions: [
                // { value: '1', label: '材质1' },
                // { value: '2', label: '材质2' },
                // { value: '3', label: '材质3' }
            ],
            guigeOptions: [
                // { value: '1', label: '规格1' },
                // { value: '2', label: '规格2' },
                // { value: '3', label: '规格3' }
            ],
            steelMillList: [
                // { value: '1', label: '钢厂1' },
                // { value: '2', label: '钢厂2' },
                // { value: '3', label: '钢厂3' }
            ],
            warehouseOptions: [
                // { value: '1', label: '仓库1' },
                // { value: '2', label: '仓库2' },
                // { value: '3', label: '仓库3' }
            ],
            shipData: [
                {
                    productType: '品种1',
                    inventoryMaterial: '材质1',
                    contractMaterial: '材质1',
                    specifications: '规格1',
                    meterage: '米数1',
                    steelMill: '钢厂1',
                    warehouse: '仓库1',
                    quantity: '件数1',
                    weight: '重量1',
                    availableWeight: '可用重量1',
                    deliveryedWeight: '已发货重量1',
                    unshippedWeight: '未发货重量1',
                    deliveryedQuantity: 10,
                    deliveryWeight: 100,
                    totalWeight: 100,
                    settlementPrice: 100,
                    settlementTotalPrice: 1000,
                },
            ],
            unshipData: [
                {
                    productType: '品种1',
                    inventoryMaterial: '材质1',
                    contractMaterial: '材质1',
                    specifications: '规格1',
                    meterage: '米数1',
                    steelMill: '钢厂1',
                    warehouse: '仓库1',
                    quantity: '件数1',
                    weight: '重量1',
                    availableWeight: '可用重量1',
                    deliveryedWeight: '已发货重量1',
                    unshippedWeight: '未发货重量1',
                },
                {
                    productType: '品种1',
                    inventoryMaterial: '材质1',
                    contractMaterial: '材质1',
                    specifications: '规格1',
                    meterage: '米数1',
                    steelMill: '钢厂1',
                    warehouse: '仓库1',
                    quantity: '件数1',
                    weight: '重量1',
                    availableWeight: '可用重量1',
                    deliveryedWeight: '已发货重量1',
                    unshippedWeight: '未发货重量1',
                },
                {
                    productType: '品种1',
                    inventoryMaterial: '材质1',
                    contractMaterial: '材质1',
                    specifications: '规格1',
                    meterage: '米数1',
                    steelMill: '钢厂1',
                    warehouse: '仓库1',
                    quantity: '件数1',
                    weight: '重量1',
                    availableWeight: '可用重量1',
                    deliveryedWeight: '已发货重量1',
                    unshippedWeight: '未发货重量1',
                },
                {
                    productType: '品种1',
                    inventoryMaterial: '材质1',
                    contractMaterial: '材质1',
                    specifications: '规格1',
                    meterage: '米数1',
                    steelMill: '钢厂1',
                    warehouse: '仓库1',
                    quantity: '件数1',
                    weight: '重量1',
                    availableWeight: '可用重量1',
                    deliveryedWeight: '已发货重量1',
                    unshippedWeight: '未发货重量1',
                },
            ],
            selectingList: [],
        }
    },
    created() {
        this.getMill()
        this.getCustomerList()
        this.getProject()
        this.getLogistics()
    },
    methods: {
        getMill() {
            listSteelMillAll().then(res => {
                console.log(res, '======res钢厂')
                if (res.code == 200) {
                    this.steelMillList = res.rows.items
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
        getProject() {
            listProjectAll().then(res => {
                console.log(res, '========项目名称')
                if (res.code == 200) {
                    this.projectOptions = res.rows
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
        handleDelete() {
            this.$confirm('确定删除该条数据吗?', '删除', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {

                this.$message({
                    type: 'success',
                    message: '删除成功!'
                });
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消删除'
                });
            });
        },
        // 未发货明细查询
        getUnshippedList() {
            let params = {
                productType: this.unshippedForm.productType,
                inventoryMaterial: this.unshippedForm.inventoryMaterial,
                specifications: this.unshippedForm.specifications,
                steelMillId: this.unshippedForm.steelMillId,
                warehouseId: this.unshippedForm.warehouseId,
                deliveryStatus: Number(this.unshippedForm.deliveryStatus),
                pageNum: this.unshippedForm.pageNum,
                pageSize: this.unshippedForm.pageSize,
            }
            listSalesDetails(params).then(res => {
                console.log(res, '========未发货明细')
                if (res.code == 200) {
                    this.unshipData = res.rows.items
                    this.total = res.rows.total
                }
            })
        },
        handleReset() {
            this.unshippedForm = {
                productType: null,
                inventoryMaterial: null,
                specifications: null,
                steelMillId: null,
                warehouseId: null,
                deliveryStatus: 0,  // 默认查询未发货
                pageNum: 1,
                pageSize: 10,
            }
            this.getUnshippedList()
        },
        handleSelectionChange(val) {
            this.selectingList = val
        },
        // 加入发货
        handleAdd() {
            if (!this.selectingList.length) {
                this.$message({
                    type: 'warning',
                    message: '请选择未发货明细数据！'
                })
                return
            }
            console.log(this.selectingList, '======选中的未发货明细')
            // 遍历选中的未发货明细
            // this.selectingList.forEach(item => {
            //     // 判断 shipData 中是否已存在该条数据（可根据唯一字段判断，这里假设用 productType+inventoryMaterial+specifications+steelMill+warehouse 组合判断）
            //     const exists = this.shipData.some(row =>
            //         row.productType === item.productType &&
            //         row.inventoryMaterial === item.inventoryMaterial &&
            //         row.specifications === item.specifications &&
            //         row.steelMill === item.steelMill &&
            //         row.warehouse === item.warehouse
            //     );
            //     if (exists) {
            //         this.$message({
            //             type: 'error',
            //             message: '该条数据已存在！'
            //         })
            //         return
            //     }
            //     // 深拷贝，避免引用问题
            //     const newRow = JSON.parse(JSON.stringify(item));
            //     // 可初始化发货件数、发货重量等字段
            //     newRow.deliveryedQuantity = 0;
            //     newRow.deliveryWeight = 0;
            //     newRow.settlementPrice = 0;
            //     newRow.settlementTotalPrice = 0;
            //     this.shipData.push(newRow);
            // });
            this.shipData.push(this.selectingList[0]);
        },
        // 确认发货
        handleSubmit() {
            let params = {
                customerId: this.searchForm.customerId,
                projectId: this.searchForm.projectId,
                salesOrderId: this.searchForm.salesOrderId,
                deliveryDate: this.searchForm.deliveryDate,
                estimatedArrivalDate: this.searchForm.estimatedArrivalDate,
                logisticsCompany: this.searchForm.logisticsCompany,
                receiverAddress: this.searchForm.receiverAddress,
                receiverName: this.searchForm.receiverName,
                receiverContact: this.searchForm.receiverContact,
                shippingRequirement: this.searchForm.shippingRequirement,
                settlementFreightAddress: this.searchForm.settlementFreightAddress,
                details: this.shipData,
            }
            addSalesDelivery(params).then(res => {
                console.log(res, '======确认发货')
                if (res.code == 200) {
                    this.$message({
                        type: 'success',
                        message: '发货成功！'
                    })
                    this.$router.push('/salesOthers/salesDelivery')
                }
            })
        },
        handleSizeChange(val) {
            this.unshippedForm.pageSize = val
            this.getUnshippedList()
        },
        handleCurrentChange(val) {
            this.unshippedForm.pageNum = val
            this.getUnshippedList()
        },
    }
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