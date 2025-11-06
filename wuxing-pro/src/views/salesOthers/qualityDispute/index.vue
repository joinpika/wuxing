<template>
    <div class="container">
        <!-- 搜索区域 -->
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWith">
                <el-form-item label="客户名称：">
                    <el-select v-model="searchForm.material" placeholder="请选择" class="form-input">
                        <el-option v-for="item in optionsMaterial" :key="item.value" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="项目名称：">
                    <el-select v-model="searchForm.receiveRegion" placeholder="请选择" class="form-input">
                        <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="供应商：">
                    <el-select v-model="searchForm.supplier" placeholder="请选择" class="form-input">
                        <el-option v-for="item in optionsSupplier" :key="item.value" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary" @click="getList">搜索</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 操作按钮区域 -->
        <div class="form-function btn-group">
            <el-button type="primary" icon="el-icon-plus" class="form-btn-plus" plain
                @click="handleAdd">提交质量异议</el-button>
        </div>

        <!-- 产品信息表格 -->
        <div class="form-table">
            <el-table :data="productData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column prop="receiveRegion" label="项目名称" align="center"></el-table-column>
                <el-table-column prop="specification" label="客户名称" width="150" align="center"></el-table-column>
                <el-table-column prop="dailyReferencePrice" label="供应商" align="center" width="200"></el-table-column>
                <el-table-column prop="referenceRegionMill" label="状态" align="center" width="200" />
                <el-table-column prop="referenceRegionMill" label="问题描述" align="center" width="200" />
                <el-table-column prop="referenceRegionMill" label="工地联系方式" align="center" width="200" />
                <el-table-column prop="updatedBy" label="附件查看" width="200" align="center"></el-table-column>
                <el-table-column prop="updatedTime" label="提交人" width="200" align="center"></el-table-column>
                <el-table-column prop="updatedTime" label="提交时间" fixed="right" width="200"
                    align="center"></el-table-column>
            </el-table>
            <div class="text-right mt-10">
                <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange" />
            </div>
        </div>


        <!-- 编辑/新增对话框 -->
        <el-drawer :title="dialogTitle" :visible.sync="drawer" :direction="direction" :before-close="handleClose"
            size="60%">
            <!-- <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="60%" :before-close="handleClose"> -->
            <el-form :inline="true" :model="dialogForm" :label-width="labelWithDialog">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="合同编号：" prop="productCode">
                            <el-input v-model="dialogForm.productCode" placeholder="请输入" class="form-input" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="合同附件：" prop="material">
                            <el-button type="primary" icon="el-icon-upload" @click="handleUpload">上传</el-button>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="本方公司：" prop="material">
                            <el-select v-model="dialogForm.material" placeholder="请选择" class="form-input">
                                <el-option v-for="item in optionsMaterial" :key="item.value" :label="item.label"
                                    :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="客户名称：" prop="receiveRegion">
                            <el-select v-model="dialogForm.receiveRegion" placeholder="请选择" class="form-input">
                                <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label"
                                    :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="合同开始日期：" prop="material">
                            <el-date-picker v-model="dialogForm.timeStart" type="date" value-format="yyyy-MM-dd"
                                placeholder="请选择" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="合同结束日期：" prop="receiveRegion">
                            <el-date-picker v-model="dialogForm.timeEnd" type="date" value-format="yyyy-MM-dd"
                                placeholder="请选择" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="合同简介：" prop="material">
                            <el-input type="textarea" :rows="4" style="width: 600px;" v-model="dialogForm.introduction"
                                placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div style="text-align: center;margin-top:50%;">
                <el-button @click="handleClose" class="form-btn">返回</el-button>
                <el-button type="primary" @click="handleSubmit" class="form-btn">保存</el-button>
            </div>
            <!-- </el-dialog> -->
        </el-drawer>



    </div>
</template>

<script>
// import { getToken } from '@/utils/auth'
// import { listSalesPricing, listSalesPricingArea, listBusDayPricingHistory, importBusDayPricing } from '@/api/bus/salesPricing'
// import { listDayPricing, updateDayPricing, delDayPricing, } from '@/api/bus/dayPricing.js'
export default {
    data() {
        return {
            labelWith: '110px',
            labelWithDialog: '130px',
            searchForm: {
                material: null,
                receiveRegion: null,
                pageNum: 1,
                pageSize: 10, // 每页条数
            },
            optionsMaterial: [],
            optionsSteelMill: [],
            productData: [],
            formRules: {
                productCode: [
                    { required: true, message: '请输入仓库名称', trigger: 'blur' }
                ],
                brand: [
                    { required: true, message: '请输入仓库地址', trigger: 'blur' }
                ],
                material: [
                    { required: true, message: '请输入仓库类型', trigger: 'blur' }
                ],
                spec: [
                    { required: true, message: '请输入种类', trigger: 'blur' }
                ],
                meters: [
                    { required: true, message: '请输入仓库编码', trigger: 'blur' },
                ],
                steelMill: [
                    { required: true, message: '请选择联系人', trigger: 'change' }
                ],
                unitWeight: [
                    { required: true, message: '请输入电话', trigger: 'blur' },
                ]
            },
            optionsSupplier: [],
            dialogForm: {
                productCode: null,
            },
            dialogTitle: '',
            dialogVisible: false,
            currentProduct: null,
            total: 0,
            drawer: false,
            direction: 'rtl',
        }
    },
    created() {
        // this.getMaterialList()
        // this.getArea()
        // this.getList()
    },
    methods: {
        // 获取材质
        getMaterialList() {
            listSalesPricing().then(res => {
                if (res.code === 200) {
                    this.optionsMaterial = res.data.map(item => ({
                        value: item,
                        label: item
                    }))
                    // console.log(this.optionsMaterial, '=====3131232')
                }
            })
        },
        // 获取收货区域
        getArea() {
            listSalesPricingArea().then(res => {
                if (res.code === 200) {
                    this.optionsSteelMill = res.data.map((item, index) => ({
                        label: item,
                        value: item
                    }));
                    // console.log(this.optionsSteelMill, '=====3131232')
                }
            })
        },
        // 搜索功能
        getList() {
            listDayPricing(this.searchForm).then(res => {
                // console.log(res, '=====777777')
                if (res.code === 200) {
                    this.productData = res.rows
                    this.total = res.total
                }
            })
        },
        // 重置搜索条件
        handleReset() {
            this.searchForm = {
                material: null,
                receiveRegion: null,
                pageNum: 1,
                pageSize: 10, // 每页条数
            }
            this.getList()
        },
        handleSubmit(row) {
            let params = {
                material: row.material,
                receiveRegion: row.receiveRegion,
                specification: row.specification,
                dailyReferencePrice: row.dailyReferencePrice ? Number(row.dailyReferencePrice) : null,
                referenceRegionMill: row.referenceRegionMill,
                dailyFourEPrice: row.dailyFourEPrice ? Number(row.dailyFourEPrice) : null,
                basePremium: row.basePremium ? Number(row.basePremium) : null,
                freightCost: row.freightCost ? Number(row.freightCost) : null,
                priceGap: row.priceGap ? Number(row.priceGap) : null,
                updatedBy: row.updatedBy,
                updatedTime: row.updatedTime,
                id: row.id,
            }
            updateDayPricing(params).then(res => {
                if (res.code === 200) {
                    this.$message.success('更新成功')
                    this.getList()
                }
            })
        },
        handleAdd() {
            this.drawer = true
            this.dialogTitle = '新增'
            // this.dialogForm = {
            //     productCode: null,
            // }
        },
        handleClose() {
            this.drawer = false
        },
        handleUpload() {
            this.$message.info('上传功能待实现')
        },
        handleCurrentChange(page) {
            this.currentPage = page;
        },
        handleSizeChange(size) {
            this.pageSize = size;
            this.currentPage = 1;
        }
    }
}
</script>

<style scoped>
.form-btn-plus {
    width: 140px;
}

.btn-group {
    display: flex;
}

.form-input {
    width: 220px;
}

.form-input-all {
    width: 565px;
}

.product-info-container {
    padding: 20px;
    background-color: #fff;
}

.search-section {
    padding: 25px 15px 0 15px;
    margin-bottom: 20px;
    border-radius: 10px;
    background-color: #f8f8f9;
}

.el-button {
    margin-right: 10px;
}

.upload-button {
    width: 100px;
}
</style>