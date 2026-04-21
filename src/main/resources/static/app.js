// ページが読み込まれたら実行
document.addEventListener('DOMContentLoaded', () => {

  // 今日の日付を取得して表示
  const date = new Date();
  const options = {month: 'short', day: 'numeric'};
  const dateStr = date.toLocaleDateString('en-US', options).toUpperCase();
  document.getElementById('today-date').textContent = dateStr;


  // 選択中の部位を管理する配列
  const selectedParts = [];

  // すべての部位ボタンを取得
  const partBtns = document.querySelectorAll('.part-btn');
  const startBtn = document.getElementById('start-btn');
  const selectedCount = document.getElementById('selected-count');

  // 各ボタンタップイベントを設定
  partBtns.forEach(btn => {
    btn.addEventListener('click', () => {

      // クリックされたボタンの部位名を取得
      const part = btn.dataset.part;

      if (btn.classList.contains('active')) {
        // すでに取得中 => 解除
        btn.classList.remove('active');
        const index = selectedParts.indexOf(part);
        selectedParts.splice(index, 1);
      } else {
        // 未選択
        btn.classList.add('active');
        selectedParts.push(part);
      }

      // バッジとボタン更新
      updateUI();
    });
  });

  function updateUI() {
    if (selectedParts.length === 0) {
      // 何も選択されていない
      selectedCount.textContent = '部位を選択してください';
      startBtn.disabled = true;
    } else {
      // 選択中の部位表示
      selectedCount.textContent = selectedParts.join(' · ') + ' を選択中';
      startBtn.disabled = false;
    }
  }

  // スタートボタンのタップ処理
  startBtn.addEventListener('click', async () => {

    // ボタンを連打防止のため一時的に無効化
    startBtn.disabled = true;
    startBtn.textContent = 'LOADING...';

    try {
      // セッションをAPIに送信
      const response = await fetch('http://localhost:8080/api/sessions', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          date: new Date().toISOString().slice(0, 10),
          bodyParts: selectedParts.join(',')
        })
      });

      const data = await response.json();

      if (data.id) {
        // idが返ってきたら成功
        sessionStorage.setItem('session_id', data.id);
        sessionStorage.setItem('body_parts', selectedParts.join(','));
        window.location.href = 'training.html';
      }
        } catch (error) {
      alert('通信エラーが発生しました。もう一度お試しください。');
      startBtn.disabled = false;
      startBtn.textContent = 'START TRAINING';
    }
  });

  // 履歴ページ
  document.getElementById('history-btn').addEventListener('click', () => {
    window.location.href = 'history.html';
  });
});