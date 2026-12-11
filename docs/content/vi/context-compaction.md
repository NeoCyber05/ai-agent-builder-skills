Khi context gần đầy, dọn kết quả tool cũ trước, chỉ tóm tắt lịch sử khi thật cần, và giữ lại những thứ không được mất.

Dùng khi lượt chạy dài làm cạn ngân sách input thực tế, hoặc các kết quả quan sát cũ che mất các ràng buộc đang có hiệu lực. Harness tự lo việc nén khi dựng prompt. State bền và bằng chứng gốc nằm trong kho lưu trữ đã được phép.

1. **Tính ngân sách cho cả request tiếp theo.** Đếm chỉ dẫn cố định, lịch sử đang dùng, tool schema và kết quả, và chừa chỗ cho output tiếp theo. Dùng cách đếm của provider khi có thể. Kích hoạt gần một mốc cao đã đo và cắt xuống một mốc thấp hơn, để không phải nén lại ở mọi lượt.
2. **Cắt hoặc chuyển kết quả cũ ra ngoài trước.** Giữ nguyên lần trao đổi tool hiện tại, gồm cặp gọi/kết quả và các mục nối tiếp mà provider yêu cầu. Thay dữ liệu cũ bằng tham chiếu có phạm vi, một tóm tắt ngắn, và đủ thông tin nguồn gốc để lấy lại bản gốc khi cần.
3. **Chỉ tóm tắt phần lịch sử còn lại khi cần.** Ghim chỉ dẫn hiện tại, các lần duyệt và lần ghi đang có hiệu lực, ID chính xác, ràng buộc chưa giải quyết và hành động tiếp theo vào state có cấu trúc. Giữ nhãn nguồn và mức tin cậy trong bản tóm tắt. Dựng lại prompt từ state gốc và giữ bằng chứng đã duyệt luôn truy cập được.
4. **Kiểm chứng sự đánh đổi.** Chạy vài vòng đầy rồi nén, và một lần chạy tiếp sau khi nén. Xác nhận một yêu cầu đã ghim và một lần trao đổi tool đang dở vẫn còn nguyên, và chi tiết tool cũ vẫn lấy lại được khi cần. Đo mức cache bị xáo trộn, token và độ trễ. Lượt chạy ngắn vừa ngân sách thì giữ cách làm đơn giản.
