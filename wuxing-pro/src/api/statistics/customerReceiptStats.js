import request from "@/utils/request";

export function listCustomerReceiptStats(query) {
  return request({
    url: "/statistics/customer/receiptInvoice",
    method: "get",
    params: query,
  });
}
