Gắn idempotency key tất định cho tool ghi và định nghĩa hành động bù trừ, để retry hay crash không bao giờ làm thay đổi bị lặp lại.

## Dùng khi
- Bất kỳ tool nào của agent thay đổi hệ thống bên ngoài (thanh toán, email, ticket, insert database, deploy)
- Có kết hợp retry, khôi phục sau crash của durable execution, hoặc chạy tiếp sau khi người duyệt

## Tránh khi
- Tool tra cứu chỉ đọc (`GET`, `SELECT`, tìm kiếm) không có side effect bên ngoài

## Vấn đề và các yếu tố cần cân nhắc
Trong hệ thống agent, retry xảy ra ở ba tầng: tầng mạng/HTTP, tầng khôi phục worker sau crash, và chính LLM gọi lại một tool mà kết quả bị timeout.
- **Retry an toàn hay side effect bị lặp:** Retry mù quáng một thay đổi không idempotent làm hỏng trạng thái bên ngoài.
- **Key do harness tạo hay do LLM tạo:** LLM sinh key không tất định hoặc bịa UUID mới khi retry; key BẮT BUỘC phải lấy tất định từ state lúc chạy.
- **Hành động không đảo ngược được hay bù trừ kiểu saga:** Email hay webhook bên ngoài không tự rollback được; cần chặn duyệt (`approval-interrupt`) hoặc có tool bù trừ rõ ràng.

## Chia trách nhiệm
- **LLM đề xuất:** Yêu cầu thay đổi nghiệp vụ mà không đưa idempotency key nội bộ.
- **Code kiểm soát:** Tạo `idempotency_key = hash(thread_id, step_seq, tool_call_id)` (hoặc khoá tự nhiên của nghiệp vụ như `refund:{order_id}`), lưu sổ ghi các lần thực thi hoặc chuyển key cho API phía sau, và trả kết quả đã lưu khi bị phát lại trùng.

## Nguyên tắc bắt buộc
- Tính idempotency key tất định bên trong harness; không bao giờ để LLM viết hoặc sinh lại key.
- Phân loại rõ mọi tool trong hợp đồng của nó (`read_only | write_reversible | irreversible_external`).
- Với lần ghi nhiều bước hỏng giữa chừng, đăng ký handler bù trừ rõ ràng (ví dụ `release_reservation`) hoặc đưa các lời gọi không đảo ngược được ra sau bước người duyệt (HITL).

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| LLM retry lần ghi bị timeout với câu chữ hơi khác | Hệ thống phía sau tạo 2 bản ghi vì call ID đã đổi | Lấy key từ thực thể nghiệp vụ (`ticket:{incident_id}`) kèm ràng buộc unique |
| Handler cục bộ thiếu kho chống trùng | API phía sau không hỗ trợ sẵn `Idempotency-Key` | Bọc handler bằng bảng `tool_idempotency_ledger` cục bộ trong cùng transaction database |

## Đánh đổi
- **Độ trễ / chi phí:** Tối thiểu, chỉ một lần tra database cục bộ hoặc chuyển header.
- **Độ phức tạp:** Thấp tới trung bình; phải phân loại tool ghi và lưu key chống trùng.
- **Độ tin cậy / bảo mật:** Bắt buộc phải có khi dùng durable execution và retry.

## Cách kiểm chứng
- Test phát lại chạy cùng một bước hai lần sau khi giả lập mất mạng và kiểm tra chỉ đúng một lần ghi ở phía sau.
