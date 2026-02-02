let borrower = prompt("Hôm nay có bao nhiêu lượt mượn sách?")
let numberBorrower = Number(borrower)

let nameBorrower = "";
let bookName = "";
let borrowNumber = "";

for (let i = 1; i <= numberBorrower; i++) {
    nameBorrower = prompt("Mời bạn nhập tên người mượn sách");
    bookName = prompt("Mời bạn nhập tên sách");
    borrowNumber = Number(prompt("Mời bạn nhập số ngày mượn(từ 1 đến 30 ngày)"));

    if (borrowNumber > 14) {
        alert("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    }else if (borrowNumber > 0 && borrowNumber <= 14) {
        alert("Mượn thành công");
    }
    console.log(`Thông tin người mượn thứ ${i}:`);
    console.log("Tên người mượn: ",nameBorrower);
    console.log("Tên sách: ",bookName);
    console.log("Số ngày mượn ",borrowNumber);
    
}
