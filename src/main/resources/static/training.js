document.addEventListener('DOMContentLoaded', () => {

  // sessionStorageからの前ページデータを取得
  const sessionId = sessionStorage.getItem('session_id');
  const body_parts = sessionStorage.getItem('body_parts');

  // データがなければindexに戻す
  if (!sessionId || !body_parts) {
    window.location.href = '/index.html';
    return;
  }

  // 戻るボタン
  const backBtn = document.getElementById('back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.location.href = '/index.html';
    });
  }

  // 部位別の種目リスト
  const exerciseMap = {
    '胸' : ['ベンチプレス', 'ダンベルプレス', 'ペックフライ', 'ベンチプレス[スミス]'],
    '足' : ['スクワット', 'レッグエクステンション', 'レッグプレス', 'デッドリフト'],
    '背中' : ['デッドリフト', '懸垂', 'ラットプルダウン', 'ベントオーバーロウ'],
    '腕' : ['バーベルカール', 'インクラインダンベルカール', 'スカルクラッシャー', 'トライセプスプレスダウン'],
    '肩' : ['ショルダ―プレス', 'サイドレイズ', 'リアデルトイド'],
  }

  // 最初の部位を取得
  const firstPart = body_parts ? body_parts.split(',')[0] : '胸';

  // ヘッダーとタイトルとバッジ更新
  document.getElementById('training-title').textContent = firstPart;
  document.getElementById('training-badge').textContent = firstPart + 'トレ'

  // 種目ドロップダウンに選択した部位の種目を追加
  const select = document.getElementById('exercise-select');
  const exercises = exerciseMap[firstPart] || [];
  
  exercises.forEach(ex => {
    const option = document.createElement('option');
    option.value = ex;
    option.textContent = ex;
    select.appendChild(option);
  });

  //重量の初期値
  let weight = 60;
  const weightNum = document.getElementById('weight-num');

  // マイナスボタン
  document.getElementById('weight-minus').addEventListener('click', () => {
    if (weight > 5) {
      weight -= 5;
      weightNum.textContent = weight;
    }
  });

  // プラスボタン 
  document.getElementById('weight-plus').addEventListener('click', () => {
    if (weight < 300) {
      weight += 5;
      weightNum.textContent = weight;
    }
  });

  // セット数を管理
  let setCount = 0;
  const setsList = document.getElementById('sets-list');

  //セット追加ボタン  
  document.getElementById('add-set-btn').addEventListener('click', () => {
    setCount++;
  

  // セット行を作成
  const row = document.createElement('div')
  row.className = 'set-row';
  row.dataset.setNumber = setCount;

  row.innerHTML = `
  <span class="set-num">${setCount}</span>
  <input class="set-field" type="number"
  placeholder="kg" min="0" max="300"
  value="${weight}">
    <input class="set-field" type="number"
    placeholder="reps" min="0" max="100">
      <button class="set-check" data-set="${setCount}"></button>
   `;

  // チェックボックスの処理
  const checkBtn = row.querySelector('.set-check');
  checkBtn.addEventListener('click', () => {
    row.classList.toggle('done');
  });

  setsList.appendChild(row);
  });

  // 保存ボタン
  document.getElementById('save-btn').addEventListener('click' , async () => {
  
  // セット行をすべて取得
  const rows = document.querySelectorAll('.set-row');
  
  if (rows.length === 0) {
    alert('セットを追加してください');
    return;
  }

  try {
    let setNumber = 0;

    // 各セット行のデータを送信
    for(const row of rows) {
      setNumber++;
      const inputs = row.querySelectorAll('.set-field');
      const kg = parseFloat(inputs[0].value) || 0;
      const reps = parseInt(inputs[1].value) || 0;

      if (kg === 0 || reps === 0)continue;

      await fetch('http://localhost:8080/api/sets', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          sessionId: parseInt(sessionId),
          exercise: document.getElementById('exercise-select').value,
          weight: kg,
          reps: reps,
          setNumber: setNumber
        })
      })
    }

    alert('保存しました');
    window.location.href = 'index.html';

  } catch (error) {
    alert('保存に失敗しました。もう一度お試しください。')
  }
  });
});