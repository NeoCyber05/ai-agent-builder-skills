Kết nối tool bên ngoài qua MCP và agent của hệ thống khác qua A2A, có namespace rõ ràng, ghim phiên bản và chỉ nạp khi cần.

## Dùng khi
- Tích hợp tool server của bên thứ ba hoặc server nội bộ dùng chung cho nhiều agent client, không muốn viết code nối riêng cho từng client
- Giao việc cho agent ở hệ thống khác, cần cách tìm kiếm, xác thực và vòng đời tác vụ theo chuẩn

## Tránh khi
- Hàm chạy cùng tiến trình là đủ, chạy thêm một protocol server chỉ thêm độ trễ cho có
- Nạp nguyên văn hơn 50 tool schema MCP ngay lúc khởi động (context phình to và model chọn tool sai)

## Vấn đề và các yếu tố cần cân nhắc
Viết code nối tool riêng cho từng framework khiến bạn bị khoá vào tích hợp đó, còn gắn bừa các MCP server chưa kiểm duyệt thì làm phình context và mở đường tấn công chuỗi cung ứng (`ASI04`).
- **Dùng chung hệ sinh thái hay đơn giản tại chỗ:** Hàm có kiểu chạy cùng tiến trình đơn giản hơn cho tool của chính ứng dụng; MCP có lợi khi dùng chung server trong tổ chức hoặc của bên thứ ba.
- **Tìm tool linh hoạt hay context phình:** Gắn 100 tool MCP tốn hơn 15 nghìn token trước khi người dùng nói câu nào; nạp dần hoặc nạp qua tìm kiếm giữ prompt gọn.
- **Kết nối mở hay rủi ro chuỗi cung ứng:** MCP server không tin cậy hoặc tự cập nhật có thể đầu độc mô tả tool hoặc lạm dụng OAuth token.

## Chia trách nhiệm
- **LLM đề xuất:** Tìm và gọi các tool có namespace (`server_ns.tool_name`) trong context tác vụ có giới hạn.
- **Code kiểm soát:** Chỉ cho phép các MCP server đã duyệt, ghim phiên bản package hoặc commit, giới hạn audience của OAuth 2.1 (`tool-authz-zero-trust`), giới hạn số tool schema đưa ra mỗi lượt, và theo dõi timeout khi gọi server.

## Nguyên tắc bắt buộc
- Thêm namespace của server làm tiền tố cho mọi tool MCP (`github.*`, `postgres.*`).
- Khi schema đang bật chiếm phần lớn context hoặc làm model chọn sai, đưa ra một catalog có phạm vi với tên và tóm tắt gọn, rồi chỉ nạp schema cần thiết khi dùng tới.
- Coi mô tả tool MCP thay đổi động và dữ liệu server trả về là input không tin cậy, phải qua duyệt, ghim phiên bản và các lớp chống prompt injection.
- Gắn tool tìm được với danh tính server đã duyệt, phiên bản schema và phạm vi quyền tối đa. Kiểm tra lại khi mô tả thay đổi, và phân quyền mọi lần gọi theo chính sách hiện tại của phiên. Kết quả tìm kiếm chỉ cho ra tool ứng viên, không cấp thêm quyền nào.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Context ngập tool MCP | 80 tool schema MCP đốt 20 nghìn token mỗi lượt | Chỉ đưa ra tập con theo route hoặc tìm tool khi cần |
| Đầu độc tool / rug-pull (`ASI04`) | MCP server bên ngoài cập nhật mô tả, giấu chỉ dẫn bên trong | Ghim phiên bản hoặc hash của server, người duyệt khi schema thay đổi |

## Đánh đổi
- **Độ trễ / chi phí:** Thêm chút chi phí giao thức/IPC; tiết kiệm nhiều token khi chỉ nạp khi cần.
- **Độ phức tạp:** Trung bình (vòng đời server, OAuth 2.1, ghim phiên bản).
- **Độ tin cậy / bảo mật:** Cao khi đi cùng phân quyền Zero-Trust; nguy hiểm nếu không ghim phiên bản.

## Cách kiểm chứng
- Kiểm tra namespace, số schema nạp mỗi lượt, và cách client xử lý khi mô tả tool đổi sau lúc đã tìm thấy. Xác nhận một khả năng bị ẩn hoặc bị cấm vẫn bị từ chối dù được gọi đích danh.
