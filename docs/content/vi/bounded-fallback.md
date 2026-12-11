Giới hạn thời gian, ngân sách và số lần retry cho cả lượt chạy; chỉ chuyển sang model dự phòng khi model đó thật sự tương thích.

Dùng cho vòng lặp agent và các lượt chạy nhiều bước có thể gọi lặp tool, bị treo, hoặc tiêu hết ngân sách chung.

## Giới hạn lượt chạy
- Đặt một hạn chót thời gian và một ngân sách chung ở cấp cha, dùng cho mọi lần gọi model, tool, retry và worker. Kiểm tra phần còn lại trước khi phát việc. Việc chạy song song phải giữ chỗ hoặc trừ vào cùng một sổ ngân sách. Khi số liệu sử dụng chỉ có sau khi gọi, ước tính chi phí theo hướng thận trọng; nếu cần trần tiền cứng, dùng giới hạn phía provider.
- Đặt ngân sách theo loại request và mức ưu tiên, chia cho từng giai đoạn và giữ cố định một phần cho câu trả lời cuối. Cho agent thấy ngân sách còn lại ở mỗi bước. Khi ngân sách sắp cạn, chuyển sang chế độ chốt: không mở nhánh mới, tóm tắt các kết quả đã xác nhận, ghi rõ phần còn thiếu.
- Đếm các lần gọi hỏng liên tiếp có tham số tương đương (sau khi chuẩn hoá) và phân loại lý do hỏng. Nếu dữ liệu có thể thay đổi thì cho sửa một số lần có giới hạn; nếu không thì dừng hoặc đổi cách làm. Phần tổng hợp cuối phải nằm trong ngân sách đã giữ sẵn. Khi không còn ngân sách gọi model, trả thẳng kết quả một phần đã xác nhận.
- Tách lỗi của model khỏi tình trạng không chắc side effect đã xảy ra hay chưa. Lỗi tạm thời từ provider thì retry trong hạn chót, có jitter, hoặc chuyển sang model dự phòng tương thích. Lỗi dứt điểm hoặc lỗi do chính sách thì từ chối, không thử model khác để lách. Timeout sau một lần tool ghi dữ liệu thì phải đối chiếu theo operation ID trước khi retry.

## Kiểm tra tương thích trước khi chuyển model
Chỉ dùng model dự phòng đã được duyệt trước nếu nó đáp ứng được context hiện tại, các tool cần thiết, hợp đồng output, quyền hạn, ràng buộc tenant và ngân sách. Ghi rõ model thực tế dùng ở mỗi lần gọi. Nếu không mang được trạng thái nối tiếp riêng của provider sang, hãy dựng lại từ các bản ghi bền đã được phép dùng. Nếu không thể nối tiếp an toàn, dừng ở trạng thái đã xác nhận gần nhất. Huỷ phần trả lời dở dang trước khi hiện output thay thế.

## Cách kiểm chứng
Kiểm tra trường hợp cạn ngân sách khi phần tổng hợp không còn ngân sách nào, ngân sách chung khi có nhiều tiến trình con chạy song song, provider sập tạm thời trong khi chỉ có một model dự phòng không tương thích, và một lần ghi bị timeout nhưng thực ra đã ghi xong. Chọn các ca liên quan tới phần vừa thay đổi.
