Để index lệch khỏi nguồn gốc vì bỏ sót việc xoá, bỏ sót việc sửa, hoặc trộn các phiên bản embedding.

## Dấu hiệu
- Tài liệu đã xoá hoặc đã bị thay thế vẫn xuất hiện trong câu trả lời và trích dẫn
- Câu trả lời khác nhau giữa các bản sao hoặc vùng của cùng một index
- Chất lượng giảm sau khi nâng cấp model embedding vì vector cũ và mới nằm chung một index
- Không ai biết phiên bản index nào đã phục vụ một câu trả lời

## Vì sao hỏng
Truy xuất trả về những gì index đang giữ. Không lan truyền việc xoá thì nội dung đã rút vẫn tiếp tục được phục vụ, kể cả nội dung bị gỡ vì lý do pháp lý hay phân quyền. Vector từ các model embedding khác nhau nằm trong các không gian khác nhau; trộn chúng làm điểm tương đồng vô nghĩa với một phần kho.

## Dấu hiệu khi audit
- Job index lại theo lô không xử lý việc xoá, không có tombstone.
- Log truy vấn không có phiên bản index.
- Model embedding đổi trong cấu hình mà không dựng index mới.

## Cách sửa
Đồng bộ tăng dần với tombstone áp cho mọi index và cache. Dựng index phiên bản mới cho mọi lần đổi model embedding và chuyển nguyên tử sau khi bộ câu hỏi chuẩn đạt (`document-ingestion`). Ghi phiên bản index cho mỗi câu hỏi, và chạy lại bộ câu hỏi chuẩn trên từng phiên bản (`retrieval-evaluation`).
