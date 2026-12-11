Validate tham số tool do LLM đưa ra theo schema chặt, và chỉ để code lúc chạy gắn vào thông tin xác thực, tenant và hạ tầng.

## Dùng khi
- Bất kỳ tool nào nhận tham số có cấu trúc, hoặc đụng tới dữ liệu theo tenant, credential hay filesystem
- Cần chặn việc sửa tham số qua prompt injection (giả mạo tenant ID, path traversal, giới hạn không chặn trên)

## Tránh khi
- Chat thuần văn bản một lượt, không có tool nào để gọi

## Vấn đề và các yếu tố cần cân nhắc
Cho LLM truyền thẳng `user_id`, `tenant_id`, đường dẫn file thô hoặc tham số không giới hạn vào logic backend biến prompt injection thành leo thang đặc quyền.
- **Dễ dùng cho model hay giới hạn chặt:** Schema phải dẫn model tới tham số hợp lệ (`enum`, `min/max`, `additionalProperties: false`) mà không lộ bí mật nội bộ.
- **Ranh giới tin cậy hay tiện lợi:** Danh tính và giới hạn chính sách phải lấy từ phiên của bên gọi, do code xác định, không bao giờ từ JSON model sinh ra.

## Chia trách nhiệm
- **LLM đề xuất:** Chỉ điền các tham số an toàn về mặt nghiệp vụ có trong JSON Schema công khai đã lược bỏ phần nhạy cảm.
- **Code kiểm soát:** Parse và validate input bằng schema có kiểu (Pydantic / Zod / JSON Schema) *trước* khi gọi; tự gắn `RunContext(tenant_id, user_id, auth_scope, db)` từ state lúc chạy đã xác minh; trả lỗi theo từng trường, gọn gàng khi validate thất bại.

## Nguyên tắc bắt buộc
- Không để `tenant_id`, `user_id`, `api_key`, `role` và các trần giá hay hoàn tiền do server áp xuất hiện trong schema tham số model nhìn thấy.
- Đặt `additionalProperties: false` và giới hạn trên rõ ràng (`maxLength`, `maximum`) cho mọi tool schema.
- Validate dữ liệu trả về trước khi chuyển lại cho bên gọi hoặc lưu vào state.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Giả mạo tenant ID qua prompt | Kẻ tấn công bảo model gọi `get_orders(user_id=999)` | Bỏ `user_id` khỏi schema của LLM; gắn `user_id` đã xác minh từ phiên qua DI |
| JSON tool sai định dạng không được xử lý | Harness crash vì `KeyError` / `TypeError` | Bọc bước validate schema và trả thông báo gọn theo `error_compaction` |

## Đánh đổi
- **Độ trễ / chi phí:** Validate tốn CPU không đáng kể (dưới 1ms); tránh được các lần chạy hỏng lãng phí.
- **Độ phức tạp:** Thấp; schema có kiểu tiêu chuẩn trong Python hoặc TypeScript.
- **Độ tin cậy / bảo mật:** Loại bỏ cả một nhóm lỗ hổng tiêm tham số và vượt quyền.

## Cách kiểm chứng
- Unit test phủ định xác nhận các trường lạ, số ngoài phạm vi và các lần cố ghi đè khoá context được gắn sẵn đều bị từ chối một cách tất định.
