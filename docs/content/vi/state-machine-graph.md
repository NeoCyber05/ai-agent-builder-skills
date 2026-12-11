Mô hình hoá các lần chuyển bước, rẽ nhánh, retry và điểm tạm dừng thành một đồ thị trạng thái có kiểu, do code tất định điều khiển.

## Dùng khi
- Workflow của agent trộn luật nghiệp vụ tất định, vòng lặp có điều kiện, retry và các điểm dừng chờ người duyệt
- Cần debug, vẽ ra hoặc chạy lại từ checkpoint, nên phải có các lần chuyển trạng thái rõ ràng giữa các node

## Tránh khi
- Một lần gọi LLM hoặc một script hai bước là đủ
- Số lần chuyển ít tới mức một vòng lặp 30 dòng viết rõ ràng còn dễ hiểu hơn một lớp trừu tượng đồ thị

## Vấn đề và các yếu tố cần cân nhắc
Để một prompt `while True` không cấu trúc quyết định mọi lần chuyển bước khiến các ca biên (hết số lần retry, người dùng chen ngang, chuyển lên có điều kiện) dễ vỡ và khó kiểm tra.
- **Dễ đoán hay linh hoạt:** Code quyết định những cạnh được phép và điều kiện dừng, còn các node chỉ gọi LLM ở chỗ cần phán đoán.
- **Dễ kiểm tra hay rườm rà:** State có kiểu rõ ràng giúp các lần chuyển có thể audit và lưu checkpoint, nhưng chia quá nhiều node nhỏ thì thêm code thừa.
- **Bền vững hay bộ nhớ tạm:** Ranh giới mỗi super-step khớp tự nhiên với việc lưu xuống database.

## Chia trách nhiệm
- **LLM đề xuất:** Bên trong một node LLM, model đề xuất hành động, nhãn phân loại hoặc câu trả lời dựa trên phần state hiện tại.
- **Code kiểm soát:** Tính điều kiện của từng cạnh, áp `max_iterations`, đưa đề xuất không hợp lệ sang cạnh sửa có giới hạn, và lưu checkpoint state có kiểu sau mỗi super-step.

## Nguyên tắc bắt buộc
- Biểu diễn state bằng schema có kiểu chặt chẽ (ví dụ Pydantic model, TypedDict, TypeScript interface) thay vì chuỗi prompt không kiểu.
- Mọi chu trình trong đồ thị phải có bộ đếm tăng dần và một cạnh thoát tất định (`step >= max_steps -> fallback`).
- Tách các cờ ngắn hạn cho UI hay điều hướng khỏi state nghiệp vụ cần lưu lâu dài.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Chu trình không giới hạn | Agent nhảy qua lại giữa node `plan` và `tool` mãi (`MAST FM-1.3`) | Chặn cạnh bằng `step_count` tăng dần và có node kết thúc dự phòng rõ ràng |
| Đồ thị vụn như mì sợi | 25 node nhỏ khiến một thay đổi đơn giản cũng khó nhìn ra | Giữ phần logic tất định gắn bó với nhau trong cùng một node; chỉ tách ở ranh giới lưu trữ hoặc rẽ nhánh |

## Đánh đổi
- **Độ trễ / chi phí:** Gần như không tốn thêm; tránh được các lần gọi LLM thừa cho việc điều hướng tất định.
- **Độ phức tạp:** Trung bình; phải thiết kế state có kiểu từ đầu.
- **Độ tin cậy / bảo mật:** Cao; cho phép checkpoint theo super-step và khoá quyền chặt chẽ theo từng trạng thái.

## Cách kiểm chứng
- Test các bất biến của đồ thị: mọi trạng thái kết thúc đều tới được và mọi chu trình dừng ở `max_steps`.
