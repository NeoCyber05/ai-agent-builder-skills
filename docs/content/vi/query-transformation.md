Viết lại, mở rộng hoặc tách nhỏ câu hỏi khi cách diễn đạt hay phạm vi của nó không khớp với cách tài liệu được viết.

## Dùng khi
- Lần theo bằng chứng thấy chunk trả lời đã được index và được phép xem, nhưng câu hỏi gốc không với tới
- Câu hỏi phụ thuộc vào các lượt hội thoại trước ("còn cái thứ hai thì sao?")
- Một câu hỏi gộp nhiều câu hỏi con

## Tránh khi
- Câu hỏi tra mã định danh bị trượt: thêm tìm theo từ khoá (`hybrid-search`) trước
- Ngân sách độ trễ không chịu nổi thêm một lần gọi model trước khi tìm

## Vấn đề và các yếu tố cần cân nhắc
Người dùng hỏi bằng lời của mình, thường kèm tham chiếu tới hội thoại; tài liệu dùng thuật ngữ chính thức.
- **Độ bao phủ hay độ trễ và chi phí:** Mỗi lần viết lại hay mỗi biến thể thêm một lời gọi model và thêm lượt tìm.
- **Lệch ý hay độ phủ:** Viết lại có thể đổi điều người dùng hỏi; nhiều biến thể mở rộng độ phủ nhưng cũng thêm nhiễu.
- **Tính tất định:** Câu hỏi do model sinh khác nhau giữa các lần chạy, khiến lỗi khó tái hiện.

## Các kỹ thuật
- **Viết lại.** Giải các tham chiếu hội thoại và chuẩn hoá cách diễn đạt thành một câu hỏi đứng riêng được.
- **Tách nhỏ.** Chia câu hỏi ghép thành các câu con, tìm cho từng câu, rồi gộp bằng chứng.
- **HyDE.** Sinh một câu trả lời giả định rồi embed nó thay cho câu hỏi, để vector trông giống tài liệu. Có thể kéo kết quả tìm về phía hiểu biết sẵn có của model khi câu trả lời giả định sai.
- **Multi-query và RAG-Fusion.** Sinh vài biến thể câu hỏi, tìm cho từng biến thể, rồi gộp các danh sách xếp hạng bằng reciprocal rank fusion. Mỗi biến thể tốn một lượt tìm.

## Chia trách nhiệm
- **LLM đề xuất:** Câu hỏi đã viết lại, câu hỏi con, câu trả lời giả định hoặc các biến thể.
- **Code kiểm soát:** Giới hạn số biến thể và câu con, luôn giữ câu hỏi gốc trong tập gộp, áp cùng bộ lọc quyền cho mọi biến thể, ghi log mọi câu hỏi sinh ra, và timeout.

## Nguyên tắc bắt buộc
- Luôn đưa câu hỏi gốc vào các biến thể được tìm.
- Áp bộ lọc quyền giống hệt nhau cho mọi câu hỏi sinh ra.
- Ghi log các câu hỏi sinh ra theo từng request để lần theo bằng chứng có thể tái hiện việc tìm.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Lệch ý định | Câu trả lời đáp một câu hỏi khác | Giữ câu hỏi gốc; so cách viết lại trên nhóm câu diễn đạt khác |
| HyDE tìm theo câu bịa | Bằng chứng khớp với câu trả lời sinh ra chứ không khớp sự thật | Gộp HyDE với câu hỏi gốc; đo riêng |
| Bùng nổ biến thể | p95 độ trễ và chi phí tăng vọt | Giới hạn biến thể (ví dụ 3 đến 5) và tìm song song |

## Đánh đổi
- **Độ trễ / chi phí:** Thêm một lần gọi model và N lượt tìm.
- **Độ phức tạp:** Thấp đến trung bình.
- **Độ tin cậy / bảo mật:** Tăng recall với câu diễn đạt khác và câu ghép khi đo được; câu hỏi sinh ra không được vượt qua bộ lọc.

## Cách kiểm chứng
- Recall@k trên nhóm câu diễn đạt khác, câu theo hội thoại và câu ghép so với câu hỏi gốc, và p95 độ trễ tăng thêm cho từng kỹ thuật.
