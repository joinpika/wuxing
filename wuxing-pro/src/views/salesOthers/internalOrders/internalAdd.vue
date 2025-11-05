<!-- 内部销售订单-详情审核 -->
<template>
    <div class="container">
        <div class="padding-form">
            <h4>订单基础信息</h4>
            <div class="mb-10 mt-10">
                <el-row>
                    <el-col :span="6">
                        订单编号：424324234324234
                    </el-col>
                    <el-col :span="6">
                        创建时间：2023-08-01
                    </el-col>
                    <el-col :span="6">
                        创建人：李四
                    </el-col>
                    <el-col :span="6">
                        审核状态：待审核
                    </el-col>
                </el-row>
            </div>
            <div class="mb-10 mt-10">
                <el-row>
                    <el-col :span="6">
                        销售方：吾兴
                    </el-col>
                    <el-col :span="6">
                        购买方：同力
                    </el-col>
                    <el-col :span="6">
                        合同附件：
                    </el-col>
                </el-row>
            </div>
            <h4>产品基础信息</h4>
            <el-button type="primary" class="mt-10 mb-10">编辑销售价格</el-button>
            <div class="form-table">
                <el-table :data="tableData" style="width: 100%" show-summary
                    :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                    <el-table-column type="index" label="序号" align="center" width="50" />
                    <el-table-column prop="" label="品种" align="center" />
                    <el-table-column prop="" label="库存材质" align="center" />
                    <el-table-column prop="" label="规格" align="center" />
                    <el-table-column prop="" label="米数" align="center" />
                    <el-table-column prop="" label="钢厂" align="center" />
                    <el-table-column prop="" label="仓库" align="center" />
                    <el-table-column prop="" label="件重" align="center" />
                    <el-table-column prop="" label="件数" align="center" />
                    <el-table-column prop="" label="重量" align="center" />
                    <el-table-column prop="" label="销售参考单价/元" align="center" width="120"/>
                    <el-table-column prop="" label="销售单价/元" align="center" width="120" />
                    <el-table-column prop="" label="总价/元" align="center" width="100" />
                    <el-table-column prop="" label="参考区域+钢厂" align="center" width="120" />
                    <el-table-column prop="" label="每日400E网价" align="center" width="120" />
                    <el-table-column prop="" label="极差" align="center" width="180" />
                    <el-table-column prop="" label="销售加价" align="center" fixed="right" width="100" />
                </el-table>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    data() {
        return {
            tableData: [
                {
                    品种: '1001',
                    库存材质: '1001',
                    规格: '1001',
                    米数: '1001',
                    钢厂: '1001',
                    仓库: '1001',
                    件重: '1001',
                    件数: '1001',
                    重量: '1001',
                    销售参考单价: '1001',
                    销售单价: '1001',
                    总价: '1001',
                    参考区域钢厂: '1001',
                    每日400E网价: '1001',
                    极差: '1001',
                    销售加价: '1001',
                }
            ]
        }
    },
    created() {

    },
    methods: {




    },
}
</script>
<style scoped></style>
