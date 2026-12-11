Chia một việc có thể đoán trước thành các bước LLM nối tiếp, giữa các bước có cổng kiểm tra bằng code.

## Dùng khi
- Việc tự nhiên chia được thành các bước cố định theo thứ tự (ví dụ: dàn ý, kiểm tra, viết nháp, dịch)
- Chấp nhận chậm hơn một chút để mỗi bước chính xác hơn và có kiểm tra tất định rõ ràng giữa các bước

## Tránh khi
- Không biết trước có bao nhiêu bước hay thứ tự ra sao cho tới lúc chạy
- Ngân sách độ trễ chỉ cho phép một lần gọi LLM

## Vấn đề và các yếu tố cần cân nhắc
Nhồi chỉ dẫn nhiều giai đoạn (trích xuất, biến đổi, kiểm tra quy định, định dạng) vào một prompt làm model bám chỉ dẫn kém đi, còn giao cho agent một vòng lặp mở thì rẽ nhánh khó đoán.
- **Độ chính xác hay độ trễ:** Prompt tập trung cho từng bước giúp model theo chỉ dẫn sát hơn, đổi lại phải gọi tuần tự nhiều lần.
- **Code kiểm soát hay tính thích ứng:** Code nắm mọi lần chuyển bước; model chỉ hoàn thành phần việc có ràng buộc của từng bước.
- **Phát hiện lỗi sớm hay lãng phí:** Cổng kiểm tra bằng code chặn kết quả trung gian hỏng trước khi các bước sau khuếch đại lỗi.

## Chia trách nhiệm
- **LLM đề xuất:** Mỗi bước làm đúng một phép biến đổi và trả ra một kết quả trung gian có kiểu rõ ràng.
- **Code kiểm soát:** Chạy các assertion ở mỗi cổng (schema, số từ, kiểm tra quy định, compile code) và dừng sớm, retry hoặc dừng hẳn khi cổng không qua.

## Nguyên tắc bắt buộc
- Định nghĩa hợp đồng dữ liệu có kiểu (`StageNOutput`) giữa mọi cặp bước.
- Có ít nhất một bước kiểm tra tất định giữa các lần gọi LLM, không chuyển thẳng văn xuôi thô sang bước sau.
- Giới hạn số lần retry mỗi bước (`max_retries <= 2`) để cổng hỏng thì dừng gọn chứ không treo.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Lỗi lan dây chuyền vì không có cổng | Bước 1 bịa thông tin làm hỏng bước 2 và 3 | Kiểm tra schema và các điều kiện bất biến sau mỗi bước |
| Chia chuỗi quá vụn | 8 lần gọi LLM nhỏ làm chậm mà không tốt hơn | Gộp các bước liền kề, trừ khi cổng ở giữa thực sự kiểm tra được điều gì đó |

## Đánh đổi
- **Độ trễ / chi phí:** Tăng tuyến tính theo số bước ($O(N)$ lần gọi); ít lãng phí token hơn vòng lặp mở.
- **Độ phức tạp:** Thấp; dễ trace, test và chạy lại từng bước.
- **Độ tin cậy / bảo mật:** Rất dễ đoán; code quyết định mọi lần chuyển trạng thái.

## Cách kiểm chứng
- Tỉ lệ qua cổng của từng bước và tỉ lệ hoàn thành cả dây chuyền trên bộ input chuẩn.
