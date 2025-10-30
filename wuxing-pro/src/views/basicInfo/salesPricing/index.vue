<template>
    <div class="container">
        <!-- 用于Excel导出的组件，默认隐藏 -->
        <vue-json-excel
            v-if="showExcelExport"
            :data="exportData"
            :fields="excelFields"
            :filename="'import_result_' + new Date().getTime()"
            worksheet="导入结果"
            class="hidden"
            ref="excelExport"
        ></vue-json-excel>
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
        <div class="form-function btn-group">
            <el-upload v-loading="uploadLoading" action="none" :before-upload="beforeUpload" :auto-upload="true"
                :show-file-list="false" :http-request="upLoadExcel" class="inline-block" :file-list="fileList"
                :headers="headersObj" accept=".xlsx,.xls">
                <el-button icon="el-icon-upload" class="form-btn" type="warning" plain>
                    导入
                </el-button>
            </el-upload>
            <el-button type="primary" icon="el-icon-download" class="form-btn" plain
                @click="handleExport">导出</el-button>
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
                        <span v-if="!isEdit">{{ scope.row.referenceRegionMill }}</span>
                        <el-input v-else v-model="scope.row.referenceRegionMill" placeholder="请输入"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="dailyFourEPrice" label="每日400E网价" width="200" align="center">
                    <template slot-scope="scope">
                        <span v-if="!isEdit">{{ scope.row.dailyFourEPrice }}</span>
                        <el-input v-else v-model="scope.row.dailyFourEPrice" placeholder="请输入"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="basePremium" label="基础加价" width="200" align="center">
                    <template slot-scope="scope">
                        <span v-if="!isEdit">{{ scope.row.basePremium }}</span>
                        <el-input v-else v-model="scope.row.basePremium" placeholder="请输入"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="freightCost" label="运费" width="200" align="center">
                    <template slot-scope="scope">
                        <span v-if="!isEdit">{{ scope.row.freightCost }}</span>
                        <el-input v-else v-model="scope.row.freightCost" placeholder="请输入"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="priceGap" label="极差" width="200" align="center">
                    <template slot-scope="scope">
                        <span v-if="!isEdit">{{ scope.row.priceGap }}</span>
                        <el-input v-else v-model="scope.row.priceGap" placeholder="请输入"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="updatedBy" label="更新人" width="200" align="center"></el-table-column>
                <el-table-column prop="updatedTime" label="更新时间" width="200" align="center"></el-table-column>
                <el-table-column label="操作" width="350" fixed="right" align="center">
                    <template slot-scope="scope">
                        <el-button size="small" type="text" v-if="isEdit"
                            @click="handleSubmit(scope.row)">保存</el-button>
                        <el-button size="small" type="text" @click="handleEdit(scope.row)">编辑</el-button>
                        <el-button size="small" type="text" v-if="isEdit"
                            @click="handleCancel(scope.row)">取消</el-button>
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
        <el-dialog :title="dialogTitle" :visible.sync="dialogHistoryVisible" width="70%" :before-close="handleClose">
            <el-table :data="historyData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column prop="material" label="材质" align="center"></el-table-column>
                <el-table-column prop="receiveRegion" label="收货区域" align="center"></el-table-column>
                <el-table-column prop="specification" label="规格" align="center"></el-table-column>
                <el-table-column prop="dailyReferencePrice" label="当日参考价" width="170" align="center"></el-table-column>
                <el-table-column prop="referenceRegionMill" label="参考区域+钢厂" width="170"
                    align="center"></el-table-column>
                <el-table-column prop="dailyFourEPrice" label="每日400E网价" width="170" align="center"></el-table-column>
                <el-table-column prop="basePremium" label="基础加价" align="center"></el-table-column>
                <el-table-column prop="freightCost" label="运费" align="center"></el-table-column>
                <el-table-column prop="priceGap" label="极差" align="center"></el-table-column>
                <el-table-column prop="updatedBy" label="更新人" align="center"></el-table-column>
                <el-table-column prop="updatedTime" label="更新时间" width="170" align="center"
                    fixed="right"></el-table-column>
            </el-table>
            <div slot="footer" style="text-align: center;">
                <el-button @click="handleClose" style="width:110px">返回</el-button>
            </div>
        </el-dialog>

    </div>
</template>

<script>
import { getToken } from '@/utils/auth'
import { listSalesPricing, listSalesPricingArea, listBusDayPricingHistory, importBusDayPricing } from '@/api/bus/salesPricing'
import { listDayPricing, updateDayPricing, delDayPricing, } from '@/api/bus/dayPricing.js'
import VueJsonExcel from 'vue-json-excel'
export default {
    components: {
        VueJsonExcel
    },
    data() {
        return {
            labelWith: '100px',
            searchForm: {
                material: null,
                receiveRegion: null,
                pageNum: 1,
                pageSize: 10, // 每页条数
            },
            isEdit: false,
            optionsMaterial: [],
            optionsSteelMill: [],
            productData: [],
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
            uploadLoading: false,
            fileList: [],
            headersObj: {
                Authorization: 'Bearer ' + getToken()
            },
            // 导出相关配置
            showExcelExport: false,
            exportData: [],
            excelFields: {
                '材质': 'material',
                '收货区域': 'receiveRegion',
                '规格': 'specification',
                '当日参考价': 'dailyReferencePrice',
                '参考区域+钢厂': 'referenceRegionMill',
                '每日400E网价': 'dailyFourEPrice',
                '基础加价': 'basePremium',
                '运费': 'freightCost',
                '极差': 'priceGap',
                '更新人': 'updatedBy',
                '更新时间': 'updatedTime'
            },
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
        beforeUpload(file) {
            const that = this
            this.$nextTick(function () {
                that.uploadLoading = true
            })

            if (file.size >= 10971520) {
                this.$message.warning('文件大小不超过10M')
                this.$nextTick(function () {
                    that.uploadLoading = false
                })
                return false
            }
            const typeList = ['xls', 'xlsx']

            if (!typeList.includes(file.name.split('.').pop())) {
                this.$message.warning('请检查上传的文件格式')
                this.$nextTick(function () {
                    that.uploadLoading = false
                })
                return false
            }
        },
        upLoadExcel(file) {
            const that = this
            const formData = new FormData()
            formData.append('file', file.file)
            if (file.file) {
                const uploadPromise = importBusDayPricing(formData)
                const timeoutPromise = new Promise(
                    (_, reject) => setTimeout(() => reject(new Error('请求超时')), 180000) // 180000 毫秒 = 3 分钟
                )
                Promise.race([uploadPromise, timeoutPromise])
                    .then((res) => {
                        if (res != undefined) {
                            this.getList()
                            this.$message.success('导入数据成功！')
                            
                            // 导入成功后将返回的数据导出到Excel
                            if (res.data && Array.isArray(res.data)) {
                                this.exportData = res.data
                                this.showExcelExport = true
                                this.$nextTick(() => {
                                    // 触发导出按钮的点击事件
                                    if (this.$refs.excelExport) {
                                        this.$refs.excelExport.$el.click()
                                    }
                                    // 重置导出状态
                                    setTimeout(() => {
                                        this.showExcelExport = false
                                        this.exportData = []
                                    }, 1000)
                                })
                            }
                            
                            that.$nextTick(function () {
                                that.uploadLoading = false
                            })
                        }
                    })
                    .catch((error) => {
                        that.$nextTick(function () {
                            that.uploadLoading = false
                        })
                        if (error.message === '请求超时') {
                            this.$message.error('导入数据超时，请稍后重试。')
                        } else {
                            this.$message.error('导入失败')
                        }
                    })
            } else {
                this.$message.error('导入失败')
            }
        },
        // 编辑模板
        handleEdit(row) {
            this.isEdit = true
        },
        handleCancel(row) {
            this.getList()
            this.isEdit = false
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
                    this.isEdit = false
                    this.$message.success('更新成功')
                    this.getList()
                }
            })
        },
        // 历史价格
        handleHistoryPrice(row) {
            listBusDayPricingHistory({ id: row.id }).then(res => {
                if (res.code === 200) {
                    this.historyData = res.rows
                }
            })
            this.dialogHistoryVisible = true
        },
        // 删除产品
        handleDelete(row) {
            this.$confirm('确定要删除该产品吗？', '删除', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                delDayPricing(row.id).then(res => {
                    if (res.code === 200) {
                        this.$message.success('删除成功')
                        this.getList()
                    }
                })
            }).catch(() => {
                this.$message.info('已取消删除')
            })
        },
        // 导出
        handleExport() {
            this.download('bus/dayPricing/export', {
                ...this.searchForm
            }, `dayPricing_${new Date().getTime()}.xlsx`)
        },
        handleClose() {
            this.dialogHistoryVisible = false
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
.btn-group {
    display: flex;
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

.hidden {
    display: none;
}
</style>