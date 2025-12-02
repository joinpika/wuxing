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
                    <el-select v-model="searchForm.projectId" placeholder="请输入查询" class="form-input" clearable
                        filterable :remote="true" :remote-method="remoteMethod" :loading="loading"
                        @change="getProject($event)">
                        <el-option v-for="item in projectOptions" :key="item.id" :label="item.projectName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="销售单号：">
                    <!-- disabled -->
                    <el-select v-model="searchForm.salesOrderNo"
                        :disabled="!searchForm.customerId || !searchForm.projectId" placeholder="请选择" class="form-input"
                        @change="changeOrder($event)">
                        <el-option v-for="item in salesOrderOptions" :key="item.id" :label="item.orderSerialNo"
                            :value="item.id" />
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
                        <el-option v-for="item in logisticsOptions" :key="item.id" :label="item.companyName"
                            :value="item.id" />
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
                <el-table-column label="库存可用重量" align="center" prop="availableWeight" width="150" />
                <el-table-column label="已发货重量/T" align="center" prop="deliveryedWeight" width="150" />
                <el-table-column label="未发货重量" align="center" prop="unDeliveredWeight" width="150" />
                <el-table-column label="发货件数" align="center" prop="deliveryQuantity" width="150">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.deliveryQuantity" placeholder="请输入" />
                    </template>
                </el-table-column>
                <el-table-column label="发货重量" align="center" prop="deliveryWeight" width="150">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.deliveryWeight" placeholder="请输入"
                            @change="onChangeWeight($event, scope.row)" />
                    </template>
                </el-table-column>
                <el-table-column label="订单总重量/T" align="center" prop="totalWeight" width="150" />
                <el-table-column label="结算运费单价" align="center" prop="freightUnitPrice" width="150" />
                <el-table-column label="结算运费总价" align="center" prop="freightTotal" width="150" />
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
                        <el-option v-for="item in productTypeList" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="材质：">
                    <el-select v-model="unshippedForm.inventoryMaterial" placeholder="请选择" class="form-input">
                        <el-option v-for="item in materialList" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="规格：">
                    <el-select v-model="unshippedForm.specification" placeholder="请选择" class="form-input">
                        <el-option v-for="item in guigeList" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="钢厂：">
                    <el-select v-model="unshippedForm.steelMillId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in steelMillOptions" :key="item.id" :label="item.supplierName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="仓库：">
                    <el-select v-model="unshippedForm.warehouseId" placeholder="请选择" class="form-input">
                        <el-option v-for="item in warehouseIdList" :key="item.id" :label="item.warehouseName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary" icon="el-icon-search" @click="getUnshippedList">查询</el-button>
                    <el-button type="primary" icon="el-icon-refresh" @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
            <el-button type="primary" icon="el-icon-plus" @click="handleAdd">加入发货</el-button>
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
                <el-table-column label="订单总重量/T" align="center" prop="weight" width="150" />
                <el-table-column label="库存重量" align="center" prop="availableWeight" width="150" />
                <el-table-column label="冻结重量" align="center" prop="lockWeight" width="150" />
                <el-table-column label="冻结件数" align="center" prop="lockQuantity" width="150" />
                <el-table-column label="未发货件数" align="center" prop="unDeliveredQuantity" width="150" />
                <el-table-column label="已发货重量/T" align="center" prop="deliveryedWeight" width="150" />
                <el-table-column label="未发货重量" align="center" prop="unDeliveredWeight" width="150" />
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
import { listSalesDetails, addSalesDelivery, listUnDeliveredSalesOrder, settleUnitPrice } from "@/api/bus/salesDelivery";  // 未发货明细
import { listSteelMillAll, listCustomerAll, listOrderNoAll } from '@/api/bus/index.js'
import { listBusLogisticsCompany } from '@/api/bus/busLogisticsCompany.js'
import { listProjectLibrary } from '@/api/bus/projectLibrary.js'
import { listProductType, listProductSpec, listProductMaterial } from '@/api/bus/product.js'
import { listWarehouse } from '@/api/bus/warehouse.js'
export default {
    data() {
        return {
            searchForm: {
                customerId: null,
                projectId: null,
                salesOrderNo: null,
                deliveryDate: '',
                estimatedArrivalDate: '',
                logisticsCompany: null,
                receiverAddress: '',
                receiverName: '',
                receiverContact: '',
                shippingRequirement: '',
                settlementFreightAddress: '',
            },
            loading: false,
            unshippedForm: {
                productType: null,
                inventoryMaterial: null,
                specifications: null,
                steelMillId: null,
                warehouseId: null,
                salesOrderId: null,
                pageNum: 1,
                pageSize: 10,
            },
            total: 0,
            customerOptions: [],
            projectOptions: [],
            salesOrderOptions: [],
            logisticsOptions: [],
            productTypeList: [],
            materialList: [],
            guigeList: [],
            steelMillOptions: [],
            warehouseIdList: [],
            shipData: [],
            unshipData: [],
            selectingList: [],
        }
    },
    created() {
        this.getMill()
        this.getCustomerList()
        this.getLogistics()
        // this.getSalenum()
        this.getlistProductType()
        this.getlistProductMaterial()
        this.getlistProductSpec()
        this.getWarehouse()
    },
    methods: {
        getMill() {
            listSteelMillAll().then(res => {
                console.log(res, '======res钢厂')
                if (res.code == 200) {
                    this.steelMillOptions = res.rows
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
        getProject($event) {
            console.log($event, '======$event', this.searchForm.customerId)
            this.getSalenum()
        },
        getSalenum() {
            let params = {
                projectId: this.searchForm.projectId,
                customerId: this.searchForm.customerId,
            }
            listOrderNoAll(params).then(res => {
                console.log(res, '======res销售单号')
                if (res.code == 200) {
                    this.salesOrderOptions = res.data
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
        getLogistics() {
            listBusLogisticsCompany().then(res => {
                console.log(res, '======res物流公司')
                if (res.code == 200) {
                    this.logisticsOptions = res.rows
                }
            })
        },
        handleDelete(row) {
            this.$confirm('确定删除该条数据吗?', '删除', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                // 从 shipData 中移除该行
                const index = this.shipData.indexOf(row);
                if (index !== -1) {
                    this.shipData.splice(index, 1);
                }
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

        // 先选择销售单号再查询未发货明细
        changeOrder($event) {
            console.log($event, '======$event')
            this.getUnshippedList()
        },
        // 未发货明细查询
        getUnshippedList() {
            if (!this.searchForm.salesOrderNo) {
                this.$message.error('请选择销售单号！')
                return
            }
            let params = {
                productType: this.unshippedForm.productType,
                inventoryMaterial: this.unshippedForm.inventoryMaterial,
                specifications: this.unshippedForm.specifications,
                steelMillId: this.unshippedForm.steelMillId,
                warehouseId: this.unshippedForm.warehouseId,
                pageNum: this.unshippedForm.pageNum,
                pageSize: this.unshippedForm.pageSize,
                salesOrderId: this.searchForm.salesOrderNo, // 假设这是订单ID
            }
            listUnDeliveredSalesOrder(params).then(res => {
                console.log(res, '========未发货明细')
                if (res.code == 200) {
                    this.unshipData = res.rows
                    this.total = res.total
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
                salesOrderId: null, // 假设这是订单ID
                pageNum: 1,
                pageSize: 10,
            }
            this.getUnshippedList()
        },
        handleSelectionChange(val) {
            this.selectingList = val
        },
        // 加入发货
        async handleAdd() {
            if (!this.selectingList.length) {
                this.$message({
                    type: 'warning',
                    message: '请选择未发货明细数据！'
                })
                return
            }
            console.log(this.selectingList, '======选中的未发货明细')
            if (!this.searchForm.logisticsCompany) {
                this.$message({
                    type: 'warning',
                    message: '请选择物流公司！'
                })
                return
            }
            if (!this.unshippedForm.steelMillId) {
                this.$message({
                    type: 'warning',
                    message: '请选择钢厂！'
                })
                return
            }
            if (!this.unshippedForm.warehouseId) {
                this.$message({
                    type: 'warning',
                    message: '请选择仓库！'
                })
                return
            }
            if (!this.searchForm.settlementFreightAddress) {
                this.$message({
                    type: 'warning',
                    message: '请输入结算运费地址！'
                })
                return
            }

            // 计算结算明细单价并赋值
            let params = {
                logisticsCompanyId: this.searchForm.logisticsCompany,   // 物流公司id
                steelMillId: this.selectingList[0].steelMillId,   // 钢厂id
                warehouseId: this.selectingList[0].warehouseId,   // 仓库id
                destinationFullAddress: this.searchForm.settlementFreightAddress,  // 结算地址
            }
            await settleUnitPrice(params).then(res => {
                console.log(res, '======结算运费单价')
                if (res.code == 200) {
                    this.selectingList[0].freightUnitPrice = res.data
                }
            })
            // console.log(this.selectingList[0].freightUnitPrice, '======运费单价', this.selectingList[0].deliveryWeight, '======发货重量')
            // this.selectingList[0].freightTotal = Number(this.selectingList[0].freightUnitPrice) * Number(this.selectingList[0].deliveryedWeight)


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
            //     newRow.orderDeliveryQuantity = 0;
            //     newRow.orderDeliveryWeight = 0;
            //     newRow.freightUnitPrice = 0;
            //     newRow.freightTotal = 0;
            //     this.shipData.push(newRow);
            // });

            this.shipData.push(this.selectingList[0]);
            console.log(this.shipData, '======加入发货', this.unshipData)
            // this.selectingList = []
        },
        // 编辑发货重量
        onChangeWeight($event, row) {
            console.log($event, '======编辑发货重量', row)
            // 实时计算结算运费总价 = 结算运费单价 * 发货重量
            const unitPrice = Number(row.freightUnitPrice || 0);
            const weight = Number($event || 0);
            // 使用Vue的$set确保响应式更新
            this.$set(row, 'freightTotal', unitPrice * weight);
        },

        // 确认发货
        handleSubmit() {
            console.log(this.shipData, '======发货明细', this.unshipData)

            // 计算订单总重量和订单件数的总和
            const totalWeight = this.shipData.reduce((sum, item) => {
                return sum + Number(item.weight || 0);
            }, 0);

            const totalQuantity = this.shipData.reduce((sum, item) => {
                return sum + Number(item.quantity || 0);
            }, 0);

            let params = {
                delivery: {
                    salesOrderId: this.searchForm.salesOrderNo,  // 销售单号id
                    salesOrderNo: this.searchForm.salesOrderNo,
                    deptId: this.salesOrderOptions.find(item => item.id == this.searchForm.salesOrderNo).deptId,   // 销售单号携带的本方公司id,
                    customerId: this.searchForm.customerId,
                    projectId: this.searchForm.projectId,
                    deliveryDate: this.searchForm.deliveryDate,
                    estimatedArrivalDate: this.searchForm.estimatedArrivalDate,
                    receiverName: this.searchForm.receiverName,
                    receiverContact: this.searchForm.receiverContact,
                    receiverAddress: this.searchForm.receiverAddress,
                    shippingRequirement: this.searchForm.shippingRequirement,
                    logisticsCompany: this.searchForm.logisticsCompany,
                    settlementFreightAddress: this.searchForm.settlementFreightAddress,
                    totalWeight: totalWeight,   // 计算的总重量
                    totalQuantity: totalQuantity,  // 计算的总件数
                },
                details: [],
            }
            this.shipData.map(item => {
                params.details.push({
                    // id:1,
                    // deliveryId: 1,
                    // 编辑时用到
                    salesOrderId: this.searchForm.salesOrderNo,
                    salesUnitPrice: item.salesUnitPrice,
                    salesOrderItemId: item.id,
                    productId: item.productId,
                    contractMaterial: item.contractMaterial,
                    steelMillId: item.steelMillId,
                    warehouseId: item.warehouseId,
                    warehouseDeptId: item.warehouseDeptId,
                    warehouse: item.warehouse,
                    orderQuantity: item.quantity,
                    orderWeight: item.weight,
                    deliveryQuantity: item.deliveryQuantity,
                    deliveryWeight: item.deliveryWeight,
                    freightUnitPrice: item.freightUnitPrice,
                    freightTotal: item.freightTotal,
                    deliveryQuantity: item.deliveryQuantity,
                })
            })
            console.log(params, '======确认发货参数')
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

.my-popper .el-select-dropdown {
    width: 400px !important;
}

/* 直接针对下拉框容器设置宽度 */
.el-select-popper.my-popper-project {
    width: 300px !important;
}

/* 确保下拉菜单内容也适应宽度 */
.el-select-popper.my-popper-project .el-select-dropdown__wrap {
    width: 300px !important;
}

/* 确保选项也适应宽度 */
.el-select-popper.my-popper-project .el-select-dropdown__item {
    width: 100% !important;
    box-sizing: border-box;
}
</style>