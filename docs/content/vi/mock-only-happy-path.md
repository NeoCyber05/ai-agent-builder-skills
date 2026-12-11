Tuyên bố đã sẵn sàng cho production chỉ dựa trên test mock một lần với ca suôn sẻ, hoặc LLM judge thiên vị chưa hiệu chỉnh.

## Dấu hiệu
- Unit test mock hết mọi tool và mọi phản hồi LLM, hoặc eval chỉ chạy 1 lần trên các prompt suôn sẻ
- LLM judge cùng họ model chấm bản nháp dài dòng một cách mù quáng, không có rubric nhị phân hay hiệu chỉnh với người

## Vì sao hỏng
Mock bỏ đi các lỗi tool thật nên che mất chỗ schema không khớp, vòng lặp và timeout; chấm một lần che mất việc độ ổn định sụp đổ (`pass^3` giảm mạnh khi độ chính xác một lần là 75%); judge chưa hiệu chỉnh khuếch đại thiên kiến ưa câu dài và tự ưu ái.

## Dấu hiệu khi audit
- Bộ test thay client LLM và client tool bằng stub tĩnh, trong khi không kiểm tra chỉ số độ ổn định hay khả năng phục hồi sau lỗi nào.
- Báo cáo eval chỉ có trung bình một lần chạy, không có `pass^k`, nhóm đối chứng âm hay ca tấn công.

## Cách sửa
Dùng eval nhiều lần thử, chấm cả kết quả lẫn đường đi, theo dõi `pass^k`, ca lấy từ lỗi thật, và judge khác họ đã hiệu chỉnh (`multi-grader-eval-harness`).
