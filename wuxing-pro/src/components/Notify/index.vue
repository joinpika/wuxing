<template>
  <div>
    <el-popover :width="220" :height="500" trigger="manual" placement="bottom" v-model="visible">
      <div class="iconPosition">
        <div class="pover-info" v-for="(item, index) in tableData" :key="index">
          <div class="pover-notify">
            {{ item.notifyContent }}
          </div>
          <div class="pover-con">
            <div class="pover-time">{{ gmtTimeFormatter(item.gmtTime) }}</div>
          </div>
        </div>
        <div class="check"><span @click="onCheck">查看更多 > </span></div>
      </div>
      <div slot="reference" class="bell-con" @click="onClick">
        <i class="el-icon-bell cursor" />
        <span class="numFont" v-if="total > 0">{{ total }}</span>
      </div>
    </el-popover>
  </div>
</template>

<script>
// import { messageNotify,  } from "@/api/message/index";
export default {
  data() {
    return {
      selectForm: {
        notifyType: null,
        orderCode: "",
        vin: "",
        status: 0,
        kdServiceName: "",
        companyName: "",
        pageNum: 1,
        pageSize: 5,
        appKdMessageId: "",
        cmsCode: "",
        notifyContent: "",
      },
      tableData: [{
        notifyContent: 'fsfds',
        gmtTime: '254543543'
      },
      {
        notifyContent: 'fsfds',
        gmtTime: '254543543'
      },
      {
        notifyContent: 'fsfds',
        gmtTime: '254543543'
      },
      {
        notifyContent: 'fsfds',
        gmtTime: '254543543'
      }
      ],
      totalPage: null,
      total: null,
      visible: false,
    };
  },
  created() {
    setTimeout(() => {
      this.getList();
    }, 1000);
  },
  methods: {
    onClick() {
      // this.visible = this.total > 0 ? true : false;
      this.visible = !this.visible;
    },
    getList() {
      // let query = {
      //   notifyType: this.selectForm.notifyType,
      //   orderCode: this.selectForm.orderCode,
      //   vin: this.selectForm.vin,
      //   status: this.selectForm.status,
      //   kdServiceName: this.selectForm.kdServiceName,
      //   companyName: this.selectForm.companyName,
      //   pageNum: this.selectForm.pageNum,
      //   pageSize: this.selectForm.pageSize,
      //   appKdMessageId: this.selectForm.appKdMessageId,
      //   cmsCode: this.selectForm.cmsCode,
      //   notifyContent: this.selectForm.notifyContent,
      // };
      // messageNotify(query).then((res) => {
      //   if (res.code == 0) {
      //     this.tableData = res.data.list;
      //     this.total = res.data.total;
      //     this.totalPage = res.data.totalPage;
      //     this.visible = this.total > 0 ? true : false;
      //   }
      // });
    },
    gmtTimeFormatter(val) {
      const daterc = val;
      if (daterc) {
        const dateMat = new Date(daterc);
        const Y = dateMat.getFullYear() + "-";
        const M =
          dateMat.getMonth() + 1 < 10
            ? "0" + (dateMat.getMonth() + 1) + "-"
            : dateMat.getMonth() + 1 + "-";
        const D =
          dateMat.getDate() < 10
            ? "0" + dateMat.getDate() + " "
            : dateMat.getDate() + " ";

        const H =
          dateMat.getHours() < 10
            ? "0" + dateMat.getHours() + ":"
            : dateMat.getHours() + ":";

        const F =
          dateMat.getMinutes() < 10
            ? "0" + dateMat.getMinutes() + ":"
            : dateMat.getMinutes() + ":";

        const S =
          dateMat.getSeconds() < 10
            ? "0" + dateMat.getSeconds() + ""
            : dateMat.getSeconds() + "";
        return Y + M + D + H + F + S;
      }
    },
    onCheck() {
      if (this.selectForm.pageNum <= this.totalPage) {
        this.selectForm.pageNum++;
        this.getList();
      } else {
        this.$message.error("当前已是最后一页！");
        return;
      }
    },
  },
};
</script>


<style scoped>
.bell-con {
  position: relative;
  width: 35px;
}

.pover-notify {
  padding-right: 10px;
}

.numFont {
  background: #ff4949;
  border-radius: 10px;
  position: absolute;
  left: 15%;
  color: #fff;
  line-height: 21px;
  padding: 1px 3px;
  font-size: 10px;
  cursor: pointer;
}

.cursor {
  position: relative;
  cursor: pointer;
  font-size: 20px;
  font-weight: bold;
  display: inline-block;
}

.iconPosition {
  max-height: 300px;
  overflow: auto;
}

.pover-info {
  margin-bottom: 8px;
  font-size: 11px;
}

.pover-con {
  margin-top: 5px;
  padding-right: 10px;
}

.pover-time {
  color: gray;
  font-size: 10px;
}

::-webkit-scrollbar {
  width: 7px;
  height: 10px;
}

::-webkit-scrollbar-thumb {
  background-color: #f0f0f5;
  border-radius: 32px;
}

.check {
  position: absolute;
  bottom: 0;
  background: #fff;
  color: #1890ff;
  cursor: pointer;
  font-size: 11px;
  padding: 4px 35%;
}

.isRead {
  color: gray;
}
</style>
