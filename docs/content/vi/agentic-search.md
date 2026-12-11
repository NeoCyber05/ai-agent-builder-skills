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

## Vấn đề và các yếu tố cần cân nhắc
Nạp sẵn các chunk tĩnh vừa tốn token vừa bỏ sót các ký hiệu cần khớp chính xác, còn để model tự viết mà không có nguồn thì nó bịa ra những thông tin nghe rất hợp lý.
- **Độ chính xác hay độ bao phủ:** Embedding dày bỏ sót ID và tên hàm chính xác; tìm theo từ khoá (`BM25`/`grep`) bỏ sót từ đồng nghĩa. Hybrid search kèm rerank giải quyết cả hai.
- **Lấy đúng lúc cần hay thêm độ trễ:** Để agent tự viết lại câu truy vấn giúp tìm được câu trả lời nằm sâu qua nhiều tài liệu, nhưng thêm nhiều lần gọi tool.
- **Kiểm chứng được hay trôi chảy:** Bắt buộc ghi rõ chunk ID hoặc URL thì mới kiểm tra trích dẫn tất định được.

## Chia trách nhiệm
- **LLM đề xuất:** Viết câu truy vấn đúng trọng tâm (hoặc sửa câu truy vấn trượt), chọn đoạn liên quan, và gắn mọi khẳng định với ID nguồn đã truy xuất.
- **Code kiểm soát:** Chạy hybrid query (BM25 + dense vector) trong phạm vi ACL của tenant, áp reranker và giới hạn top-$K$ theo token, trả metadata chunk/URL ổn định, và kiểm tra các ID được trích dẫn thật sự có trong output của tool.

## Nguyên tắc bắt buộc
- Test riêng định danh chính xác và cách diễn đạt khác. Kết hợp tìm theo từ khoá và theo ngữ nghĩa khi cả hai đều cải thiện kết quả đo được trên kho dữ liệu.
- Lọc metadata/ACL *trước* khi chấm điểm truy xuất.
- Kiểm tra bằng code rằng mọi ID hoặc URL trích dẫn trong câu trả lời cuối đều có trong các kết quả tool đã truy xuất ở phiên đó.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Trích dẫn bịa | Câu trả lời trích một URL hoặc doc ID nghe hợp lý nhưng chưa từng được lấy về | Hậu kiểm tất định, đối chiếu trích dẫn với log truy xuất |
| Nhồi chunk làm context mục | 25 đoạn thô vùi mất câu trả lời | Rerank và giới hạn còn 3 đến 6 chunk, kèm tiêu đề mục xung quanh |

## Đánh đổi
- **Độ trễ / chi phí:** Trung bình (thời gian truy xuất và rerank nếu có; tiết kiệm token prompt so với nhồi cả kho).
- **Độ phức tạp:** Trung bình (hybrid index, ACL theo metadata, kiểm tra trích dẫn).
- **Độ tin cậy / bảo mật:** Giảm mạnh việc bịa thông tin và cho phép eval riêng phần truy xuất.

## Cách kiểm chứng
- So độ bao phủ truy xuất trên tập giữ riêng, tỉ lệ trích dẫn có thật, độ trung thành của câu trả lời, và token prompt hoặc độ trễ với cách truy xuất đơn giản hơn.
