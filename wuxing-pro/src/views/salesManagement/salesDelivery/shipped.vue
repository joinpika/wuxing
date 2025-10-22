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
                <el-table-column prop="" align="center" label="品种" />
                <el-table-column prop="" align="center" label="库存材质" />
                <el-table-column prop="" align="center" label="合同材质" width="100" />
                <el-table-column prop="" align="center" label="规格" width="100" />
                <el-table-column prop="" align="center" label="米数" width="100" />
                <el-table-column prop="" align="center" label="钢厂" width="200" />
                <el-table-column prop="" align="center" label="仓库" width="150" />
                <el-table-column prop="" align="center" label="发货件数" width="100" />
                <el-table-column prop="" align="center" label="发货重量/T" width="100" />
                <el-table-column prop="" align="center" label="发货编号" width="200" />
                <el-table-column prop="" align="center" label="发货时间" width="180" />
            </el-table>
        </div>
    </div>
</template>
<script>
export default {
    data() {
        return {
            tableData: [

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