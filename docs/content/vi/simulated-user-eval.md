Dùng một model đóng vai người dùng có mục tiêu ẩn để chat nhiều lượt với agent, chấm theo trạng thái cuối và báo pass^k.

Dùng khi agent trò chuyện nhiều lượt và các ca test một lượt không cho thấy nó có theo chính sách, hỏi đúng câu và làm xong việc hay không.

1. Viết kịch bản gồm một mục tiêu ẩn của người dùng cộng các thông tin họ biết, ví dụ số đơn hàng, một sở thích, hay một ràng buộc chỉ nói ra khi được hỏi. Thêm chính sách nghiệp vụ và trạng thái database lúc agent bắt đầu. Có cả những ca mà kết quả đúng là từ chối hoặc chuyển cho người.
2. Điều khiển mỗi cuộc hội thoại bằng một người dùng giả: một model được prompt với kịch bản, được dặn chỉ tiết lộ thông tin khi được hỏi, và dừng khi mục tiêu đạt hoặc rõ ràng bị chặn. Cố định model, prompt và nhiệt độ của nó để so được giữa các phiên bản agent.
3. Chấm theo trạng thái cuối, không theo giọng điệu của transcript. So database hoặc bản ghi các lần gọi tool sau lượt chạy với trạng thái kỳ vọng, và kiểm tra luật chính sách bằng code. Chỉ dùng judge đã hiệu chỉnh cho tiêu chí code không đọc được, ví dụ agent có giải thích lý do từ chối hay không.
4. Chạy mỗi kịch bản nhiều lần. Báo pass^k, tức tỉ lệ kịch bản thành công ở cả k lần, cạnh tỉ lệ thành công trung bình. pass^k giảm trong khi trung bình giữ nguyên nghĩa là agent chỉ đúng lúc được lúc không.
5. Kiểm tra cả người dùng giả. Đọc một mẫu transcript để tìm lỗi của nó: nói ra mục tiêu ẩn ngay lập tức, bịa thông tin, hay bỏ cuộc sớm. Đánh dấu các kịch bản mà người dùng giả bị hỏng và loại chúng khỏi điểm thay vì đổ lỗi cho agent.
6. Đưa hội thoại thật ngược vào. Biến lỗi production thành kịch bản mới theo cùng định dạng mục tiêu ẩn, và giữ một phần cố định không đụng tới làm cổng phát hành.
