<!-- 登记红字结算单 -->
<template>
    <div>
        <el-dialog title="登记红字结算单" :visible.sync="dialogVisible" width="30%" top="500px" :before-close="handleClose">
            <span class="ml-20">您已发起结算单红字登记，确认提交么？</span>
            <span slot="footer" class="dialog-footer">
                <el-button @click="handleClose">取 消</el-button>
                <el-button type="primary" @click="handleSubmit">确 定</el-button>
            </span>
        </el-dialog>
    </div>
</template>
<script>
export default {
    data() {
        return {
            dialogVisible: false,
        };
    },
    methods: {
        openDialog() {
            this.dialogVisible = true;
        },
        handleClose(done) {
            this.dialogVisible = false;
        },
        handleSubmit() {
            this.$message.success('红字结算单登记成功！');
            this.dialogVisible = false;
        },
    },
};
</script>
<style scoped></style>