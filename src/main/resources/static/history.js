document.addEventListener('DOMContentLoaded', () => {

  // 戻るボタン
  const backBtn = document.getElementById('back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.location.href = '/index.html';
    });
  }

  // TOPへ戻るボタン
  const homeBtn = document.getElementById('home-btn');
  if (homeBtn) {
    homeBtn.addEventListener('click', () => {
      window.location.href = '/index.html';
    });
  }

// グラフのインスタンスを管理する変数
let chart = null;

// 種目選択が終わったらデータを取得
document.getElementById('exercise-select').addEventListener('change', async (e) => {
const exercise = e.target.value;

// 種目が選択されていない場合は何もしない
if (!exercise) return;

// データを取得してグラフ更新
await loadHistory(exercise);
});


// 履歴データを取得してグラフと比較を更新する関数
async function loadHistory(exercise) {

  try {
    // APIからデータ取得
    const response = await fetch (
      `http://localhost:8080/api/history?exercise=${encodeURIComponent(exercise)}`
    );
    const data  = await response.json();

    // データが2件未満なら比較できない
    if (data.length === 0) {
      alert ('記録がまだありません');
      return;
    }

    // グラフを描画
    drawChart(data);

    // 前回・今回の比較を表示
    if (data.length >= 2) {
      const last = data[data.length - 2]; //前回
      const current = data[data.length - 1]; //今回
      showComparison(last, current);
    }

 } catch (error) {
  alert ('データの取得に失敗しました');
 }
}

//  グラフを描画する関数
function drawChart(data) {


// グラフのラ(日付)と数値(最大重量)を取り出す
const labels = data.map(d => d.date);
const weights = data.map(d => d.max_weight);

// 既存のグラフがあれば破棄する
if (chart) chart.destroy();

// グラフを描画
const ctx = document.getElementById('weight-chart').getContext('2d');
chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: labels,
    datasets: [{
      label: '最大重量（kg）',
      data:weights,
      borderColor: '#e85d26',
      backgroundColor: 'rgba(232, 93, 38, 0.1)',
      borderWidth: 2,
      pointBackgroundColor: '#e85d26',
      pointRadius: 5,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false}
    },
    scales: {
      x: {
        ticks: { color: '#555' },
        grid: { color : '#1a1a1a' }
      },
      y: {
        ticks: { color: '#555' },
        grid: { color: '#1a1a1a'},
      }
    }
  }
});
}

// 前回・今回を比較してメッセージを表示する関数
function showComparison(last, current) {

// 前回・今回の最大重量を画面に表示
document.getElementById('last-weight').textContent
= last.max_weight + ' kg';

document.getElementById('current-weight').textContent
= current.max_weight + ' kg';

// 前回比を計算【今回　÷　前回　×　100】
const ratio = (current.max_weight / last.max_weight) * 100;
document.getElementById('compare-ratio').textContent
= ratio.toFixed(1) + '%';

// パフォーマンス判定
const badge = document.getElementById('performance-badge');
badge.style.display = 'block';
badge.className = 'performance-badge';

if (ratio >= 105) {
  badge.classList.add('great');
  badge.textContent = '🔥 PR達成！前回を越えた！';
} else if (ratio < 95) {
  badge.classList.add('low');
  badge.textContent = '💪 次回また頑張ろう！'
} else {
  badge.classList.add('good');
  badge.textContent ='✅ 安定したレーニング！'
}
}
});
