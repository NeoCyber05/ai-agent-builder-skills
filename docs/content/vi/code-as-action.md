Model viết một đoạn code ngắn gọi các hàm tool có kiểu; code chạy trong sandbox và chỉ phần kết quả in ra mới quay lại context.

Dùng khi việc cần lặp qua nhiều phần tử, ghép kết quả từ nhiều tool, hoặc cần lọc và tính toán chính xác trên lượng dữ liệu trung gian lớn. Model viết một chương trình ngắn gọi các hàm tool có kiểu. Chương trình chạy trong sandbox, và chỉ kết quả in ra mới quay lại context của model.

Tránh khi một hai lần gọi là xong, khi luồng việc mở và bước sau phụ thuộc vào việc đọc kết quả bước trước, khi model phải suy luận về từng phần tử bên trong vòng lặp, hoặc khi không có sandbox an toàn.

## Giữ harness nắm quyền
- **Binding có kiểu.** Sinh các hàm có kiểu kèm doc comment từ tool schema hiện có. Mỗi binding đi qua đúng đường của harness như một lần gọi tool trực tiếp: validate tham số, gắn danh tính, phân quyền, ghi log và trừ ngân sách. Credential nằm sau binding, không bao giờ vào sandbox.
- **Giới hạn sandbox.** Dùng isolate, container hoặc VM dùng một lần, có giới hạn CPU, bộ nhớ, thời gian, số lần gọi và kích thước output. Chặn mạng và filesystem, trừ các binding và một vùng nháp được chỉ định. Chọn mức cô lập theo rủi ro: isolate nhẹ cho việc điều phối chỉ đọc, VM đầy đủ cho thao tác phá huỷ.
- **Ghi dữ liệu phải thấy được.** Các tool cần duyệt vẫn phải đi qua [approval interrupt](approval-interrupt.md) dù được gọi từ code, hoặc loại khỏi chế độ code. Gắn [idempotency key](idempotent-effects.md) cho các lần ghi đi qua binding để chạy lại không lặp lại side effect đã xảy ra.
- **Kết quả trung thực.** Bắt chương trình báo số lần gọi và số lần hỏng cạnh kết quả, để một lượt chạy hỏng một phần không in ra câu trả lời trông như ổn. Nén lỗi script bằng [error compaction](error-compaction.md) trước khi model thử lại.
- **Audit được.** Ghi log nội dung chương trình và mọi lời gọi tool nó thực hiện vào trace của lượt chạy.

Với luồng nhạy cảm về bảo mật, kiểm tra chương trình trước khi chạy. Từ chối luồng mà một giá trị lấy từ dữ liệu không tin cậy đi vào tham số nhạy cảm, như người nhận hay đích thanh toán. Xem [plan-then-execute CFI](plan-then-execute-cfi.md).

## Cách kiểm chứng
So số lượt model, token context, độ trễ và tỉ lệ hoàn thành với cách gọi tool trực tiếp trên cùng các ca. Test một script cố truy cập mạng, một script vượt ngân sách số lần gọi, một lần ghi cần duyệt nằm trong vòng lặp, một API hỏng một phần, và một lần crash sau khi đã ghi xong.
