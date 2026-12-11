Lưu checkpoint từng bước một cách nguyên tử, hoặc lịch sử workflow tất định, để agent sống sót qua việc worker crash và những lần chờ người duyệt rất lâu.

## Dùng khi
- Việc kéo dài qua nhiều lượt hoặc nhiều phút, hoặc dừng vô thời hạn để chờ người duyệt (`awaiting_human`)
- Container khởi động lại hoặc worker timeout phải chạy tiếp từ bước đã xong gần nhất, không chạy lại các bước LLM hay bước ghi tốn kém

## Tránh khi
- Endpoint nhanh, một request, không trạng thái (dưới 15 giây), nơi retry cả request vừa an toàn vừa dễ
- Script cục bộ Tier 0, nơi thêm database checkpoint chỉ làm cài đặt rườm rà

## Vấn đề và các yếu tố cần cân nhắc
Agent trộn các lần gọi LLM bên ngoài chậm, các tool thay đổi trạng thái, và những lần chờ người kéo dài vài phút tới vài ngày; giữ state đó trong RAM của tiến trình thì chắc chắn mất dữ liệu khi deploy hoặc crash.
- **Chịu lỗi hay hạ tầng nặng nề:** Checkpoint theo super-step trên database nhẹ (Postgres/SQLite) đủ cho hầu hết ứng dụng; Temporal thêm khả năng phát lại phân tán cho workflow quan trọng hoặc kéo dài nhiều ngày.
- **Phát lại an toàn hay side effect:** Chạy tiếp một bước bị crash mà không có idempotency key sẽ gây thanh toán hoặc email trùng (`requires: idempotent-effects`).
- **Phản hồi lệnh huỷ hay độ bền:** Lượt chạy đang dừng trên đĩa phải kiểm tra trạng thái huỷ trước khi chạy tiếp.

## Chia trách nhiệm
- **LLM đề xuất:** Sinh kết quả từng bước và đề xuất tool, không biết gì về việc tiến trình worker khởi động lại.
- **Code kiểm soát:** Gán `step_seq` tăng dần cho mỗi `thread_id`, commit `SessionCheckpoint` nguyên tử vào kho bền sau mỗi lượt LLM hoặc bước tool, kiểm tra `cancel_requested_at` trước khi đi tiếp, và khôi phục đúng state khi chạy tiếp (`contracts/runtime-backend.md`).

## Nguyên tắc bắt buộc
- Không bao giờ chỉ giữ state agent nhiều bước đang chạy hoặc interrupt đang chờ người trong biến bộ nhớ (`dict`/`Map`).
- Commit checkpoint *trước khi* đưa ra interrupt `awaiting_human`, và kiểm tra `pending_interrupt_id` nguyên tử khi chạy tiếp.
- Tách state workflow tất định khỏi các hoạt động LLM/tool không tất định để việc phát lại không bao giờ lặp side effect.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Chạy lại bước ghi đã xong khi khôi phục sau crash | Khách bị trừ tiền hoặc nhận email hai lần sau khi khởi động lại | Commit `step_seq` nguyên tử cùng với `idempotent-effects` |
| Tranh chấp giữa hai lần resume hoặc lệnh huỷ tới muộn | Hai HTTP call đồng thời chạy tiếp cùng một lượt đang bị dừng | Optimistic lock hoặc ràng buộc unique trên `(thread_id, interrupt_id, resolved_at)` |

## Đánh đổi
- **Độ trễ / chi phí:** Một lần ghi database nhỏ (khoảng 2 tới 10ms) mỗi super-step; tránh lặp lại các lượt LLM đắt tiền khi gặp lỗi tạm thời.
- **Độ phức tạp:** Trung bình (schema checkpoint, phiên bản tuần tự hoá, khoá khi chạy tiếp).
- **Độ tin cậy / bảo mật:** Bắt buộc với hệ thống Tier 1/2 chạy lâu và có người tham gia (HITL).

## Cách kiểm chứng
- Integration test giết worker giữa bước 2 và bước 3, khởi động lại worker, và xác nhận bước 3 hoàn thành mà không chạy lại bước 1 và 2.
