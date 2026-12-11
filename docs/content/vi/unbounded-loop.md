Chạy các lượt agent trong vòng lặp không giới hạn, thiếu trần số bước, hạn chót, phát hiện lời gọi trùng hay nhánh kết thúc rõ ràng.

## Dấu hiệu
- Vòng lặp `while True` hoặc `while stop_reason != 'end_turn'` không có `max_steps`, trần token hay bộ phát hiện vòng lặp
- Không xử lý stop reason `max_tokens` / `content_filter`, gây crash API 400 vì tool result rỗng

## Vì sao hỏng
Một lỗi tool tạm thời hay một model cứng đầu biến thành hoá đơn tăng không điểm dừng (`FM-1.3`, lặp bước), hoặc thành lỗi giao thức API khi việc bị cắt ngang làm dừng lời gọi tool giữa lượt.

## Dấu hiệu khi audit
- Vòng `while True` / `while stop_reason != "end_turn"` không giới hạn quanh các lần gọi model, không có bộ đếm bước, timeout thời gian hay trần token/USD.
- Thiếu kiểm tra `(tool_name, args)` trùng lặp hoặc thiếu nhánh `max_tokens`.

## Cách sửa
Áp `max_steps`, hạn chót thời gian, ngân sách token, rẽ nhánh rõ ràng theo `stop_reason`, và cầu dao chặn lời gọi trùng qua `bounded-fallback`.
