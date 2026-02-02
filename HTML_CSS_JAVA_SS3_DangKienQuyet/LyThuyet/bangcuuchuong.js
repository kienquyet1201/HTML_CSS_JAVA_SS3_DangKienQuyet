for (let j = 1; j <= 10; j++) {
    document.write(`<h3>Bảng cửu chương ${j}</h3>`)
    for (let i = 1; i <= 10; i++) {
        document.write(`${j} x ${i} = ${j * i}<br>`);
    }
    document.write("<hr>");
}
// for (let i = 1; i <= 10; i++) {
//     document.write(`<h3>Bảng cửu chương ${i}</h3>`);
//     for (let j = 1; j <= 10; j++) {
//         document.write(`${i} x ${j} = ${i * j}<br>`);
//     }
//     document.write("<hr>");
// }