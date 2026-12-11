Phát span OpenTelemetry GenAI theo cây cho kế hoạch, lần gọi model, tool và subagent, với payload chỉ bật khi cần, an toàn cho PII, và gắn nhãn lỗi.

## Dùng khi
- Debug nút thắt về độ trễ hay chi phí qua nhiều bước, việc toả ra nhiều subagent, hoặc lỗi của agent trên production
- Nối telemetry lúc chạy thẳng vào việc tạo bộ dữ liệu regression (`contracts/runtime-obs-eval.md`)

## Tránh khi
- Ghi PII của khách hay credential chưa che thẳng vào backend telemetry công khai

## Vấn đề và các yếu tố cần cân nhắc
Một lượt chạy của agent toả ra nhiều lần gọi LLM, tool, retry và subagent con; log văn bản phẳng không dựng lại được quan hệ nhân quả, không chia được chi phí token, và không thấy các lỗi âm thầm.
- **Chẩn đoán đầy đủ hay tuân thủ quyền riêng tư:** Ghi lại prompt và payload của tool giúp debug, nhưng lộ PII hoặc bí mật nếu không chỉ bật khi cần và không được làm sạch.
- **Chuẩn chung hay khoá vào vendor:** Phát theo semantic convention GenAI của OpenTelemetry dùng được với LangSmith, Datadog, Grafana, Jaeger và pipeline tự xây.

## Chia trách nhiệm
- **LLM đề xuất:** Làm việc bình thường, không phải tự định dạng trace ID.
- **Code kiểm soát:** Bọc mọi lượt chạy, bước lập kế hoạch, lần suy luận của model, lời gọi tool và subagent con trong các span lồng nhau (`invoke_agent -> [plan, chat, execute_tool, child invoke_agent]`), truyền `trace_id` + `thread_id` + `subagent_run_id`, ghi chỉ số token, USD, tỉ lệ trúng cache, và gắn mã kết thúc hoặc mã lỗi theo chuẩn.

## Nguyên tắc bắt buộc
- Truyền `traceparent`, `thread_id`, `run_id` và `subagent_run_id` qua các queue bất đồng bộ và ranh giới subagent.
- Trên production, việc ghi nội dung message (`gen_ai.input.messages`, `gen_ai.output.messages`) mặc định **chỉ bật khi cần và đã làm sạch PII** (`contracts/runtime-obs-eval.md`).
- Ghi nhãn kết thúc rõ ràng (`end_turn`, `max_steps_reached`, `timeout`, `loop_detected`, `approval_denied`, `policy_tripwire`) cùng số token và tỉ lệ trúng prompt cache cho mỗi span.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Span của subagent bị mồ côi | Không biết 80% token của lượt chạy thuộc worker con nào | Truyền context OTel rõ ràng qua các task `asyncio` hoặc queue |
| Ghi log bí mật hoặc PII chưa che | Tham số tool đổ bearer token hay số an sinh xã hội vào dịch vụ trace | Mặc định tắt ghi payload và có bộ lọc che tất định trên thuộc tính span |

## Đánh đổi
- **Độ trễ / chi phí:** Xuất span bất đồng bộ tốn dưới một mili giây; tiết kiệm rất nhiều giờ dò lỗi và token lãng phí.
- **Độ phức tạp:** Thấp (lớp bọc instrumentation OTel chuẩn quanh các ranh giới của harness).
- **Độ tin cậy / bảo mật:** Cho phép tối ưu dựa trên dữ liệu, phát lại sự cố và audit tuân thủ.

## Cách kiểm chứng
- Một lượt chạy mẫu tạo ra một cây trace nối liền nhau, gồm `invoke_agent` gốc, các span con `chat` và `execute_tool`, số token cache, và không có bí mật thô nào.
