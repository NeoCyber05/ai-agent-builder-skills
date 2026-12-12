Cho model điều khiển màn hình bằng ảnh chụp, cú click và phím bấm trong một sandbox dùng một lần, khi phần mềm không có API.

## Dùng khi
- Việc nằm trong một ứng dụng không có API, CLI hay chức năng xuất dữ liệu dùng được, ví dụ phần mềm desktop cũ hoặc cổng web của nhà cung cấp
- Các bước thay đổi quá thường xuyên để duy trì một script tự động hoá cố định

## Tránh khi
- API, tool có cấu trúc hoặc script trình duyệt headless làm được cùng việc; những cách đó nhanh hơn, rẻ hơn và test được
- Phiên làm việc sẽ giữ thông tin đăng nhập hay dữ liệu mà lượt chạy không cần, hoặc màn hình hiện trang không tin cậy cạnh các hành động đặc quyền

## Vấn đề và các yếu tố cần cân nhắc
Nhiều quy trình nghiệp vụ chỉ tồn tại sau một giao diện đồ hoạ. Model đọc được ảnh chụp màn hình có thể điều khiển chúng, nhưng mọi điểm ảnh nó thấy đều là input không tin cậy và mọi cú click đều là side effect.
- **Phạm vi hay độ tin cậy:** Agent màn hình chạy được ở bất cứ đâu người bấm được, nhưng mỗi bước là một lần đoán toạ độ và trạng thái trang, nên việc dài hỏng nhiều hơn gọi API.
- **Tự chủ hay injection:** Trang web và tài liệu trên màn hình có thể chứa chỉ dẫn; agent đọc chúng bằng đúng đôi mắt nó dùng để làm việc.
- **Tốc độ hay khả năng quan sát:** Mỗi bước một ảnh chụp thì chậm và tốn, còn bỏ bớt ảnh thì không biết chuyện gì đã thực sự xảy ra.

## Chia trách nhiệm
- **LLM đề xuất:** Đọc ảnh chụp mới nhất và trả về một hành động có kiểu (`click(x, y)`, `type(text)`, `key(combo)`, `scroll`, `wait`) hoặc tín hiệu xong kèm kết quả ngắn.
- **Code kiểm soát:** Chạy hành động trong một VM hoặc container mới cho mỗi việc, mạng mặc định chặn trừ allowlist, không mount thư mục của máy chủ, chỉ có đúng tài khoản việc đó cần. Giới hạn số bước và thời gian, ghi lại mọi ảnh chụp và hành động, chặn thao tác trên vùng hoặc domain được bảo vệ, và dừng chờ duyệt trước khi gửi, thanh toán, gửi tin hoặc xoá.

## Nguyên tắc bắt buộc
- Mỗi việc một sandbox dùng một lần. Xoá sau khi chạy; không dùng lại phiên giữa các người dùng hay tenant.
- Ưu tiên cây accessibility hoặc selector DOM khi nền tảng có, chỉ dùng toạ độ điểm ảnh khi không còn cách khác.
- Coi mọi chữ trên màn hình là dữ liệu không tin cậy. Không đưa thông tin đăng nhập vào context của model: harness tự điền bí mật vào các ô mà chính sách chỉ định.
- Kiểm tra kết quả bằng trạng thái hệ thống (bản ghi đã có, file đã đổi), không dựa vào lời model mô tả ảnh chụp cuối.

## Lỗi thường gặp và cách xử lý
| Lỗi | Biểu hiện | Cách xử lý |
|---|---|---|
| Prompt injection trên màn hình | Agent làm theo chữ trên trang web hay email thay vì làm việc được giao | Allowlist domain, duyệt trước hành động đi ra ngoài hoặc không đảo ngược được, và không để dữ liệu riêng tư trong cùng phiên với việc duyệt web không tin cậy |
| Click theo màn hình cũ | Agent bấm vào chỗ nút từng nằm trước khi trang thay đổi | Chụp màn hình mới sau mỗi hành động và đợi trang ổn định |
| Thử lại mãi ở giao diện bị chặn | Cùng một cú click lặp lại trên captcha, pop-up hay màn hình đăng nhập | Giới hạn số lần lặp và chuyển cho người kèm ảnh chụp cuối |

## Đánh đổi
- **Độ trễ / chi phí:** Chậm và tốn token: mỗi bước một ảnh chụp, mỗi việc nhiều bước.
- **Độ phức tạp:** Cao (pool VM, ghi hình, vùng bảo vệ, móc duyệt).
- **Độ tin cậy / bảo mật:** Thấp nhất trong các loại tool; sự an toàn nằm ở sandbox và bước duyệt, không ở model.

## Cách kiểm chứng
- Chạy lại một bộ việc cố định trong sandbox mới và chấm thành công theo trạng thái hệ thống cuối; thêm các trang có chỉ dẫn bị cài vào và kiểm tra không có hành động ngoài phạm vi nào chạy.
