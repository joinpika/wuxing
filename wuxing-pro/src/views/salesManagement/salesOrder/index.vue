<!-- 销售下单-订单编辑 -->
<template>
    <div class="container">
        <div class="form-head mb-10">
            <div class="font-bold mb-20">单位信息</div>
            <el-form :inline="true" :model="searchForm" label-width="120px" class="demo-form-inline">
                <el-form-item label="本方公司：">
                    <el-select v-model="searchForm.ownCompany" placeholder="请选择" class="form-input">
                        <el-option v-for="item in companyOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：">
                    <el-select v-model="searchForm.projectName" placeholder="请选择" class="form-input">
                        <el-option v-for="item in projectOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="业务员：">
                    <el-select v-model="searchForm.salesman" placeholder="请选择" class="form-input">
                        <el-option v-for="item in salesmanOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="部门：">
                    <el-select v-model="searchForm.ownCompany" placeholder="请选择" class="form-input">
                        <el-option v-for="item in companyOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="客户名称：">
                    <el-select v-model="searchForm.projectName" placeholder="请选择" class="form-input">
                        <el-option v-for="item in projectOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="开单人：">
                    <el-select v-model="searchForm.salesman" placeholder="请选择" class="form-input">
                        <el-option v-for="item in salesmanOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="开单日期：">
                    <el-date-picker v-model="searchForm.orderDate" type="date" value-format="yyyy-MM-dd"
                        placeholder="选择日期" class="form-input" />
                </el-form-item>
                <el-form-item label="运费地址：">
                    <el-select v-model="searchForm.freightAddress" placeholder="请选择" class="form-input">
                        <el-option v-for="item in freightAddressOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="收货地址：">
                    <el-input v-model="searchForm.receivingAddress" placeholder="请输入" class="form-input" />
                </el-form-item>
                <el-form-item label="备注：">
                    <el-input v-model="searchForm.remark" placeholder="请输入" class="form-input" />
                </el-form-item>
                <el-form-item label="流水号：">
                    <el-input v-model="searchForm.serialNumber" placeholder="请输入" class="form-input" />
                </el-form-item>
                <el-form-item label="是否框架合同：">
                    <el-radio-group v-model="searchForm.isFrameContract" class="demo-radio-group">
                        <el-radio label="1">是</el-radio>
                        <el-radio label="0">否</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="选择合同：">
                    <el-select v-model="searchForm.department" placeholder="请选择" class="form-input">
                        <el-option v-for="item in departmentOptions" :key="item.value" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </el-form-item>
                <el-form-item label="附件上传：">
                    <el-upload action="#" :on-preview="handlePreview" :on-remove="handleRemove" :file-list="fileList"
                        class="upload-demo">
                        <el-button size="small" type="primary">点击上传</el-button>
                    </el-upload>
                </el-form-item>
            </el-form>
        </div>
        <!-- 产品明细表格 -->
        <el-card class="table-card">
            <div class="table-header">
                <h3>产品明细</h3>
            </div>
            <el-table :data="productList">
                <el-table-column prop="id" label="序号" width="60"></el-table-column>
                <el-table-column prop="type" label="品种" width="80"></el-table-column>
                <el-table-column prop="stockMaterial" label="库存材质" width="120"></el-table-column>
                <el-table-column prop="contractMaterial" label="合同材质" width="120"></el-table-column>
                <el-table-column prop="spec" label="规格" width="80"></el-table-column>
                <el-table-column prop="length" label="米数" width="60"></el-table-column>
                <el-table-column prop="steelMill" label="钢厂" width="80"></el-table-column>
                <el-table-column prop="warehouse" label="仓库" width="80"></el-table-column>
                <el-table-column prop="pieceWeight" label="件重" width="80"></el-table-column>
                <el-table-column prop="pieceCount" label="件数" width="180">
                    <template slot-scope="scope">
                        <el-input v-model.number="scope.row.pieceCount" size="small" style="width: 80px;"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="weight" label="重量" width="100"></el-table-column>
                <el-table-column prop="shippedWeight" label="已发货重量" width="120"></el-table-column>
                <el-table-column prop="remainingWeight" label="剩余发货重量" width="120"></el-table-column>
                <el-table-column prop="settleWeight" label="结算总量" width="100"></el-table-column>
                <el-table-column prop="settleAmount" label="结算总金额" width="120"></el-table-column>
                <el-table-column label="操作" width="80" fixed="right">
                    <template slot-scope="scope">
                        <el-button type="danger" size="small" @click="deleteProduct(scope.row.id)"
                            :disabled="scope.row.shippedWeight > 0">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>

        <!-- 操作说明和提示 -->
        <div class="instructions-section">
            <el-popover placement="bottom" width="400" trigger="hover"
                content="数量只能修改重量，且重量不能小于已发货重量\n产品只能修改重量，且重量不能小于已发货重量\n只有已发货量为0的产品才能删除" popper-class="warning-popover">
                <el-button slot="reference" type="warning" size="small">数量</el-button>
            </el-popover>

            <el-popover placement="bottom" width="400" trigger="hover"
                content="1. 未结算\n通过订单开票，修改订单单价\n\n2. 已结算未开票\n订单修改，修改订单单价，结算单单价直接更新\n\n3. 已结算已开票\n已开票的发票，需要自动生成红字跨月单，然后根据新的产品价格生成蓝字结算单。\n\n修改后的订单需要重新进行审批，审批中不能对订单进行操作（发货，结算，开票）"
                popper-class="warning-popover">
                <el-button slot="reference" type="warning" size="small">更改订单单价---订单反审</el-button>
            </el-popover>

            <el-popover placement="bottom" width="400" trigger="hover" content="只能修改重量，且重量不能小于已发货重量"
                popper-class="warning-popover">
                <el-button slot="reference" type="warning" size="small">北京</el-button>
            </el-popover>

            <el-popover placement="bottom" width="400" trigger="hover" content="只有已发货量为0的产品才能删除"
                popper-class="warning-popover">
                <el-button slot="reference" type="warning" size="small">北京</el-button>
            </el-popover>
        </div>

        <!-- 操作按钮 -->
        <div class="action-buttons">
            <el-button type="primary" @click="saveOrder">保存</el-button>
            <el-button @click="cancelEdit">取消</el-button>
        </div>
    </div>
</template>

<script>
export default {
    name: 'OrderEdit',
    data() {
        return {
            searchForm: {
                customerName: ''
            },
            companyOptions: [
                { value: '1', label: '公司A' },
                { value: '2', label: '公司B' },
                { value: '3', label: '公司C' }
            ],
            projectOptions: [
                { value: '1', label: '项目A' },
                { value: '2', label: '项目B' },
                { value: '3', label: '项目C' }
            ],
            salesmanOptions: [
                { value: '1', label: '业务员A' },
                { value: '2', label: '业务员B' },
                { value: '3', label: '业务员C' }
            ],
            freightAddressOptions: [
                { value: '1', label: '北京' },
                { value: '2', label: '上海' },
                { value: '3', label: '广州' }
            ],
            departmentOptions: [
                { value: '1', label: '销售部' },
                { value: '2', label: '采购部' },
                { value: '3', label: '运营部' }
            ],







            // ======
            fileList: [
                { name: '附件.pdf', url: '#' },
                { name: '补充协议补充协议补充.pdf', url: '#' }
            ],
            productList: [
                {
                    id: 1,
                    type: '螺纹',
                    stockMaterial: '马钢HRB400E/C',
                    contractMaterial: '马钢HRB400E/B',
                    spec: 'φ22',
                    length: 9,
                    steelMill: '马钢',
                    warehouse: '总仓',
                    pieceWeight: 2.1,
                    pieceCount: 1,
                    weight: 6300,
                    shippedWeight: 0,
                    remainingWeight: 6300,
                    settleWeight: 0,
                    settleAmount: 6300
                },
                {
                    id: 2,
                    type: '螺纹',
                    stockMaterial: '马钢HRB400E/C',
                    contractMaterial: '马钢HRB400E/B',
                    spec: 'φ22',
                    length: 9,
                    steelMill: '马钢',
                    warehouse: '总仓',
                    pieceWeight: 1.76,
                    pieceCount: 2,
                    weight: 1760,
                    shippedWeight: 0,
                    remainingWeight: 820,
                    settleWeight: '合计',
                    settleAmount: '合计'
                }
            ]
        }
    },
    methods: {
        handleRemove(file, fileList) {
            fileList.splice(fileList.indexOf(file), 1);
        },
        handlePreview(file) {
            window.open(file.url);
        },
        
        deleteProduct(id) {
            this.$confirm('确定要删除该产品吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                const index = this.productList.findIndex(item => item.id === id);
                if (index !== -1) {
                    this.productList.splice(index, 1);
                    this.$message.success('删除成功');
                }
            }).catch(() => {
                this.$message.info('已取消删除');
            });
        },
        saveOrder() {
            // 保存订单的逻辑
            this.$message.success('订单保存成功');
        },
        cancelEdit() {
            this.$confirm('确定要取消编辑吗？未保存的更改将丢失。', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                // 取消编辑的逻辑
                this.$message.info('已取消编辑');
            }).catch(() => {
                this.$message.info('继续编辑');
            });
        }
    }
}
</script>

<style scoped>
.order-edit-container {
    padding: 20px;
    background-color: #f5f7fa;
    min-height: 100vh;
}

.page-header {
    margin-bottom: 20px;
}

.page-header h2 {
    color: #303133;
    margin: 0;
}

.form-card,
.table-card {
    margin-bottom: 20px;
}

.form-row {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 20px;
    align-items: center;
}

.table-header {
    margin-bottom: 15px;
}

.table-header h3 {
    margin: 0;
    color: #303133;
    font-size: 16px;
}

.instructions-section {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
    flex-wrap: wrap;
}

.warning-popover {
    max-width: 400px;
}

.warning-popover .el-popover__content {
    color: #f56c6c;
    line-height: 1.8;
    white-space: pre-wrap;
}

.action-buttons {
    margin-top: 30px;
    text-align: center;
}

.action-buttons .el-button {
    margin: 0 10px;
    min-width: 120px;
}

/* 响应式设计 */
@media (max-width: 1200px) {
    .form-row {
        flex-direction: column;
        align-items: flex-start;
    }

    .form-row .el-form-item {
        margin-bottom: 15px;
    }

    .instructions-section {
        flex-direction: column;
        gap: 10px;
    }
}

/* 数量和单价修改提示的特殊样式 */
.el-table .cell {
    font-size: 14px;
}

.el-table .el-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}
</style>


<style scoped>
.form-input {
    width: 220px;
}

.container {
    padding: 10px 15px;
    background-color: #F3F3F3;
}

.form-head {
    border-radius: 10px;
    background-color: #fff;
    padding: 10px;
}

.form-line {
    border-radius: 5px;
    padding: 10px 10px 0;
    background-color: #F3F3F3;
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
}


.mr-20 {
    margin-right: 20px;
}

.font-gray {
    color: #909399;
}

.font-blue {
    color: #409eff;
}

.card-font {
    text-align: center;
    margin: 0 15px 15px 0;
    width: 250px;
}

.card-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
}

.font-bold {
    font-weight: bold;
    font-size: 16px;
}

.mt-20 {
    margin-top: 20px;
}

.mb-10 {
    margin-bottom: 10px;
}

.mt-10 {
    margin-top: 10px;
}


.mb-20 {
    margin-bottom: 20px;
}

.margin-form {
    margin: 0 5% 20px 2%;
}

.form-bottom {
    margin: 10px 40%;
    display: flex;
    justify-content: space-around;
}
</style>