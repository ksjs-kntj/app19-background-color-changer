// 1. ボタン要素を取得する
const btnEl = document.getElementById('btn'); // 背景チェンジボタン

// 2. 色の候補を用意する
let colorsValue = ['red', 'blue', 'green'];

// 3. ボタンが押されたときの処理を追加
btnEl.addEventListener ('click', () => {
  // ランダムなインデックスを作る
  let randomIndexValue = Math.floor(Math.random() * colorsValue.length);

  // そのインデックスで配列から色を取り出す
  // colorsValue の中から randomIndexValue 番目を取り出す
  document.body.style.backgroundColor = colorsValue[randomIndexValue];
});


/*
[DOM要素]…ずっと使う
btnEl => 背景チェンジボタン

[処理の途中でだけ使う定数]
colorsValue => 色の候補(配列)
randomIndexValue => 生成したランダムなインデックス番号(その後、配列から色を取り出す)
*/
