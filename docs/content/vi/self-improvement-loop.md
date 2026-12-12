Biến các lượt chạy cũ thành đề xuất bài học, kỹ năng dùng lại được hoặc bản sửa prompt, và chỉ giữ thay đổi khi nó qua được bộ eval giữ riêng.

## Dùng khi
- Agent lặp lại cùng một nhóm việc đủ thường xuyên để lỗi của nó tái diễn
- Đã có bộ eval cho biết thay đổi có giúp ích không, mà agent không tự chấm chính mình

## Tránh khi
- Không có eval giữ riêng; thay đổi sẽ bị chấm bởi chính model đã đề xuất nó
- Input từ người dùng không tin cậy có thể lái thứ agent học được

## Vấn đề và các yếu tố cần cân nhắc
Agent quên lỗi của mình giữa các lượt chạy. Ghi bài học ngược vào prompt hay bộ nhớ giải quyết chuyện đó, nhưng một vòng lặp không kiểm soát cũng học sai, làm phình chỉ dẫn, và có thể bị đầu độc.
- **Thích nghi hay trôi:** Mỗi thay đổi giúp các ca gây ra nó và có thể làm hỏng ca khác.
- **Chi tiết hay ngắn gọn:** Viết lại cả sổ tay mỗi lần làm mất chi tiết khó có được; cứ nối thêm mãi thì phình context.
- **Nhanh hay an toàn:** Học trực tuyến thì nhanh; học qua một bản phát hành có cổng thì chậm hơn nhưng audit được.

## Chia trách nhiệm
- **LLM đề xuất:** Xem lại các lượt chạy hỏng hoặc chậm và đề xuất một thay đổi: một bài học ngắn cho sổ tay (playbook), một kỹ năng bằng code dùng lại được, hoặc một chỉ dẫn đã sửa. Một bộ tối ưu (ví dụ DSPy hay GEPA) có thể đề xuất các biến thể prompt theo một chỉ số.
- **Code kiểm soát:** Lưu mỗi đề xuất thành một bản sửa có phiên bản kèm các lượt chạy nguồn, chỉ áp dụng sửa theo từng mục (thêm, cập nhật, loại bỏ), chạy toàn bộ bộ eval cộng các ca đã gây ra đề xuất, và chỉ đưa thay đổi lên khi vượt ngưỡng mà không làm hỏng ca nào. Giới hạn kích thước sổ tay, ghi nguồn gốc, và cho phép quay lại bản cũ.

## Nguyên tắc bắt buộc
- Tách đề xuất khỏi chấp nhận: bên đánh giá độc lập với model đã đề xuất thay đổi.
- Giữ nội dung học được trong một kho có phiên bản (sổ tay, thư viện kỹ năng, registry prompt), không bao giờ sửa thẳng prompt đang chạy mà không theo dõi.
- Chỉ nhận bài học từ kết quả đáng tin đã kiểm chứng; cách ly mọi thứ sinh ra từ input không tin cậy.
- Test mỗi kỹ năng mới trong sandbox trước khi vào thư viện, và loại bỏ mục không còn được dùng hoặc bắt đầu hỏng.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Học quá khớp với lỗi gần đây | Bài học mới sửa được ba ca và làm hỏng hai mươi ca | Đặt cổng trên toàn bộ bộ giữ riêng, không chỉ các ca gây ra đề xuất |
| Sổ tay bị sụp | Lần viết lại sổ tay làm rơi các luật cụ thể trước đó | Sửa theo từng mục có id ổn định thay vì viết lại toàn bộ |
| Bị đầu độc qua việc học | Input của kẻ tấn công thành một luật được lưu | Chỉ học từ kết quả đã kiểm chứng; duyệt các luật động tới tool hoặc chính sách |

## Đánh đổi
- **Độ trễ / chi phí:** Bước tự xem lại và chạy eval ngoài giờ tốn token; chi phí đường chạy chính giữ nguyên nếu sổ tay có giới hạn.
- **Độ phức tạp:** Cao (kho có phiên bản, cổng eval, nguồn gốc, quay lại bản cũ).
- **Độ tin cậy / bảo mật:** Có cổng thì lợi ích cộng dồn; không có cổng thì thiệt hại cộng dồn.

## Cách kiểm chứng
- Mỗi thay đổi được đưa lên đều có chênh lệch eval trước/sau và không làm hỏng ca được bảo vệ nào; theo dõi kích thước sổ tay và mức sử dụng từng luật theo thời gian.
