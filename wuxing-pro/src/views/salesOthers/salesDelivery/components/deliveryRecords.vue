<!-- 销售发货-提货记录 -->
<template>
    <div class="form-con">
        <div class="form-bg-gray">
            <el-button type="primary" icon="el-icon-plus" class="form-btn-plus"
                @click="handleEdit('add', '')">新增提货</el-button>
        </div>
        <div class="mt-10 mb-10">
            <el-table :data="tableData" style="width: 100%;" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column type="index" align="center" label="序号" width="60" />
                <el-table-column prop="pickupOrderNo" align="center" label="提货单号" width="200" :show-overflow-tooltip="true"/>
                <el-table-column prop="pickupCompanyName" align="center" label="提货单位" width="150" :show-overflow-tooltip="true"/>
                <el-table-column prop="receiverAddress" align="center" label="收货单位" width="150" :show-overflow-tooltip="true" />
                <el-table-column prop="receiverAddress" align="center" label="地址" width="170" />
                <el-table-column prop="receiverContact" align="center" label="联系人" width="150" />
                <el-table-column prop="receiverPhone" align="center" label="联系电话" width="150" :show-overflow-tooltip="true"/>
                <el-table-column prop="pickupQuantity" align="center" label="提货件数" width="100" />
                <el-table-column prop="pickupWeight" align="center" label="提货重量/T" width="100" />
                <el-table-column prop="pickupDate" align="center" label="提货时间" width="180" />
                <el-table-column prop="estimatedArrivalDate" align="center" label="预计到货时间" width="180" />
                <el-table-column prop="createByName" align="center" label="提货人" width="120" />
                <el-table-column align="center" fixed="right" label="操作" width="200">
                    <template slot-scope="scope">
                        <el-button type="text" size="mini" @click="handleEdit('edit', scope.row)">编辑</el-button>
                        <el-button type="text" size="mini" @click="handleCheck(scope.row)">查看</el-button>
                        <el-button type="text" size="mini">预览</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="mt-10">
                <el-pagination background layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size="searchForm.pageSize" :current-page="searchForm.pageNum" :page-sizes="[5, 10, 20, 50]"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange"
                    style="margin-top: 20px; text-align: right;" />
            </div>
            <div class="record-info">
                <el-button class="btn-back" @click="handleBack">返回</el-button>
            </div>
        </div>
    </div>
</template>
<script>
import { listSalesPickup } from '@/api/bus/salesPickup.js'
export default {
    props: {
        id: {
            type: Number,
            default: null
        },
        deliveryNo: {
            type: String,
            default: ''
        },
        customerId: {
            type: Number,
            default: null
        },
    },
    data() {
        return {
            tableData: [],
            searchForm: {
                pageNum: 1,
                pageSize: 10
            },
            total: 0,
        }
    },
    created() {
        this.getThList()
        console.log(this.id, '========ppppppplllllllllllid')
    },
    methods: {
        handleSizeChange(val) {
            this.searchForm.pageSize = val;
            this.getThList();
        },
        handleCurrentChange(val) {
            this.searchForm.pageNum = val;
            this.getThList();
        },
        handleEdit(type, row) {
            this.$router.push({
                path: '/salesOthers/pickuplist',
                query: { id: this.id, type: type, deliveryNo: this.deliveryNo, customerId: this.customerId }
            });
        },
        handleBack() {
            // this.$router.push({ path: '/salesOthers/salesDelivery' });
        },
        handleCheck(row) {
            this.$router.push({
                path: '/salesOthers/pickupDetail',
                query: { id: row.id }
            });
        },
        getThList() {
            listSalesPickup({ deliveryId: this.id }).then(res => {
                console.log(res, '========提货记录表')
                if (res.code == 200) {
                    this.tableData = res.rows
                    this.total = res.total
                }
            })
        }
    }
}
</script>
<style scoped>
.record-info {
    text-align: center;
    position: absolute;
    left: 45%;
    bottom: 10%;
}

.btn-back {
    width: 120px;
    height: 35px;
}

.form-con {
    position: relative;
    min-height: 80vh;
}
</style>