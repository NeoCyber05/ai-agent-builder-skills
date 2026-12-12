Dành thêm lần gọi model cho yêu cầu khó: lấy nhiều câu trả lời, kiểm tra chúng và giữ câu tốt nhất, trong một ngân sách cố định.

## Dùng khi
- Một lần gọi thường sai trên một nhóm yêu cầu khó đo được, và có cách kiểm tra phân biệt được câu đúng với câu sai
- Độ chính xác trên các yêu cầu đó đáng giá gấp vài lần chi phí và độ trễ

## Tránh khi
- Không có cách kiểm tra đáng tin; bỏ phiếu giữa các mẫu sai như nhau chỉ thêm tiền
- Một reasoning model với ngân sách suy nghĩ lớn hơn, truy xuất tốt hơn, hoặc một tool sửa được lỗi đó rẻ hơn

## Vấn đề và các yếu tố cần cân nhắc
Một câu trả lời của model chỉ là một lần rút từ một phân phối. Với yêu cầu khó, vài lần rút thêm cộng một bước chọn làm tăng độ chính xác, nhưng mỗi kỹ thuật có chi phí riêng và cách đánh lừa bạn riêng.
- **Độ chính xác hay chi phí:** Lợi ích chững lại sau vài mẫu, còn chi phí tăng tuyến tính.
- **Chất lượng bộ kiểm tra hay số mẫu:** Thêm mẫu chỉ có ích khi bộ chọn chọn đúng tốt hơn may rủi.
- **Rộng hay sâu:** Các mẫu độc lập khám phá rộng; tìm kiếm theo từng bước (tree search) khám phá sâu nhưng cần chấm điểm từng bước.

## Chia trách nhiệm
- **LLM đề xuất:** Sinh `N` câu trả lời hoặc đường suy luận, soạn câu hỏi kiểm chứng cho chính câu trả lời của nó (CoVe), hoặc chấm các bước dở dang khi đóng vai judge.
- **Code kiểm soát:** Quyết định từng yêu cầu có được dùng thêm compute không (router độ khó, độ tin cậy, hoặc loại việc), cố định `N` và ngân sách token, chạy các mẫu song song, chọn bằng bỏ phiếu đa số trên đáp án đã chuẩn hoá, bằng kiểm tra trong code (test, schema, chạy thử), hoặc bằng judge đã hiệu chỉnh, và dừng sớm khi các mẫu đã thống nhất.

## Nguyên tắc bắt buộc
- Chọn bộ chọn trước: bỏ phiếu khớp chính xác cho đáp án ngắn, kiểm tra chạy được cho code và toán, judge đã hiệu chỉnh cho văn bản mở.
- Chuẩn hoá câu trả lời trước khi bỏ phiếu để khác biệt định dạng không chia phiếu.
- Chạy câu hỏi kiểm chứng CoVe trong context mới không có bản nháp, để bước kiểm tra không chép lại lỗi của bản nháp.
- Báo độ chính xác và chi phí theo từng loại yêu cầu so với một lần gọi; tắt kỹ thuật cho loại không được lợi.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Đa số sai giống nhau | Mọi mẫu cùng chung một hiểu lầm và phiếu bầu sai một cách tự tin | Thêm một kiểm tra độc lập (tool, test, truy xuất) thay vì thêm mẫu |
| Judge thích văn phong | Best-of-N chọn câu dài nhất hoặc trau chuốt nhất | Hiệu chỉnh judge với nhãn người và kiểm tra thiên lệch độ dài |
| Tốn tiền cho yêu cầu dễ | Chi phí tăng ở những yêu cầu một lần gọi đã giải được | Chỉ bật compute thêm theo độ khó và dừng sớm khi đã thống nhất |

## Đánh đổi
- **Độ trễ / chi phí:** Gấp `N` lần token; lấy mẫu song song giữ độ trễ gần bằng một lần gọi, tree search thì không.
- **Độ phức tạp:** Thấp với bỏ phiếu, vừa với bộ kiểm tra, cao với tree search.
- **Độ tin cậy / bảo mật:** Tăng độ chính xác khi có cách kiểm tra; không bù được kiến thức còn thiếu hay hành động không an toàn.

## Cách kiểm chứng
- Đường cong độ chính xác theo N và chi phí cho mỗi câu đúng trên bộ yêu cầu khó giữ riêng, so với một lần gọi và với một model mạnh hơn gọi một lần.
