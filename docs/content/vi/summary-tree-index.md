Dựng các bản tóm tắt theo cụm nhiều tầng, để câu hỏi tổng quát tìm trúng nút đã tổng hợp thay vì các chunk rời rạc.

## Dùng khi
- Bộ câu hỏi chuẩn có câu hỏi theo chủ đề hoặc trên cả tài liệu bị trượt ở bước ứng viên, vì không chunk nào chứa câu trả lời
- Kho tài liệu đổi chậm đủ để dựng lại định kỳ còn chịu được chi phí

## Tránh khi
- Phần lớn câu hỏi là tra một sự kiện hoặc một mã định danh cụ thể
- Nguồn đổi hằng ngày và mỗi thay đổi buộc phải gom cụm lại

## Vấn đề và các yếu tố cần cân nhắc
Câu hỏi như "những rủi ro lặp lại trong các báo cáo này là gì?" cần tổng hợp mà không chunk nào chứa sẵn.
- **Tổng hợp hay chi phí dựng:** Tóm tắt nhiều tầng trả lời được câu hỏi rộng nhưng mỗi lần dựng lại tốn rất nhiều lời gọi model.
- **Tóm tắt bị lệch hay độ phủ:** Mỗi tầng tóm tắt có thể mất hoặc bóp méo chi tiết.
- **Làm mới:** Một chunk lá thay đổi làm mất hiệu lực các bản tóm tắt phía trên nó.

## Chia trách nhiệm
RAPTOR embed các chunk lá, gom cụm, tóm tắt từng cụm, rồi lặp lại trên các bản tóm tắt cho tới khi còn một tầng. Khi truy vấn, nó tìm trên mọi tầng cùng lúc, nên câu hỏi rộng khớp với bản tóm tắt cấp cao, câu hỏi hẹp khớp với chunk lá.

- **LLM đề xuất:** Các bản tóm tắt cụm.
- **Code kiểm soát:** Gom cụm, lưu cây kèm liên kết từ mỗi bản tóm tắt tới các chunk lá, điều kiện dựng lại, kế thừa quyền (một bản tóm tắt chỉ hiện với người xem được mọi lá của nó), và trích dẫn về chunk lá.

## Nguyên tắc bắt buộc
- Câu trả lời trích dẫn chunk lá; nút tóm tắt chỉ là cách tìm ra bằng chứng, không phải bằng chứng.
- Quyền của một bản tóm tắt là phần giao quyền của các lá của nó.
- Ghi phiên bản cây cùng phiên bản index, và dựng lại theo lịch hoặc theo ngưỡng thay đổi.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Trả lời chỉ từ tóm tắt | Không truy được ý nào về nguồn | Mở rộng xuống lá trước khi sinh; trích lá |
| Lộ quyền qua tóm tắt | Thông tin hạn chế xuất hiện trong bản tóm tắt dùng chung | Dựng tóm tắt theo nhóm quyền hoặc lấy giao quyền |
| Cây cũ | Chủ đề bỏ qua tài liệu mới | Điều kiện dựng lại theo khối lượng thay đổi |

## Đánh đổi
- **Độ trễ / chi phí:** Chi phí lúc index cao; chi phí truy vấn gần như baseline.
- **Độ phức tạp:** Cao; gom cụm, lưu cây, dựng lại.
- **Độ tin cậy / bảo mật:** Giúp câu hỏi theo chủ đề; tóm tắt thêm một chỗ có thể bóp méo và lộ quyền.

## Cách kiểm chứng
- Chất lượng câu trả lời trên nhóm câu hỏi theo chủ đề so với baseline, chi phí dựng lại cho mỗi lần cập nhật, và tỉ lệ trích dẫn ủng hộ câu trả lời đo trên trích dẫn chunk lá.
