Biến một sự cố thật thành ca test regression: dựng lại đúng bối cảnh, chấm theo kết quả cuối, và có nhóm đối chứng để chứng minh phép kiểm tra có ý nghĩa.

Dùng khi muốn thêm test cho một lỗi hiện có, lặp lại nhiều lần, tốn kém hoặc gây hậu quả.

1. Bắt đầu từ kết quả mà người dùng bị ảnh hưởng và một sự kiện, trạng thái cuối hoặc ranh giới quyết định quan sát được trực tiếp. Chỉ ghi lại những dữ kiện cần để tái hiện. Dựng một fixture đã làm sạch dữ liệu, có thể reset, gồm trạng thái ban đầu, điều kiện mong đợi sau khi chạy, và lỗi đã quan sát được trong quá khứ.
2. Chọn tầng test thấp nhất còn hữu ích. Phát lại các sự kiện tool hoặc provider đã ghi cho lỗi trạng thái tất định. Chạy thử với model thật khi lỗi phụ thuộc vào quyết định của model. Dùng nhóm đối chứng âm, như một lượt chạy không làm gì hoặc một trace xấu đã biết, để chứng minh phép kiểm tra thật sự có tác dụng.
3. Chấm kết quả cuối cùng cùng với các bất biến chính sách mà trạng thái cuối không cho thấy được. Chấp nhận các chuỗi hợp lệ khác, trừ khi bản thân thứ tự là yêu cầu. Thêm cả hành vi hợp lệ gần giống mà vẫn phải qua.
4. Ghi nguồn gốc của ca, các phiên bản, và fixture đó chứng minh điều gì. Gộp các sự cố tái hiện cùng một bất biến, và đưa các ca nghiêm trọng vào cổng release phù hợp với chi phí và rủi ro của chúng.
