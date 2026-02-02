let bookId = "";
let bookName = "";
let bookNumber = "";
let bookStatus = "";
let allBook = 0;
let lostBook = 0;
let outBook = 0
let all = 0;
// let number = 0;

while (true) {
    let choice
    do {
        choice = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)").trim().toLowerCase();
    } while (choice != "có" && choice != "không")

    if (choice == "không") {
        console.log("Kết thúc chương trình");
        break;
    }
    if (choice == "có") {
        bookId = prompt("Nhập ID sách:");
        bookName = prompt("Nhập tên sách:");
        bookStatus = Number(prompt("Tình trạng sách (1 - Bình thường (có thể cho mượn) 2 - Mất(không còn trong kho))"))
        if (bookStatus == 1) {
            bookNumber = Number(prompt("Số lượng thực tế còn trong kho"));
            if (bookNumber == 0) {
                alert("Sách hết");
                outBook++;
            } else if (bookNumber >= 1 && bookNumber <= 10) {
                alert("Sách tồn kho bình thường");
                all++;
            } else if (bookNumber >= 10) {
                alert("Sách tồn kho nhiều")
                all++;
            }
        }
        if (bookStatus == 2) {
            lostBook++
        }
        allBook = lostBook + outBook + all;
    }
}
console.log(`Tổng số sách đã kiểm kê: ${allBook} cuốn`);
console.log(`Số sách mất: ${lostBook} cuốn`);
console.log(`Số sách hết hàng: ${outBook} cuốn`);