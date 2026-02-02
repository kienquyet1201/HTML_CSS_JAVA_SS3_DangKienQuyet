let nameUser = "";
let bookId = "";
let feedback = "";
let allFeedback = 0;
let feedback3 = 0;
let feedback2 = 0;
let feedback1 = 0;
let improve = 0;
let goodFeedback = 0;
let special = ""
while (true) {
    let choice
    do {
        choice = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");
    } while (choice != "có" && choice != "không");
    if (choice == "không") {
        console.log("Kết thúc chương trình");
        break;
    }
    if (choice == "có") {
        nameUser = prompt("Nhập tên bạn đọc (không được để trống)").trim().toLowerCase()
        if (nameUser == "") {
            alert("Không được để trống");
            break;
        }
        bookId = prompt("Mã thẻ bạn đọc");
        feedback = Number(prompt("Loại phản hồi(Nhập số): 1 = Phàn nàn / Khiếu nại - 2 = Đề xuất cải thiện - 3 = Phản hồi tích cực / Khen ngợi"));
        if (feedback == 1) {
            special = Number(prompt("Mức độ nghiêm trọng: 1 = Nhẹ (có thể xử lý nhanh) 2 = Trung bình 3 = Nghiêm trọng"));
            if (special == 1) {
                console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
                feedback1++;
            }else if (special == 2){
                console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
                feedback2++;
            }else if (special == 3){
                console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
                feedback1++;
            }
        }else if (feedback == 2){
            console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
            improve++;
        }else if (feedback == 3){
            console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
            goodFeedback++;
        }
    }
    allFeedback = feedback1 + feedback2 + feedback3 + improve + goodFeedback 
}
console.log(`Tổng số phản hồi/khiếu nại đã xử lý ${allFeedback}`);
console.log(`Số khiếu nại nghiêm trọng (mức 3) ${feedback3}`);
console.log(`Số khiếu nại trung bình (mức 2) ${feedback2}`);
console.log(`Số khiếu nại nhẹ (mức 1) ${feedback1}`);
console.log(`Số đề xuất cải thiện ${improve}`);
console.log(`Số phản hồi tích cực ${goodFeedback}`);





