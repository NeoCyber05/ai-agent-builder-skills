Tạm dừng một cách bền vững ở giữa lúc chọn tool và lúc gọi tool, hiện bản xem trước chính xác của side effect để người duyệt theo cách có cấu trúc.

## Dùng khi
- Agent đề xuất thay đổi không đảo ngược được, tốn tiền, tác động ra bên ngoài, hoặc vượt ngưỡng chính sách (ghi dữ liệu, hoàn tiền, gửi email, deploy)
- Việc duyệt có thể mất vài phút hoặc vài ngày mà không được giữ RAM của worker hay một HTTP stream đang mở

## Tránh khi
- Thao tác chỉ đọc, nơi bước duyệt làm phiền người dùng mà không giảm rủi ro (`alarm fatigue`)
- Hỏi xác nhận trong lời chat *sau khi* tool đã chạy rồi

## Vấn đề và các yếu tố cần cân nhắc
Hỏi "Bạn chắc chứ?" trong hội thoại giữ worker trên server bị chặn và hỏng khi người dùng tải lại trang, còn duyệt cho có lệ thì bị lợi dụng lòng tin (`OWASP ASI09`).
- **An toàn hay mệt mỏi vì phải duyệt:** Chỉ chặn các thay đổi tác động lớn hoặc vượt ngưỡng; bắt duyệt cả thao tác đọc khiến người ta bấm bừa.
- **Tạm dừng tiến trình hay mở rộng không trạng thái:** Dừng *giữa `tool_selected` và `tool_invoked`* rồi lưu `interrupt_id` giải phóng toàn bộ tài nguyên tính toán cho tới khi người dùng trả lời.
- **Đồng ý có hiểu biết hay lời gọi tool mù mờ:** Người duyệt cần xem trước chính xác người nhận, phần thay đổi, chi phí và có đảo ngược được không (`Microsoft HAX`, cố ý tạo chút ma sát).

## Chia trách nhiệm
- **LLM đề xuất:** Đưa ra lời gọi tool rủi ro cao kèm tham số đề xuất; KHÔNG được coi như đã được duyệt cho tới khi được chạy tiếp.
- **Code kiểm soát:** Chặn hành động đã được phép trước khi chạy nếu nó vượt ngưỡng duyệt của chính sách, lưu checkpoint state ([backend contract](../contracts/runtime-backend.md)), phát `interrupt_emitted(interrupt_id, action_preview)` ([client contract](../contracts/runtime-ui.md)), và chỉ chạy tiếp (idempotent) khi đã xác minh được người duyệt đồng ý đúng hành động đó.

## Nguyên tắc bắt buộc
- Luôn chặn **bằng code tất định trong harness** trước khi tool chạy; đừng chỉ dựa vào chỉ dẫn trong prompt bảo model hỏi ý kiến.
- Hiện bản xem trước side effect rõ ràng (`action`, `target`, `amount/diff`, `reversible: false`) và đảm bảo endpoint duyệt là idempotent để bấm hai lần không gây chạy hai lần.
- Từ chối hành động vượt giới hạn cứng của chính sách. Việc duyệt chỉ đáp ứng yêu cầu xác nhận cho một hành động vốn đã được phép.
- Khi người duyệt sửa nội dung đáng kể, validate lại và tạo bản xem trước cùng interrupt mới trước khi làm. Từ chối thì đóng quyết định đang chờ mà không gọi tool.
- Ghi lại `approver_id`, `timestamp`, `original_args` và `edited_args` để audit ở Tier 1/2.
- Đặt cổng duyệt theo mức thiệt hại tối đa (blast radius), không theo tên tool: hành động đảo ngược được và giá trị thấp thì tự chạy; hành động không đảo ngược được, đi ra ngoài hoặc vượt ngưỡng thì cần duyệt; còn lại thì cấm. Chỉ nới quyền tự chủ sau khi đo tỉ lệ duyệt trên traffic thật. Luôn có công tắc dừng khẩn (kill switch) tạm dừng mọi lượt chạy của agent và huỷ các yêu cầu duyệt đang chờ.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Lách bước duyệt qua tool bí danh | Một tool bọc "rủi ro thấp" thực hiện thay đổi mà không đi qua cổng duyệt | Phân loại rủi ro side effect cho *mọi* handler tool trong registry của harness |
| Người duyệt mệt mỏi | Người duyệt bấm đồng ý gần hết yêu cầu chỉ trong vài giây | Nâng ngưỡng cho hành động rủi ro thấp, gộp các yêu cầu giống nhau, và lấy mẫu các hành động đã duyệt để xem lại |
| Bấm hai lần hoặc retry cũ làm chạy hai lần | Hai request `resume` chạy lần ghi đã duyệt hai lần | Gắn `interrupt_id` duy nhất và trạng thái "đã xử lý" dùng một lần trong transaction database |

## Đánh đổi
- **Độ trễ / chi phí:** Không tốn thêm token LLM khi chờ; thời gian chờ người được xử lý gọn ở chế độ offline.
- **Độ phức tạp:** Trung bình (checkpoint, payload interrupt có kiểu, endpoint chạy tiếp idempotent).
- **Độ tin cậy / bảo mật:** Cổng an toàn quan trọng chống sai lầm không đảo ngược được và indirect prompt injection.

## Cách kiểm chứng
- Integration test gọi một tool được bảo vệ, xác nhận chưa có lần chạy nào trước khi resume, gửi duyệt hai lần, và kiểm tra chỉ đúng một lần chạy.
