var menu = +prompt("1-vazifa u-n 1ni bosin 2-vazifa u-n 2ni 3-vazifa u-n 3ni tugatishga hohlaganizi bosin:")
if (menu == 1) {
    let a = 0
    let tek = 0
    while (a == 0) {

        if (tek == 0) {
            var input = +prompt("Son kiriting (Dasturni tugatish uchun 0 yoki enterni bosing): ")
        }
        if (!isNaN(input) && input != 0) {
            if (input % 2 === 0) {
                alert(`Bu juft son : ${input}`)
                tek = 1 - 1
            } else {
                alert(`Bu toq son : ${input}`)
                tek = 1 - 1
            }
        } else if (isNaN(input) && input != 0) {
            input = +prompt("Iltimos son kiriting :) : ")
            tek += 1
        } else if (input == 0) {
            a += 1
        }
    }
} else if (menu == 2) {
    let a = 0
    let tek1 = 0
    let tek2 = 0
    while (a == 0) {
        var input1 = prompt("Son kiriting (Dasturni tugatish uchun songa va darajaga 0 kiriting): ")
        while (tek1 == 0) {
            if (isNaN(input1)) {
                input1 = prompt("Iltimos son kiriting :) : ")
            } else {
                tek1 += 1
            }
        }
        var input2 = prompt("Daraja kiriting : ")
        while (tek2 == 0) {
            if (isNaN(input2)) {
                input2 = prompt("Iltimos darajani sonda kiriting :) : ")
            } else {
                tek2 += 1
            }
        }

        if (!isNaN(input1) && !isNaN(input2) && input1 != 0 && input2 != 0) {
            let yigindi = 1
            for (let i = 1; i <= input2; i++) {
                yigindi*=input1
            }
            alert(yigindi)
        } else if (input1 == 0 && input2 == 0) {
            a += 1
        }
    }
}else if (menu == 3) {
    let a = 0
    let tek1 = 0
    while (a == 0) {
        var input1 = prompt("Son kiriting (Dasturni tugatish uchun 0 kiriting): ")
        while (tek1 == 0) {
            if (isNaN(input1)) {
                input1 = prompt("Iltimos son kiriting :) : ")
            } else {
                tek1 += 1
            }
        }
        

        if (!isNaN(input1)  && input1 != 0 ) {
            let yigindi = 1
            for (let i = 1; i <= input1; i++) {
                yigindi*=i
            }
            alert(yigindi)
        } else if (input1 == 0 ) {
            a += 1
        }
    }
}
alert("Dastur yakunlandi!")