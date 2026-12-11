Tách các quy trình riêng biệt ra khỏi system prompt thành skill, nạp theo ba mức, và đo việc kích hoạt skill như một bài toán phân loại.

Dùng khi system prompt của agent cứ dài thêm vì quy trình cho từng loại việc khác nhau, như văn phong viết đề xuất, quy trình duyệt chi phí, hay cách điền bảng câu hỏi. Khi đó mỗi request đều trả tiền cho chỉ dẫn nó không dùng, còn chỉ dẫn cần thiết lại bị chìm. Giữ một việc hẹp trong system prompt. Chỉ tách thành skill khi agent xử lý nhiều quy trình khác nhau.

## Nạp theo ba mức
1. **Luôn được nạp:** tên ngắn và mô tả một dòng cho mỗi skill. Viết mô tả bằng từ ngữ người dùng hay dùng và nói rõ skill đó phụ trách việc gì.
2. **Khi khớp:** file chỉ dẫn chính của skill, gồm quy trình, quy tắc và các bước duyệt.
3. **Khi cần:** file tham khảo, template và script mà phần chỉ dẫn trỏ tới.

- Mỗi skill nằm trong thư mục riêng, có người phụ trách và phiên bản, để một nhóm sửa được một skill mà không phải sửa prompt dùng chung.
- Giữ các quy tắc sản phẩm ổn định và quyền hạn trong system prompt tin cậy và runtime. Skill chỉ thêm quy trình. Nó không cấp tool hay quyền.
- Gộp các skill có mô tả chồng lên nhau. Bỏ các skill không ai dùng.

## Đo việc kích hoạt như bài toán phân loại
Chọn skill là một quyết định điều hướng, và nó hỏng một cách âm thầm theo hai hướng. Kích hoạt thiếu thì agent phải tự ứng biến. Kích hoạt thừa thì nạp nhầm quy trình vào một việc không liên quan, và khó phát hiện hơn vì output trông vẫn như một câu trả lời.

- Gán nhãn một bộ prompt với các skill lẽ ra phải được kích hoạt, gồm cả việc cần nhiều skill và một phần lớn prompt không cần skill nào.
- Chấm từng dòng với từng skill và báo precision, recall theo từng skill kèm bảng nhầm lẫn.
- Chạy lại toàn bộ bộ prompt sau mỗi lần sửa mô tả, thêm skill hay gộp skill, vì một chỗ sửa có thể làm các prompt của skill khác bị chuyển hướng. Đặt cổng theo số liệu tổng hợp của từng skill. Đặt ngưỡng precision bằng hoặc cao hơn ngưỡng recall.

## Cách kiểm chứng
So số token context nền và tỉ lệ hoàn thành việc với cách dùng một prompt duy nhất. Kiểm tra precision và recall của việc kích hoạt, rồi chạy các ca hành vi riêng của từng skill.
