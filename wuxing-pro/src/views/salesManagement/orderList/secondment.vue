<template>
    <div class="container">
        <!-- 需借调订单板块 -->
        <div class="form-con mb-20">
            <div class="section-title mb-20">
                <span class="title-text">需借调订单</span>
            </div>

            <!-- 详情信息 -->
            <div class="info-section mb-20">
                <el-row :gutter="20" class="info-row">
                    <el-col :span="5">
                        <span class="info-label">客户名称：</span>
                        <span class="info-value">{{detailData.customerName}}</span>
                    </el-col>
                    <el-col :span="5">
                        <span class="info-label">销售单号：</span>
                        <span class="info-value">{{detailData.orderSerialNo}}</span>
                    </el-col>
                    <el-col :span="4">
                        <span class="info-label">开单人：</span>
                        <span class="info-value">{{ detailData.orderCreatorName }}</span>
                    </el-col>
                    <el-col :span="5">
                        <span class="info-label">开单时间：</span>
                        <span class="info-value">{{ detailData.orderDate }}</span>
                    
                    </el-col>
                    <el-col :span="5">
                        <span class="info-label">单号：</span>
                        <span class="info-value">{{ detailData.orderNum || '无' }}</span>
                    </el-col>
                </el-row>
                <el-row :gutter="20" class="info-row">
                    <el-col :span="5">
                        <span class="info-label">本方公司：</span>
                        <span class="info-value">{{ detailData.deptName }}</span>
                    </el-col>
                    <el-col :span="5">
                        <span class="info-label">项目名称：</span>
                        <span class="info-value">{{ detailData.projectName }}</span>
                    </el-col>
                    <el-col :span="4">
                        <span class="info-label">业务员：</span>
                        <span class="info-value">{{ detailData.empName || '无'}}</span>
                    </el-col>
                    <el-col :span="5">
                        <span class="info-label">担保人：</span>
                        <span class="info-value mr-20">{{ detailData.guarantorName || '无'}}</span>
                    </el-col>
                    <el-col :span="5">
                        <span class="info-label">是否需要开票：</span>
                        <span class="info-value">{{ detailData.needInvoice }}</span>
                    </el-col>
                </el-row>
            </div>

            <!-- 需借调订单表格 -->
            <el-table :data="needBorrowData" border style="width: 100%"
                :header-cell-style="{ textAlign: 'center', background: '#f8f8f9', color: '#606266' }"
                :cell-style="{ textAlign: 'center' }">
                <el-table-column prop="inventoryMaterial" label="库存材质" />
               <el-table-column prop="contractMaterial" label="合同材质" />
                <el-table-column prop="specification" label="规格" />
                <el-table-column prop="length" label="米数" />
                <el-table-column prop="steelMill" label="钢厂" />
                <el-table-column prop="excessQuantity" label="需借调件数" />
                <el-table-column prop="excessWeight" label="需借调重量" />
                <el-table-column label="已借调件数">
                    <template slot-scope="scope">
                        {{ getGroupTotal(scope.$index, 'borrowCount') }}
                    </template>
                </el-table-column>
                <el-table-column label="已借调重量">
                    <template slot-scope="scope">
                        {{ getGroupTotal(scope.$index, 'borrowWeight') }}
                    </template>
                </el-table-column>
            </el-table>
        </div>

        <!-- 可借调订单板块 -->
        <div class="form-con">
            <div class="section-title mb-20">
                <span class="title-text">可借调订单</span>
            </div>

            <!-- 可借调订单分组表格 -->
            <div v-for="(group, gIndex) in groupedAvailableData" :key="gIndex" class="group-container mb-20">
                <div class="group-index mb-10">{{ gIndex + 1 }}、</div>
                <el-table :data="group.items" border style="width: 100%"
                    :header-cell-style="{ textAlign: 'center', background: '#f8f8f9', color: '#5b79a6', fontWeight: 'bold' }"
                    :cell-style="{ textAlign: 'center' }">
                    <el-table-column prop="customerName" label="客户名称" min-width="120" />
                    <el-table-column prop="deptName" label="本方公司" min-width="120" />
                    <el-table-column prop="shippingAddress" label="收货地址" min-width="150" />
                    <el-table-column prop="orderCreatorName" label="开单人" min-width="100" />
                    <el-table-column prop="displayMaterial" label="材质" min-width="100" />
                    <el-table-column prop="specification" label="规格" min-width="80" />
                    <el-table-column prop="length" label="米数" min-width="80" />
                    <el-table-column prop="steelMill" label="钢厂" min-width="100" />
                    <el-table-column prop="couldBorrowQuantity" label="可借调件数" min-width="100" />
                    <el-table-column prop="couldBorrowWeight" label="可借调重量" min-width="100" />
                    <el-table-column prop="pieceWeight" label="件重" min-width="80" />
                    <el-table-column label="借调件数" min-width="120">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.borrowCount" placeholder="请输入" size="small" @input="handleCountInput(scope.row)" />
                        </template>
                    </el-table-column>
                    <el-table-column label="借调重量" min-width="120">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.borrowWeight" placeholder="请输入" size="small" />
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <el-empty v-if="groupedAvailableData.length === 0" description="暂无可借调数据" />
        </div>

        <div class="action-buttons form-submit">
            <el-button @click="onCancel">取消</el-button>
            <el-button type="primary" @click="onSubmit">确认借调</el-button>
        </div>
    </div>
</template>

<script>
import { getSalesOrder,queryNeedBorrowOrder,borrowSalesOrder } from '@/api/bus/salesOrder.js'
import { queryBorrowableSalesOrderItem } from '@/api/bus/salesOrderItem.js'
export default {
    data() {
        return {
            detailData: {},
            id:null,
            borrowItems:this.$route.query.borrowItems,
            // 需借调订单数据
            needBorrowData: [],
            // 可借调订单原始数据
            availDataRaw: [],
            // 可借调订单分组数据
            groupedAvailableData: []
        }
    },
     created() {
        this.id = this.$route.params.id || this.$route.query.id
        console.log(this.id,'======id')
        console.log(this.borrowItems,'======borrowItems')
        this.getOrderDetail(this.id)
        this.getNeedData()  // 需借调
        this.getRequiredData() // 可借调
    },
    methods: {
        async getOrderDetail(id) {
            const res = await getSalesOrder(id)
            console.log(res,'=====resssss详情数据')
            if(res.code ==200){
              this.detailData = res.data
            }
        },
        // 需借调
        async getNeedData(){
           let params = this.borrowItems ? String(this.borrowItems).split(',').map(Number) : []
           const res = await queryNeedBorrowOrder(params)
           console.log(res,'========需借调数据res')
           if(res.code == 200){
             this.needBorrowData = res.data
             this.calculateGroupedData()
           }
        },
        // 可借调
        async getRequiredData() {
            let params = this.borrowItems ? String(this.borrowItems).split(',').map(Number) : []
            const res = await queryBorrowableSalesOrderItem(params)
            console.log(res,'========可借调数据res')
            if (res.code == 200) {
                this.availDataRaw = res.data || []
                this.calculateGroupedData()
            }
        },
        // 分组计算逻辑
        calculateGroupedData() {
            if (!this.needBorrowData.length || !this.availDataRaw.length) {
                this.groupedAvailableData = []
                return
            }

            this.groupedAvailableData = this.needBorrowData.map(needItem => {
                const matchingItems = []
                this.availDataRaw.forEach(availOrder => {
                    const orderInfo = availOrder.order || {}
                    const childItems = availOrder.items || []

                    childItems.forEach(item => {
                        // 按照规格和米数进行匹配
                        if (String(item.specification) === String(needItem.specification) &&
                            String(item.length) === String(needItem.length)) {
                            matchingItems.push({
                                ...item,
                                customerName: orderInfo.customerName || '-',
                                deptName: orderInfo.deptName || '-',
                                shippingAddress: orderInfo.shippingAddress || '-',
                                orderCreatorName: orderInfo.orderCreatorName || orderInfo.empName || '-',
                                displayMaterial: item.inventoryMaterial || item.contractMaterial || '-',
                                borrowCount: '',
                                borrowWeight: ''
                            })
                        }
                    })
                })
                return {
                    needItem,
                    items: matchingItems
                }
            })
        },
        // 获取分组的借调合计
        getGroupTotal(index, field) {
            if (!this.groupedAvailableData || !this.groupedAvailableData[index]) return 0
            const group = this.groupedAvailableData[index]
            let total = 0
            group.items.forEach(item => {
                const val = Number(item[field])
                if (!isNaN(val)) total += val
            })
            return field === 'borrowWeight' ? (total > 0 ? total.toFixed(3) : 0) : total
        },
        // 件数输入处理
        handleCountInput(row) {
            if (String(row.borrowCount).includes('.')) {
                this.$message.warning('件数不允许输入小数！')
                row.borrowCount = Math.floor(Number(row.borrowCount) || 0)
            }
            const qty = Number(row.borrowCount) || 0
            // 优先使用 pieceWeight，如果没有则根据总量/总件数计算
            let pieceWeight = Number(row.pieceWeight)
            if (isNaN(pieceWeight) || pieceWeight === 0) {
                const totalW = Number(row.couldBorrowWeight) || 0
                const totalQ = Number(row.couldBorrowQuantity) || 0
                pieceWeight = totalQ > 0 ? (totalW / totalQ) : 0
            }
            this.$set(row, 'borrowWeight', (qty * pieceWeight).toFixed(3))
        },
        onCancel() {
            this.$router.go(-1)
        },
        onSubmit() {
            const payload = []
            this.groupedAvailableData.forEach(group => {
                const sourceItemId = group.needItem.id
                group.items.forEach(item => {
                    const quantity = Number(item.borrowCount)
                    const weight = Number(item.borrowWeight)
                    // 只有输入了件数或重量才收集
                    if (quantity > 0 || weight > 0) {
                        payload.push({
                            sourceItemId: sourceItemId, // 原订单明细id
                            targetItemId: item.id,       // 目标订单明细id
                            weight: weight || 0,        // 借调重量
                            quantity: quantity || 0     // 借调件数
                        })
                    }
                })
            })

            if (payload.length === 0) {
                this.$message.warning('请输入要借调的件数或重量')
                return
            }

            console.log('提交借调数据 payload:', payload)
            
            this.$confirm('确定提交借调申请吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(async () => {
                const res = await borrowSalesOrder(this.id, payload)
                if (res.code == 200) {
                    this.$message.success('借调成功')
                    // this.onCancel()
                    this.$router.push({
                        path: '/salesManagement/orderDetail/index/' + this.id,
                        query: { id: this.id, type: 'fourth' }
                    })
                }
            }).catch(() => {})
        },
    }
}
</script>

<style scoped>
.container {
    padding: 20px;
    background-color: #f9f9f9;
    min-height: calc(100vh - 84px);
}

.form-con {
    padding: 10px 20px;
    background-color: #fff;
    border-radius: 10px;
    margin-bottom: 10px;
}

.action-buttons .el-button {
    min-width: 100px;
    padding: 12px 24px;
}


.section-title {
    display: flex;
    align-items: center;
}

.title-text {
    font-size: 16px;
    font-weight: bold;
    color: #333;
}

.info-section {
    font-size: 13px;
    color: #606266;
}

.info-row {
    margin-bottom: 12px;
}

.info-row:last-child {
    margin-bottom: 0;
}

.info-label {
    color: #909399;
}

.info-value {
    color: #333;
}

.narrow-input {
    width: 100%;
}

.group-index {
    font-size: 14px;
    font-weight: bold;
    color: #333;
}
</style>
