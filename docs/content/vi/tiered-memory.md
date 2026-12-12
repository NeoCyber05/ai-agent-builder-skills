Tách context tạm của từng lượt, checkpoint theo từng thread, và bản ghi bộ nhớ dài hạn cô lập theo tenant, có nguồn gốc và TTL.

## Dùng khi
- Agent làm việc qua nhiều phiên hoặc nhiều giờ, phải nhớ lại đúng các sự thật, quyết định hay tiến độ đã kiểm chứng
- Hệ thống nhiều tenant phải ngăn rò rỉ giữa người dùng và ngăn bộ nhớ bị đầu độc lâu dài

## Tránh khi
- Việc một lượt, không có trạng thái, không cần lưu gì ngoài một HTTP request
- Lưu log hội thoại thô mãi mãi vào vector memory dài hạn mà không chọn lọc hay đặt TTL

## Vấn đề và các yếu tố cần cân nhắc
Đổ hết mọi thứ vào vector DB hoặc nhồi mọi phiên cũ vào lịch sử chat làm giảm độ liên quan, phá vỡ ranh giới giữa các tenant, và mở đường cho injection tồn tại lâu dài (`ASI06`).
- **Liên tục hay context mục dần:** Ghi chú có cấu trúc bên ngoài (`progress`, `decisions`) sống qua các lần nén và khởi động lại mà không làm phình mọi prompt.
- **Cá nhân hoá hay cô lập tenant:** Nhớ lâu dài đòi hỏi cô lập cứng theo khoá (`tenant_id`, `user_id`) và việc này phải làm ngoài LLM.
- **Thích ứng hay bộ nhớ bị đầu độc:** Ghi thẳng input bên ngoài chưa kiểm chứng vào bộ nhớ dài hạn tạo ra cửa hậu prompt injection vĩnh viễn.

## Chia trách nhiệm
- **LLM đề xuất:** Viết ghi chú ngắn có cấu trúc (checklist tiến độ, sở thích đã được xác nhận rõ ràng) hoặc truy vấn các tool bộ nhớ đã giới hạn phạm vi.
- **Code kiểm soát:** Áp 3 tầng (`Turn Window`, `Thread Checkpointer`, `Tenant-Scoped Store` theo `contracts/runtime-memory.md`), lọc `tenant_id` ngay trong câu truy vấn database *trước* khi truy xuất, gắn `provenance` + `trust_level` + `ttl`, và chặn văn bản không tin cậy sửa bộ nhớ chính sách.

## Nguyên tắc bắt buộc
- Không bao giờ gộp checkpoint ngắn hạn theo `thread_id` với bộ nhớ `Store` dùng chung giữa các phiên vào một bảng không cấu trúc.
- Luôn áp bộ lọc `tenant_id` / ACL trong điều kiện truy vấn database trước khi xếp hạng độ tương đồng.
- Gắn cho mọi bộ nhớ được lưu một `source_type` (`user_explicit | tool_verified | external_untrusted`) và thời hạn TTL.
- Khi các sự thật mâu thuẫn, dựa vào nguồn gốc và thời điểm có hiệu lực. Ghi thời điểm quan sát riêng nếu có thể có bản sửa tới muộn. Chỉ cho thông tin mới thay thế thông tin cũ khi thẩm quyền và phạm vi của nó cho phép.
- Khi gọi lại bộ nhớ, đối chiếu với bản ghi hiệu lực đó. Xoá các mục đã xoá hoặc hết hạn khỏi chỉ mục truy xuất và các cache phát sinh theo cùng chính sách lưu trữ. Việc một thông tin từng có hiệu lực không bao giờ là lý do để giữ lại dữ liệu đã bị xoá.
- Gộp bộ nhớ ngoài đường chạy chính. Một job nền giữa các phiên gộp ghi chú trùng, xử lý các fact đã bị thay thế và bỏ mục hết hạn, để lượt chạy thật chỉ việc đọc. Lần ghi khi gộp cũng đi qua cùng kiểm tra nguồn gốc và độ tin cậy như lần ghi trực tiếp.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Rò rỉ bộ nhớ giữa các tenant | Người dùng A lấy được thông tin của người dùng B từ vector index dùng chung | Bắt buộc lọc metadata theo `tenant_id` ở tầng database |
| Bộ nhớ bị đầu độc lâu dài (`ASI06`) | Một trang web không tin cậy cài một quy tắc tồn tại lâu trong bộ nhớ | Cách ly thông tin từ nguồn ngoài; chặn ghi vào bộ nhớ chính sách khi chưa kiểm chứng |

## Đánh đổi
- **Độ trễ / chi phí:** Tra cứu rẻ khi có giới hạn; tiết kiệm rất nhiều token so với phát lại lịch sử cũ.
- **Độ phức tạp:** Trung bình (schema lưu trữ 3 tầng, metadata nguồn gốc, dọn dẹp theo TTL).
- **Độ tin cậy / bảo mật:** Lớp bảo vệ quan trọng trước rò rỉ giữa tenant và injection tồn tại lâu.

## Cách kiểm chứng
- Thử truy xuất chéo tenant, một lần người dùng sửa thông tin rõ ràng, một mục đã hết hạn, và việc xoá rồi mở phiên mới. So chất lượng nhớ lại khi có và không có bộ nhớ bền.
