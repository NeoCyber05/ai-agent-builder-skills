Tìm bằng chunk nhỏ có gắn thêm ngữ cảnh tài liệu, rồi đưa cả mục cha lớn hơn cho model đọc.

## Dùng khi
- Chunk mất nghĩa khi đứng ngoài tài liệu, ví dụ "doanh thu tăng 3%" mà không rõ công ty hay quý nào
- Tìm được đúng câu khớp nhưng câu trả lời cần cả mục xung quanh

## Tránh khi
- Chunk vốn đã là bản ghi tự đủ nghĩa
- Ngân sách context không chứa nổi các mục cha cho top-k cần thiết

## Vấn đề và các yếu tố cần cân nhắc
Chunk khớp tốt thường quá nhỏ để trả lời, còn chunk đủ lớn để trả lời thì thường khớp kém.
- **Chính xác của chunk nhỏ hay đầy đủ của chunk lớn:** Tìm bằng đơn vị nhỏ ra đúng câu; trả lời lại cần cả mục quanh nó.
- **Chi phí lúc index hay chất lượng lúc truy vấn:** Sinh một câu ngữ cảnh cho mỗi chunk tốn một lần gọi model cho mỗi chunk lúc index.
- **Ngân sách context:** Trả về mục cha nhân số token cho mỗi kết quả tìm được.

## Hai cách
1. **Contextual retrieval.** Trước khi embed và index từ khoá, gắn thêm vào đầu chunk một ghi chú ngắn do model viết, nói chunk nằm ở đâu trong tài liệu (thực thể nào, giai đoạn nào, mục nào). Anthropic báo tỉ lệ truy xuất trượt trong top-20 giảm từ 5,7% xuống 3,7% với contextual embeddings, xuống 2,9% khi thêm contextual BM25, và xuống 1,9% khi thêm cả rerank. Cache prompt của tài liệu giúp giảm chi phí lúc index.
2. **Tìm chunk con, trả mục cha (small-to-big).** Index các chunk con, giữ ánh xạ tới mục cha, và đưa mục cha (hoặc một cửa sổ quanh chỗ khớp) cho model. Hierarchical RAG áp dụng cùng ý tưởng theo tầng: tìm mục, rồi tìm đoạn bên trong mục đó.

## Chia trách nhiệm
- **LLM đề xuất:** Ghi chú ngữ cảnh cho từng chunk, viết từ toàn bộ tài liệu.
- **Code kiểm soát:** Ánh xạ con tới cha, loại trùng khi nhiều chunk con chung một cha, ngân sách token cho mục cha, và lưu phiên bản model của ghi chú ngữ cảnh.

## Nguyên tắc bắt buộc
- Index ghi chú ngữ cảnh cùng chunk cho cả tìm vector lẫn từ khoá, nhưng trích dẫn chữ gốc của chunk, không trích ghi chú do model sinh.
- Loại trùng mục cha trước khi ghép context; đếm token sau khi mở rộng.
- Sinh lại ghi chú ngữ cảnh khi tài liệu đổi, dùng cùng đường đồng bộ với khâu nạp tài liệu.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Mục cha lặp lại | Context chứa cùng một mục nhiều lần | Loại trùng theo id mục cha trước khi ghép |
| Ghi chú ngữ cảnh bịa | Chunk được tìm cho nhầm thực thể | Sinh ghi chú từ cả tài liệu; kiểm tra mẫu |
| Mục cha tràn ngân sách | Vượt context, bằng chứng phía sau bị cắt | Giới hạn kích thước mục cha hoặc trả cửa sổ quanh chỗ khớp |

## Đánh đổi
- **Độ trễ / chi phí:** Gọi model lúc index để sinh ghi chú; nhiều token hơn mỗi truy vấn khi trả mục cha.
- **Độ phức tạp:** Trung bình; ánh xạ cha con và sinh lại ghi chú.
- **Độ tin cậy / bảo mật:** Tăng recall và độ trung thành khi đo được; ghi chú phải kế thừa quyền của chunk.

## Cách kiểm chứng
- Recall@k và tỉ lệ trích dẫn ủng hộ câu trả lời khi có và không có ghi chú ngữ cảnh, khi có và không có mở rộng mục cha, cùng số token mỗi câu trả lời.
