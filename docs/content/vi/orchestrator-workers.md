Một orchestrator trung tâm chia nhỏ việc mở, giao cho các subagent độc lập có context riêng, rồi tổng hợp các phát hiện đã kiểm chứng.

## Dùng khi
- Việc chủ yếu là đọc, rẽ nhánh linh hoạt qua nhiều nguồn độc lập, tổng lại vượt quá một context window
- Giá trị của việc đủ lớn để chấp nhận tốn khoảng 15 lần token so với chat, đổi lấy độ rộng song song và context tách biệt

## Tránh khi
- Các việc con cùng sửa một trạng thái chung (ví dụ sửa các module code dính chặt nhau, nơi các quyết định ngầm va chạm)
- Một agent đơn có nén context, hoặc một workflow song song cố định, đã giải quyết được

## Vấn đề và các yếu tố cần cân nhắc
Một context window duy nhất là nút thắt cho việc nghiên cứu rộng, nhưng các framework multi-agent làm hời hợt thường hỏng vì giả định lệch nhau, làm trùng việc và token tăng mất kiểm soát.
- **Sức chứa context hay chi phí token:** Worker song song xử lý được nhiều bằng chứng độc lập hơn trong một lượt chạy, nhưng nhân bản context, suy luận và tổng hợp. Anthropic ghi nhận khoảng 15 lần token so với chat cho workload nghiên cứu multi-agent của họ, và khoảng 4 lần cho agent đơn trong cùng bối cảnh. Hãy đo trên việc của bạn.
- **Cô lập song song hay nhất quán khi ghi chung:** Toả ra để đọc thì hợp với cửa sổ subagent riêng; việc ghi dính nhau thì khổ vì các quyết định ngầm mâu thuẫn (Cognition 2025).
- **Giao việc linh hoạt hay lỗi phối hợp (`MAST FC1–FC3`):** Lời giao việc mơ hồ dẫn tới lặp bước, tìm trùng và dừng quá sớm.

## Chia trách nhiệm
- **LLM đề xuất:** Orchestrator chia mục tiêu thành các brief không chồng lấn cho subagent (mục tiêu, định dạng output, phạm vi tool, ranh giới dừng rõ ràng) và tổng hợp các bản tóm tắt gửi về.
- **Code kiểm soát:** Giới hạn `max_subagents`, `max_turns_per_worker` và tổng ngân sách token/USD; cô lập quyền tool của subagent (chỉ đọc khi có thể); gắn `subagentRunId` vào telemetry; và theo dõi các lỗi một phần.

## Nguyên tắc bắt buộc
- Mỗi brief giao việc phải ghi **ranh giới phạm vi, schema output mong đợi, và những gì KHÔNG được làm trùng**.
- Với việc khám phá, worker chỉ được đọc hoặc ghi trong vùng riêng, để hai worker không bao giờ ghi đè lên cùng một thứ.
- Trả về kết quả tổng hợp gọn (kèm trích dẫn, đường dẫn) thay vì nguyên transcript của worker (`subagent-isolation`).

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Giả định ngầm mâu thuẫn | Hai worker viết code tạo ra hai interface không khớp nhau | Giữ việc ghi dính nhau trong một agent tuần tự kèm nén context |
| Làm trùng song song, chi phí tăng vọt | 5 worker tìm cùng một câu truy vấn, đốt hơn 15 lần token | Brief không chồng lấn rõ ràng và trần cứng cho tổng token và số nhánh |

## Đánh đổi
- **Độ trễ / chi phí:** Token rất cao (khoảng 15 lần chat thường); thời gian chờ giảm nhờ worker chạy song song.
- **Độ phức tạp:** Cao (đặc tả phối hợp, phân bổ ngân sách, tổng hợp khi thiếu phần, tracing).
- **Độ tin cậy / bảo mật:** Phải tách worker đọc dữ liệu không tin cậy khỏi tool ghi có đặc quyền (`break-lethal-trifecta`).

## Cách kiểm chứng
- Eval multi-agent kiểm tra cả độ chính xác kết quả cuối lẫn tỉ lệ làm trùng giữa các worker và tổng USD mỗi lượt chạy, so với một agent đơn.
