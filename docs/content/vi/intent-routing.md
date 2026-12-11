Phân loại request một lần ở đầu vào để chuyển sang prompt chuyên biệt, workflow, hạng model hoặc đường chuyển lên người xử lý phù hợp.

## Dùng khi
- Các request thuộc những nhóm khác hẳn nhau, cần tool, system prompt, mức rủi ro hoặc cỡ model riêng
- Đã đo được một phần request đạt chất lượng tối thiểu trên model rẻ hơn, và request khó hơn có đường chuyển lên có giới hạn

## Tránh khi
- Request thường trộn nhiều lĩnh vực, cần suy luận liên tục qua nhiều tool cùng lúc
- Vài luật tất định đơn giản đã điều hướng đủ chính xác

## Vấn đề và các yếu tố cần cân nhắc
Một prompt dùng chung cho mọi việc làm giảm độ chính xác ở những việc không liên quan nhau, và tốn tiền model lớn cho các request đơn giản.
- **Chuyên biệt hay dễ bảo trì:** Prompt tách riêng thì tập trung hơn, nhưng chia route quá nhỏ làm lỗi phân loại nhân lên.
- **Chi phí, độ trễ hay độ chính xác:** Đưa request đơn giản sang model nhỏ tiết kiệm thời gian và tiền, trừ khi ca khó bị chuyển nhầm rồi hỏng mà không ai biết.
- **Phân loại bằng luật hay theo ngữ nghĩa:** Luật không tốn đồng nào; router dùng LLM hoặc embedding xử lý được ca mơ hồ.

## Chia trách nhiệm
- **LLM / classifier đề xuất:** Trả về nhãn route có ràng buộc (`route_id`, `risk_tier`, `confidence`) từ một `enum` cố định, không làm side effect nào.
- **Code kiểm soát:** Chạy luật tất định rẻ trước, ánh xạ `route_id` sang tập tool được phép và hạng model, và đưa ca có `confidence < threshold` sang bước hỏi lại an toàn hoặc hàng chờ người xử lý.

## Nguyên tắc bắt buộc
- Output của router chỉ là `enum` cố định cộng điểm tin cậy, và luôn có route dự phòng `unknown / clarify`.
- Mỗi route gắn với một allowlist tool tối thiểu (không đưa tất cả tool cho mọi nhánh).
- Theo dõi tỉ lệ phân loại sai, độ trễ, chất lượng kết quả và tổng chi phí của từng route, tính cả các lần chuyển lên. Nhãn route không được cấp thêm quyền hay nới ngân sách của lượt chạy.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Thiếu route dự phòng | Input mơ hồ bị ép vào nhánh có quyền cao sai chỗ | Bắt buộc có route `clarify`/`escalate` khi confidence < threshold |
| Router làm chậm dây chuyền | Dùng model lớn chỉ để chuyển sang một lần gọi model lớn khác | Dùng luật tất định, rồi tới model nhỏ hoặc classifier để route |

## Đánh đổi
- **Độ trễ / chi phí:** Chia hạng model có thể giảm chi phí. Một bước phân loại thêm và một lần retry do route sai có thể xoá sạch phần tiết kiệm.
- **Độ phức tạp:** Thấp; chỉ là một bảng switch trong code.
- **Độ tin cậy / bảo mật:** Tăng tính least-privilege vì mỗi route chỉ có tool của nó.

## Cách kiểm chứng
- Confusion matrix và các chỉ số chuyển lên sai / cho qua sai trên bộ input nhiều nhóm được giữ riêng để test.
