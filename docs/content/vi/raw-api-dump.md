Đưa nguyên văn các endpoint CRUD chi li ra làm tool và trả payload thô không phân trang, làm phình context và tốn lượt.

## Dấu hiệu
- Bọc 1-1 hơn 40 endpoint REST cấp thấp, buộc mỗi việc của người dùng phải qua từ 6 bước trở lên
- Tool đổ thẳng các khối JSON nhiều kilobyte không phân trang hoặc UUID thô vào context

## Vì sao hỏng
Model tốn sự chú ý để giải mã payload cồng kềnh và nối các lần tra ID thừa, khiến context mục nhanh hơn, hoá đơn token phình lên, và chọn nhầm tool nhiều hơn khi các schema chồng chéo nhau.

## Dấu hiệu khi audit
- Định nghĩa tool có hơn khoảng 20 endpoint CRUD giống nhau mà không gom theo lĩnh vực hay gộp thành workflow.
- Handler tool gọi `json.dumps(rows)` mà không có `limit`, chọn trường, hay cắt theo số byte.

## Cách sửa
Gộp các lần tra cứu nhiều bước thường gặp thành tool cấp workflow và bắt output ngắn gọn, có nghĩa, có phân trang (`workflow-consolidation`).
