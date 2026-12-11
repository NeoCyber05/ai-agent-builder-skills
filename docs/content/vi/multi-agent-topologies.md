Chọn giữa orchestrator-workers, chuyền tay (handoff), supervisor, debate hay blackboard dựa trên câu hỏi ai nắm quyền điều khiển, và đặt chốt chặn bằng code cho từng kiểu.

Dùng khi một agent với bộ tool tốt, hoặc [orchestrator-workers](orchestrator-workers.md), không hợp với việc cần làm. Mỗi agent thêm vào đều kéo theo chi phí chuyển context, lỗi phối hợp và tiền. Hãy nói rõ kiểu kết nối này giải quyết vấn đề gì, và so với một agent duy nhất trên cùng các ca.

| Kiểu kết nối | Ai nắm quyền điều khiển | Hợp với | Tránh khi |
|---|---|---|---|
| Peer handoff | Agent đang hoạt động, nó chuyển quyền cho agent ngang hàng | Cuộc trò chuyện đổi lĩnh vực giữa chừng, như từ bán hàng sang thanh toán, mỗi lĩnh vực có prompt và tool riêng | Việc cần nhiều agent cùng lúc, hoặc phải có một chỗ nhìn thấy toàn bộ luồng |
| Hierarchical supervisor | Dạng cây: supervisor, trưởng từng mảng, chuyên viên | Việc trải qua nhiều lĩnh vực, khiến một orchestrator phải quản hơn khoảng 5 đến 7 worker | Một orchestrator phẳng là đủ, cần độ trễ thấp, hoặc các mảng liên tục phụ thuộc nhau |
| Debate | Một trọng tài không tham gia tranh luận | Quyết định quan trọng có đánh đổi thật và viết ra được tiêu chí | Câu trả lời kiểm tra trực tiếp được, hoặc quyết định chỉ là việc thường ngày |
| Model council | Một trọng tài tổng hợp chỗ đồng thuận | Câu hỏi cần phán đoán, người đọc cần thấy mức độ không chắc chắn | Câu trả lời kiểm chứng được, hoặc người đọc sẽ bỏ qua bất đồng |
| Blackboard | Một bộ điều khiển nhẹ chọn ai đóng góp tiếp và dừng lượt chạy | Điều tra mà mỗi phát hiện mở ra bước tiếp theo theo thứ tự không ai lập kế hoạch trước được | Đã biết trước các bước, hoặc chỉ vài agent chạy theo thứ tự cố định |

## Đặt chốt chặn bằng code cho từng kiểu
- **Handoff.** Mỗi agent có một tool handoff liệt kê các agent nó được phép chuyển sang, kèm mô tả phạm vi rõ ràng. Mỗi lần chuyển mang theo bản tóm tắt có cấu trúc và lịch sử hội thoại để người dùng không phải kể lại. Giới hạn số lần chuyển trong một cuộc hội thoại và chuyển cho người khi chạm giới hạn. Ghi log mọi lần chuyển. Quyền hạn gắn với agent nhận và danh tính người dùng.
- **Supervisor.** Mỗi supervisor chỉ quản vài cấp dưới trực tiếp, chỉ thêm một tầng khi vượt quá số đó. Đẩy kết quả lên dưới dạng dữ liệu có cấu trúc kèm link bằng chứng, không chỉ là văn xuôi tóm tắt. Trưởng mảng chuyển xung đột giữa các nhánh lên trên thay vì tự đoán, và mọi output đều ghi rõ agent và trưởng mảng tạo ra nó.
- **Debate.** Giao các góc nhìn khác nhau, như người đề xuất, người hoài nghi và người phê bình bảo mật. Mỗi phản đối phải có bằng chứng hoặc tình huống cụ thể. Cố định số vòng và dừng sớm khi không còn ý mới. Trọng tài chấm theo tiêu chí rõ ràng và báo lựa chọn, mức tự tin, cùng phản đối mạnh nhất còn chưa giải quyết. Dùng các họ model khác nhau để giảm điểm mù chung.
- **Model council.** Chạy ba model trở lên, tốt nhất thuộc các họ khác nhau, song song và không chia sẻ context. Trọng tài báo các kết luận chung, chỗ khác nhau kèm lý do, và những điểm chỉ một model nêu ra để kiểm chứng. Không gộp kết quả thành một lần bỏ phiếu.
- **Blackboard.** Lưu các mục có kiểu: sự thật, giả thuyết, câu hỏi mở và quyết định, mỗi mục có tác giả, bằng chứng và mức tin cậy. Các mục chỉ được thêm, có phiên bản, để không ai ghi đè lên ai. Agent chỉ phối hợp qua bảng. Bộ điều khiển dọn mục cũ, đặt câu hỏi có trọng tâm khi bảng đứng im, và áp điều kiện dừng rõ ràng.

Dùng [glossary](../glossary.md) để phân biệt handoff (chuyển quyền sở hữu) với delegation (bên gọi vẫn giữ quyền).

## Cách kiểm chứng
Test một vòng handoff chạm giới hạn số lần chuyển, một lần chuyển làm rơi mất thông tin bắt buộc, một xung đột giữa các nhánh, các bên debate đồng ý nhau ngay từ vòng hai, một council mà các thành viên mắc cùng một lỗi, và một bảng bị đứng. Kiểm tra mọi lần chuyển và mọi đóng góp đều xuất hiện trong một trace, kèm danh tính agent thực hiện.
