Dựng vòng lặp tự chủ nhiều bước hoặc đồ thị multi-agent ở chỗ code thường hoặc một lần gọi LLM có cấu trúc làm tốt hơn.

## Dấu hiệu
- Dùng vòng ReAct hoặc framework multi-agent cho việc phân loại cố định, điều hướng, hoặc trích JSON một lượt
- Trả tiền cho nhiều lần suy luận lặp lại và độ trễ thất thường trên các pipeline vốn tất định

## Vì sao hỏng
Bọc các bài toán có đường đi cố định, đơn giản trong vòng lặp tự chủ sinh ra các kiểu lỗi ngẫu nhiên (`MAST FM-1.3`, `FM-1.5`), đẩy chi phí token và độ trễ lên, và làm test dễ vỡ, trong khi không thêm chút linh hoạt nghiệp vụ nào.

## Dấu hiệu khi audit
- Vòng lặp agent chỉ có 0 tới 2 tool vặt, dùng cho bài toán phân loại nhãn cố định hoặc trích xuất theo một schema.
- Đồ thị điều phối nặng nề mà không cần vòng lặp có điều kiện hay khám phá linh hoạt nào.

## Cách sửa
Thay vòng lặp bằng bộ lọc tất định bằng code cộng một lần gọi structured output (`augmented-llm`), hoặc một chuỗi có cổng kiểm tra (`prompt-chaining`).
