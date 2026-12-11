Bật cùng lúc nhiều kỹ thuật RAG nâng cao mà không có baseline, cũng không đo riêng từng kỹ thuật đóng góp gì.

## Dấu hiệu
- HyDE, multi-query, GraphRAG, RAPTOR và corrective retrieval cùng được bật ngay bản phát hành đầu
- Độ trễ và chi phí tăng dần qua từng bản mà không ai nói được thành phần nào hỏng
- Không quy được lỗi về tầng nào vì không có log từng bước hay bộ câu hỏi chuẩn

## Vì sao hỏng
Mỗi kỹ thuật mang theo độ trễ, chi phí và kiểu lỗi riêng, còn lợi ích thì không cộng dồn: mở rộng câu hỏi có thể triệt tiêu độ chính xác mà reranker mang lại, lỗi trích xuất đồ thị có thể đè lên các chunk đúng. Không có baseline, lỗi hồi quy của kỹ thuật này núp sau lợi ích của kỹ thuật khác.

## Dấu hiệu khi audit
- Cấu hình pipeline liệt kê nhiều kỹ thuật ở tầng câu hỏi, index và hậu truy xuất mà không có eval nào ghi lại cho từng kỹ thuật.
- Không có bộ câu hỏi chuẩn, hoặc có nhưng thiếu ca không có đáp án và ca giới hạn quyền.

## Cách sửa
Quay về pipeline nhỏ nhất đạt các điều kiện (`rag-baseline`). Thêm lại từng kỹ thuật một, mỗi cái phải gắn với một lỗ hổng đo được ở một bước cụ thể khi lần theo bằng chứng, và chỉ giữ khi chênh lệch trước sau trên bộ câu hỏi chuẩn vượt ngưỡng với độ trễ và chi phí chấp nhận được (`retrieval-evaluation`).
