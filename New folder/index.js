let user = [];
// lấy dome
let text01 = document.getElementById("text01");
let text02 = document.getElementById("text02");
let textaline = document.getElementById("textaline");

// hàm thêm phần tử mảng
function arrUser() {
    let p = text01.value.trim();
    if (p == "") {
        alert("Không được để trống email");
    }
    let n = text02.value.trim();
    if (n == "") {
        alert("Không được để trống passwork");
    }
    let arrUserNew = {
        email: p,
        password: n,
    };

    user.push(arrUserNew);
    textaline.focus();
    console.log(`${viewUser()}`);
    
}
// hiển thị
function viewUser() {
    let html = "";
    for (let i = 0; i < user.length; i++) {
        html += `
            <h1>Đăng nhập</h1>
            <form action="">
                <p>${user[i].email}</p>
                <input type="email" id="text01">
                <p>${user[i].password}</p>
                <input type="text" id="text02"><br>
                
            </form>
        `;
    };
    textaline.innerHTML = html;
}


