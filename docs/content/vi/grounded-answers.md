Gắn mỗi khẳng định với một đoạn đã truy xuất, kiểm tra trích dẫn bằng code, và từ chối khi không đủ bằng chứng.

## Dùng khi
- Người dùng hành động dựa trên câu trả lời và cần kiểm tra nguồn
- Lần theo bằng chứng thấy đoạn văn đã vào context nhưng câu trả lời dùng sai hoặc bỏ qua nó

## Tránh khi
- Output mang tính sáng tạo hoặc khám phá, không được trình bày như sự thật có nguồn

## Vấn đề và các yếu tố cần cân nhắc
Model có thể trích một đoạn có thật nhưng đoạn đó không nói điều câu trả lời khẳng định, hoặc trả lời tự tin mà không có đoạn nào ủng hộ.
- **Trôi chảy hay kiểm chứng được:** Trích dẫn cho từng ý giúp câu trả lời kiểm tra được, đổi lại câu văn hơi cứng.
- **Độ trễ kiểm tra:** Kiểm tra mức ủng hộ thêm một lời gọi model hoặc NLI cho mỗi ý hoặc mỗi câu trả lời.
- **Từ chối quá nhiều:** Luật ủng hộ quá chặt làm từ chối cả câu có đáp án.

## Chia trách nhiệm
Model chỉ trả lời từ các đoạn trong context và trích một id đoạn cho mỗi ý. Code kiểm tra mọi id được trích có nằm trong context cuối cùng. Một bước kiểm tra mức ủng hộ, bằng model NLI hoặc judge đã hiệu chỉnh, xem đoạn được trích có thật sự ủng hộ ý đó không. Ý không được ủng hộ thì sửa một lần hoặc bỏ; khi không đủ bằng chứng, câu trả lời nói rõ và nêu cái gì còn thiếu.

Self-RAG huấn luyện model tự quyết khi nào cần truy xuất và tự phát ra lời phê bình về độ liên quan của đoạn, về việc output có được ủng hộ không, và về độ hữu ích. Reflection và kiểm tra câu trả lời bằng prompt là bản không cần huấn luyện: viết nháp, đối chiếu với bằng chứng, sửa. Việc chấm cả tập đoạn văn tìm được nằm ở `corrective-retrieval`.

- **LLM đề xuất:** Câu trả lời kèm id đoạn cho từng ý; tuỳ chọn một lời tự phê bình.
- **Code kiểm soát:** Kiểm tra trích dẫn có trong context cuối, kiểm tra mức ủng hộ, sửa hoặc bỏ ý không được ủng hộ với giới hạn số vòng, và câu trả lời từ chối.

## Nguyên tắc bắt buộc
- Các đoạn truy xuất được đánh dấu ranh giới và coi là dữ liệu; lệnh nằm trong đó không được làm theo.
- Mọi id được trích phải có trong context cuối của request đó; nếu không, câu trả lời bị từ chối hoặc sửa lại.
- Từ chối kèm lý do khi không đoạn nào ủng hộ ý chính.
- Giới hạn việc sửa ở một hoặc hai vòng.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Trích dẫn bịa | Id được trích chưa từng được truy xuất | Kiểm tra sự tồn tại so với context cuối |
| Trích dẫn không ủng hộ | Đoạn có thật nhưng sai ý | Kiểm tra mức ủng hộ từng ý; sửa hoặc bỏ |
| Tự tin trả lời khi không có đáp án | Kho không có câu trả lời nhưng model vẫn trả lời | Nhánh từ chối; điều kiện không có đáp án trong eval |

## Đánh đổi
- **Độ trễ / chi phí:** Kiểm tra sự tồn tại thì miễn phí; kiểm tra mức ủng hộ thêm một lời gọi.
- **Độ phức tạp:** Trung bình.
- **Độ tin cậy / bảo mật:** Câu trả lời kiểm toán được và trung thành hơn đo được; là lớp phòng thủ chính trước các khẳng định không có cơ sở.

## Cách kiểm chứng
- Tỉ lệ trích dẫn có thật đạt 100%, điều kiện về tỉ lệ trích dẫn ủng hộ câu trả lời, và tỉ lệ từ chối đúng, từ chối nhầm trên bộ câu hỏi chuẩn.
