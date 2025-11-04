<!-- 供应商信息 -->
<template>
    <div class="container">
        <!-- 搜索区域 -->
        <div class="form-head mb-10">
            <el-form :inline="true" :model="searchForm" :label-width="labelWidth">
                <el-form-item label="供应商名称：">
                    <el-input v-model="searchForm.supplierName" placeholder="请输入" class="search-input" />
                </el-form-item>
                <el-form-item label=" ">
                    <el-button type="primary" @click="getList">搜索</el-button>
                    <el-button @click="handleReset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 操作按钮区域 -->
        <div class="form-function">
            <el-button type="primary" @click="handleEdit('add', '')">新增</el-button>
        </div>

        <!-- 产品信息表格 -->
        <div class="form-table">
            <el-table :data="pagedProductData" style="width: 100%" :header-cell-style="{ backgroundColor: '#f5f7fa' }">
                <el-table-column prop="supplierName" label="供应商名称" align="center">
                    <template slot-scope="scope">
                        <el-link type="primary" @click="handleDetail(scope.row)">{{ scope.row.supplierName }}</el-link>
                    </template>
                </el-table-column>
                <el-table-column prop="supplierCode" label="供应商编码" width="150" align="center" />
                <el-table-column prop="detailedAddress" label="地址" width="170" align="center" />
                <el-table-column prop="contactPerson" label="联系人" width="150" align="center" />
                <el-table-column prop="contactPhone" label="联系电话" width="150" align="center" />
                <el-table-column label="操作" width="350" fixed="right" align="center">
                    <template slot-scope="scope">
                        <el-button size="small" type="text" @click="handleView(scope.row)">查看</el-button>
                        <el-button size="small" type="text" @click="handleEdit('edit', scope.row)">编辑</el-button>
                        <el-button size="small" type="text" @click="handleDelete(scope.row)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="text-right mt-10">
                <el-pagination layout="total, sizes, prev, pager, next, jumper" :total="total"
                    :page-size.sync="searchForm.pageSize" :current-page.sync="searchForm.pageNum"
                    @size-change="handleSizeChange" @current-change="handleCurrentChange" />
            </div>
        </div>
        <!-- 新增 -->
        <add-supplier ref="addSupplierRef" />
    </div>
</template>

<script>
import { listSteelMill, delSteelMill } from '@/api/bus/steelMill.js'
import addSupplier from './components/addSupplier.vue'
export default {
    components: {
        addSupplier
    },
    data() {
        return {
            labelWidth: '120px',
            searchForm: {
                supplierName: '',
                pageNum: 1,
                pageSize: 10,
            },
            total: 0,
            pagedProductData: [
                {
                    supplierCode: '01',
                    supplierName: '江苏',
                    detailedAddress: '江苏省无锡市滨湖区',
                    contactPerson: '张三',
                    contactPhone: '13800000000',
                    id: 1,
                },
                {
                    supplierCode: '02',
                    supplierName: '中国',
                    detailedAddress: '中国北京市海淀区',
                    contactPerson: '李四',
                    contactPhone: '13900000000',
                    id: 2,
                },
                {
                    supplierCode: '03',
                    supplierName: '上海',
                    detailedAddress: '上海市浦东新区',
                    contactPerson: '王五',
                    contactPhone: '13600000000',
                    id: 3,
                }
            ],
        }
    },
    created() {
        this.getList()
    },
    methods: {
        // 搜索功能
        getList() {
            listSteelMill(this.searchForm).then(res => {
                console.log(res, '=======resssss')
                // this.pagedProductData = res.data
            })
        },
        // 重置搜索条件
        handleReset() {
            this.searchForm = {
                supplierName: '',
                pageNum: 1,
                pageSize: 10,
            }
        },
        handleDetail(row) {
            this.$router.push({
                path: '/basicInfo/supplierDetail',
                query: {
                    id: row.id
                }
            })
        },
        // 编辑客户
        handleEdit(type, row) {
            this.$refs.addSupplierRef.openDialog(type, row)
        },
        // 查看产品
        handleView(row) {
            // this.$message.info('查看供应商详情')
            // this.$router.push({
            //     path: '/basicInfo/supplierDetail',
            //     query: {
            //         id: row.id
            //     }
            // })
        },
        handlePreview(row) {
            this.$message.info('预览功能待实现')
        },
        handleDownload(row) {
            this.$message.info('下载模板功能待实现')
        },
        // 删除产品
        handleDelete(row) {
            this.$confirm('确定要删除该产品吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                delSteelMill(row.id).then(res => {
                    console.log(res, '=======删除')
                    if (res.code === 200) {
                        this.$message.success('删除成功')
                        this.getList()
                    }
                })
            }).catch(() => {
                this.$message.info('已取消删除')
            })
        },
        // 标记功能
        handleExport() {
            this.$message.info('标记功能待实现')
        },
        // 导入功能
        handleImport() {
            this.$message.info('导入功能待实现')
        },
        handleSizeChange(val) {
            this.searchForm.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.searchForm.pageNum = val
            this.getList()
        },
    }
}
</script>

<style scoped>
.search-input {
    width: 220px;
}


.el-button {
    margin-right: 10px;
}

.upload-button {
    width: 100px;
}

.form-font {
    font-weight: bold;
    color: #000;
    margin-bottom: 10px;
}
</style>