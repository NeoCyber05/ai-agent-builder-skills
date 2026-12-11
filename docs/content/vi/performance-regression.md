Đo trước và sau trên benchmark đã ghim cố định: độ trễ theo các mốc người dùng thấy, chi phí mỗi việc thành công, tách riêng cache nóng và nguội.

Dùng khi đo trước và sau cho chi phí của agent, thay đổi prompt cache, route model hoặc độ trễ. Giữ nguyên benchmark trong lúc thay đổi agent.

1. Xác định hành trình người dùng và đo các mốc quan sát được. Các mốc hữu ích là thời gian tới phản hồi hữu ích đầu tiên, độ trễ của tool hoặc của quyết định, và thời gian hoàn thành trọn vẹn. Luôn hiện số lần timeout và số lần lỗi. Báo p50 và p95 kèm cỡ mẫu khi mẫu đủ lớn cho các phân vị đó.
2. Ghim cố định dữ liệu việc, fixture của tool, mức song song, phiên bản model và chính sách cache. Báo riêng nhóm cache nguội và cache nóng. So chi phí mỗi việc thành công, tính cả tiền tiêu cho các lần thử thất bại. Dùng số liệu sử dụng và giá thực tế được báo khi có.
3. Chỉ phát lại các lần trao đổi với provider đã ghi trong một fixture cô lập, reset được, khi chẩn đoán chi phí phụ của harness hoặc lỗi tất định. Giữ các sự kiện stream khi chúng ảnh hưởng tới hành vi. Dùng fixture đã làm sạch, chặn việc rơi về gọi thật và các side effect bên ngoài, và đánh dấu các lần trao đổi bị thiếu hoặc không khớp. Đo chất lượng model trọn vẹn và độ trễ của provider bằng các lần chạy thật.
4. Đặt ngưỡng chấp nhận có tính tới dao động giữa các lần chạy lặp. So với các cổng về kết quả và chính sách trên cùng các ca. Nhiều lần trúng cache hơn, ít lần gọi hơn, hay test cục bộ nhanh hơn chỉ là chỉ số gián tiếp cho tới khi hành trình mục tiêu thật sự tốt lên.

Một kết quả cần ghi rõ phiên bản, mẫu và độ phủ, phần chênh lệch đo được, và các biện pháp kiểm soát vẫn còn hiệu lực.

Khi tính chi phí, cộng input không cache, lần đọc và ghi cache, output, phí tool, retry và việc chạy nền trên cả nhóm. Dùng số liệu sử dụng của provider và đơn giá cho các loại phí không chồng nhau. Báo chi phí mỗi lần thử, chi phí mỗi việc thành công và tỉ lệ lỗi theo từng route liên quan. Một nhóm mà mọi lần đều thất bại thì không có chi phí mỗi việc thành công.
