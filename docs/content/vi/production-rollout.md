Phát hành thay đổi về prompt, model hay chính sách như một bản release: chạy shadow, canary theo giai đoạn, rollback tự động, và chỉ cấp thêm quyền tự chủ khi agent đã chứng minh được.

Dùng khi một thay đổi về prompt, model, chính sách tool, luật điều hướng, chính sách bộ nhớ hoặc ngưỡng của bộ đánh giá có thể làm thay đổi hành vi trên production, hoặc khi agent sắp đảm nhận phần việc mà người hoặc hệ thống hiện tại đang làm. Phải qua bộ regression offline trước.

## Phát hành thay đổi chính sách như một bản release
1. **Đánh phiên bản cho mọi chính sách.** Lưu prompt, chính sách tool, luật điều hướng và các ngưỡng dưới ID phiên bản bất biến. Ghim phiên bản cho cả lượt chạy, kể cả lượt chạy tiếp và lượt chạy nền, và gắn phiên bản vào mọi trace.
2. **Chạy shadow để kiểm tra độ ổn định.** Chạy bản ứng viên trên các request được nhân bản, tắt việc ghi, dùng credential chỉ đọc hoặc tool chạy thử. So output với bản hiện tại. Chạy shadow không cho thấy phản ứng của người dùng hay ảnh hưởng ở phía sau.
3. **Canary theo giai đoạn.** Chuyển một phần nhỏ lưu lượng theo khoá người dùng hoặc tenant ổn định, rồi mở rộng dần. Chỉnh kích thước mỗi giai đoạn và thời gian quan sát theo lưu lượng và rủi ro.
4. **Khai báo điều kiện rollback trước khi bắt đầu.** Theo dõi chất lượng, tỉ lệ hoàn thành việc, tỉ lệ lỗi, cờ an toàn, chi phí, độ trễ và việc phát hiện vòng lặp trên lưu lượng canary. Mỗi điều kiện có ngưỡng, cỡ mẫu tối thiểu và thời gian quan sát đủ dài để tránh nhiễu.
5. **Rollback tự động.** Khi chạm điều kiện, các lượt chạy mới quay về phiên bản tốt gần nhất. Lượt đang chạy giữ phiên bản đã ghim hoặc dừng ở trạng thái an toàn. Lưu lại các artifact để tái hiện được sự cố.

## Cấp quyền tự chủ theo từng nhóm input
Khi agent sắp đảm nhận một quyết định lặp lại, cho nó chạy shadow song song với quy trình hiện tại.

- Ghi lại cả hai kết quả và so bằng một quy tắc khớp đã thống nhất, theo dõi riêng cho từng nhóm input.
- Xem xét các chỗ không khớp theo cả hai chiều. Có chỗ là lỗi của agent, có chỗ cho thấy chính người quyết định không nhất quán.
- Nâng cấp từng nhóm và từng bước một, ví dụ từ shadow lên hành động có người duyệt, rồi lên tự hành động với nhóm rủi ro thấp, khi tỉ lệ khớp của nhóm đó giữ trên ngưỡng đã thống nhất trong khoảng thời gian đã thống nhất.
- Tiếp tục lấy mẫu sau khi nâng cấp. Tự động hạ về shadow khi đổi model hoặc prompt, hoặc khi tỉ lệ khớp giảm.

Bỏ qua bước shadow khi chính những người làm hiện tại bất đồng với nhau quá thường xuyên, không dùng làm mốc được. Sửa rubric trước.

## Chấm điểm online
Chạy kiểm tra tất định trên mọi lượt canary và một [judge đã hiệu chỉnh](judge-calibration.md) trên một mẫu đã làm sạch. Biến các lỗi đã xác nhận thành [ca regression](incident-regression.md).

## Cách kiểm chứng
Diễn tập rollback với một bản ứng viên cố ý làm kém đi. Xác nhận nhãn phiên bản có trên mọi trace, chạy shadow không tạo side effect bên ngoài nào, quyết định ở cổng chỉ dùng lưu lượng canary, và việc đổi model hạ cấp các nhóm đã được nâng.
