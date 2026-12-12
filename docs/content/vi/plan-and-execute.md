Tách rõ bước lập kế hoạch nhiều bước khỏi bước thực thi, cho phép lập lại kế hoạch có giới hạn khi kết quả quan sát được làm sai giả định ban đầu.

## Dùng khi
- Việc dài cần một cấu trúc tổng thể mạch lạc qua từ 5 bước trở lên trước khi gọi tool
- Kết quả quan sát thực sự làm thay đổi các bước sau (code có điều chỉnh, nghiên cứu nhiều nguồn)

## Tránh khi
- Xử lý nội dung không tin cậy từ bên ngoài trong khi có tool ghi hoặc tool gửi dữ liệu ra ngoài (dùng `plan-then-execute-cfi`)
- Một vòng ReAct 1 đến 3 bước hoặc một prompt chain cố định đã làm xong việc ổn định

## Vấn đề và các yếu tố cần cân nhắc
Vòng lặp phản ứng từng bước dễ trôi khỏi mục tiêu ban đầu ở việc dài, còn workflow cứng nhắc thì hỏng khi kết quả tra cứu sớm làm thay đổi phần việc còn lại.
- **Mạch lạc tổng thể hay khả năng thích ứng:** Giữ một kế hoạch rõ ràng giúp tiến độ nhiều bước ổn định mà vẫn cho phép lập lại kế hoạch có kiểm soát.
- **Chi phí lập kế hoạch hay hiệu quả đường đi:** Lập kế hoạch trước làm chậm lúc đầu, nhưng tránh được vòng gọi tool đi vào ngõ cụt (`MAST FM-1.3`, `FM-2.3`).
- **Thích ứng hay control flow integrity (CFI):** **Cảnh báo:** lập lại kế hoạch sau khi đọc input không tin cậy mở đường cho indirect prompt injection chiếm quyền điều khiển (`OWASP ASI01`).

## Chia trách nhiệm
- **LLM đề xuất:** Viết ra một sổ việc có cấu trúc (`steps: [{id, goal, status, done_criteria}]`) và cập nhật các bước còn lại khi một bước trả về kết quả bất ngờ.
- **Code kiểm soát:** Lưu kế hoạch ra ngoài phần chat tạm, giới hạn `max_replans` (ví dụ `<= 3`), theo dõi trạng thái hoàn thành của từng bước, và gỡ hoặc khoá tool đặc quyền nếu dữ liệu không tin cậy kích hoạt việc lập lại kế hoạch.

## Nguyên tắc bắt buộc
- Lưu kế hoạch thành state có cấu trúc (`id`, `status`, `exit_criteria`) thay vì để nó trôi khỏi context.
- Đặt bộ đếm `max_replans` và `max_steps` rõ ràng trong code của harness.
- Với lượt chạy dài, mỗi lượt đưa lại kế hoạch hiện tại kèm trạng thái từng bước vào gần cuối context (plan recitation), để mục tiêu vẫn nằm trong phần model chú ý gần nhất sau khi nén context. Harness giữ các trường trạng thái; model chỉ được đề xuất sửa.
- **Nguyên tắc bảo mật:** Khi đọc văn bản không tin cậy, không bao giờ kết hợp lập lại kế hoạch theo kết quả quan sát với tool ghi hoặc tool gửi ra ngoài không có chốt chặn; chuyển sang `plan-then-execute-cfi`.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Lập lại kế hoạch không dứt | Planner liên tục tạo biến thể của bước đang hỏng | Giới hạn `max_replans`; hết lượt thì chuyển lên người hoặc trả kết quả một phần |
| Bị chiếm mục tiêu qua việc lập lại kế hoạch | Văn bản không tin cậy từ web hoặc email viết lại kế hoạch thành lời gọi tool độc hại | Không dùng lập lại kế hoạch thích ứng trên dữ liệu không tin cậy khi có tool ghi |

## Đánh đổi
- **Độ trễ / chi phí:** Tốn thêm token cho lập kế hoạch lúc đầu; bù lại bớt được các vòng lặp lãng phí ở việc nhiều bước.
- **Độ phức tạp:** Trung bình (schema cho state kế hoạch, giới hạn lập lại, cập nhật sổ việc).
- **Độ tin cậy / bảo mật:** Bám mục tiêu tốt; không đảm bảo được CFI nghiêm ngặt khi có input không tin cậy.

## Cách kiểm chứng
- Log đường đi xác nhận các lần chuyển trạng thái của kế hoạch và việc dừng trong giới hạn `max_replans` khi giả lập bước bị lỗi.
