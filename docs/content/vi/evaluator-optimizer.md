Ghép một bước tạo bản nháp với một bên đánh giá tách biệt theo rubric (code hoặc model độc lập), trong một vòng sửa có giới hạn.

## Dùng khi
- Có bước kiểm tra tất định rõ ràng hoặc rubric chất lượng cụ thể, và bản đầu tiên có những thiếu sót đo được
- Tách context tạo bản nháp khỏi context kiểm tra giúp giảm thiên kiến tự xác nhận

## Tránh khi
- Không có tiêu chí đạt/không đạt hay rubric khách quan nào để biết bản sửa có tốt hơn không
- Yêu cầu thời gian thực nghiêm ngặt không cho phép nhiều lượt tạo và phê bình

## Vấn đề và các yếu tố cần cân nhắc
Bắt cùng một lượt model vừa viết vừa tự duyệt thường chỉ ra một phần tự nhận xét hời hợt, vì dùng chung context nên dễ tự xác nhận.
- **Chất lượng tăng hay độ trễ và chi phí:** Thêm vòng phê bình và sửa làm chi phí suy luận tăng gấp 2 tới 4 lần, độ trễ cũng tăng theo.
- **Kiểm tra tất định hay để model phê bình:** Validator bằng code (test, schema, kiểm tra có URL) chính xác và miễn phí; model phê bình xử lý được sắc thái ngữ nghĩa nhưng dễ bắt bẻ vòng vo.
- **Hội tụ hay đánh bóng mãi:** Không có điều kiện dừng cứng và giới hạn số vòng thì bên viết và bên phê bình sẽ dao động mãi.

## Chia trách nhiệm
- **LLM đề xuất:** Bên tạo viết ra bản nháp; khi các kiểm tra bằng code đã qua, một Evaluator độc lập (tốt nhất có context sạch và rubric cố định) trả về `{passed, defects: [{location, rule, fix_hint}]}`.
- **Code kiểm soát:** Chạy các kiểm tra rẻ bằng code *trước* khi gọi model phê bình, giới hạn `max_refinement_rounds` (thường 1 đến 3), giữ rubric bất biến để bên phê bình không thổi phồng điểm, và khi chạm giới hạn thì trả bản tốt nhất kèm cờ các lỗi chưa sửa.

## Nguyên tắc bắt buộc
- Luôn chạy kiểm tra tất định (schema, compiler, unit test, kiểm tra trích dẫn có thật) trước khi trả tiền cho một lượt model đánh giá.
- Với output quan trọng, dùng model phê bình thuộc họ model khác. Nó trả về danh sách lỗi đánh số, có mức độ và gợi ý sửa, không viết lại toàn bộ. Bên tạo sửa một lượt, giải quyết mọi lỗi mức cao hoặc giải thích vì sao bác bỏ; lỗi mức cao chưa giải quyết thì chuyển cho người.
- Cho bên đánh giá một **context mới** chỉ gồm bản nháp, bằng chứng và rubric cố định (không kèm lời giải thích của bên tạo).
- Áp `max_rounds <= 3` và dừng sớm nếu hai vòng liền nhau vẫn còn nguyên một lỗi.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Sửa qua sửa lại | Vòng 2 sửa lỗi A thì lại làm hỏng lỗi B, lặp đi lặp lại | Theo dõi checklist lỗi thay đổi ra sao; giới hạn 2 đến 3 vòng |
| Tự duyệt theo kiểu chiều lòng | Model dùng chung context đóng dấu duyệt cho bản nháp có lỗi | Dùng context sạch cho bên đánh giá và kiểm tra tất định trước |

## Đánh đổi
- **Độ trễ / chi phí:** Tăng tuyến tính theo số vòng; rẻ nhất khi có validator bằng code chặn trước.
- **Độ phức tạp:** Thấp tới trung bình.
- **Độ tin cậy / bảo mật:** Bắt được nhiều lỗi trước khi trả kết quả cho người dùng hoặc cho tool ghi phía sau.

## Cách kiểm chứng
- Eval theo cặp so bản ở vòng 1 với tỉ lệ đạt sau evaluator-optimizer, xác nhận có cải thiện đo được trong tối đa 3 vòng.
