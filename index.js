// // // const boxes = document.querySelectorAll(".box");
// // // const obsever = new IntersectionObserver( entries => {
// // //     entries.forEach((entry) => {
// // //         entry.target.classList.toggle("active",entry.isIntersecting);
// // //         if(entry.isIntersecting) {
// // //             obsever.unobserve(entry.target)
// // //         }
// // //     })
// // // })

// // // boxes.forEach((box) => {
// // //     obsever.observe(box);
// // // })

// // const boxes = document.querySelectorAll('.box');

// // const observer = new IntersectionObserver(entries => {
// //     entries.forEach((entry) => {
// //         // 1. 画面内に入ったら "active" クラスをつける
// //         entry.target.classList.toggle("active", entry.isIntersecting);

// //         // 2. もし画面内（isIntersectingがtrue）なら、監視を解除する
// //         if (entry.isIntersecting) {
// //             observer.unobserve(entry.target);
// //         }
// //     });
// // });

// // boxes.forEach((box) => {
// //     observer.observe(box);
// // });

// // function countProm (count) {
// //     return new Promise((resolve, reject) => {
// //         setTimeout(() => {
// //             count++;
// //             console.log(`現在のカウントは${count}です！${new Date()}`);
// //             if (count === 3) {
// //                 reject(count);
// //             } else {
// //                 resolve(count);
// //             }
// //         }, 1000)
// //     })
// // }

// // countProm(0)
// //     .then(count => { return countProm(count) })
// //     .then(count => { return countProm(count) })
// //     .then(count => { return countProm(count) })
// //     .then(count => { return countProm(count) })
// //     .then(count => { return countProm(count) })
// //     .catch(aaa => {
// //         setTimeout(() => {
// //             console.log(`現在は${aaa}なのでエラーでちゅ`);
// //         },1000)
// //     })
// //     .finally(bbb => {
// //         setTimeout(() => {
// //             console.log("おわたにえん")
// //         },1000)
// //     })



// const ipTxt = document.querySelector("#todo");
// const form = document.querySelector(".formWrap");
// const btn = document.querySelector(".addBtn");

// btn.addEventListener('click', (e) => {
//     e.preventDefault();
//     if (ipTxt.value.trim() === "") return;

//     // 1. li を作る
//     const newLi = document.createElement("li");
//     newLi.className = "litxt"; // クラス名をつける
//     newLi.textContent = ipTxt.value;
//     // JavaScriptで直接スタイルを指定する場合
//     newLi.style.cursor = "pointer";
//     // 2. 【ここが重要！】作ったばかりの li にクリックイベントをつける
//     newLi.addEventListener("click", (e) => {
//         console.log("クリックされました:", e.target.textContent);
        
//         // 例えば、クリックしたらそのタスクを消すなら：
//         newLi.remove();
//     });

//     // 3. 画面に追加する（前回の <ul> 作成処理の後に）
//     let list = form.querySelector('ul');
//     if (!list) {
//         list = document.createElement('ul');
//         form.appendChild(list);
//     }
//     list.appendChild(newLi);

//     ipTxt.value = "";
// });

const formWrap = document.querySelector(".formWrap");
const todo = document.querySelector("#todo");
const addBtn = document.querySelector(".addBtn");   
addBtn.addEventListener('click',(e) => {
    e.preventDefault();
    if(todo.value === "") return;
    const ulWrap = document.querySelector('#ulWrap');
    if(!ulWrap) {
        const ulWrap = document.createElement("ul");
        ulWrap.id = "ulWrap";
        formWrap.appendChild(ulWrap);
    }

    const liTxt = document.createElement("li");
    liTxt.addEventListener('click', (e) => {
        liTxt.remove();
    })
    liTxt.style.cursor = "pointer"
    liTxt.style.width = "fit-content"
    liTxt.textContent = todo.value;
    ulWrap.appendChild(liTxt);

    todo.value = "";
})



// const color = document.querySelector(".color");
// color.addEventListener('input', => {
//     // const bgColor = color.value;
//     document.body.style.backgroundColor = color.value;

// })

const colorInput = document.querySelector("#color");
const colorTxt = document.querySelector(".colorTxt");

// ボタンをクリックした時に色を変える

// もし「色を選んでいる最中にリアルタイム」で変えたいなら
colorInput.addEventListener('input', () => {
    document.body.style.backgroundColor = colorInput.value;
    if(colorInput.value) {
        colorTxt.textContent = `現在のカラーは${colorInput.value}です`
        colorTxt.style.color = colorInput.value;
    }
});