let nameBorrower = "";
let bookName = "";
let borrowNumber = "";
let borrowExtendBook = "";
let total =""
let number = 0
while (true) {
    let choice
    do {
        choice = prompt("Có yêu cầu gia hạn mới không? (có/không)").toLowerCase();
    }
    while (choice != "có" && choice != "không")
        
        if (choice == "không") {
            console.log("Kết thúc chương trình");
            break;
        }
        if (choice == "có") {
            number++;
            console.log(`Gia hạn lần ${number}`);
            nameBorrower = prompt("Mời bạn nhập tên người mượn sách");
            bookName = prompt("Mời bạn nhập tên sách");
            borrowNumber = Number(prompt("Mời bạn nhập số ngày mượn(từ 1 đến 30 ngày)"));
            borrowExtendBook = Number(prompt("Số ngày muốn gia hạn thêm:"));
            total = borrowNumber + borrowExtendBook;
            if (total > 60) {
                alert("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa")
                console.log("Gia hạn không thành công");
                
            } else if (total > 45) {
                alert("Không được gia hạn: Đã mượn quá lâu (>45 ngày)")
                console.log("Gia hạn không thành công");
                
            } else if (total <= 30) {
                alert("Gia hạn thành công")
                console.log("Gia hạn thành công");
                
            }
        }
    }
