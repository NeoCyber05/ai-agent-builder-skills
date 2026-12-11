Parse nguồn giữ nguyên cấu trúc, gắn metadata và quyền truy cập, và giữ index đồng bộ với các lần sửa, xoá và phiên bản embedding.

## Dùng khi
- Nguồn thay đổi sau lần dựng index đầu tiên, hoặc tài liệu có quyền truy cập riêng theo người dùng hay tenant
- Tài liệu có bảng, bản scan, slide hoặc mục lồng nhau mà trích chữ thô làm phẳng mất

## Tránh khi
- Kho tài liệu là một bản chụp tĩnh, công khai, dựng một lần: một script dựng có ghi phiên bản là đủ

## Vấn đề và các yếu tố cần cân nhắc
Chất lượng và độ an toàn của truy xuất bị chặn trên bởi những gì khâu nạp tài liệu tạo ra. Một chunk thiếu quyền, phiên bản hay cấu trúc thì không thể lọc, trích dẫn hay làm mới đúng cách.
- **Độ mới hay chi phí:** Index lại mỗi lần thay đổi giữ câu trả lời luôn mới nhưng tốn lời gọi parse và embedding; đồng bộ theo lô rẻ hơn nhưng trả về nội dung cũ.
- **Độ trung thực khi parse hay tốc độ:** Parse theo bố cục và OCR giữ được bảng và tiêu đề nhưng chậm hơn trích chữ thô.
- **Chuyển đổi nguyên tử hay dung lượng:** Dựng index mới có phiên bản rồi mới chuyển tránh được trạng thái lẫn lộn, nhưng tốn gấp đôi dung lượng trong lúc chuyển.

## Chia trách nhiệm
- **LLM đề xuất:** Phần làm giàu tuỳ chọn như tóm tắt tài liệu, câu ngữ cảnh cho chunk, chú thích hình, mỗi thứ lưu kèm phiên bản model đã tạo ra nó.
- **Code kiểm soát:** Parse, loại trùng, ghi metadata và quyền, phát hiện thay đổi, lan truyền việc xoá, đánh phiên bản index, và chuyển đổi nguyên tử sau khi eval đạt.

## Nguyên tắc bắt buộc
- Mọi chunk mang id nguồn, phiên bản hoặc checksum của nguồn, thời gian, đường dẫn mục, và danh sách quyền truy cập chép từ hệ thống nguồn.
- Đồng bộ tăng dần theo sự kiện thay đổi hoặc checksum. Nguồn bị xoá ghi một tombstone để xoá chunk của nó khỏi mọi index, gồm cả index từ khoá và cache.
- Đổi model embedding thì dựng index phiên bản mới; chuyển nguyên tử sau khi bộ câu hỏi chuẩn đạt. Không bao giờ trộn vector của hai model embedding trong một index.
- Ghi phiên bản index cùng mỗi câu hỏi để có thể lần theo bằng chứng xem lúc đó tìm được những gì.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Xoá không lan truyền | Chính sách đã gỡ vẫn được trích | Tombstone áp cho mọi index và cache, kèm test xoá |
| Chunk thiếu quyền | Ai cũng truy được nội dung bị giới hạn | Từ chối chunk thiếu metadata quyền ngay khi nạp |
| Bảng bị làm phẳng | Số liệu từ bảng bị trả lời sai | Parse theo bố cục hoặc chuyển bảng sang markdown |
| Tài liệu gần trùng | Top-k toàn bản sao của một trang | Loại trùng bằng checksum hoặc hash gần trùng |

## Đánh đổi
- **Độ trễ / chi phí:** Chi phí nạp tăng theo tốc độ thay đổi; độ trễ truy vấn không đổi.
- **Độ phức tạp:** Trung bình đến cao; đồng bộ, phiên bản và ánh xạ quyền cần có người phụ trách.
- **Độ tin cậy / bảo mật:** Bắt buộc để phân quyền đúng và để câu trả lời phản ánh nguồn hiện tại.

## Cách kiểm chứng
- Test lan truyền xoá: nguồn bị xoá trả về 0 chunk từ mọi index trong thời hạn đã thống nhất.
- Độ phủ quyền: 100% chunk có metadata quyền truy cập.
- Chạy lại bộ câu hỏi chuẩn trên mỗi phiên bản index mới trước khi chuyển, có ghi phiên bản.
