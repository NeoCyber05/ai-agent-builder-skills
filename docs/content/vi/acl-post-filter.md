Tìm trên toàn bộ kho rồi mới kiểm tra quyền, hoặc coi chữ trong tài liệu truy xuất được là lệnh đáng tin.

## Dấu hiệu
- Truy xuất chạy trên tài liệu của mọi tenant hay mọi người dùng, quyền chỉ được kiểm tra sau top-k hoặc sau khi sinh câu trả lời
- Đoạn nội dung bị giới hạn xuất hiện trong câu trả lời, trích dẫn, log, cache hay các câu hỏi gợi ý tiếp theo
- Chunk thiếu metadata quyền, nên không thể lọc lúc truy vấn
- Chữ bên trong một tài liệu truy xuất được làm thay đổi hành vi của trợ lý

## Vì sao hỏng
Một khi nội dung bị giới hạn đã vào tập ứng viên hay context, nó có thể lộ ra qua câu trả lời, trích dẫn, trace hay cache, kể cả khi một bộ lọc phía sau che kết quả cuối. Lọc sau còn khiến kết quả quá ít khi phần lớn top-k bị loại. Tài liệu truy xuất có thể mang lệnh được cài vào; nếu ghép thẳng với chỉ dẫn hệ thống, model có thể làm theo.

## Dấu hiệu khi audit
- Kiểm tra quyền đặt sau lời gọi retriever hoặc ở tầng giao diện.
- Cache hay embedding dùng chung mà không phân theo tenant hay người dùng.
- Bộ câu hỏi chuẩn không có ca giới hạn quyền.
- Chữ truy xuất được chèn vào prompt mà không có ranh giới hay chỉ dẫn coi đó là dữ liệu.

## Cách sửa
Chép danh sách quyền truy cập vào mọi chunk khi nạp tài liệu (`document-ingestion`). Áp bộ lọc bên trong từng retriever trước khi chấm điểm, để chunk bị giới hạn không bao giờ thành ứng viên (`hybrid-search`). Phân cache theo người dùng hoặc tenant. Đánh dấu ranh giới chữ truy xuất và coi nó là dữ liệu. Thêm ca giới hạn quyền chạy bằng người dùng ít quyền, với điều kiện rò rỉ quyền bằng 0 (`retrieval-evaluation`). Với một đợt rà soát bảo mật chỉ đọc, dùng skill `agent-system-audit`.
