Truy xuất bảng, hình và ảnh trang tài liệu bằng cách chuyển chúng thành chữ, hoặc embed thẳng ảnh trang.

## Dùng khi
- Câu trả lời nằm trong bảng, biểu đồ, form scan, slide hay sơ đồ mà trích chữ làm mất
- Bản ghi âm hoặc video cần tìm được theo nội dung được nói

## Tránh khi
- Trích chữ đã giữ đủ nội dung cần: kiểm tra bằng cách lần theo bằng chứng trước

## Vấn đề và các yếu tố cần cân nhắc
Pipeline chữ làm rơi mọi thứ không phải chữ. Một bảng doanh thu thành một dãy số; một sơ đồ thành con số không.
- **Độ trung thực hay chi phí:** Model thị giác giữ bố cục và nội dung hình nhưng tốn hơn trên mỗi trang, lúc index hoặc lúc trả lời.
- **Dung lượng:** Truy xuất bằng ảnh trang lưu nhiều vector cho mỗi trang.
- **Khả năng của model trả lời:** Truy xuất bằng ảnh trang cần model đọc được ảnh tìm về.

## Hai hướng
1. **Chuyển thành chữ.** OCR bản scan, chuyển bảng sang markdown có tiêu đề cột, dùng model thị giác viết chú thích cho hình, và chép lời audio, video kèm mốc thời gian. Sau đó dùng pipeline chữ. Rẻ lúc truy vấn; mất bố cục.
2. **Embed ảnh trang.** Các retriever thị giác kiểu late interaction như ColPali embed thẳng ảnh trang và so token câu hỏi với từng mảnh ảnh. Model trả lời đọc các ảnh trang tìm được. Giữ bố cục; cần model trả lời đọc được ảnh.

## Chia trách nhiệm
- **LLM đề xuất:** Chú thích, bản chép bảng, và ở hướng 2 là câu trả lời đọc từ ảnh trang.
- **Code kiểm soát:** Ánh xạ trang và mốc thời gian về nguồn, phiên bản chuyển đổi, metadata quyền cho mọi trang hoặc đoạn, và trích dẫn theo số trang hoặc khoảng thời gian.

## Nguyên tắc bắt buộc
- Mọi phần tử đã chuyển đổi giữ số trang hoặc khoảng thời gian nguồn để trích dẫn.
- Lưu model nào đã tạo ra mỗi chú thích hoặc bản chép, và sinh lại khi đổi model.
- Đánh giá riêng câu trả lời số liệu từ bảng và câu trả lời văn xuôi.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Đọc sai số trong bảng | Số liệu sai trong câu trả lời | Đối chiếu bảng đã parse với tổng dòng, tổng cột nếu có |
| Chú thích bịa | Câu trả lời mô tả chi tiết biểu đồ không hề có | Trích ảnh trang; kiểm tra mẫu chú thích |
| Mất mốc thời gian | Câu trả lời từ video không truy được nguồn | Giữ thời điểm bắt đầu và kết thúc của đoạn trong metadata |

## Đánh đổi
- **Độ trễ / chi phí:** Chuyển đổi tốn thêm lúc index; trả lời bằng ảnh trang tốn thêm lúc truy vấn.
- **Độ phức tạp:** Trung bình đến cao.
- **Độ tin cậy / bảo mật:** Lấp được chỗ pipeline chữ không làm được; ảnh và bản chép cần cùng mức phân quyền như chữ.

## Cách kiểm chứng
- Độ chính xác trên nhóm câu hỏi về bảng, hình và audio trong bộ câu hỏi chuẩn cho từng hướng, kèm chi phí index và truy vấn trên mỗi trang.
