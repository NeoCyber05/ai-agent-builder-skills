Rerank một tập ứng viên rộng bằng bộ chấm điểm mạnh hơn, rồi chỉ đưa vào các đoạn vừa ngân sách context.

## Dùng khi
- Lần theo bằng chứng thấy chunk đúng nằm trong tập ứng viên (ví dụ top 50) nhưng ngoài top-k cuối cùng
- Prompt chứa nhiều chunk và câu trả lời bỏ qua chunk liên quan

## Tránh khi
- Xếp hạng ở bước đầu đã đưa chunk đúng vào top-k trên bộ câu hỏi chuẩn và ngân sách độ trễ chặt

## Vấn đề và các yếu tố cần cân nhắc
Retriever bước đầu chấm điểm nhanh và thô. Model đọc tốt nhất từ vài đoạn liên quan, còn context dài vùi mất bằng chứng.
- **Chất lượng hay độ trễ rerank:** Cross-encoder và model rerank chấm câu hỏi cùng đoạn văn một lúc, chính xác hơn nhưng chậm hơn.
- **Nén hay mất điều kiện:** Cắt bớt đoạn văn tiết kiệm token nhưng có thể làm rơi một chữ "không" hoặc một ngoại lệ.
- **Ngân sách context:** Mỗi đoạn thêm vào đều tốn token và tranh sự chú ý.

## Chia trách nhiệm
Lấy một tập ứng viên rộng (ví dụ 50 đến 100), rerank bằng cross-encoder hoặc model rerank, rồi giữ một top-k nhỏ (ví dụ 3 đến 8) vừa ngân sách context. Nén context sau đó chỉ giữ các câu liên quan tới câu hỏi, bằng cách trích hoặc tóm tắt với một model dùng prompt.

- **LLM đề xuất:** Điểm liên quan (với model rerank) hoặc nội dung đoạn đã nén.
- **Code kiểm soát:** Số ứng viên, top-k cuối, ngân sách token, ngưỡng liên quan tối thiểu để loại đoạn, và chunk id nguồn đi theo qua cả rerank lẫn nén.

## Nguyên tắc bắt buộc
- Đoạn đã nén giữ chunk id nguồn và được trích dẫn bằng id đó; trích dẫn trỏ về đoạn gốc.
- Đặt top-k và ngân sách theo số đo trên bộ câu hỏi chuẩn, không theo mặc định.
- Nếu mọi ứng viên đều dưới ngưỡng liên quan, chuyển tín hiệu đó sang nhánh từ chối thay vì lấp đầy context.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Ngưỡng cắt làm rơi chunk đúng | Chunk đúng đứng thứ 9 với top-k là 8 | Tinh chỉnh k và số ứng viên trên bộ câu hỏi chuẩn |
| Nén làm mất từ hạn định | Câu trả lời bỏ sót "trừ khi" hoặc "không" | Ưu tiên trích câu; kiểm tra trích dẫn trên đoạn đã nén |
| Độ trễ rerank tăng vọt | p95 vượt ngân sách khi tải cao | Reranker nhỏ hơn, ít ứng viên hơn, hoặc chạy theo lô |

## Đánh đổi
- **Độ trễ / chi phí:** Một lượt rerank mỗi câu hỏi; nén có thể thêm một lời gọi model.
- **Độ phức tạp:** Thấp đến trung bình.
- **Độ tin cậy / bảo mật:** Thường là cách tăng độ chính xác nhiều nhất trên mỗi đơn vị công sức; ít token hơn mỗi câu trả lời.

## Cách kiểm chứng
- nDCG@k và recall@k trước và sau rerank, số bằng chứng bị mất ở bước xếp hạng và bước vào context khi lần theo, số token mỗi câu trả lời, và p95 độ trễ.
