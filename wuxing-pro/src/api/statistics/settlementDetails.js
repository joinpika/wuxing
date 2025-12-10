import request from "@/utils/request";

export function listSettlementDetails(query) {
  return request({
    url: "/bus/salesInvoiceProduct/customerSettleStats",
    method: "get",
    params: query,
  });
}
