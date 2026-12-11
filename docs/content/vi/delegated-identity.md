Agent hành động thay mặt người dùng chứ không đóng vai họ: đổi token ngắn hạn cho từng lần gọi, ghi cả danh tính người dùng và agent.

Dùng khi agent hành động trong hệ thống khác thay cho một người dùng đã đăng nhập. Có hai lối tắt hay gặp nhưng đều hỏng. Dùng chung một service account thì agent có nhiều quyền hơn người dùng, và log không cho biết hành động đó phục vụ ai. Chuyển thẳng token của người dùng thì mọi tool server đều cầm một credential dùng được rộng rãi và có thể dùng lại.

## Thay mặt, không đóng vai
- **Đăng ký agent.** Mỗi agent có danh tính riêng, đăng ký như một ứng dụng, kèm phạm vi quyền tối đa nó có thể xin.
- **Đổi token cho từng lần gọi.** Ngay trước mỗi lần gọi tool, code runtime tin cậy đổi token của người dùng cộng token của agent lấy một token ngắn hạn, chỉ có một audience và đúng phạm vi lần gọi đó cần. OAuth 2.0 Token Exchange (RFC 8693) ghi người dùng ở `sub` và agent ở `act`, mỗi bước chuyển tiếp lồng thêm một `act`.
- **Phân quyền theo cả hai danh tính.** API nhận kiểm tra người dùng được làm gì và agent nào đang hành động, rồi ghi log cả hai. Không bao giờ chuyển token gốc của người dùng cho tool server của bên thứ ba.
- **Đồng ý và thu hồi.** Người dùng cấp phạm vi quyền qua một bước đồng ý, xem được những gì đã cấp và có thể thu hồi. Phạm vi nhạy cảm, như gửi email hay chuyển tiền, cần xác nhận thêm mỗi lần dùng thay vì cấp sẵn lâu dài. Rà định kỳ các phạm vi đã cấp để phát hiện việc quyền phình dần.
- **Lượt chạy bền.** Đổi token bên trong mỗi bước có thể retry. Không bao giờ lưu token dài hạn hay token chủ trong checkpoint, log hay state mà model nhìn thấy.

Khi hệ thống đích không nhận token uỷ quyền, đặt một gateway phía trước để ánh xạ danh tính uỷ quyền sang mô hình truy cập của hệ thống đó, và ghi cả hai danh tính trong audit log.

## Cách kiểm chứng
Test rằng lần gọi ngoài phạm vi đã cấp bị từ chối, token hết hạn không bị dùng lại, token của người dùng không bao giờ tới tool server, quyền bị thu hồi chặn được lần gọi kế tiếp, và log phía sau ghi cả người dùng lẫn agent cho cùng một hành động.
