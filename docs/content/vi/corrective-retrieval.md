Chấm chất lượng tập kết quả tìm được; nếu yếu thì tìm nguồn khác, hỏi lại người dùng, hoặc từ chối trả lời.

## Dùng khi
- Câu hỏi không có đáp án hoặc tìm được kết quả kém vẫn sinh ra câu trả lời tự tin từ các đoạn không liên quan
- Có nguồn thứ hai (index khác, hệ thống có cấu trúc, hoặc web search được phép) để lấp chỗ trống

## Tránh khi
- Bộ câu hỏi chuẩn cho thấy truy xuất đã tốt và việc từ chối đã đúng
- Ngân sách độ trễ không chịu được thêm bước chấm điểm

## Vấn đề và các yếu tố cần cân nhắc
Model sinh câu trả lời từ bất cứ thứ gì nó được đưa. Truy xuất yếu biến thành câu trả lời trôi chảy nhưng sai.
- **Độ bền hay độ trễ:** Chấm mọi tập kết quả thêm một lời gọi model hoặc bộ phân loại.
- **Bộ chấm sai:** Bộ chấm loại nhầm bằng chứng tốt gây từ chối nhầm; bộ chấm cho qua bằng chứng tệ thì tốn tiền mà không bảo vệ được gì.
- **Rủi ro dữ liệu đi ra ngoài:** Dự phòng bằng web search gửi câu hỏi ra bên ngoài và mang chữ không tin cậy về.

## Chia trách nhiệm
CRAG dùng một bộ đánh giá truy xuất nhẹ để gắn nhãn tập kết quả là đúng, sai, hoặc mơ hồ. Đúng: tinh lọc các đoạn về phần liên quan. Sai: bỏ chúng và dùng nguồn khác, trong bài báo là web search. Mơ hồ: kết hợp cả hai. Ở hệ thống nội bộ, dự phòng thường là index khác, một câu hỏi làm rõ, hoặc từ chối; chỉ dùng web search khi chính sách cho phép dữ liệu đi ra ngoài.

Self-RAG làm cùng phép kiểm tra độ liên quan của đoạn văn bằng lời phê bình do model sinh; card chính của nó là `grounded-answers`.

- **LLM đề xuất:** Mức chấm độ liên quan (hoặc một bộ đánh giá nhỏ đã huấn luyện làm việc này).
- **Code kiểm soát:** Ngưỡng chấm, thứ tự dự phòng, chính sách cho dữ liệu đi ra ngoài, bộ lọc quyền trên nguồn dự phòng, và câu trả lời từ chối hoặc hỏi lại.

## Nguyên tắc bắt buộc
- Nguồn dự phòng áp cùng bộ lọc quyền như index chính.
- Dự phòng bằng web tắt mặc định, trừ khi chính sách cho phép dữ liệu này đi ra ngoài; chữ lấy về được coi là không tin cậy.
- Ghi log mức chấm và hướng đã đi cho từng câu hỏi.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Bộ chấm quá khắt khe | Câu có đáp án bị từ chối | Theo dõi tỉ lệ từ chối nhầm; hiệu chỉnh ngưỡng |
| Bộ chấm dễ dãi | Vẫn trả lời từ đoạn không liên quan | Hiệu chỉnh trên các ca không có đáp án đã gắn nhãn |
| Dự phòng không an toàn | Câu hỏi nội bộ bị gửi lên công cụ tìm kiếm công khai | Kiểm tra chính sách trước mọi dự phòng ra bên ngoài |

## Đánh đổi
- **Độ trễ / chi phí:** Một lời gọi chấm điểm mỗi câu hỏi; dự phòng tốn thêm.
- **Độ phức tạp:** Trung bình.
- **Độ tin cậy / bảo mật:** Tăng tỉ lệ từ chối đúng và độ bền khi được hiệu chỉnh; dự phòng mở rộng bề mặt tấn công.

## Cách kiểm chứng
- Tỉ lệ từ chối đúng trên các ca không có đáp án và tỉ lệ từ chối nhầm trên các ca có đáp án, khi có và không có chấm điểm; độ chính xác trên nhóm câu có chất lượng truy xuất thấp.
