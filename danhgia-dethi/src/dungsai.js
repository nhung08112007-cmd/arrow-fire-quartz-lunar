/* Câu Đúng/Sai: [mục, tình huống, [[ý, đúng?, giải thích] ×4]] */
const DS = {
t1:[
['nl-chung-pc','Trong dự án “Vườn rau lớp em” kéo dài bốn tuần, các nhóm tìm hiểu đất trồng, lập kế hoạch chăm sóc, ghi nhật kí và báo cáo kết quả. Nhóm 1 thu hoạch được nhiều rau nhưng nhật kí chỉ do một bạn ghi, các bạn khác không trình bày được vì sao chọn loại phân bón đó. Nhóm 2 có luống rau bị sâu, sản lượng thấp, nhưng nhật kí ghi đầy đủ cách phát hiện, xử lí và rút kinh nghiệm; mỗi thành viên đều giải thích được phần việc của mình. Giáo viên dùng rubric cho báo cáo và phiếu quan sát cho quá trình làm việc.',[
['Nếu chỉ căn cứ vào sản lượng rau, giáo viên có thể kết luận nhóm 1 có năng lực giải quyết vấn đề tốt hơn nhóm 2.',false,'Sản lượng chỉ là một kết quả và chịu nhiều yếu tố chi phối. Năng lực phải được suy ra từ cách nhóm phân tích, xử lí vấn đề.'],
['Nhật kí về cách phát hiện và xử lí sâu bệnh của nhóm 2 là minh chứng có giá trị về năng lực giải quyết vấn đề, dù sản phẩm cuối chưa như mong đợi.',true,'Đánh giá năng lực quan tâm cả quá trình thực hiện và khả năng điều chỉnh, không chỉ sản phẩm cuối.'],
['Vì nhóm 1 hoàn thành báo cáo chung nên có thể cho mọi thành viên cùng một mức về năng lực hợp tác.',false,'Sản phẩm chung không cho biết đóng góp cá nhân, nhất là khi nhật kí chỉ do một bạn ghi.'],
['Việc yêu cầu từng thành viên giải thích phần việc của mình giúp giáo viên có thêm căn cứ để đánh giá cá nhân.',true,'Phần giải trình riêng là minh chứng cá nhân, bổ sung cho sản phẩm chung và quan sát.']]],
['de-kiem-tra','Để chuẩn bị bài kiểm tra cuối kì, một tổ chuyên môn phân công mỗi giáo viên tự soạn 10 câu hỏi rồi ghép lại thành đề. Khi rà soát, tổ thấy 60% số câu thuộc cùng một chương, một số câu có phương án đúng dài hơn hẳn các phương án còn lại, và câu tự luận chưa có hướng dẫn chấm. Tổ quyết định lập ma trận, bản đặc tả, viết lại câu hỏi, xây dựng hướng dẫn chấm và chấm thử trước khi sử dụng.',[
['Việc 60% số câu tập trung vào một chương cho thấy đề chưa bảo đảm tính bao quát theo yêu cầu cần đạt.',true,'Phân bố lệch khiến nhiều nội dung không có minh chứng. Ma trận được dùng để kiểm soát điều này.'],
['Phương án đúng dài hơn hẳn các phương án còn lại không ảnh hưởng đến chất lượng câu hỏi, miễn là nội dung chính xác.',false,'Độ dài khác thường vô tình gợi ý đáp án, học sinh có thể đoán đúng mà không hiểu bài.'],
['Bản đặc tả giúp người soạn biết mỗi ô trong ma trận cần được chuyển thành dạng câu hỏi nào và yêu cầu ra sao.',true,'Bản đặc tả là bản thiết kế chi tiết, trả lời câu hỏi “đánh giá bằng cách nào”.'],
['Hướng dẫn chấm có thể xây dựng sau khi chấm xong để phù hợp với bài làm thực tế của học sinh.',false,'Hướng dẫn chấm phải có trước để bảo đảm khách quan, minh bạch. Chấm thử dùng để hiệu chỉnh cách vận dụng, không phải để đặt tiêu chí sau.']]],
['ho-so-cc','Cô giáo Ngữ văn yêu cầu học sinh lớp 8 xây dựng hồ sơ viết trong một học kì. Mỗi em chọn 4 bài, kèm bản nháp, bản sửa, nhận xét của bạn và đoạn giải thích vì sao chọn bài đó. Cuối kì, một học sinh có điểm các bài lần lượt là 5; 6; 6,5; 8. Một học sinh khác có cả bốn bài đều 8 điểm nhưng bản nháp và bản sửa gần như giống nhau. Cô chuẩn bị nhận xét về sự tiến bộ của hai em.',[
['Đoạn giải thích lí do chọn bài cung cấp thông tin về khả năng tự nhìn nhận việc học của học sinh.',true,'Phần chú giải và phản ánh thể hiện khả năng tự đánh giá, gắn với siêu nhận thức.'],
['Vì có điểm trung bình cao hơn nên học sinh thứ hai chắc chắn tiến bộ nhiều hơn học sinh thứ nhất.',false,'Tiến bộ là sự thay đổi của mỗi em so với chính mình qua thời gian, không phải mức điểm trung bình.'],
['Cô có thể dùng nhận xét của bạn học làm nguồn thông tin tham khảo, đối chiếu với tiêu chí và sản phẩm.',true,'Đánh giá đồng đẳng là một nguồn minh chứng có ích nhưng cần đối chiếu để hạn chế cảm tính.'],
['Để hồ sơ gọn hơn, cô nên bỏ các bản nháp và chỉ giữ bản hoàn chỉnh, vì mục tiêu là đánh giá sự tiến bộ.',false,'Chính bản nháp và bản sửa cho thấy sự thay đổi. Bỏ chúng thì mất căn cứ để nhận xét về tiến bộ.']]]],
t2:[
['nl-chung-pc','Trong hoạt động đóng vai xử lí tình huống “Bạn bị bắt nạt trên mạng”, giáo viên quan sát các nhóm lớp 7 bằng bảng kiểm gồm ba mục: lắng nghe ý kiến của bạn, đề xuất cách xử lí, giải thích lí do. Học sinh K rất trầm, không phát biểu trong lúc đóng vai nên không có mục nào được đánh dấu. Tuy nhiên, phiếu cá nhân của K nêu được hai cách xử lí hợp lí kèm giải thích, và bạn cùng nhóm cho biết K là người gợi ý ý tưởng chính.',[
['Kết quả quan sát một lần đủ để kết luận K chưa có năng lực giải quyết vấn đề.',false,'Quan sát chỉ phản ánh biểu hiện bên ngoài tại một thời điểm. Phiếu cá nhân và ý kiến bạn học cho thấy điều ngược lại.'],
['Kết hợp bảng kiểm, phiếu cá nhân và ý kiến của bạn cùng nhóm giúp nhận định về K có căn cứ hơn.',true,'Nhiều nguồn minh chứng bổ sung và kiểm tra lẫn nhau, hạn chế sai lệch của từng nguồn.'],
['Bảng kiểm trên cho biết học sinh có thực hiện hành vi hay không, nhưng chưa cho biết hành vi đó đạt mức chất lượng nào.',true,'Bảng kiểm chỉ ghi nhận sự hiện diện. Muốn biết mức chất lượng cần thang đánh giá hoặc rubric.'],
['Vì đây là tình huống đóng vai nên cách ứng xử của học sinh trong hoạt động chắc chắn sẽ giống với hành vi của các em ngoài đời.',false,'Tình huống giả định cho biết nhận thức, chưa chắc chuyển thành hành vi thật. Phẩm chất cần theo dõi qua nhiều bối cảnh.']]],
['de-kiem-tra','Một giáo viên soạn đề kiểm tra giữa kì gồm 20 câu nhiều lựa chọn và 1 câu tự luận. Sau khi chấm, giáo viên thống kê: câu 5 có 95% học sinh làm sai, trong đó hầu hết chọn cùng một phương án; nhiều em phản ánh câu dẫn có thể hiểu theo hai cách. Với câu tự luận, hai giáo viên chấm lệch nhau trung bình 0,25 điểm sau khi đã thống nhất hướng dẫn chấm. Giáo viên dự định dùng kết quả để điều chỉnh việc dạy và sửa đề cho lần sau.',[
['Tỉ lệ 95% học sinh làm sai câu 5 chứng tỏ câu hỏi có khả năng phân hoá học sinh rất tốt.',false,'Câu mà gần như ai cũng sai thì không phân biệt được học sinh. Khi câu dẫn đa nghĩa, cần xem lại chất lượng câu hỏi.'],
['Giáo viên cần xem xét cả hai khả năng: câu dẫn chưa đơn nghĩa hoặc học sinh có chung một chỗ hiểu sai.',true,'Phân tích kết quả phải diễn giải nguyên nhân từ phía công cụ và từ phía người học trước khi kết luận.'],
['Thống nhất hướng dẫn chấm trước giúp giảm chênh lệch giữa hai người chấm, qua đó nâng cao độ tin cậy.',true,'Kết quả tương đương giữa những người chấm là biểu hiện của độ tin cậy.'],
['Sau khi trả điểm cho học sinh, việc phân tích đề không còn cần thiết vì đề này sẽ không được dùng lại.',false,'Phân tích kết quả giúp điều chỉnh dạy học và rút kinh nghiệm cho lần thiết kế đề tiếp theo.']]],
['ho-so-pp','Khoa Sư phạm yêu cầu sinh viên lập hồ sơ thực tập trong tám tuần. Sinh viên P nộp 60 tài liệu gồm ảnh, giáo án, phiếu bài tập nhưng không có chú giải. Sinh viên Q nộp 12 minh chứng, mỗi minh chứng ghi rõ thời điểm, năng lực thể hiện và điều cần điều chỉnh; hai giáo án đầu của Q còn nhiều lỗi, các giáo án sau đã khắc phục. Giảng viên có tiêu chí đánh giá được công bố từ tuần đầu.',[
['Hồ sơ của P có nhiều tài liệu hơn nên cung cấp minh chứng tốt hơn về năng lực dạy học.',false,'Giá trị của hồ sơ nằm ở tính chọn lọc và gắn với mục tiêu, không ở số lượng.'],
['Hai giáo án đầu còn lỗi nên được giữ lại trong hồ sơ của Q vì chúng giúp nhận ra sự tiến bộ.',true,'Các sản phẩm ở nhiều thời điểm cho phép so sánh và thấy quá trình thay đổi.'],
['Việc công bố tiêu chí từ tuần đầu giúp sinh viên định hướng lựa chọn minh chứng và tự đánh giá.',true,'Tiêu chí tường minh là chuẩn tham chiếu cho cả người học và giảng viên.'],
['Giảng viên nên xếp hạng sinh viên theo độ dày và hình thức trình bày của hồ sơ để bảo đảm công bằng.',false,'Giáo trình lưu ý không đánh giá thiên về hình thức và không dùng hồ sơ để so sánh cơ học giữa người học.']]]],
t3:[
['grasps-zpd','Giáo viên lớp 9 giao nhiệm vụ: “Em là thành viên Ban Quản lí khu phố, hãy khảo sát việc phân loại rác của 10 hộ gia đình và trình bày đề xuất trước đại diện tổ dân phố”. Nhóm A có số liệu đầy đủ nhưng đề xuất chép từ mạng, không khớp với số liệu. Nhóm B chỉ khảo sát 5 hộ nhưng đề xuất bám sát dữ liệu và nêu rõ hạn chế của khảo sát. Tiêu chí được công bố ngay từ đầu, gồm thu thập dữ liệu, lập luận và tính khả thi.',[
['Nhiệm vụ này có đặc điểm của đánh giá thực vì gắn với vai trò, người nhận và vấn đề có thật ở địa phương.',true,'Có vai, đối tượng tiếp nhận, tình huống, sản phẩm và tiêu chí công khai theo hướng GRASPS.'],
['Nhóm A thu thập đủ số liệu nên có thể xếp mức cao ở cả ba tiêu chí.',false,'Mỗi tiêu chí cần minh chứng riêng. Đề xuất không khớp số liệu cho thấy lập luận của nhóm A chưa đạt.'],
['Việc nhóm B nêu rõ hạn chế của khảo sát là dấu hiệu tích cực về tư duy, dù dữ liệu chưa đủ theo yêu cầu.',true,'Nhận ra giới hạn của dữ liệu thể hiện khả năng lập luận và tự đánh giá; tiêu chí thu thập dữ liệu vẫn được chấm riêng.'],
['Nếu muốn khách quan, giáo viên nên thay nhiệm vụ này bằng bài trắc nghiệm về các loại rác thải để đánh giá cùng năng lực.',false,'Trắc nghiệm về các loại rác chỉ đo kiến thức, không đo được năng lực khảo sát và đề xuất giải pháp.']]],
['bien-hinh','Hai giáo viên cùng chấm bài thuyết trình bằng một rubric có bốn tiêu chí, mỗi tiêu chí ba mức. Tiêu chí “Sáng tạo” chỉ ghi: mức 1 “chưa sáng tạo”, mức 2 “khá sáng tạo”, mức 3 “rất sáng tạo”. Kết quả chấm ở tiêu chí này lệch nhau nhiều, các tiêu chí còn lại gần như trùng khớp. Rubric được công bố cho học sinh sau khi các nhóm đã thuyết trình xong.',[
['Nguyên nhân chính của sự chênh lệch là các mức của tiêu chí “Sáng tạo” chưa được mô tả bằng biểu hiện cụ thể.',true,'Mô tả mức độ là thành phần quan trọng nhất của rubric. Từ “khá”, “rất” khiến mỗi người hiểu một kiểu.'],
['Để khắc phục, chỉ cần tăng tiêu chí này từ ba mức lên mười mức cho người chấm dễ lựa chọn.',false,'Thêm mức mà không có mô tả càng khó phân biệt. Cần mô tả rõ biểu hiện của từng mức.'],
['Công bố rubric sau khi học sinh thuyết trình làm giảm tác dụng định hướng và tự đánh giá của công cụ này.',true,'Nên công bố tiêu chí ngay khi giao bài để học sinh định hướng và tự điều chỉnh.'],
['Vì ba tiêu chí còn lại chấm trùng khớp nên có thể khẳng định rubric đo đúng mọi năng lực cần đánh giá.',false,'Chấm trùng khớp cho thấy độ tin cậy, chưa bảo đảm độ giá trị. Đo ổn định không đồng nghĩa với đo đúng cái cần đo.']]],
['ho-so-pp','Trong chủ đề “Biểu đồ và thống kê”, học sinh lưu vào hồ sơ bản thảo biểu đồ, phiếu góp ý của bạn, bản hoàn chỉnh và phần tự đánh giá. Giáo viên thấy học sinh M tự cho mình mức “xuất sắc” ở mọi tiêu chí nhưng biểu đồ còn thiếu đơn vị. Học sinh N tự nhận “chưa tốt” dù bản hoàn chỉnh đã sửa hết các lỗi được góp ý. Giáo viên đang cân nhắc cách sử dụng phần tự đánh giá.',[
['Sự khác nhau giữa tự đánh giá và sản phẩm cho thấy cần hướng dẫn học sinh cách đối chiếu với tiêu chí.',true,'Học sinh có thể tự đánh giá quá dễ dãi hoặc quá khắt khe nếu chưa được hướng dẫn kĩ.'],
['Vì tự đánh giá của M không chính xác nên giáo viên nên bỏ hoạt động tự đánh giá khỏi hồ sơ.',false,'Tự đánh giá là đặc trưng quan trọng của hồ sơ. Cần giúp học sinh làm tốt hơn chứ không loại bỏ.'],
['So sánh bản thảo với bản hoàn chỉnh của N theo cùng tiêu chí giúp giáo viên chỉ ra cho em thấy sự tiến bộ của mình.',true,'Đây là cách dùng minh chứng để phản hồi và khích lệ học sinh dựa trên tiến bộ có thật.'],
['Giáo viên có thể lấy trung bình mức tự đánh giá của M và N để xác định mức độ đạt được chung của lớp.',false,'Mức tự đánh giá của hai em không đại diện cho lớp, và cần được đối chiếu với sản phẩm trước khi dùng.']]]],
c1:[
['quy-trinh','Thầy Bình dự định đánh giá kĩ năng sử dụng kính hiển vi của học sinh lớp 6. Thầy định cho cả lớp làm 10 câu trắc nghiệm về các bộ phận của kính, lấy điểm vào sổ rồi chuyển sang bài mới. Đồng nghiệp gợi ý thầy xem lại mục đích, phương pháp và cách sử dụng kết quả.',[
['Bài trắc nghiệm về các bộ phận của kính đủ để kết luận về kĩ năng sử dụng kính của học sinh.',false,'Trắc nghiệm chỉ đo hiểu biết. Kĩ năng thao tác cần được quan sát.'],
['Phiếu quan sát hoặc bảng kiểm các bước thao tác là công cụ phù hợp với yêu cầu này.',true,'Quan sát bằng bảng kiểm hợp với quy trình thực hành nhiều bước.'],
['Thầy cần xác định mục đích đánh giá trước khi cụ thể hoá thành mục tiêu đánh giá.',true,'Bước 1 là mục đích (để làm gì), bước 2 là mục tiêu (học sinh thể hiện được gì).'],
['Quy trình đánh giá kết thúc khi thầy ghi điểm vào sổ, vì mục tiêu thu thập kết quả đã hoàn thành.',false,'Sau xử lí kết quả còn phản hồi cho học sinh và dùng kết quả điều chỉnh dạy học, mở ra vòng mới.']]],
['triet-li','Cô Hoa cho học sinh viết đoạn văn. Các em tự soát bài theo tiêu chí, góp ý cho bạn, nhận nhận xét của cô rồi sửa. Cuối kì, các em làm bài thi chung toàn trường để xác nhận kết quả môn học.',[
['Việc học sinh tự soát bài theo tiêu chí và tự điều chỉnh thể hiện đánh giá như là hoạt động học tập.',true,'Học sinh giữ vai trò chủ đạo trong việc đánh giá và điều chỉnh việc học của mình.'],
['Nhận xét của cô để học sinh sửa bài thuộc đánh giá tổng kết vì do giáo viên thực hiện.',false,'Đây là đánh giá quá trình, vì sự tiến bộ. Chủ thể là giáo viên không quyết định đó là tổng kết.'],
['Xét theo phạm vi, bài thi chung cuối kì là đánh giá dựa vào nhà trường.',true,'Tổ chức cho học sinh trong một trường theo kế hoạch chung.'],
['Khi đã coi trọng đánh giá vì sự tiến bộ, cô nên bỏ hẳn bài thi cuối kì.',false,'Cần kết hợp đánh giá quá trình với đánh giá tổng kết. Đánh giá kết quả được thu hẹp chứ không bị loại bỏ.']]],
['nguyen-tac','Một trường THCS công bố cho học sinh phạm vi, tiêu chí và hình thức kiểm tra trước hai tuần. Bài kiểm tra gồm phần viết và phần thực hành. Khi chấm, một giáo viên biết học sinh X thường nghịch ngợm nên trừ điểm “thái độ” dù tiêu chí không có mục này.',[
['Công bố trước phạm vi và tiêu chí góp phần bảo đảm tính công bằng cho học sinh.',true,'Mọi học sinh có cơ hội như nhau để chuẩn bị và thể hiện.'],
['Kết hợp phần viết và phần thực hành góp phần bảo đảm tính toàn diện của đánh giá.',true,'Đánh giá được nhiều mặt hơn so với chỉ một dạng minh chứng.'],
['Việc trừ điểm “thái độ” của X là chấp nhận được vì giáo viên hiểu rõ học sinh của mình.',false,'Định kiến của người chấm làm sai lệch kết quả, vi phạm tính khách quan. Mọi quyết định phải dựa trên tiêu chí đã công bố.'],
['Nếu cả lớp đều làm cùng một đề thì tính khách quan đã được bảo đảm, không cần xem lại cách chấm.',false,'Khách quan còn phụ thuộc người chấm, tiêu chí và điều kiện. Chung đề mới chỉ là một điều kiện.']]],
['loai-hinh','Đầu năm, giáo viên Toán 6 cho học sinh làm phiếu khảo sát về số tự nhiên. Trong quá trình dạy, giáo viên thường xuyên hỏi nhanh và cho học sinh sửa bài. Cuối học kì, trường tổ chức bài thi chung cho cả khối và dùng kết quả để xếp loại.',[
['Phiếu khảo sát đầu năm nhằm xác định điểm xuất phát, thuộc đánh giá chẩn đoán.',true,'Thực hiện trước khi dạy để phát hiện lỗ hổng và lập kế hoạch dạy học.'],
['Việc hỏi nhanh và sửa bài trong giờ thuộc đánh giá quá trình.',true,'Diễn ra trong khi dạy học, nhằm phản hồi và điều chỉnh.'],
['Bài thi chung cả khối là đánh giá trên diện rộng vì có nhiều lớp tham gia.',false,'Trong phạm vi một trường, theo kế hoạch của trường là đánh giá dựa vào nhà trường.'],
['Ba hoạt động trên được phân biệt với nhau là chẩn đoán, quá trình và tổng kết dựa vào chủ thể đánh giá.',false,'Chẩn đoán, quá trình, tổng kết là cách phân loại theo mục đích. Theo chủ thể có tự đánh giá, đồng đẳng, giáo viên đánh giá.']]]],
c2:[
['dinh-ki','Trường THCS Hoà Bình đề nghị các tổ kết hợp đánh giá thường xuyên và đánh giá định kì. Trong tổ có ý kiến cho rằng đánh giá thường xuyên chỉ là những lần kiểm tra lấy điểm nhiều hơn, còn hồ sơ học tập không nên dùng cho đánh giá định kì.',[
['Đánh giá thường xuyên không giới hạn số lần và tập trung vào phản hồi, không đồng nhất với việc kiểm tra lấy điểm.',true,'Mục đích là điều chỉnh việc dạy và học, không nhằm kết luận cuối cùng.'],
['Cha mẹ và cộng đồng có thể tham gia vào đánh giá thường xuyên.',true,'Người thực hiện gồm giáo viên, học sinh, bạn học, cha mẹ, cộng đồng.'],
['Hồ sơ học tập không được sử dụng trong đánh giá định kì.',false,'Đánh giá định kì có thể dùng kiểm tra viết, sản phẩm và hồ sơ học tập.'],
['Khi đã đánh giá thường xuyên đầy đủ thì nhà trường có thể bỏ đánh giá định kì.',false,'Hai hình thức bổ sung cho nhau trong một chu trình liên tục.']]],
['kt-viet','Tổ Lịch sử tranh luận về đề kiểm tra viết. Thầy Tuấn muốn dùng toàn câu trắc nghiệm khách quan để chấm nhanh. Cô Hạnh muốn dùng toàn câu tự luận để xem học sinh lập luận. Trường có 12 lớp, thời gian chấm là ba ngày.',[
['Trắc nghiệm khách quan chấm nhanh nhưng việc biên soạn câu hỏi có chất lượng tốn nhiều thời gian.',true,'Theo Bảng 2.3: ra đề khó và lâu, chấm nhanh và khách quan.'],
['Đề toàn câu tự luận dễ khiến phạm vi nội dung được kiểm tra bị thu hẹp.',true,'Số câu ít nên khó bao quát, dễ dẫn đến học tủ, dạy tủ.'],
['Trắc nghiệm khách quan đánh giá tốt khả năng diễn đạt và mạch lập luận của học sinh.',false,'Diễn đạt và mạch lập luận là thế mạnh của tự luận.'],
['Cách duy nhất để bảo đảm khách quan là bỏ hẳn câu tự luận khỏi đề.',false,'Có thể kết hợp hai dạng và dùng hướng dẫn chấm chi tiết, chấm thử để giảm chủ quan.']]],
['quan-sat','Khi dạy chủ đề “Dinh dưỡng”, giáo viên cho các nhóm lập thực đơn. Giáo viên dùng phiếu quan sát ba chỉ báo: nêu ý kiến, lắng nghe và phản hồi, hoàn thành phần việc. Giáo viên cũng xem thực đơn và hỏi thêm “Vì sao nhóm chọn món này?”.',[
['Ba chỉ báo trong phiếu là những biểu hiện có thể nhìn thấy hoặc nghe thấy trong khi các nhóm làm việc.',true,'Chỉ báo quan sát cần cụ thể, quan sát trực tiếp được.'],
['Câu hỏi “Vì sao nhóm chọn món này?” giúp giáo viên tìm hiểu cách suy nghĩ mà quan sát khó nhận ra.',true,'Quan sát chỉ phản ánh biểu hiện bên ngoài; hỏi – đáp bổ sung lí do bên trong.'],
['Vì đã có phiếu quan sát nên kết quả không còn chịu ảnh hưởng chủ quan của người quan sát.',false,'Công cụ giúp giảm chứ không loại bỏ hoàn toàn tính chủ quan, hạn chế lớn nhất của quan sát.'],
['Giáo viên chỉ cần xem thực đơn hoàn thành là đủ để đánh giá sự hợp tác của các thành viên.',false,'Sản phẩm không cho biết các thành viên đã tương tác và đóng góp ra sao.']]],
['san-pham','Nhóm học sinh làm video giới thiệu nhân vật văn học yêu thích. Giáo viên công bố rubric khi giao bài, yêu cầu nộp kịch bản nháp ở tuần 1 và video ở tuần 3. Một nhóm có video dựng rất đẹp nhưng thông tin về nhân vật có nhiều chỗ sai.',[
['Yêu cầu nộp kịch bản nháp giúp giáo viên theo dõi quá trình và phản hồi trước khi có sản phẩm cuối.',true,'Đánh giá qua sản phẩm bao gồm theo dõi quá trình xây dựng sản phẩm.'],
['Video dựng đẹp chứng tỏ nhóm hiểu sâu về nhân vật nên có thể bỏ qua lỗi nội dung.',false,'Hình thức không thay thế tiêu chí nội dung. Thông tin sai cho thấy hiểu biết chưa đạt.'],
['Sản phẩm số như video có thể dùng làm minh chứng học tập giống như bài viết.',true,'Sản phẩm học tập có thể là vật chất hoặc số hoá, đa dạng từ đơn giản đến phức tạp.'],
['Công bố rubric khi giao bài khiến học sinh làm theo khuôn nên cần tránh trong đánh giá qua sản phẩm.',false,'Tiêu chí phải có trước khi thực hiện để định hướng học sinh và thống nhất khi đánh giá.']]]],
c3:[
['bien-hinh','Giáo viên giao dự án làm video và dùng rubric 4 tiêu chí để đánh giá. Trong nhóm soạn thảo, có người cho rằng nên viết mô tả từ mức trung bình trước, có người muốn giữ kín rubric đến khi chấm.',[
['Nên công bố rubric ngay khi giao nhiệm vụ.',true,'Học sinh biết trước tiêu chí để định hướng và tự đánh giá.'],
['Rubric chỉ dùng được theo cách định tính, không quy đổi ra điểm.',false,'Rubric dùng được cả định tính và định lượng.'],
['Mô tả từng mức độ là thành phần quan trọng nhất của rubric.',true,'Mô tả giải thích vì sao sản phẩm được xếp vào mức đó.'],
['Khi viết mô tả, nên bắt đầu từ mức trung gian rồi mở rộng ra hai phía.',false,'Bắt đầu từ mức cao nhất, đến mức thấp nhất, rồi hoàn thiện mức trung gian.']]],
['de-kiem-tra','Tổ Khoa học tự nhiên soạn đề cuối kì theo khung của Công văn 7991/BGDĐT-GDTrH. Một thành viên đề nghị bỏ bản đặc tả vì đã có ma trận, một thành viên khác đề nghị chia đều điểm cho bốn ý của câu Đúng – Sai.',[
['Ma trận trả lời câu hỏi “đánh giá cái gì và bao nhiêu”, còn bản đặc tả trả lời “bằng cách nào”.',true,'Hai sản phẩm có vai trò khác nhau và cùng thuộc bước 3 của quy trình.'],
['Có thể bỏ bản đặc tả vì ma trận đã đủ để người soạn viết đúng yêu cầu từng câu hỏi.',false,'Ma trận chỉ cho phân bố. Đặc tả mới mô tả yêu cầu cụ thể của từng câu.'],
['Theo khung này, phần tự luận chiếm 3,0 điểm.',true,'Nhiều lựa chọn 3, Đúng – Sai 2, trả lời ngắn 2, tự luận 3.'],
['Với câu Đúng – Sai, học sinh trả lời đúng 2 trong 4 ý được 0,5 điểm.',false,'Điểm không chia đều: đúng 2 ý được 0,25 điểm, đúng 3 ý mới được 0,5 điểm.']]],
['bai-tap','Giáo viên GDCD thiết kế bài tập: “Bạn M có 1 000 000 đồng để mua đồ dùng học tập, trên đường thấy nhiều món giảm giá không cần thiết. Hãy phân tích và đề xuất cách chi tiêu, trình bày thành đoạn viết 150 – 200 chữ trong 15 phút”. Bài tập chưa kèm tiêu chí đánh giá.',[
['Tình huống của bạn M là phần ngữ cảnh, dữ liệu đầu vào của bài tập.',true,'Ngữ cảnh cung cấp dữ kiện để học sinh huy động kiến thức.'],
['Đoạn viết 150 – 200 chữ là sản phẩm đầu ra, minh chứng trực tiếp cho kết quả thực hiện.',true,'Sản phẩm đầu ra là một trong sáu phần của cấu trúc bài tập.'],
['Dù chưa có tiêu chí, bài tập này đã là công cụ đánh giá hoàn chỉnh vì tình huống sát thực tế.',false,'Tiêu chí là phần quyết định biến nhiệm vụ học tập thành công cụ đánh giá.'],
['Bài tập này chỉ đo mức nhận biết vì học sinh đã học về tiêu dùng thông minh.',false,'Phân tích yếu tố, lựa chọn và lí giải trong tình huống cụ thể đòi hỏi vận dụng, không phải nhắc lại.']]],
['bien-hinh','Để đánh giá kĩ năng thuyết trình, cô Thu soạn thang đo 5 mức cho “giọng nói rõ ràng”, từ 1 là rất khó nghe đến 5 là rất rõ. Cô Vân dùng danh sách: có chào hỏi, có nêu mục đích, có kết luận. Hai cô trao đổi để chọn công cụ cho bài tới.',[
['Danh sách của cô Vân là bảng kiểm vì chỉ xác nhận từng nội dung có hay không xuất hiện.',true,'Bảng kiểm trả lời câu hỏi “có hay không”, không phân mức chất lượng.'],
['Thang đo của cô Thu cho biết chính xác vì sao học sinh đạt mức 3 mà không cần mô tả thêm.',false,'Thang dạng số chỉ cho biết mức. Muốn biết vì sao cần có mô tả từng mức.'],
['Nếu cần phản hồi chi tiết theo nhiều tiêu chí, hai cô nên xây dựng phiếu đánh giá theo tiêu chí có mô tả mức độ.',true,'Rubric cho biết đạt mức nào và mức đó trông như thế nào ở từng tiêu chí.'],
['Đã dùng bảng kiểm thì không được kết hợp với công cụ khác trong cùng một hoạt động.',false,'Các công cụ có thể phối hợp để bù hạn chế cho nhau.']]]]
};

/* Câu Đúng/Sai thứ tư của đề tổng, theo đề cương 34 + 4 */
DS.t1.push(['quy-trinh','Cô Mai dạy Toán 6 muốn đánh giá kĩ năng đo góc. Cô xác định mục đích là tìm học sinh cần hỗ trợ, viết mục tiêu “đo được góc bằng thước, sai số không quá 2 độ”, quan sát học sinh đo với bảng kiểm. Kết quả: 12 em đặt sai tâm thước. Cô định sang bài mới cho kịp tiến độ.',[
['Mục tiêu cô viết đủ cụ thể để có thể quan sát và đo được.',true,'Có hành động, công cụ và mức sai số chấp nhận nên đối chiếu được.'],
['Quan sát kèm bảng kiểm phù hợp với kĩ năng thao tác như đo góc.',true,'Thao tác bộc lộ khi thực hiện, bảng kiểm giúp ghi nhận từng bước.'],
['Biết 12 em đặt sai tâm thước là đã hoàn tất quy trình đánh giá, nên có thể sang bài mới.',false,'Còn phản hồi, hỗ trợ học sinh và điều chỉnh dạy học, đúng với mục đích ban đầu.'],
['Cô nên thiết kế bảng kiểm trước, rồi dựa vào đó để nghĩ ra mục đích đánh giá.',false,'Mục đích và mục tiêu phải có trước, công cụ được thiết kế theo chúng.']]]);
DS.t2.push(['loai-hinh','Trong dự án làm báo tường, các nhóm góp ý bản nháp cho nhau theo phiếu tiêu chí, từng em viết phiếu nhìn lại phần việc của mình, giáo viên nhận xét rồi các nhóm sửa. Cuối năm, học sinh trong tỉnh tham gia một kì khảo sát chung do Sở tổ chức.',[
['Việc các nhóm góp ý bản nháp cho nhau là đánh giá đồng đẳng.',true,'Người học đánh giá sản phẩm của người học khác theo tiêu chí chung.'],
['Phiếu nhìn lại phần việc của mình là đánh giá tổng kết vì mỗi em tự làm.',false,'Đó là tự đánh giá, diễn ra trong quá trình học. Chủ thể không quyết định đó là tổng kết.'],
['Kì khảo sát do Sở tổ chức là đánh giá trên diện rộng.',true,'Cấp quản lí chủ trì, tổ chức thống nhất cho học sinh toàn tỉnh.'],
['Nhận xét của giáo viên để các nhóm sửa bài là đánh giá định kì.',false,'Phản hồi trong khi học để cải thiện là đánh giá thường xuyên.']]]);
DS.t3.push(['vai-tro-chuc-nang','Sau bài kiểm tra giữa kì, thầy Khang thấy nhiều học sinh yếu phần đọc biểu đồ. Thầy tìm nguyên nhân, dạy lại phần này theo cách khác, cho học sinh tự đặt mục tiêu cải thiện. Tổ chuyên môn dùng số liệu của các lớp để báo cáo nhà trường.',[
['Tìm nguyên nhân học sinh yếu phần đọc biểu đồ thể hiện chức năng chẩn đoán của đánh giá.',true,'Chức năng chẩn đoán giúp phát hiện khó khăn và nguyên nhân.'],
['Vì là bài kiểm tra giữa kì nên kết quả chỉ được dùng để xếp loại, không được dùng để điều chỉnh dạy học.',false,'Cùng một kết quả có thể phục vụ nhiều chức năng, trong đó có điều chỉnh hoạt động dạy học.'],
['Học sinh tự đặt mục tiêu và theo dõi việc cải thiện gắn với triết lí đánh giá như là hoạt động học tập.',true,'Người học giữ vai trò chủ đạo trong tự đánh giá và tự điều chỉnh.'],
['Báo cáo số liệu cho nhà trường không thuộc chức năng của đánh giá vì không trực tiếp giúp học sinh.',false,'Cung cấp thông tin để quản lí và giải trình là một chức năng của đánh giá.']]]);
