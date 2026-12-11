Kết hợp tìm theo từ khoá và tìm vector bằng gộp thứ hạng, áp bộ lọc quyền và metadata trước khi chấm điểm.

## Dùng khi
- Câu hỏi trộn mã định danh chính xác (mã lỗi, mã sản phẩm, số điều khoản, tên hàm) với mô tả diễn đạt khác
- Tài liệu có quyền truy cập theo người dùng hoặc metadata hữu ích như sản phẩm, ngày, ngôn ngữ

## Tránh khi
- Một retriever đã đạt mục tiêu recall trên cả nhóm mã định danh lẫn nhóm diễn đạt khác

## Vấn đề và các yếu tố cần cân nhắc
Vector dày khớp được ý nghĩa nhưng trượt chuỗi chính xác hiếm gặp; tìm từ khoá khớp chuỗi chính xác nhưng trượt từ đồng nghĩa.
- **Độ chính xác hay độ bao phủ:** Mỗi retriever hỏng ở loại câu mà retriever kia xử lý tốt.
- **Hai index hay chi phí vận hành:** Index từ khoá và index vector phải đồng bộ qua cùng một đường nạp tài liệu.
- **Độ chọn lọc của bộ lọc hay recall của ANN:** Bộ lọc quá hẹp có thể làm tìm láng giềng gần đúng thiếu ứng viên.

## Chia trách nhiệm
Chạy cả hai retriever với cùng bộ lọc, rồi gộp. Reciprocal rank fusion tính điểm mỗi tài liệu bằng tổng 1 / (k + thứ hạng) trên các danh sách kết quả, với k = 60 trong bài báo gốc, nơi giá trị này gần tối ưu nhưng không quá nhạy. Nó không cần hiệu chỉnh điểm giữa các retriever. Tổng có trọng số của điểm đã chuẩn hoá là phương án khác khi được tinh chỉnh trên bộ câu hỏi chuẩn.

- **LLM đề xuất:** Chỉ nội dung câu hỏi (gốc hoặc đã biến đổi).
- **Code kiểm soát:** Cả hai retriever, bộ lọc quyền và metadata bên trong từng retriever trước khi chấm điểm, bước gộp, số ứng viên chuyển sang rerank, và chunk id ổn định kèm metadata nguồn.

## Nguyên tắc bắt buộc
- Áp bộ lọc quyền bên trong retriever, trước khi chấm điểm và cắt top-k. Chunk bị giới hạn không bao giờ thành ứng viên.
- Dùng cùng chunk id ở cả hai index để bước gộp và trích dẫn khớp nhau.
- Test câu hỏi mã định danh và câu diễn đạt khác thành hai nhóm riêng trong bộ câu hỏi chuẩn.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Lọc quyền sau khi tìm | Nội dung hạn chế lọt vào context, hoặc còn quá ít kết quả sau khi lọc | Lọc bên trong từng retriever trước khi chấm điểm |
| Hai index lệch nhau | Chunk tìm được bằng từ khoá mà không có vector, hoặc ngược lại | Một đường nạp ghi cả hai, cùng phiên bản index |
| Bộ lọc hẹp làm cạn ANN | Ít hoặc không có ứng viên với metadata hẹp | Tìm có lọc trước, chia index theo phân vùng, hoặc tìm chính xác cho phân vùng nhỏ |

## Đánh đổi
- **Độ trễ / chi phí:** Hai lượt tìm mỗi câu hỏi, thường chạy song song.
- **Độ phức tạp:** Trung bình; hai index và bước gộp.
- **Độ tin cậy / bảo mật:** Tăng recall nhiều trên tập câu hỏi hỗn hợp; là nơi chính thực thi phân quyền.

## Cách kiểm chứng
- Recall@k trên nhóm mã định danh và nhóm diễn đạt khác khi chỉ dùng từ khoá, chỉ dùng vector, và khi gộp.
- Điều kiện rò rỉ quyền: không chunk bị giới hạn nào trong context ở các ca giới hạn quyền.
