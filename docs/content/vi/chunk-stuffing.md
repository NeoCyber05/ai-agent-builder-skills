Đưa nhiều chunk thô vào cho model mà không rerank hay giới hạn ngân sách, hy vọng câu trả lời nằm đâu đó trong đó.

## Dấu hiệu
- Prompt nào cũng chứa 20 chunk thô trở lên, bất kể có liên quan hay không
- Đoạn đúng có trong context nhưng câu trả lời bỏ qua hoặc nói ngược lại
- Số token mỗi câu trả lời tăng theo k trong khi chất lượng câu trả lời đứng yên

## Vì sao hỏng
Model dùng thông tin ở đầu và cuối context dài đáng tin hơn ở giữa. Các chunk không liên quan gây nhiễu và làm loãng đoạn đúng. Chi phí và độ trễ tăng theo từng chunk trong khi độ chính xác giảm.

## Dấu hiệu khi audit
- Một top-k lớn cố định được chuyển thẳng từ retriever vào prompt, không có reranker hay ngưỡng liên quan.
- Khi lần theo bằng chứng, lỗi dồn ở bước "trả lời" trong khi đoạn đúng đã có trong context.

## Cách sửa
Lấy tập ứng viên rộng, rerank, rồi giữ một top-k nhỏ vừa ngân sách context đã đo (`reranking-and-compression`). Tinh chỉnh k trên bộ câu hỏi chuẩn và so số token mỗi câu trả lời cùng tỉ lệ trích dẫn ủng hộ trước và sau (`retrieval-evaluation`).
