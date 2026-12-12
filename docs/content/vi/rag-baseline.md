Quyết định có cần truy xuất hay không, rồi dựng pipeline nhỏ nhất đo được trước khi thêm bất kỳ kỹ thuật nào.

## Dùng khi
- Model phải trả lời từ tài liệu vượt quá ngân sách context đã đo, thay đổi thường xuyên, hoặc có quyền truy cập riêng theo người dùng
- Hệ thống RAG đang chạy chưa có baseline nào để so khi nâng cấp

## Tránh khi
- Tài liệu tham khảo nhỏ, ổn định, ai cũng được xem và hữu ích ở hầu hết request: nhúng thẳng vào prompt rồi đo
- Câu trả lời nằm trong database hoặc API có truy vấn chính xác: gọi thẳng chỗ đó thay vì tìm trong văn bản

## Vấn đề và các yếu tố cần cân nhắc
Nhiều nhóm chọn kỹ thuật nâng cao trước khi biết pipeline đơn giản hỏng ở đâu, nên không thể biết thứ thêm vào có giúp gì không.
- **Đơn giản hay độ bao phủ:** Một retriever và top-k nhỏ thì rẻ, dễ gỡ lỗi, nhưng bỏ sót mã định danh hoặc cách diễn đạt khác mà retriever thứ hai bắt được.
- **Token prompt hay độ trễ truy xuất:** Nhúng cả tài liệu tham khảo thì khỏi truy xuất nhưng tốn token ở mọi lần gọi, và model dùng thông tin ở giữa context dài kém tin cậy hơn.
- **Độ mới hay chi phí dựng:** Truy xuất theo kịp thay đổi của nguồn; tài liệu nhúng trong prompt phải deploy lại.

Bài survey chia RAG thành ba giai đoạn. **Naive RAG** lấy top-k chunk rồi sinh câu trả lời. **Advanced RAG** thêm tinh chỉnh trước khi tìm (chia chunk, viết lại câu hỏi) và sau khi tìm (rerank, nén). **Modular RAG** coi mỗi tầng là một module thay thế được. Bảng pattern của skill này tổ chức theo kiểu modular: mỗi tầng chỉ chọn module khi có lỗ hổng đo được.

**Cache-Augmented Generation (CAG)** là đầu không truy xuất của lựa chọn này: nạp cả kho tri thức vào một model context dài một lần, tính sẵn KV cache, rồi dùng lại cache đó cho mọi câu hỏi. Chỉ hợp khi kho vừa cửa sổ context, ít thay đổi và không có phân quyền theo người dùng, vì mọi người dùng đều đọc cùng một cache.

## Chia trách nhiệm
- **LLM đề xuất:** Câu trả lời, chỉ viết từ các đoạn được đưa vào, kèm trích dẫn cho từng ý.
- **Code kiểm soát:** Parse và chia chunk theo cấu trúc, bộ lọc quyền, lời gọi retriever, giới hạn top-k và ngân sách token, kiểm tra trích dẫn có thật, và nhánh từ chối khi không tìm được gì liên quan.

## Nguyên tắc bắt buộc
- Pipeline baseline: chunk theo cấu trúc, tìm kết hợp từ khoá và vector với bộ lọc quyền áp trước khi chấm điểm, rerank lấy 3 đến 8 đoạn, và trả lời có nguồn kèm kiểm tra trích dẫn.
- Dựng bộ câu hỏi chuẩn trước lần nâng cấp đầu tiên: câu hỏi thật có gắn nhãn chunk liên quan, câu không có đáp án, và câu bị giới hạn quyền.
- Ghi điểm baseline kèm phiên bản index, embedder, cách chia chunk và phiên bản prompt.
- Thêm từng kỹ thuật một, mỗi lần so trước và sau trên cùng bộ câu hỏi.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Không có baseline | Không ai biết kỹ thuật mới có giúp không | Ghi điểm và các điều kiện đạt trước mọi thay đổi |
| Nhúng tài liệu ngày càng lớn | Token prompt tăng, câu trả lời sót thông tin ở giữa | Chuyển sang truy xuất khi tài liệu vượt ngân sách đã đo |
| Baseline chỉ có vector | Câu hỏi về mã định danh trượt ngay từ đầu | Đưa tìm theo từ khoá vào baseline |

## Đánh đổi
- **Độ trễ / chi phí:** Thấp nhất trong các thiết kế RAG; một lần truy xuất và một lần sinh.
- **Độ phức tạp:** Thấp; một index, một bước xếp hạng, một prompt.
- **Độ tin cậy / bảo mật:** Tốt khi trích dẫn được kiểm tra và bộ lọc quyền chạy trước khi chấm điểm.

## Cách kiểm chứng
- Recall@k, MRR và nDCG@k trên các câu có đáp án, cùng ba điều kiện đạt của pipeline (từ chối đúng khi không có đáp án, trích dẫn ủng hộ câu trả lời, không chunk bị giới hạn quyền nào trong context), ghi kèm phiên bản index.
