import request from "@/utils/request";

// 查询客户台账列表
export function listCustomerLedger(query) {
  return request({
    url: "/bus/BusCustomerLedger/list",
    method: "get",
    params: query,
  });
}
