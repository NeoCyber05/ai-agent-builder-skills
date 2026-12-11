Gộp các endpoint API cấp thấp thành tool theo đúng việc cần làm, trả về context ngắn gọn, có phân trang, người đọc hiểu được.

## Dùng khi
- Bọc REST/SQL API hoặc xây MCP server cho agent
- Agent tốn lượt vì phải nối 5 lời gọi CRUD vặt, hoặc ngập trong JSON thô 50KB

## Tránh khi
- Lớp bọc mỏng nội bộ được yêu cầu làm SDK lập trình chung, không phải tool cho agent
- Gộp các side effect ghi không liên quan làm che mất ranh giới quyền nguy hiểm (giữ riêng các thao tác sửa đổi rủi ro cao)

## Vấn đề và các yếu tố cần cân nhắc
Tạo một tool cho mỗi endpoint microservice buộc model phải tự nối dữ liệu qua nhiều bước bằng ngôn ngữ tự nhiên, dễ vỡ, và phải đọc UUID khó hiểu cùng dữ liệu thừa.
- **Dễ dùng cho agent hay giống hệt API:** Tool cấp workflow (ví dụ `lookup_customer_summary` thay cho `get_id` + `get_profile` + `list_orders`) giảm một nửa số lượt và số lỗi.
- **Tiết kiệm token hay đầy đủ:** Trả các trường có nghĩa, ngắn gọn tiết kiệm hàng nghìn token; hỗ trợ `response_format: concise | detailed` và phân trang để xử lý ca đặc biệt.
- **Gộp tool hay least privilege:** Không bao giờ gộp tra cứu chỉ đọc và thao tác ghi không đảo ngược được vào một tool mơ hồ.

## Chia trách nhiệm
- **LLM đề xuất:** Gọi tool cấp cao theo việc, dùng tham số có nghĩa trong nghiệp vụ và các trường tuỳ chọn `response_format` hoặc bộ lọc.
- **Code kiểm soát:** Nối các lời gọi nội bộ nhiều bước trọn vẹn trong code tất định, đổi UUID khó hiểu thành tên và trạng thái người đọc hiểu được, phân trang kết quả, và giới hạn số byte output kèm gợi ý đọc tiếp rõ ràng.

## Nguyên tắc bắt buộc
- Đặt namespace cho tên tool theo lĩnh vực hoặc server (`orders.get_summary`, `git.search_code`) để các tool không bị nhầm với nhau.
- Giới hạn mọi kết quả liệt kê hoặc tìm kiếm (`limit` + `next_cursor` + thông báo `truncated: true`) và bỏ các trường null hoặc metadata nội bộ.
- Ghi các ca biên của tham số, đơn vị và các lựa chọn loại trừ nhau ngay trong mô tả trường của JSON Schema.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Context nổ tung vì tool không phân trang | `list_tickets` trả 400KB JSON làm hỏng lượt chạy | Bắt buộc `limit` phía server, chỉ lấy các trường cần, kèm gợi ý khi bị cắt |
| Nhầm tool, chọn sai tool | 35 tool `get_*` / `fetch_*` chồng chéo nhau | Gộp lại còn tối đa 10 đến 15 tool theo lĩnh vực, không chồng chéo, namespace rõ ràng |

## Đánh đổi
- **Độ trễ / chi phí:** Giảm mạnh số lượt LLM, độ trễ và token đầu vào.
- **Độ phức tạp:** Thấp (một lớp gộp mỏng trong code tất định).
- **Độ tin cậy / bảo mật:** Tách gọn workflow đọc an toàn khỏi các tool ghi hẹp.

## Cách kiểm chứng
- Đường đi trong eval cho thấy số lần gọi tool trung bình mỗi việc giảm và không còn lần crash nào vì kết quả quá lớn.
