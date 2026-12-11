Tách riêng phần điều phối tất định của harness, log phiên bền vững và sandbox chạy tool, đặt chúng quanh model.

## Dùng khi
- Xây hoặc gia cố bất kỳ agent nhiều lượt có dùng tool nào, vượt quá mức một lần gọi API đơn giản
- Muốn việc đổi model hay đổi prompt không đụng tới state bền, cổng phân quyền và việc chạy code trong sandbox

## Tránh khi
- Việc chỉ cần structured output, không có trạng thái, không tool, không vòng đời nhiều bước
- Tự dựng framework riêng trong khi một SDK hay runtime có sẵn đã cung cấp đủ những gì cần

## Vấn đề và các yếu tố cần cân nhắc
Chỉ viết prompt thì không áp được các bất biến lúc chạy, không xử lý được tiến trình bị crash, không khoanh vùng được lệnh shell và không phân quyền được.
- **Đổi model linh hoạt hay runtime ổn định:** Tách harness ra cho phép đổi model mà không phải viết lại phần lưu state, retry hay kiểm tra quyền.
- **Cô lập an toàn hay tốc độ phát triển:** Chạy code hoặc tool file trong sandbox tốn công cài đặt hơn, nhưng chặn được RCE (`ASI05`).
- **Tự xây hay dùng lại:** Vòng lặp tự viết tối giản rất hợp với luồng đơn giản Tier 0/1; đồ thị phân tán phức tạp thì đáng dùng Temporal hoặc LangGraph.

## Chia trách nhiệm
- **LLM đề xuất:** Nhận `TurnInput`, đề xuất văn bản hoặc lời gọi tool có cấu trúc (`contracts/agent-harness.md`).
- **Code kiểm soát:** Quản lý ba lớp tách bạch: (1) **Loop Harness** (ghép context, ngân sách, validate, phân quyền), (2) **Append-Only Session Store** (`thread_id`, checkpoint), và (3) **Sandboxed Tool Executor** (timeout, cô lập, che dữ liệu nhạy cảm).

## Nguyên tắc bắt buộc
- Đừng tin lời model sẽ tự tôn trọng giới hạn bước, ngân sách chi phí, phạm vi quyền hay ranh giới sandbox; mọi kiểm tra phải nằm trong code của harness.
- Xử lý rõ ràng mọi `stop_reason` / `finish_reason` của provider (nhất là `max_tokens` và `refusal`) để vòng lặp không bao giờ gửi lượt sai định dạng.
- Với workload Tier 1/2, chạy shell hoặc code trong container/sandbox có giới hạn mạng và filesystem.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Thiếu nhánh xử lý `max_tokens` | Lời gọi tool bị cắt ngang gửi `tool_results` rỗng, API báo lỗi 400 | Rẽ nhánh rõ ràng cho mọi `stop_reason` không phải tool use |
| Logic dính chặt vào framework | Logic nghiệp vụ gắn với mảng chat tạm của một vendor | Dùng ranh giới chuẩn `contracts/agent-harness.md` |

## Đánh đổi
- **Độ trễ / chi phí:** Code harness gần như không tốn CPU; sandbox khởi động nguội thêm dưới một giây khi cô lập.
- **Độ phức tạp:** Trung bình; hoàn vốn ngay khi debug, audit hay chuyển framework.
- **Độ tin cậy / bảo mật:** Lớp nền cho độ tin cậy trên production và nguyên tắc Least Agency (`OWASP ASI`).

## Cách kiểm chứng
- Bộ unit test và test cố ý gây lỗi cho harness xác nhận giới hạn bước, cách xử lý `max_tokens`, việc từ chối tool không được phép và việc trả lỗi gọn gàng.
