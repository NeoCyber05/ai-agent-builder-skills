Chọn cho từng câu hỏi: không truy xuất, truy xuất một lần, hoặc một vòng tìm nhiều bước có giới hạn.

## Dùng khi
- Tập câu hỏi trải từ câu đơn giản tới câu phải nối sự kiện qua nhiều tài liệu
- Lần theo bằng chứng thấy đoạn của từng bước tìm được khi đứng riêng, nhưng không tìm được từ câu hỏi gốc

## Tránh khi
- Gần như mọi câu hỏi chỉ cần một bước: tìm một lần rẻ hơn và dễ đoán hơn
- Ngân sách độ trễ chặt không chịu được thêm bước

## Vấn đề và các yếu tố cần cân nhắc
Luôn tìm một lần thì không đủ cho câu nhiều bước; luôn lặp thì phí cho câu đơn giản.
- **Độ sâu hay độ trễ:** Mỗi bước thêm một lời gọi model và một lượt tìm.
- **Tự chủ hay dễ đoán:** Để model tự chọn lần tìm tiếp theo xử lý được câu hỏi mở nhưng khó test và khó giới hạn hơn.
- **Chi phí:** Vòng lặp không giới hạn lặp lại lượt tìm và đốt token.

## Chia trách nhiệm
Một bộ định tuyến phân loại độ phức tạp của câu hỏi, bằng model dùng prompt hoặc luật đơn giản, rồi chuyển sang không truy xuất, một bước, hoặc nhiều bước. Agentic RAG đưa việc tìm kiếm thành một tool trong vòng lặp có giới hạn, để model tự quyết khi nào và tìm gì. Các cách multi-hop như IRCoT xen truy xuất với các bước suy luận, dùng mỗi bước để đặt câu hỏi cho bước sau. FLARE truy xuất ngay trong lúc viết câu trả lời dài: model viết nháp câu tiếp theo, và khi có token dưới ngưỡng tin cậy, code dùng câu nháp làm truy vấn, tìm tài liệu rồi viết lại câu đó. Cách này cần API trả về log-probability của token.

- **LLM đề xuất:** Hướng xử lý hoặc câu hỏi tiếp theo, và khi nào bằng chứng đã đủ.
- **Code kiểm soát:** Số bước tối đa, ngân sách token và thời gian, loại trùng bằng chứng, dừng khi một bước chỉ trả về chunk đã biết, cùng bộ lọc cho mọi bước, và log từng bước.

## Nguyên tắc bắt buộc
- Giới hạn số bước, token và thời gian bằng code; model không thể nới ra.
- Dừng khi một bước không thêm chunk id mới nào.
- Ghi log câu hỏi và chunk id của từng bước để lần theo bằng chứng.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Vòng tìm lại | Bước nào cũng lấy về cùng các đoạn | Dừng khi không có chunk id mới |
| Tìm quá nhiều cho câu dễ | Câu trả lời một dòng mà độ trễ cao | Đưa câu đơn giản sang tìm một lần; đo theo từng hướng |
| Mất mạch giữa các bước | Câu trả lời cuối bỏ qua bằng chứng ban đầu | Mang theo danh sách bằng chứng gọn giữa các bước |

## Đánh đổi
- **Độ trễ / chi phí:** Biến động; hướng nhiều bước tốn gấp vài lần tìm một lần.
- **Độ phức tạp:** Trung bình; phân loại và điều khiển vòng lặp.
- **Độ tin cậy / bảo mật:** Chính xác hơn với câu nhiều bước khi có giới hạn; mỗi bước là thêm một chỗ phải áp bộ lọc.

## Cách kiểm chứng
- Độ chính xác trên nhóm câu nhiều bước và phân bố độ trễ theo từng hướng, so với luôn tìm một lần và luôn tìm nhiều bước.
