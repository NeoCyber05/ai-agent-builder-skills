Dựa vào câu chữ trong system prompt thay vì code server tất định để áp quyền, phạm vi tenant và giới hạn chi tiêu.

## Dấu hiệu
- Giới hạn tiền (`refund <= $50`), tenant ID hoặc kiểm soát truy cập chỉ nằm trong văn bản system prompt
- JSON schema mà LLM điền được để lộ `user_id`, `tenant_id`, hoặc chuỗi SQL/shell thô

## Vì sao hỏng
System prompt chỉ là gợi ý định hướng mang tính xác suất, không phải ranh giới bảo mật. Bất kỳ jailbreak hay indirect injection nào cũng có thể dụ model vượt qua giới hạn viết bằng chữ hoặc sửa tham số `tenant_id`.

## Dấu hiệu khi audit
- Ràng buộc bảo mật chỉ có trong chuỗi prompt, không có assertion tương ứng trong handler tool viết bằng Python/TS.
- Schema của LLM có `user_id`, `role`, `tenant_id`, hoặc đường dẫn file hay lệnh tuỳ ý mà không có sandbox hay DI gắn vào.

## Cách sửa
Chuyển toàn bộ danh tính, phạm vi tenant, kiểm tra đường dẫn/SSRF và ngưỡng chính sách dạng số vào code tất định của harness hoặc tool (`typed-tool-contracts`, `tool-authz-zero-trust`).
