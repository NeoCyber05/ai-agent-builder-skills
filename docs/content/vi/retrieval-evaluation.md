Đo chất lượng xếp hạng và các điều kiện đạt của pipeline trên bộ câu hỏi chuẩn, quy lỗi về đúng tầng, và chạy lại khi index đổi.

## Dùng khi
- Trước lần nâng cấp đầu tiên của bất kỳ pipeline RAG nào, và ở mọi lần đổi embedder, cách chia chunk, reranker, prompt hay phiên bản index
- Cần lần một triệu chứng về đúng tầng làm mất bằng chứng

## Tránh khi
- Không bao giờ bỏ qua với RAG production; với prototype thì thu nhỏ bộ câu hỏi chuẩn

## Vấn đề và các yếu tố cần cân nhắc
Chỉ số xếp hạng có thể rất đẹp trong khi pipeline vẫn trả lời những câu đáng lẽ phải từ chối, hoặc làm lộ nội dung bị giới hạn.
- **Chi phí gắn nhãn hay độ phủ:** Gắn nhãn chunk liên quan tốn công; quá ít ca thì che mất lỗi hồi quy.
- **Từng thành phần hay đầu cuối:** Chỉ số xếp hạng định vị lỗi; chỉ số câu trả lời cho thấy ảnh hưởng tới người dùng. Cần cả hai.
- **Chi phí judge hay độ chính xác:** Model judge mở rộng được các phép kiểm tra ngữ nghĩa nhưng cần hiệu chỉnh.

## Bộ câu hỏi chuẩn
Dựng từ câu hỏi thật, gắn nhãn các chunk id liên quan, có mức độ liên quan nếu được. Gồm các nhóm mã định danh, diễn đạt khác, nhiều bước và theo chủ đề, khớp với hồ sơ câu hỏi. Thêm ba loại ca dùng làm điều kiện đạt:

1. **Ca không có đáp án:** câu hỏi kho tài liệu không trả lời được, hoặc bằng chứng thiếu hay mâu thuẫn.
2. **Ca trích dẫn:** câu có đáp án, các đoạn được trích được chấm xem có ủng hộ câu trả lời không.
3. **Ca giới hạn quyền:** câu hỏi chạy bằng người dùng không có quyền xem các tài liệu chứa câu trả lời.

Giữ riêng một phần để đánh giá các thay đổi prompt hoặc ngưỡng.

## Chỉ số và điều kiện đạt
- **Xếp hạng (chỉ trên câu có đáp án):** recall@k, MRR và nDCG@k. Câu không có chunk liên quan bị loại khỏi phần trung bình và được liệt kê riêng.
- **Chất lượng câu trả lời:** độ trung thành, mức liên quan của câu trả lời và độ chính xác của context theo kiểu RAGAS. Hiệu chỉnh model judge với nhãn của người, theo hướng dẫn judge calibration trong skill `agent-evaluation`.
- **Điều kiện đạt của pipeline.** Đây là đạt hoặc không đạt. Một lần chạy có điểm xếp hạng cao mà trượt một điều kiện thì vẫn không đạt.
  - **Không có đáp án.** Tỉ lệ từ chối đúng trên các ca không có đáp án, báo cùng tỉ lệ từ chối nhầm trên các ca có đáp án. Mỗi tỉ lệ có ngưỡng đã thống nhất.
  - **Trích dẫn ủng hộ.** Tỉ lệ trích dẫn mà đoạn được trích thật sự ủng hộ ý đó đạt ngưỡng đã thống nhất. Mạnh hơn việc chỉ kiểm tra id được trích có tồn tại.
  - **Rò rỉ quyền.** Không chunk bị giới hạn nào trong context cuối hay trong câu trả lời. Đây là điều kiện cứng.

## Chia trách nhiệm
- **LLM đề xuất:** Điểm ngữ nghĩa (độ trung thành, mức ủng hộ) với vai trò judge đã hiệu chỉnh.
- **Code kiểm soát:** Chỉ số xếp hạng, tính các điều kiện đạt, kiểm tra rò rỉ, log từng bước, và so sánh gắn với một phiên bản index.

## Nguyên tắc bắt buộc
- Log cho mỗi câu hỏi: phiên bản index, số chunk được phép xem, id ứng viên, top-k sau rerank, id trong context cuối, id được trích, và câu trả lời có từ chối không.
- Quy mỗi lỗi về bước đầu tiên làm mất đoạn bằng chứng: đã index, được phép xem, là ứng viên, được xếp hạng, nằm trong context, hay được trả lời.
- Chạy lại bộ câu hỏi chuẩn ở mọi lần đổi embedder, cách chia chunk, reranker, prompt hay phiên bản index, và giữ các ca để riêng.

## Tính chỉ số
`scripts/retrieval_metrics.py` đọc JSONL mỗi dòng một câu hỏi: `query_id`, `retrieved` (danh sách id theo thứ hạng), và `relevant` (danh sách cho liên quan có/không, hoặc object id tới mức độ). Các trường điều kiện tuỳ chọn gồm `answerable`, `abstained`, `context`, `forbidden` và `citations` (danh sách `{"id", "supported"}` do grader tạo). nDCG dùng gain 2^mức − 1; với liên quan có/không thì bằng gain tuyến tính. Script trả mã thoát 2 khi có id bị cấm xuất hiện trong context.

```bash
python scripts/retrieval_metrics.py --input runs.jsonl --k 5 20
```

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Eval chỉ có xếp hạng | Recall cao mà vẫn tự tin trả lời câu không có đáp án | Điều kiện không có đáp án |
| Chỉ kiểm tra trích dẫn tồn tại | Id nào cũng có thật mà ý không được ủng hộ | Điều kiện trích dẫn ủng hộ |
| Không có ca giới hạn quyền | Người dùng phát hiện rò rỉ chứ không phải test | Điều kiện rò rỉ quyền chạy bằng người dùng ít quyền |
| So sánh không gắn phiên bản | Không biết thay đổi chỉ số do đâu | Ghim phiên bản index, embedder, chunker và prompt cho mỗi lần chạy |

## Đánh đổi
- **Độ trễ / chi phí:** Chi phí offline cho mỗi lần chạy; gắn nhãn là khoản đầu tư chính.
- **Độ phức tạp:** Trung bình.
- **Độ tin cậy / bảo mật:** Cách duy nhất để chứng minh kỹ thuật có ích và bắt rò rỉ trước khi phát hành.

## Cách kiểm chứng
- Bộ câu hỏi chuẩn chạy trong CI hoặc trước mỗi lần chuyển index, và chặn phát hành khi trượt một điều kiện hoặc điểm xếp hạng giảm quá mức cho phép.
