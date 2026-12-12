Trích thực thể và quan hệ thành đồ thị khi câu trả lời phụ thuộc vào các liên kết mà độ giống giữa chunk không tìm ra.

## Dùng khi
- Bộ câu hỏi chuẩn có câu hỏi về quan hệ (ai sở hữu gì, thành phần nào phụ thuộc thành phần nào) hoặc câu hỏi tổng hợp trên cả kho bị trượt ở bước ứng viên
- Ngân sách đủ cho việc dùng model trích xuất trên cả kho và trên các lần cập nhật

## Tránh khi
- Phần lớn câu hỏi là tra một sự kiện nằm gọn trong một đoạn
- Đã có nguồn dữ liệu có cấu trúc chứa các quan hệ đó: truy vấn thẳng nguồn đó

## Vấn đề và các yếu tố cần cân nhắc
Tìm theo độ giống trả về các đoạn trông giống câu hỏi. Nó không nối các sự kiện nằm rải rác ở nhiều tài liệu.
- **Bao phủ quan hệ hay chi phí trích xuất:** Dựng đồ thị tốn lời gọi model trên mọi chunk, lặp lại mỗi khi kho thay đổi.
- **Lỗi trích xuất hay độ phủ:** Gộp nhầm thực thể hoặc bỏ sót quan hệ âm thầm làm đổi câu trả lời.
- **Chi phí cập nhật:** Một số thiết kế dựng lại tóm tắt cộng đồng khi có thay đổi; thiết kế cập nhật tăng dần đánh đổi độ đầy đủ lấy chi phí.

## Chia trách nhiệm
GraphRAG dùng model trích một đồ thị thực thể từ kho, gom các thực thể liên quan chặt thành cộng đồng, và sinh sẵn tóm tắt cho từng cộng đồng. Câu hỏi trên cả kho được trả lời bằng cách ghép các câu trả lời bộ phận từ tóm tắt cộng đồng. LightRAG kết hợp đồ thị với tìm vector ở hai mức, thực thể cụ thể và chủ đề rộng, và hỗ trợ cập nhật tăng dần. HippoRAG dựng đồ thị bằng cách cho model trích thông tin mở, rồi xếp hạng các nút bằng Personalized PageRank bắt đầu từ các thực thể trong câu hỏi; HippoRAG 2 đưa thêm nút đoạn văn vào cùng đồ thị để phép duyệt trả về đoạn văn trực tiếp.

- **LLM đề xuất:** Thực thể, quan hệ và tóm tắt cộng đồng lúc index; lúc truy vấn là thực thể hoặc chủ đề cần tra.
- **Code kiểm soát:** Schema thực thể, luật hợp nhất thực thể, liên kết nguồn từ mọi nút và cạnh về chunk gốc, lọc quyền trên nút và cạnh, giới hạn độ sâu duyệt, và lịch cập nhật.

## Nguyên tắc bắt buộc
- Mọi nút, cạnh và tóm tắt cộng đồng giữ id các chunk nguồn đã tạo ra nó; câu trả lời trích các chunk đó.
- Lọc quyền áp cho phần tử đồ thị giống hệt như cho chunk.
- Đo chất lượng trích xuất trên một mẫu có nhãn trước khi tin vào câu trả lời từ đồ thị.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Gộp nhầm thực thể | Thông tin về hai người hay hai sản phẩm bị trộn | Luật hợp nhất dựa trên id, rà soát các nút có nhiều liên kết |
| Sự kiện đồ thị không có nguồn | Câu trả lời nêu quan hệ mà không tài liệu nào chứa | Bắt buộc có nguồn cho mọi cạnh; bỏ cạnh thiếu nguồn |
| Vượt chi phí trích xuất | Cập nhật chậm hoặc hết ngân sách | Cập nhật tăng dần; chỉ trích xuất tài liệu đã đổi |

## Đánh đổi
- **Độ trễ / chi phí:** Chi phí index và cập nhật cao; độ trễ truy vấn phụ thuộc độ sâu duyệt.
- **Độ phức tạp:** Cao; schema, hợp nhất thực thể, kho đồ thị, nguồn gốc.
- **Độ tin cậy / bảo mật:** Mạnh với câu hỏi quan hệ và câu hỏi tổng hợp khi bắt buộc có nguồn; thêm một kho thứ hai cần bảo vệ.

## Cách kiểm chứng
- Độ chính xác trên câu hỏi quan hệ và câu hỏi tổng hợp so với baseline, độ chính xác trích xuất trên mẫu có nhãn, và số token trích xuất cho mỗi tài liệu.
