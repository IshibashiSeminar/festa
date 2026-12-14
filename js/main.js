
// ===================================
// 学生作品データ
// ===================================

const works = [
  {
    name: "シューティングゲーム",
    student: "小山さん（初期バージョン）",
    category: "ゲーム",
    description: "AIが出力した初期のバージョンです。",
    icon: "🚀",
    url: "./works/std_001/game_01/"
  },
  {
    name: "シューティングゲーム",
    student: "小山さん（完成バージョン）",
    category: "ゲーム",
    description: "色々と改良した完成バージョンです。",
    icon: "🚀",
    url: "./works/std_001/game_02/"
  },
  {
    name: "4択クイズ（初期バージョン）",
    student: "井上さん",
    category: "クイズ",
    description: "AIが出力した初期のバージョンです。。",
    icon: "💡",
    url: "./works/std_003/game_01/"
  },
  {
    name: "4択クイズ（完成バージョン）",
    student: "井上さん",
    category: "クイズ",
    description: "初期バージョンをもとに開発した完成バージョンです。",
    icon: "💡",
    url: "./works/std_003/game_02/"
  },
    {
    name: "シューティングゲーム",
    student: "掛水さん（完成バージョン）",
    category: "ゲーム",
    description: "初めて自分で作ったゲームです。",
    icon: "🚀",
    url: "./works/std_002/"
  },

  {
    name: "ブラックジャック",
    student: "黒川さん",
    category: "ツール",
    description: "ブラックジャックを遊べます。",
    icon: "🃏",
    url: "./works/std_004/game_01/"
  }
];

// ===================================
// 作品一覧の表示
// ===================================

const worksList = document.getElementById("works-list");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");

function displayWorks() {
  const keyword = searchInput.value.toLowerCase();
  const category = categorySelect.value;

  const filtered = works.filter(work => {
    const matchesKeyword =
      (work.name + work.student + work.description)
        .toLowerCase()
        .includes(keyword);

    const matchesCategory =
      category === "all" || work.category === category;

    return matchesKeyword && matchesCategory;
  });

  document.getElementById("work-count").textContent =
    `${filtered.length}作品`;

  worksList.innerHTML = "";

  document.getElementById("empty-message").hidden =
    filtered.length !== 0;

  filtered.forEach(work => {
    const card = document.createElement("article");
    card.className = "work-card";

    card.innerHTML = `
      <div class="work-art">${work.icon}</div>
      <div class="work-info">
        <span class="category-label">${work.category}</span>
        <h3>${work.name}</h3>
        <div class="student-name">${work.student}</div>
        <p class="description">${work.description}</p>

        <!-- 旧コード：同じタブで開く
        <a class="work-link" href="${work.url}">
          作品を見る →
        </a>
        -->       

        <a class="work-link" href="${work.url}" target="_blank" rel="noopener noreferrer">
        
          作品を見る →
        </a>
      </div>
    `;

    worksList.appendChild(card);
  });
}

// 検索・カテゴリ変更時に再表示
searchInput.addEventListener("input", displayWorks);
categorySelect.addEventListener("change", displayWorks);

// 初回表示
displayWorks();
