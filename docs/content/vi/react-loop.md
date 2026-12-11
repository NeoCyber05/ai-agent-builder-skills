Xen kẽ suy luận của model, gọi tool có kiểu và đọc kết quả từ môi trường, trong một vòng lặp bị harness giới hạn chặt, cho tới khi xong.

## Dùng khi
- Chuỗi lời gọi tool cần thiết phụ thuộc vào kết quả tìm kiếm hoặc kết quả trung gian từ môi trường
- Một agent tập trung với bộ tool gọn gàng giải được bài toán mà không cần thêm chi phí multi-agent

## Tránh khi
- Đã biết trước đường đi của workflow (dùng `prompt-chaining` hoặc `augmented-llm`)
- Cần đọc rộng và song song tới mức tràn một context window (cân nhắc `orchestrator-workers`)

## Vấn đề và các yếu tố cần cân nhắc
Script cố định không lường hết mọi nhánh chẩn đoán hay chuỗi tra cứu, nhưng để model tự do hoàn toàn thì đốt token và lặp mãi trên cùng một lỗi.
- **Thích ứng hay dễ đoán:** Model tự chọn tool giải được bài toán mở, nhưng chi phí và độ trễ trở nên khó lường.
- **Context phình ra hay chất lượng tín hiệu:** Nối nguyên kết quả tool sau mỗi vòng làm context mục dần nếu không giới hạn và nén lại.
- **Model tự chủ hay runtime kiểm soát:** Model chọn tool; harness phải nắm việc dừng, validate và phân quyền.

## Chia trách nhiệm
- **LLM đề xuất:** Suy luận xem còn thiếu thông tin gì, đưa ra không hoặc nhiều lời gọi tool có cấu trúc, hoặc đưa câu trả lời cuối có căn cứ khi đã đủ điều kiện dừng.
- **Code kiểm soát:** Đếm số bước (`max_steps`), kiểm tra ngân sách, validate tham số, chạy các tool được phép, cắt bớt kết quả quá lớn, phát hiện lời gọi hỏng bị lặp lại, và kết thúc gọn gàng.

## Nguyên tắc bắt buộc
- Luôn đi cùng `bounded-fallback`: đặt `max_steps`, hạn chót thời gian, ngân sách token và cầu dao chặn lời gọi lặp lại.
- Xử lý rõ ràng mọi `stop_reason` / `finish_reason` (`end_turn`, `tool_use`, `max_tokens`, `refusal`), không để lại lượt tool result rỗng.
- Giữ số tool ít và gắn kết; gộp các thao tác nhiều bước lặp đi lặp lại thành tool cấp workflow.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Gọi lặp một tool hỏng y hệt (`MAST FM-1.3`) | Vòng lặp hết `max_steps` vì gọi `search("foo")` 10 lần | Hash `(tool_name, normalized_args)`, chặn hoặc chèn gợi ý sau 2 lần hỏng |
| Tràn context vì kết quả thô | Tool đổ ra 50KB JSON, làm suy luận về sau kém đi | Cắt bớt và phân trang output của tool (`contracts/harness-tools.md`) |

## Đánh đổi
- **Độ trễ / chi phí:** Nhiều lần gọi model và tool nối tiếp có thể tăng token và độ trễ. Hãy đo trên các tác vụ tiêu biểu.
- **Độ phức tạp:** Thấp tới trung bình nếu có một harness giới hạn rõ ràng phía sau.
- **Độ tin cậy / bảo mật:** Cần giới hạn số bước, phân quyền tool và nén lỗi để không chạy mất kiểm soát.

## Cách kiểm chứng
- Test xác nhận vòng lặp dừng ở `max_steps`, xử lý `max_tokens` đúng cách và phá được chu kỳ gọi tool trùng lặp.
