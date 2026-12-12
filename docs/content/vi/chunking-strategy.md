Chia tài liệu theo cấu trúc trước, chỉ dùng semantic chunking hay late chunking khi đo thấy recall tăng.

## Dùng khi
- Dựng hoặc dựng lại index, hoặc khi lần theo bằng chứng thấy đoạn trả lời bị tách ra nhiều chunk
- Tài liệu trộn văn xuôi dài, bảng, danh sách và code mà một cửa sổ ký tự cố định cắt rất tệ

## Tránh khi
- Mỗi nguồn đã là một bản ghi ngắn, tự đủ nghĩa như một mục FAQ hay một ticket: index nguyên bản ghi

## Vấn đề và các yếu tố cần cân nhắc
Chunk là đơn vị được chấm điểm. Quá to thì loãng độ khớp; quá nhỏ thì mất định nghĩa hay điều kiện mà câu trả lời cần.
- **Kích thước chunk hay độ chính xác:** Chunk nhỏ khớp chính xác nhưng mất ngữ cảnh xung quanh; chunk lớn giữ ngữ cảnh nhưng xếp hạng thấp hơn và tốn token hơn.
- **Giữ ngữ cảnh hay chi phí index:** Semantic chunking và late chunking giữ nhiều nghĩa hơn trong mỗi chunk nhưng cần thêm embedding lúc index hoặc cần embedder context dài.
- **Luật chung hay theo loại tài liệu:** Một bộ chia thì đơn giản; hợp đồng, code và slide mỗi loại cần ranh giới riêng.

## Các lựa chọn
1. **Chia theo cấu trúc.** Chia theo tiêu đề, đoạn văn, mục danh sách, ranh giới bảng và khối code, rồi gom tới kích thước mục tiêu với độ chồng lấn vừa phải. Giữ đường dẫn tiêu đề cùng mỗi chunk. Bắt đầu từ đây.
2. **Semantic chunking.** Embed từng câu và cắt ở chỗ độ tương đồng giữa hai câu liền nhau giảm. Có ích cho văn xuôi dài không cấu trúc; tốn một lượt embedding lúc index và có thể tạo chunk to nhỏ không đều.
3. **Late chunking.** Chạy model embedding context dài trên cả tài liệu, rồi gộp embedding token theo từng đoạn chunk. Vector của mỗi chunk phản ánh cả các chỗ tham chiếu ở phần khác của tài liệu, như "nó" hay "công ty". Cần embedder context dài và tài liệu nằm vừa cửa sổ của nó. Độ chín: `emerging`.
4. **Proposition.** Dùng prompt cho model viết lại mỗi đoạn thành các câu ngắn, tự đứng được, mỗi câu mang đúng một sự kiện, rồi index các câu đó. Trong nghiên cứu Dense X Retrieval, đơn vị nhỏ hơn giúp recall cao hơn và context ngắn hơn, đổi lại tốn một lần gọi model cho mỗi đoạn lúc index và có nguy cơ bản viết lại làm rơi điều kiện. Giữ liên kết từ mỗi proposition về đoạn gốc. Độ chín: `emerging`.

## Chia trách nhiệm
- **LLM đề xuất:** Mặc định không có gì. Tuỳ chọn tiêu đề, tóm tắt cho từng mục, hoặc proposition, lưu kèm phiên bản model.
- **Code kiểm soát:** Ranh giới chia, kích thước mục tiêu và độ chồng lấn, giữ nguyên bảng và khối code, và đường dẫn tiêu đề trong metadata chunk.

## Nguyên tắc bắt buộc
- Không bao giờ cắt giữa một dòng bảng, một khối code hay một điều khoản có đánh số.
- Lưu đường dẫn tiêu đề và vị trí trong nguồn cùng mỗi chunk để khôi phục được mục cha.
- Chọn kích thước và độ chồng lấn theo recall trên bộ câu hỏi chuẩn, không theo giá trị mặc định.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Định nghĩa bị tách khỏi chỗ dùng | Câu trả lời sót điều kiện nêu ở đoạn trước | Chia theo cấu trúc hoặc tìm chunk con trả mục cha (`contextual-chunks`) |
| Bảng bị cắt giữa dòng | Số liệu ghép nhầm nhãn | Giữ nguyên bảng, hoặc mỗi dòng một chunk kèm tiêu đề cột |
| Chunk quá to | Chunk đúng xếp hạng thấp; tốn nhiều token mỗi câu trả lời | Giảm kích thước và so recall@k |

## Đánh đổi
- **Độ trễ / chi phí:** Chia theo cấu trúc rẻ nhất; semantic và late chunking tốn thêm tính toán lúc index.
- **Độ phức tạp:** Thấp với chia theo cấu trúc; trung bình với hai cách còn lại.
- **Độ tin cậy / bảo mật:** Lỗi chia chunk hiện ra thành bằng chứng bị thiếu ngay ở bước đầu khi lần theo.

## Cách kiểm chứng
- Recall@k và nDCG@k cho từng cách chia trên cùng bộ câu hỏi chuẩn và cùng embedder, cùng số chunk và chi phí dựng index.
