let nameUser = "";
let bookId = "";
let bookName = "";
let dayWait = "";
let special = "";
let decline = 0;
let accept = 0;
let wait = 0;
let all = 0;

while (true){
    let choice
    do {
        choice = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)").trim().toLowerCase()
    }while (choice != "có" && choice != "không")
    if (choice == "không"){
        console.log("Kết thúc chương trình");
        break;
    }
    if (choice == "có"){
        nameUser = prompt("Nhập tên bạn đọc");
        bookId = prompt("Nhập mã sách bạn muốn đặt trước");
        bookName = prompt("Nhập tên sách");
        dayWait = prompt("Số ngày chờ dự kiến");
        special = Number(prompt("Ưu tiên (Nhập số): 1 = Sinh viên bình thường - 2 = Giảng viên/Nghiên cứu sinh - 3 = Nhân viên thư viện / Đặc cách"));
        if(special == 3){
            console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
            accept++;
        }else if(special == 2 && dayWait <= 30){
            console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
            accept++   
        }else if(special == 1 && dayWait <= 21){
            console.log("Đặt trước thành công");
            accept++
        }else if(dayWait > 45){
            console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
            decline++;
        }else{
            console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
            wait++
        }
        all = wait+accept+decline;
    }
}
console.log(`Tổng số yêu cầu đã xử lý: ${all}`);
console.log(`Số yêu cầu được đặt trước thành công: ${accept}`);
console.log(`Số yêu cầu bị từ chối: ${decline}`);
console.log(`'Số yêu cầu chờ xét duyệt: ${decline}`);



