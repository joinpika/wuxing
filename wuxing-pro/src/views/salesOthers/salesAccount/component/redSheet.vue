<!-- 登记红字结算单 -->
<template>
  <div>
    <el-dialog title="登记红字结算单" :visible.sync="dialogVisible" width="30%" top="500px" :before-close="handleClose">
      <span class="ml-20">您已发起结算单红字登记，确认提交么？</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取 消</el-button>
        <el-button type="primary" :loading="submitting" @click="handleSubmit">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { redSalesSettle } from '@/api/bus/salesSettle.js'

export default {
  data() {
    return {
      dialogVisible: false,
      ids: [],
      submitting: false
    }
  },
  methods: {
    openDialog(ids = []) {
      this.ids = Array.isArray(ids) ? ids : []
      this.dialogVisible = true
    },
    handleClose(done) {
      this.dialogVisible = false
    },
    async handleSubmit() {
      if (!this.ids.length) {
        this.$message.warning('请选择结算单')
        return
      }

      this.submitting = true
      try {
        const results = await Promise.allSettled(this.ids.map(id => redSalesSettle(id)))
        const successCount = results.filter(r => r.status === 'fulfilled' && r.value && r.value.code === 200).length
        const failCount = results.length - successCount

        if (failCount === 0) {
          this.$message.success('红字结算单登记成功！')
          this.dialogVisible = false
          this.$emit('success')
        } else {
          this.$message.error(`红字结算单登记失败：成功 ${successCount} 条，失败 ${failCount} 条`)
        }
      } finally {
        this.submitting = false
      }
    }
  }
}
</script>
<style scoped></style>
