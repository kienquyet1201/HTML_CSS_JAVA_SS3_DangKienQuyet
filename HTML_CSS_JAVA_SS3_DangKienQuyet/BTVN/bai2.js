let borrower = prompt("Hôm nay có bao nhiêu lượt trả sách?")
let numberBorrower = Number(borrower)

let nameBorrower = "";
let bookName = "";
let borrowNumber = "";

console.log(`có ${numberBorrower} người trả sách trong hôm nay`);

for (let i = 1; i <= numberBorrower; i++) {
    nameBorrower = prompt("Mời bạn nhập tên người mượn sách");
    bookName = prompt("Mời bạn nhập tên sách");
    borrowNumber = Number(prompt("Mời bạn nhập số ngày mượn(từ 1 đến 30 ngày)"));

    if (borrowNumber >= 15 && borrowNumber <= 21) {
        alert("Trả muộn nhẹ - Phạt nhắc nhở");
    } else if (borrowNumber > 0 && borrowNumber <= 14) {
        alert("Trả đúng hạn");
    } else if (borrowNumber > 21) {
        alert("Quá hạn nghiêm trọng - Cần ghi biên bản phạt")
    }
    if (borrowNumber > 21) {
        console.log("-----BIÊN BẢN XỬ PHẠT-----");
        console.log(`Thông tin người trả sách muộn thứ ${i}:`);
        console.log("Tên người mượn: ", nameBorrower);
        console.log("Tên sách: ", bookName);
        console.log("Số ngày mượn ", borrowNumber);
    }
}
