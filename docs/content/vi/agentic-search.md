Chọn cách đưa kiến thức vào context, từ việc nhúng thẳng tài liệu tham khảo tới tìm kiếm thích ứng có giới hạn, và kiểm chứng các trích dẫn nguồn.

## Dùng khi
- Kho tài liệu vượt quá ngân sách prompt, hoặc cần dữ liệu mới, hoặc cần khớp chính xác định danh (tên hàm, mã lỗi, điều khoản pháp lý)
- Câu trả lời phải dựa trên nguồn kiểm chứng được và gần như không được phép bịa

## Tránh khi
- Tài liệu tham khảo nhỏ, ổn định, được phép dùng, vừa trong ngân sách request và hữu ích ở hầu hết các lượt
- Nhồi thẳng 20 chunk vector thô vào prompt mà không rerank hay lọc độ liên quan

## Chọn cách truy xuất đơn giản nhất
1. Đưa thẳng một tài liệu tham khảo gọn, ổn định vào prompt khi hầu hết các việc đều cần nó và nó vừa chỗ cùng lịch sử, tool và output.
2. Dùng tra cứu chính xác hoặc một pipeline truy xuất thông thường khi đã biết nguồn và một lượt tìm là đủ. Thêm tìm theo từ khoá cho các định danh và tìm theo ngữ nghĩa cho các cách diễn đạt khác, khi chỉ dùng một loại thì bỏ sót các ca test.
3. Thêm bước viết lại câu truy vấn hoặc tìm thêm vài bước có giới hạn khi cần bằng chứng mới để quyết định lần tra tiếp theo. Dừng khi đã đủ thông tin, hết ngân sách tìm kiếm, hoặc bước tiếp theo chỉ lặp lại bằng chứng cũ.

## Thiết kế pipeline
Với chính pipeline của kho tài liệu, dùng skill `rag-design`. Skill đó bao gồm nạp tài liệu và giữ index luôn mới, chia chunk, hybrid search có lọc quyền, viết lại câu hỏi, rerank, trả lời có nguồn, và các eval truy xuất để chứng minh từng kỹ thuật có ích.

## Chia trách nhiệm
- **LLM đề xuất:** Viết câu truy vấn đúng trọng tâm (hoặc sửa câu truy vấn trượt), chọn đoạn liên quan, và gắn mọi khẳng định với ID nguồn đã truy xuất.
- **Code kiểm soát:** Chạy hybrid query (BM25 + dense vector) trong phạm vi ACL của tenant, áp reranker và giới hạn top-$K$ theo token, trả metadata chunk/URL ổn định, và kiểm tra các ID được trích dẫn thật sự có trong output của tool.

## Cách kiểm chứng
- So độ bao phủ truy xuất trên tập giữ riêng, tỉ lệ trích dẫn có thật, độ trung thành của câu trả lời, và token prompt hoặc độ trễ với cách truy xuất đơn giản hơn.
