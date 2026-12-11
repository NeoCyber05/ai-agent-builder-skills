Lẫn lộn chuỗi suy nghĩ riêng của model với sự kiện runtime quan sát được, hoặc xử lý việc duyệt bằng tin nhắn chat dễ vỡ.

## Dấu hiệu
- UI tự bịa ra lời kể về suy luận bên trong, hoặc hiện văn bản model chưa kiểm chứng như thể là trạng thái runtime chắc chắn
- Yêu cầu duyệt chỉ là văn bản chat, không có `interrupt_id` bền hay bản xem trước side effect

## Vì sao hỏng
Người dùng tin vào các tín hiệu suy luận bịa ra (`ASI09`) trong khi tool thật đang hỏng hoặc chạy với tham số khác; duyệt bằng văn bản thì hỏng khi tải lại trang hay bấm hai lần, và không tạm dừng được lượt chạy một cách gọn gàng.

## Dấu hiệu khi audit
- Thành phần hiển thị tiến độ trên UI đoán từ văn xuôi của model thay vì đọc sự kiện runtime có kiểu (`contracts/runtime-ui.md`).
- Nút duyệt gửi lại một tin nhắn `"yes"` thay vì xử lý một `interrupt_id` bền.

## Cách sửa
Chỉ gắn trạng thái UI với sự kiện runtime có kiểu (`step_started`, `tool_*`, `activity_delta`) và interrupt chờ người duyệt bền vững (`approval-interrupt`, `contracts/runtime-ui.md`).
