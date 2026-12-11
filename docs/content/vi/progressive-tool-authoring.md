Viết mô tả tool theo từng tầng (catalog, tool, schema tham số, kết quả) để model chỉ tải phần chi tiết khi cần.

Dùng khi viết các tool mà hệ thống agent sẽ đưa cho model. Xem adapter của provider và catalog hiện có trước. Với hành động đã có, dùng lại một tool rõ ràng. Gom tool theo việc hoặc theo tài nguyên khi catalog bắt đầu làm request chật chội. Bộ tool nhỏ, dùng thường xuyên thì có thể nạp sẵn từ đầu.

## Viết từng tầng cho đúng quyết định của nó
| Tầng | Viết gì | Ví dụ với đơn hàng |
|---|---|---|
| Catalog hoặc namespace | Tên việc hoặc tài nguyên, các hành động hữu ích, và có ghi dữ liệu được không. Kèm cách nói người dùng hay dùng khi yêu cầu. | `orders` tìm đơn theo mã, kiểm tra giao hàng, và gửi yêu cầu huỷ cho đơn đủ điều kiện. |
| Tool | Đặt tên cho một hành động. Nói nó làm gì, khi nào nên chọn, trả về gì, và có thay đổi trạng thái không. Giải thích chỗ khác với tool tương tự nếu điều đó ảnh hưởng tới việc chọn. | `get_order_status` đọc trạng thái đơn và giao hàng theo mã. Trả về trạng thái hiện tại và thời điểm cập nhật gần nhất. |
| Schema tham số | Đưa kiểu, trường bắt buộc, `enum` và giới hạn vào schema. Dùng mô tả trường cho các định danh dễ nhầm, đơn vị, giá trị mặc định hoặc định dạng. Thêm ví dụ khi nó gỡ được chỗ dễ hiểu sai. | `order_ref` là mã in trên hoá đơn khách nhận, ví dụ `ORD-1234`. Runtime tự cung cấp danh tính tài khoản. |
| Kết quả và chi tiết | Trả về các trường cần cho quyết định tiếp theo, mã lỗi rõ ràng, và cursor hoặc handle ổn định khi agent có thể xin thêm chi tiết. | Trả trạng thái và thời điểm cập nhật trước. Một lần tra riêng có thể trả lịch sử giao hàng theo mã đơn khi được yêu cầu. |

Giữ các gợi ý cần thiết để chọn tool luôn hiện ra trước bước tìm kiếm. Validate, phân quyền và duyệt nằm trong [tool contract](../contracts/harness-tools.md). Schema lấy về chỉ là định nghĩa; code lúc chạy vẫn phải phân quyền từng lần gọi. Tách riêng hành động đọc và ghi khi chúng khác nhau về quyền hoặc side effect.

## Chọn và test cách nạp tool
- Với tính năng tool search sẵn có của provider, kiểm tra metadata nào hiện ra trước bước tìm. Hàm hoãn nạp của OpenAI vẫn có thể lộ tên và mô tả. Một namespace gom nhóm giúp các định nghĩa riêng lẻ không vào context ban đầu. Tool search của Claude có thể hoãn nạp các định nghĩa được chọn.
- Với registry không phụ thuộc provider, chọn nhóm tool đã duyệt bằng code lúc chạy, hoặc đưa ra một tool tìm kiếm có giới hạn trên catalog đã được phép. Gửi các khai báo hàm đã chọn cho model ở bước thực thi. Cách này cũng dùng được với function calling của Gemini. Giữ nguyên giao thức gọi tool và trả kết quả hiện có.
- Test với các prompt tiêu biểu, các hành động giống nhau nhưng phải chọn tool khác nhau, các request không cần tool, tham số sai định dạng và trường hợp thiếu quyền. So token định nghĩa tool lúc đầu, số lần gọi, độ trễ và tỉ lệ hoàn thành với cách nạp sẵn toàn bộ, trước khi quyết định giữ thêm bước tìm kiếm.
