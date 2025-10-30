<template>
    <div class="container">
        <!-- 搜索区域 -->
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWith">
                <el-form-item label="材质：">
                    <el-select v-model="searchForm.material" placeholder="请选择" class="form-input">
                        <el-option v-for="item in optionsMaterial" :key="item.value" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="收货区域：">
                    <el-select v-model="searchForm.receiveRegion" placeholder="请选择" class="form-input">
                        <el-option v-for="item in optionsSteelMill" :key="item.value" :label="item.label"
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
        <div class="form-function">
            <el-button type="primary" class="form-btn" @click="handleImport">导入</el-button>
            <el-button type="primary" class="form-btn" @click="handleExport">导出</el-button>
        </div>

        <!-- 产品信息表格 -->
        <div class="form-table">
            <el-table :data="productData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column prop="material" label="材质" align="center"></el-table-column>
                <el-table-column prop="receiveRegion" label="收货区域" align="center"></el-table-column>
                <el-table-column prop="specification" label="规格" width="150" align="center"></el-table-column>
                <el-table-column prop="dailyReferencePrice" label="当日参考价" align="center" width="200"></el-table-column>
                <el-table-column prop="referenceRegionMill" label="参考区域+钢厂" align="center" width="200">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.referenceRegionMill" placeholder="请输入"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="daily400EPrice" label="每日400E网价" width="200" align="center">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.daily400EPrice" placeholder="请输入"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="basePremium" label="基础加价" width="200" align="center">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.basePremium" placeholder="请输入"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="freightCost" label="运费" width="200" align="center">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.freightCost" placeholder="请输入"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="priceGap" label="极差" width="200" align="center">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.priceGap" placeholder="请输入"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="updatedBy" label="更新人" width="200" align="center"></el-table-column>
                <el-table-column prop="updatedTime" label="更新时间" width="200" align="center"></el-table-column>
                <el-table-column label="操作" width="350" fixed="right" align="center">
                    <template slot-scope="scope">
                        <el-button size="small" type="text" @click="handleSubmit(scope.row)">保存</el-button>
                        <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
                        <el-button size="small" type="text" @click="handleDelete(scope.row)">删除</el-button>
                        <el-button size="small" type="text" @click="handleHistoryPrice(scope.row)">历史价格</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="text-right mt-10">
                <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange" />
            </div>
        </div>

        <!-- 编辑/新增对话框 -->
        <el-dialog :title="dialogTitle" :visible.sync="dialogHistoryVisible" width="70%" border
            :before-close="handleCloseHis">
            <el-table :data="historyData" style="width: 100%">
                <el-table-column prop="productCode" label="材质" align="center"></el-table-column>
                <el-table-column prop="aera" label="收货区域" align="center"></el-table-column>
                <el-table-column prop="spec" label="规格" align="center"></el-table-column>
                <el-table-column prop="price" label="当日参考价" width="170" align="center"></el-table-column>
                <el-table-column prop="meters" label="参考区域+钢厂" width="170" align="center"></el-table-column>
                <el-table-column prop="steelMill" label="每日400E网价" width="170" align="center"></el-table-column>
                <el-table-column prop="basePrice" label="基础加价" align="center"></el-table-column>
                <el-table-column prop="freight" label="运费" align="center"></el-table-column>
                <el-table-column prop="range" label="极差" align="center"></el-table-column>
                <el-table-column prop="updateUser" label="更新人" align="center"></el-table-column>
                <el-table-column prop="updateTime" label="更新时间" width="170" align="center"
                    fixed="right"></el-table-column>
            </el-table>
            <div slot="footer" style="text-align: center;">
                <el-button @click="dialogHistoryVisible = false" style="width:110px">返回</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { listSalesPricing, listSalesPricingArea } from '@/api/bus/salesPricing'
import { listDayPricing, updateDayPricing } from '@/api/bus/dayPricing.js'
export default {
    data() {
        return {
            labelWith: '120px',
            searchForm: {
                material: null,
                receiveRegion: null,
                pageNum: 1,
                pageSize: 10, // 每页条数
            },
            optionsMaterial: [],
            optionsSteelMill: [],
            productData: [],
            dialogVisible: false,
            dialogTitle: '历史记录',
            formData: {
                productCode: '',
                brand: '',
                material: '',
                spec: '',
                meters: '',
                steelMill: '',
                unitWeight: ''
            },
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
            currentProduct: null,
            total: 0,
            historyData: [],
            dialogHistoryVisible: false,
        }
    },
    created() {
        this.getMaterialList()
        this.getArea()
        this.getList()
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

        // 新增模板
        handleAdd() {
            this.formData = {
                productCode: '',
                brand: '',
                material: '',
                spec: '',
                meters: '',
                steelMill: '',
                unitWeight: ''
            }
            this.currentProduct = null
            this.dialogVisible = true
        },
        // 编辑模板
        handleEdit(row) {
            this.formData = { ...row }
            this.currentProduct = row
            this.dialogVisible = true
        },
        handleSubmit(row) {
            let params = {
                material: row.material,
                receiveRegion: row.receiveRegion,
                specification: row.specification,
                dailyReferencePrice: row.dailyReferencePrice ? Number(row.dailyReferencePrice) : null,
                referenceRegionMill: row.referenceRegionMill,
                daily400EPrice: row.daily400EPrice ? Number(row.daily400EPrice) : null,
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
        handlePreview(row) {
            this.$message.info('预览功能待实现')
        },
        handleDownload(row) {
            this.$message.info('下载模板功能待实现')
        },
        handleHistoryPrice(row) {
            this.dialogHistoryVisible = true
        },
        // 删除产品
        handleDelete(row) {
            this.$confirm('确定要删除该产品吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                // 在实际应用中，这里应该调用API删除数据
                const index = this.productData.findIndex(item => item.productCode === row.productCode)
                if (index > -1) {
                    this.productData.splice(index, 1)
                }
                this.$message.success('删除成功')
            }).catch(() => {
                this.$message.info('已取消删除')
            })
        },
        // 导出
        handleExport() {
            this.download('bus/dayPricing/export', {
                ...this.queryParams
            }, `dayPricing_${new Date().getTime()}.xlsx`)
        },
        // 导入功能
        handleImport() {
            this.$message.info('导入功能待实现')
        },
        // 关闭对话框
        handleClose() {
            this.dialogVisible = false
            this.$refs.formRef && this.$refs.formRef.resetFields()
        },
        handleCloseHis() {
            this.dialogHistoryVisible = false
        },
        handleUpload() {
            this.$message.info('上传功能待实现')
        },
        // 提交表单
        submitForm() {
            this.$refs.formRef.validate((valid) => {
                if (valid) {
                    if (this.currentProduct) {
                        // 编辑模式
                        const index = this.productData.findIndex(item => item.productCode === this.currentProduct.productCode)
                        if (index > -1) {
                            this.productData[index] = { ...this.formData }
                        }
                        this.$message.success('编辑成功')
                    } else {
                        // 新增模式
                        this.productData.push({ ...this.formData })
                        this.$message.success('新增成功')
                    }
                    this.dialogVisible = false
                } else {
                    console.log('表单验证失败')
                    return false
                }
            })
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