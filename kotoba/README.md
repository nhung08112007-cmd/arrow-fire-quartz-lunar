# 言葉の町 · Kotoba no Machi (bản 0.1)

Game học từ vựng tiếng Nhật (N5, bám bài 1–8 Minna no Nihongo) trong một thị trấn pixel-art.
Web tĩnh, không cần build: mở `index.html` (hoặc `python3 -m http.server`).

- Từ chưa học = **bóng xám**; học xong thì **lên màu**. Từ lâu không ôn bị **sương mù** (lặp lại ngắt quãng giấu trong game).
- 34 từ / 4 khu (trạm xe buýt, konbini, lớp học, phòng), mẹo nhớ + Hán Việt cho từng từ.
- Hội thoại đáp đối, ghép câu, gõ kana (romaji → kana), nhiệm vụ mua đồ / tìm đồ vật, mini-game "Mưa từ".
- Tiến độ lưu trong localStorage; có mã sao lưu trong ⚙ Cài đặt.
- Từ vựng và câu ví dụ do tự soạn theo cấp độ N5, không chép giáo trình.

Tệp: `data.js` (sprite, từ vựng, kịch bản) · `scene.js` (cảnh, vẽ, lưu) · `engine.js` (quiz, hội thoại, nhiệm vụ, UI).
