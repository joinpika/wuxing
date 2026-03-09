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
                    <el-col :span="6">
                        <span class="info-label">客户名称：</span>
                        <span class="info-value">前楼</span>
                    </el-col>
                    <el-col :span="6">
                        <span class="info-label">销售单号：</span>
                        <span class="info-value">XH20260304185558499</span>
                    </el-col>
                    <el-col :span="6">
                        <span class="info-label">开单人：</span>
                        <span class="info-value">何娟娟</span>
                    </el-col>
                    <el-col :span="6">
                        <span class="info-label">开单时间：</span>
                        <span class="info-value">2026-03-04 18:55:28</span>
                        <span class="info-label ml-10">单号：</span>
                        <span class="info-value">无</span>
                    </el-col>
                </el-row>
                <el-row :gutter="20" class="info-row">
                    <el-col :span="6">
                        <span class="info-label">本方公司：</span>
                        <span class="info-value">安徽吾兴新材料有限公司</span>
                    </el-col>
                    <el-col :span="6">
                        <span class="info-label">项目名称：</span>
                        <span class="info-value">珠海市斗门区新如新智能制造...</span>
                    </el-col>
                    <el-col :span="6">
                        <span class="info-label">业务员：</span>
                        <span class="info-value">汪鹏飞,胡燕</span>
                    </el-col>
                    <el-col :span="6">
                        <span class="info-label">担保人：</span>
                        <span class="info-value mr-20">胡燕</span>
                        <span class="info-label ml-20">是否需要开票：</span>
                        <span class="info-value">是</span>
                    </el-col>
                </el-row>
            </div>

            <!-- 需借调订单表格 -->
            <el-table :data="needBorrowData" border style="width: 100%"
                :header-cell-style="{ textAlign: 'center', background: '#f8f8f9', color: '#606266' }"
                :cell-style="{ textAlign: 'center' }">
                <el-table-column prop="material" label="材质" />
                <el-table-column prop="specification" label="规格" />
                <el-table-column prop="length" label="米数" />
                <el-table-column prop="steelMill" label="钢厂" />
                <el-table-column prop="borrowCount" label="需借调件数" />
                <el-table-column prop="borrowWeight" label="需借调重量" />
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
                <el-table-column prop="company" label="本方公司" min-width="120" />
                <el-table-column prop="orderTime" label="下单时间" min-width="180" />
                <el-table-column prop="creator" label="开单人" min-width="120" />
                <el-table-column prop="availableCount" label="可借调件数" min-width="120" />
                <el-table-column prop="availableWeight" label="可借调重量" min-width="120" />
                <el-table-column label="借调件数" min-width="150">
                    <template slot-scope="scope">
                        <span v-if="!scope.row.isChild && scope.row.id !== 3">{{ scope.row.borrowCount }}</span>
                        <span v-else-if="!scope.row.isChild && scope.row.id === 3">0</span>
                        <el-input v-else v-model="scope.row.borrowCount" placeholder="请输入" size="small"
                            class="narrow-input" />
                    </template>
                </el-table-column>
                <el-table-column label="借调重量" min-width="150">
                    <template slot-scope="scope">
                        <span v-if="!scope.row.isChild && scope.row.id !== 3">{{ scope.row.borrowWeight }}</span>
                        <span v-else-if="!scope.row.isChild && scope.row.id === 3">0</span>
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
export default {
    data() {
        return {
            // 需借调订单数据
            needBorrowData: [
                {
                    id: 1,
                    material: 'HG6/C',
                    specification: '12',
                    length: '8',
                    steelMill: '',
                    borrowCount: '',
                    borrowWeight: ''
                },
                {
                    id: 2,
                    material: 'HG6/C',
                    specification: '22',
                    length: '8',
                    steelMill: '',
                    borrowCount: '',
                    borrowWeight: ''
                }
            ],
            // 可借调订单树形数据
            availableBorrowData: [
                {
                    id: 1,
                    customerName: '前楼',
                    company: '吾兴',
                    orderTime: '2026-01-20 12:00:09',
                    creator: '张三',
                    availableCount: 40,
                    availableWeight: '29.493',
                    borrowCount: 20,
                    borrowWeight: '29.383',
                    isChild: false,
                    children: [
                        {
                            id: 11,
                            customerName: 'HG6/C',
                            company: '12',
                            orderTime: '8',
                            creator: '马钢',
                            availableCount: 20,
                            availableWeight: '29.493',
                            borrowCount: '',
                            borrowWeight: '',
                            isChild: true
                        },
                        {
                            id: 12,
                            customerName: 'HG6/C',
                            company: '22',
                            orderTime: '8',
                            creator: '莱钢',
                            availableCount: 20,
                            availableWeight: '29.493',
                            borrowCount: '',
                            borrowWeight: '',
                            isChild: true
                        }
                    ]
                },
                {
                    id: 2,
                    customerName: '一米',
                    company: '吾兴',
                    orderTime: '2026-01-20 12:00:09',
                    creator: '张三',
                    availableCount: 40,
                    availableWeight: '29.493',
                    borrowCount: 0,
                    borrowWeight: 0,
                    isChild: false
                },
                {
                    id: 3,
                    customerName: '测试',
                    company: '吾兴',
                    orderTime: '2026-01-20 12:00:09',
                    creator: '张三',
                    availableCount: 40,
                    availableWeight: '29.493',
                    borrowCount: 0,
                    borrowWeight: 0,
                    isChild: false
                }
            ]
        }
    },
    methods: {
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
