Rút gọn stack trace thô và lỗi validate thành thông báo lỗi ngắn, có hướng sửa, để model tự sửa mà không làm phình context.

## Dùng khi
- Bất kỳ agent gọi tool nào chạy code, truy vấn database, lệnh shell, hoặc tool có JSON Schema chặt
- Exception thô có nguy cơ lộ bí mật hoặc tốn hàng nghìn token context

## Tránh khi
- Chính sách bảo mật cấm trả về thông tin chẩn đoán lỗi nội bộ (ví dụ lỗi từ chối xác thực phải giữ kín)
- Vòng lặp đã chạm giới hạn số lần lỗi giống nhau liên tiếp (chuyển lên thay vì retry)

## Vấn đề và các yếu tố cần cân nhắc
Cho cả lượt chạy sập chỉ vì một tham số tool sai thì mất hết tiến độ, còn đổ nguyên stack trace khổng lồ vào thì làm bẩn context và lộ credential.
- **Tự phục hồi hay vòng lặp lỗi vô tận:** Đưa gợi ý rõ ràng giúp model sửa ở lượt sau; retry mù quáng thì đốt ngân sách.
- **Tín hiệu chẩn đoán hay giữ sạch context và bí mật:** Model cần biết chính xác trường nào hoặc cú pháp nào sai, không cần 150 dòng nội bộ framework hay biến môi trường bí mật.

## Chia trách nhiệm
- **LLM đề xuất:** Đọc bản tóm tắt lỗi gọn (`error_code`, `invalid_field`, `expected_format`, `retryable`) rồi chỉnh tham số hoặc đổi cách làm.
- **Code kiểm soát:** Bắt gọn exception của tool hoặc của bước validate, che credential/token, rút traceback xuống tối đa 500 tới 1.000 ký tự kèm phản hồi về schema có thể làm theo, tăng bộ đếm lỗi liên tiếp, và ngắt cầu dao sau `N` lần lặp.

## Nguyên tắc bắt buộc
- Không bao giờ để lộ bí mật, connection string thô hay token xác thực trong lỗi tool trả về.
- Phân biệt `retryable_validation_error` (tham số sai định dạng) với `non_retryable_permission_or_infra_error`.
- Đi kèm bộ đếm lỗi liên tiếp (`max_consecutive_errors <= 3`) để model không quay vòng mãi.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Exception không bắt làm chết lượt chạy | Một tham số `enum` sai làm huỷ cả workflow nhiều bước | Bắt và tuần tự hoá lỗi tool có kiểu, trả lại như một kết quả quan sát |
| Lộ bí mật trong stack trace | Traceback in API key vào context của LLM | Xoá bí mật môi trường và giới hạn độ dài thông báo lỗi bằng code |

## Đánh đổi
- **Độ trễ / chi phí:** Tiết kiệm rất nhiều token context; thêm một lượt sửa khi lỗi sửa được.
- **Độ phức tạp:** Rất thấp (một lớp bọc quanh việc chạy tool).
- **Độ tin cậy / bảo mật:** Lớp phòng thủ bắt buộc chống vòng lặp crash và lộ credential.

## Cách kiểm chứng
- Unit test xác nhận tham số tool sai định dạng trả về gợi ý ngắn theo từng trường, không có bí mật, và ngắt cầu dao khi chạm giới hạn lỗi liên tiếp.
