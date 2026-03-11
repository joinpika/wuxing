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
            </el-table>
        </div>

        <!-- 可借调订单板块 -->
        <div class="form-con">
            <div class="section-title mb-20">
                <span class="title-text">可借调订单</span>
            </div>

            <!-- 可借调订单树形表格 -->
            <el-table :data="availableBorrowData" style="width: 100%" row-key="id" border default-expand-all
                :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" class="tree-table"
                :header-cell-style="{ textAlign: 'center', background: '#f8f8f9', color: '#409EFF', fontWeight: 'bold' }"
                :cell-style="{ textAlign: 'center' }">
                <el-table-column prop="customerName" label="客户名称" min-width="150" align="center" header-align="center">
                    <!-- 自定义展开行的缩进以保持居中感，通常不需要特别处理如果 textAlign: 'center' 效果可接受 -->
                </el-table-column>
                <el-table-column prop="deptName" label="本方公司" min-width="120" />
                <el-table-column prop="orderDate" label="下单时间" min-width="180" />
                <el-table-column prop="orderCreatorName" label="开单人" min-width="120" />
                <el-table-column prop="couldBorrowQuantity" label="可借调件数" min-width="120" />
                <el-table-column prop="couldBorrowWeight" label="可借调重量" min-width="120" />
                <el-table-column label="借调件数" min-width="150">
                    <template slot-scope="scope">
                        <span v-if="!scope.row.isChild">{{ getBorrowTotal(scope.row, 'borrowCount') }}</span>
                        <el-input v-else v-model="scope.row.borrowCount" placeholder="请输入" size="small"
                            class="narrow-input" />
                    </template>
                </el-table-column>
                <el-table-column label="借调重量" min-width="150">
                    <template slot-scope="scope">
                        <span v-if="!scope.row.isChild">{{ getBorrowTotal(scope.row, 'borrowWeight') }}</span>
                        <el-input v-else v-model="scope.row.borrowWeight" placeholder="请输入" size="small"
                            class="narrow-input" />
                    </template>
                </el-table-column>
            </el-table>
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
            // 可借调订单树形数据
            availableBorrowData: []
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
           console.log(params,'====dksajdkasjl')
           const res = await queryNeedBorrowOrder(params)
           console.log(res,'=====resssss需借调数据')
           if(res.code ==200){
             this.needBorrowData = res.data
           }
        },
        // 可借调
        async getRequiredData() {
            let params = this.borrowItems ? String(this.borrowItems).split(',').map(Number) : []
            console.log(params, '====6666666')
            const res = await queryBorrowableSalesOrderItem(params)
            console.log(res, '=====resssss可借调数据')
            if (res.code == 200) {
                const formatData = (res.data || []).map((item, index) => {
                    const orderItem = item.order || {}
                    const childItems = item.items || []

                    let totalAvailableCount = 0
                    let totalAvailableWeight = 0

                    const children = childItems.map(child => {
                        totalAvailableCount += child.couldBorrowQuantity || 0
                        totalAvailableWeight += Number(child.couldBorrowWeight || 0)

                        return {
                            id: `child-${child.id}`,
                            customerName: child.inventoryMaterial || child.contractMaterial || '-', // 材质
                            deptName: child.specification || '-', // 规格
                            orderDate: child.length || '-', // 米数
                            orderCreatorName: child.steelMill || child.warehouse || '-', // 钢厂/仓库
                            couldBorrowQuantity: child.couldBorrowQuantity || 0,
                            couldBorrowWeight: child.couldBorrowWeight || 0,
                            borrowCount: '',
                            borrowWeight: '',
                            isChild: true,
                            originalData: child
                        }
                    })

                    return {
                        id: `parent-${orderItem.id || index}`,
                        customerName: orderItem.customerName || '-',
                        deptName: orderItem.deptName || '-',
                        orderDate: orderItem.orderDate || '-',
                        orderCreatorName: orderItem.orderCreatorName || orderItem.empName || '-',
                        couldBorrowQuantity: totalAvailableCount,
                        couldBorrowWeight: Number(totalAvailableWeight.toFixed(3)),
                        borrowCount: '',
                        borrowWeight: '',
                        isChild: false,
                        children: children,
                        originalData: orderItem
                    }
                })
                this.availableBorrowData = formatData
            }
        },
        getBorrowTotal(row, field) {
            if (!row.children || row.children.length === 0) return 0
            let total = 0
            row.children.forEach(child => {
                const val = Number(child[field])
                if (!isNaN(val)) total += val
            })
            return field === 'borrowWeight' ? (total > 0 ? total.toFixed(3) : 0) : total
        },
        onCancel() {
            this.$router.push({
                // path: '/salesManagement/orderDetail/index/' + row.salesOrderId,
                // query: { id: row.salesOrderId, type: 'fourth' }
            })
        },
        onSubmit() {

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

::v-deep .el-table__row--level-1 {
    background-color: #fafafa;
}

::v-deep .el-table th.el-table__cell.is-leaf {
    border-bottom: 1px solid #ebeef5;
}

/* 如果需要隐藏子节点的展开箭头（虽然 element-ui 默认子节点没 children 就没箭头） */
::v-deep .el-table__expand-icon {
    margin-right: 8px;
}

/* 覆盖表格头的字体颜色适应图片中蓝色字体 */
.tree-table ::v-deep th {
    color: #5b79a6 !important;
}
</style>
