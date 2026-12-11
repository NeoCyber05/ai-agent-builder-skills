Gọi LLM một lần, kèm sẵn dữ liệu truy xuất phù hợp, tool có schema rõ ràng và bộ nhớ đúng phạm vi, trước khi nghĩ tới chuyện cho agent tự chạy nhiều bước.

## Dùng khi
- Việc chỉ cần một lượt (phân loại, trích thông tin, tóm tắt, tra một lần) và có thể xử lý theo cách tất định
- Bạn cần một mốc so sánh dễ đoán trước khi quyết định có đáng làm vòng lặp tự chủ hay không

## Tránh khi
- Việc đòi hỏi dò tìm qua nhiều bước mà không biết trước kết quả trung gian
- Quy trình nhiều bước cần lưu checkpoint an toàn qua những lần tạm dừng dài

## Vấn đề và các yếu tố cần cân nhắc
Nhiều đội vội dựng agent tự chạy vòng lặp, trong khi chỉ cần một lần gọi model có ràng buộc, bọc trong code tất định, là đã nhanh hơn, rẻ hơn và dễ test hơn.
- **Đơn giản hay linh hoạt:** Ít lần gọi LLM thì không có rủi ro vòng lặp chạy lệch hướng (`FM-1.3`), nhưng cũng không tự điều chỉnh được khi gặp phụ thuộc nhiều bước chưa biết trước.
- **Chi phí, độ trễ hay quyền tự chủ:** Một lần gọi tránh được việc lặp lại tool schema, lịch sử và output qua từng vòng. Hãy đo chênh lệch trên đúng workload của bạn.
- **Tất định hay khám phá:** Structured output và context lấy sẵn giúp code nắm toàn quyền phần xử lý phía sau.

## Chia trách nhiệm
- **LLM đề xuất:** Trả về JSON có cấu trúc (`enum`, các trường trích ra, hoặc một đề xuất gọi tool), chỉ dựa trên context đã được ghép sẵn.
- **Code kiểm soát:** Lấy sẵn context đã kiểm chứng, validate JSON theo schema, gọi API phía sau theo cách tất định, và đẩy kết quả có độ tin cậy thấp sang hàng chờ dự phòng.

## Nguyên tắc bắt buộc
- Chạy các bộ lọc tất định (regex, luật, tra database) bằng code thường *trước* khi gọi LLM.
- Ép output theo JSON Schema hoặc `enum` thay vì đi parse văn xuôi.
- Kết quả có `confidence < threshold` hoặc sai schema thì chuyển sang retry tất định hoặc hàng chờ người xem.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Chỉ dặn schema trong prompt rồi tự parse | Markdown fence hoặc văn xuôi làm hỏng `json.loads()` | Dùng structured output của provider và retry khi validate schema thất bại |
| Thiếu bộ lọc tất định phía trước | Tốn token LLM cho spam hoặc trường hợp đã có luật | Chạy luật rẻ, tất định trước |

## Đánh đổi
- **Độ trễ / chi phí:** Thấp nhất có thể (một lần gọi; dưới một giây với model nhỏ).
- **Độ phức tạp:** Tối thiểu; unit test dễ với fixture cố định.
- **Độ tin cậy / bảo mật:** Dễ đoán nhất; không có vòng lặp chạy mất kiểm soát và ít bề mặt prompt injection hơn.

## Cách kiểm chứng
- Đo confusion matrix, Macro-F1 hoặc độ chính xác từng trường một cách tất định trên bộ fixture đã gán nhãn.
- Không cần framework agent nhiều bước nào để phục vụ request.
