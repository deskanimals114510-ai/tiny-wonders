(function () {
  "use strict";

  var QUESTIONS = [
    {
      statement: "犬の嗅覚は、人間の数千万倍ともいわれる。",
      answer: true,
      explain: "犬の鼻には人間よりずっと多くの嗅覚受容体があり、探知犬として活躍できるのもこの能力のおかげです。",
      link: "zatsugaku/inu-hana.html",
      title: "犬はなぜ鼻がこんなに良いの?"
    },
    {
      statement: "猫が喉をゴロゴロ鳴らすのは、甘えているときだけである。",
      answer: false,
      explain: "実は痛みを感じているときにもゴロゴロ音を出すことがあり、単なる甘えのサインだけではありません。",
      link: "zatsugaku/neko-gorogoro.html",
      title: "猫はなぜゴロゴロ喉を鳴らすの?"
    },
    {
      statement: "犬に「もらいあくび」がうつるのは、飼い主との絆の深さが関係しているといわれる。",
      answer: true,
      explain: "研究では、見知らぬ人よりも飼い主のあくびの方がうつりやすいことがわかっており、絆や共感との関わりが指摘されています。",
      link: "zatsugaku/inu-akubi.html",
      title: "犬はなぜ人のあくびがうつるの?"
    },
    {
      statement: "猫のヒゲは、味を感じるためのセンサーである。",
      answer: false,
      explain: "猫のヒゲは味覚ではなく、狭い隙間の幅を体で通れるかどうか事前に感知するセンサーです。",
      link: "zatsugaku/neko-hige.html",
      title: "猫はなぜヒゲで隙間の広さがわかるの?"
    },
    {
      statement: "猫は生まれて1年で、人間でいう18歳相当まで成長する。",
      answer: true,
      explain: "猫の年齢換算は1年目だけ特別で、1歳でおよそ18歳相当。2歳でおよそ24歳、3歳からは1年ごとに約4歳ずつ加算されます。",
      link: "zatsugaku/neko-nenrei.html",
      title: "猫の年齢換算、1年目だけ「18歳」なのはなぜ?"
    },
    {
      statement: "犬は人間よりもゆっくり年をとる。",
      answer: false,
      explain: "実際は逆で、犬は人間よりずっと早いペースで年をとります。",
      link: "zatsugaku/inu-roka.html",
      title: "犬はなぜ人間より早く年をとるの?"
    },
    {
      statement: "コアラは1日18〜22時間ほど眠って過ごす。",
      answer: true,
      explain: "ユーカリの栄養価の低さや解毒コストの高さから、コアラは省エネのために長時間眠り続けます。",
      link: "zannen/koala-suimin.html",
      title: "コアラはなぜ1日20時間も眠り続けるの?"
    },
    {
      statement: "パンダの消化器官は、もともと肉食動物に近いつくりのままである。",
      answer: true,
      explain: "パンダは笹を主食にしていますが、消化器官は肉食動物に近いままで、笹の栄養を十分に消化しきれていません。",
      link: "zannen/panda-taberu.html",
      title: "パンダはなぜ1日14時間も食べ続けるの?"
    },
    {
      statement: "犬が排泄前にぐるぐる回るのは、地球の磁場を感知しているという説がある。",
      answer: true,
      explain: "犬が体の向きをそろえて排泄するという実測データがあり、地磁気を感知している可能性が研究で指摘されています。",
      link: "zannen/inu-guruguru.html",
      title: "犬はなぜうんちの前にぐるぐる回るの?"
    },
    {
      statement: "猫が高い場所から落ちるほど、必ず大怪我をしやすくなる。",
      answer: false,
      explain: "「高所落下症候群」と呼ばれる逆説的な現象があり、7階あたりを超えると、重症度が下がる傾向が報告されています。ただし、高い所が安全という意味ではありません。",
      link: "zannen/neko-rakka.html",
      title: "猫の「高所は平気」は実は危険信号?"
    },
    {
      statement: "犬が草を食べる理由は、科学的にはまだ完全には解明されていない。",
      answer: true,
      explain: "胃の不快感を解消するためなど諸説ありますが、はっきりとした結論は出ておらず、現在も議論が続いています。",
      link: "zannen/inu-kusa.html",
      title: "犬はなぜ草を食べるの?"
    },
    {
      statement: "猫がコタツを好むのは、猫の祖先が寒い地域の出身だからである。",
      answer: false,
      explain: "実際は逆で、猫の祖先は砂漠出身。寒さや体温調節が苦手なため、暖かいコタツを好みます。",
      link: "zatsugaku/neko-kotatsu.html",
      title: "猫はなぜ冬にコタツで丸くなるの?"
    },
    {
      statement: "犬は全身の皮膚から汗をかいて体温を下げている。",
      answer: false,
      explain: "犬の汗腺は肉球にしかなく、体温調節の主役は舌を出して行う「パンティング」です。",
      link: "zatsugaku/inu-panting.html",
      title: "犬はなぜ夏に舌を出してハアハアするの?"
    },
    {
      statement: "猫はしっぽの動きで、気持ちを表現している。",
      answer: true,
      explain: "猫は表情よりもしっぽの動きに感情が表れやすい動物で、動きのパターンからある程度気持ちを読み取れます。",
      link: "zatsugaku/neko-shippo.html",
      title: "猫のしっぽが教えてくれること"
    },
    {
      statement: "犬や猫の「標準体重」は、体重計の数値だけで判断される。",
      answer: false,
      explain: "実際は体重だけでなく、体型や触った感触で評価する「ボディコンディションスコア(BCS)」という指標も重視されます。",
      link: "zatsugaku/hyojun-taiju.html",
      title: "愛犬・愛猫の「標準体重」はどう決まる?"
    },
    {
      statement: "犬のシニア期が始まる年齢は、体格(大きさ)によって異なる。",
      answer: true,
      explain: "小型犬は10歳前後、大型犬は7歳前後など、体が大きい犬種ほどシニア期は早く訪れる傾向があります。",
      link: "zatsugaku/shinia-sign.html",
      title: "犬猫の「高齢期」のはじまりサイン"
    },
    {
      statement: "犬や猫が秋に毛がごっそり抜けるのは、春の換毛と同じ目的である。",
      answer: false,
      explain: "春は暑さに備えて毛を減らし、秋は冬の防寒のために保温性の高い毛へ生え替わる、逆の目的があります。",
      link: "zatsugaku/kanmouki.html",
      title: "犬や猫はなぜ秋にごっそり毛が抜けるの?"
    },
    {
      statement: "猫の発情期は、気温の変化がきっかけで始まる。",
      answer: false,
      explain: "実際は日照時間(日の長さ)がきっかけで、メラトニンの分泌量が変化することで発情が始まります。",
      link: "zatsugaku/neko-hatsujou.html",
      title: "猫はなぜ日照時間で恋の季節を知るの?"
    },
    {
      statement: "犬や猫の花粉症は、人間と同じく鼻水やくしゃみとして症状が出る。",
      answer: false,
      explain: "犬や猫の花粉症は主に「皮膚」に症状が出ます。体をかゆがる、皮膚が赤くなるといったサインが中心です。",
      link: "zatsugaku/kafun.html",
      title: "犬や猫の花粉症は、なぜ鼻ではなく肌に出るの?"
    },
    {
      statement: "冬眠中の動物は、気温が暖かくなっただけで目を覚ます。",
      answer: false,
      explain: "気温だけでなく日照時間や約1年周期の体内時計(概年リズム)も重なって働き、目覚めのタイミングを決めています。",
      link: "zatsugaku/toumin.html",
      title: "冬眠する動物はなぜ春に目を覚ますの?"
    },
    {
      statement: "犬や猫が秋に食欲が増すのは、ホルモンの影響である。",
      answer: false,
      explain: "実際はホルモンではなく、気温の低下に合わせて体が熱をつくろうとする代謝的な仕組みが関わっていると考えられています。",
      link: "zatsugaku/aki-shokuyoku.html",
      title: "犬や猫はなぜ秋になると食欲が増すの?"
    },
    {
      statement: "エゾシカの発情期は、猫と同じく日が長くなる春に始まる。",
      answer: false,
      explain: "エゾシカは猫とは正反対で、日が短くなる秋(9〜11月ごろ)に発情期を迎える「短日繁殖動物」です。",
      link: "zatsugaku/shika.html",
      title: "エゾシカはなぜ秋に恋の季節を迎えるの?"
    },
    {
      statement: "猫は、体がはっきり入りきらない小さな箱にも入ろうとする。",
      answer: true,
      explain: "「もし入れるなら、座る」と言われるほど箱への執着が強く、テープで四角を作っただけでも反応することがあります。",
      link: "zannen/neko-hako.html",
      title: "猫はなぜ明らかに小さすぎる箱に入りたがるの?"
    },
    {
      statement: "フクロウの首がよく回るのは、目玉も一緒に動くからである。",
      answer: false,
      explain: "実際はフクロウの目は筒状で完全に固定されて動かせず、その分を14個ある頸椎(人間は7個)と特殊な血管システムで補っています。",
      link: "zannen/fukurou.html",
      title: "フクロウはなぜ首が270度も回るの?"
    },
    {
      statement: "ラッコは、他の海獣と同じように皮下脂肪で体を保温している。",
      answer: false,
      explain: "ラッコは海獣の中で唯一皮下脂肪をほとんど持たず、毛皮の中の空気層と、体重のおよそ4分の1にもなる大量の食事で体温を保っています。",
      link: "zannen/rakko.html",
      title: "ラッコはなぜ大量に食べ続けなければならないの?"
    },
    {
      statement: "ナマケモノが週1回しか排泄しない理由は、科学的に解明されている。",
      answer: false,
      explain: "「蛾や藻類との共生関係」という説が有力視されたこともありますが、2021年の研究で反論も出ており、理由はまだ決着していません。",
      link: "zannen/namakemono.html",
      title: "ナマケモノはなぜ命がけで週に1回しかトイレに行かないの?"
    },
    {
      statement: "野生のキリンは、動物園のキリンよりも長く横になって眠る。",
      answer: false,
      explain: "実際は逆で、野生のキリンが横になって眠る時間は一晩でわずか8.6分ほど。動物園のキリンの睡眠は、1日合計で約4.6時間です。",
      link: "zannen/kirin.html",
      title: "キリンはなぜ横になってほとんど眠らないの?"
    },
    {
      statement: "タコが泳ぐとき、3つある心臓はすべてより活発に動く。",
      answer: false,
      explain: "実際は逆で、全身に血を送る1つの心臓は泳ぐと止まってしまいます。これがタコが泳ぐより歩くことを好む理由の一つと考えられています。",
      link: "zannen/tako.html",
      title: "タコはなぜ泳ぐと心臓が1つ止まってしまうの?"
    },
    {
      statement: "犬の登録頭数を人口あたりで比べると、東京都が全国で最も多い。",
      answer: false,
      explain: "実際は逆で、東京都は人口1000人あたりの犬登録頭数が全国45位。1位は香川県で、四国・東海勢が上位を占めています。",
      link: "zatsugaku/inu-mitsudo.html",
      title: "都道府県別・犬の登録頭数ランキング! 人口あたりで一番多いのはどこ?"
    },
    {
      statement: "シマウマの縞模様が濃く発達している地域ほど、吸血バエ・アブが多い傾向がある。",
      answer: true,
      explain: "UC Davisの研究チームが5つの仮説を地理的分布データで比較した結果、縞の濃さと吸血バエの生息密度に強い相関が見つかりました。",
      link: "zatsugaku/shimauma.html",
      title: "シマウマの縞模様はなぜ? 有力なのは吸血バエ対策説"
    },
    {
      statement: "犬は、好ましい相手を見るとしっぽを左寄りに大きく振る。",
      answer: false,
      explain: "実際は逆で、好ましい相手には右寄り、警戒する相手には左寄りに振ります。脳の左右差が関係していると考えられています。",
      link: "zatsugaku/inu-shippo.html",
      title: "犬のしっぽ、右に振るか左に振るかで気持ちがわかる?"
    },
    {
      statement: "うさぎが食べる「盲腸便」には、1日の必要量の100倍ものビタミンB12が含まれている。",
      answer: true,
      explain: "盲腸便は腸内細菌が作る栄養たっぷりの糞で、粗タンパク質約28〜30%に加え、ビタミンB12も必要量の100倍が合成されています。",
      link: "zatsugaku/usagi-fun.html",
      title: "うさぎはなぜ自分のフンを食べるの? 実は「二度目の食事」だった"
    },
    {
      statement: "カバは水中生活に適応した体を持ちながら、実は泳ぐことも浮くこともできない。",
      answer: true,
      explain: "体の密度が高すぎて浮力を得られず、川底を蹴ったり歩いたりして水中を移動しています。",
      link: "zannen/kaba.html",
      title: "カバはなぜ泳げないの?水の達人なのに浮けない体"
    },
    {
      statement: "猫が甘いものに興味を示さないのは、しつけの影響である。",
      answer: false,
      explain: "実際は遺伝子レベルの理由で、甘味受容体をつくる遺伝子(Tas1r2)が壊れており、そもそも甘さを感じられません。",
      link: "zannen/neko-amami.html",
      title: "猫は甘さを感じられない?ケーキを前にしても無反応な理由"
    },
    {
      statement: "ハムスターの頬袋は、炎症や加齢などをきっかけに反転してしまうことがある。",
      answer: true,
      explain: "「頬袋脱」と呼ばれる症状で、頬袋が裏返って口から飛び出したまま戻らなくなることが実際に報告されています。",
      link: "zannen/hamster-hoobukuro.html",
      title: "ハムスターの頬袋、実は反転して口から飛び出すことも"
    },
    {
      statement: "インコなど鳥は具合が悪いと、見た目にもすぐ分かりやすい。",
      answer: false,
      explain: "野生では弱った個体が天敵に狙われやすいためか、鳥は具合が悪くても元気なふりをする習性があるとされ、飼い主が気づいた時にはすでに進行していることも多いとされています。",
      link: "zannen/inko-gaman.html",
      title: "インコは具合が悪くても我慢してしまう、鳥のざんねんな習性"
    },
    {
      statement: "JKCの統計によると、ダックスフンドは1999年から2025年まで一貫して登録頭数1位を守り続けている。",
      answer: false,
      explain: "実際は2003年に171,144頭でピークを迎えたあと減少が続き、2025年は3位。26年間で最も劇的な浮き沈みを見せた犬種です。",
      link: "zatsugaku/inu-ninki.html",
      title: "犬種の人気は26年でどう変わった? JKC登録データで見る栄枯盛衰"
    },
    {
      statement: "環境省の統計によると、保護された犬猫が飼い主のもとに戻るか譲渡される割合は、2004年度も2024年度も大きくは変わっていない。",
      answer: false,
      explain: "実際は2004年度の7.0%から2024年度は82.5%まで劇的に改善しています。20年で全国の状況は大きく変わりました。",
      link: "zatsugaku/hogo-jotoritsu.html",
      title: "保護犬猫の譲渡率、20年でどう変わった?"
    }
  ];

  var QUIZ_LENGTH = 8;

  function hashString(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) {
      h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function todaySeed() {
    var d = new Date();
    var key = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    return hashString(key);
  }

  function pickTodayQuestions() {
    var rng = mulberry32(todaySeed());
    var pool = QUESTIONS.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    return pool.slice(0, Math.min(QUIZ_LENGTH, pool.length));
  }

  var STATS_KEY = "tinywonders-quiz-stats";

  function dateKey(d) {
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }

  function loadStats() {
    try {
      var raw = window.localStorage.getItem(STATS_KEY);
      return raw ? JSON.parse(raw) : { lastDate: null, streak: 0, bestScore: 0, totalPlays: 0 };
    } catch (e) {
      return { lastDate: null, streak: 0, bestScore: 0, totalPlays: 0 };
    }
  }

  function saveStats(stats) {
    try {
      window.localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch (e) {
      // localStorageが使えない環境(プライベートブラウジング等)では記録をスキップ
    }
  }

  function recordResult(score, total) {
    var stats = loadStats();
    var today = new Date();
    var todayKey = dateKey(today);
    var yesterdayKey = dateKey(new Date(today.getTime() - 24 * 60 * 60 * 1000));

    if (stats.lastDate === todayKey) {
      // 同日中の再挑戦: streakは維持、ベストスコアのみ更新対象
    } else if (stats.lastDate === yesterdayKey) {
      stats.streak = (stats.streak || 0) + 1;
    } else {
      stats.streak = 1;
    }
    stats.lastDate = todayKey;
    stats.bestScore = Math.max(stats.bestScore || 0, score);
    stats.totalPlays = (stats.totalPlays || 0) + 1;
    saveStats(stats);
    return stats;
  }

  function buildShareRow(text, url) {
    var tweetUrl = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url);
    var lineUrl = "https://social-plugins.line.me/lineit/share?url=" + encodeURIComponent(url);
    return '<div class="share-row">' +
      '<a class="link-btn-secondary" href="' + tweetUrl + '" target="_blank" rel="noopener">Xでシェア</a>' +
      '<a class="link-btn-secondary" href="' + lineUrl + '" target="_blank" rel="noopener">LINEでシェア</a>' +
      '</div>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    var questions = pickTodayQuestions();
    var index = 0;
    var score = 0;
    var answered = false;

    var progressEl = document.getElementById("quiz-progress");
    var questionEl = document.getElementById("quiz-question");
    var choicesEl = document.getElementById("quiz-choices");
    var feedbackEl = document.getElementById("quiz-feedback");
    var feedbackHeadlineEl = document.getElementById("quiz-feedback-headline");
    var feedbackExplainEl = document.getElementById("quiz-feedback-explain");
    var feedbackLinkEl = document.getElementById("quiz-feedback-link");
    var nextBtn = document.getElementById("quiz-next");
    var quizCard = document.querySelector(".quiz-card");
    var resultBox = document.getElementById("quiz-result");
    var scoreHeadlineEl = document.getElementById("quiz-score-headline");
    var streakNoteEl = document.getElementById("quiz-streak-note");
    var retryBtn = document.getElementById("quiz-retry");
    var shareContainer = document.getElementById("quiz-share");

    if (!questionEl) return;

    function renderQuestion() {
      answered = false;
      feedbackEl.hidden = true;
      choicesEl.hidden = false;
      var q = questions[index];
      progressEl.textContent = "問題 " + (index + 1) + " / " + questions.length;
      questionEl.textContent = q.statement;
    }

    function handleAnswer(userAnswer) {
      if (answered) return;
      answered = true;
      var q = questions[index];
      var correct = userAnswer === q.answer;
      if (correct) score++;
      feedbackHeadlineEl.textContent = correct ? "○ 正解!" : "× 不正解";
      feedbackHeadlineEl.className = "quiz-feedback-headline " + (correct ? "is-correct" : "is-wrong");
      feedbackExplainEl.textContent = q.explain;
      feedbackLinkEl.href = q.link;
      feedbackLinkEl.textContent = "「" + q.title + "」を読む →";
      choicesEl.hidden = true;
      feedbackEl.hidden = false;
      // 押したボタンが消えるので、選択位置を正誤の見出しへ移す(読み上げでも伝わる)
      feedbackHeadlineEl.focus();
    }

    function finishQuiz() {
      quizCard.hidden = true;
      var prevBest = loadStats().bestScore || 0;
      var stats = recordResult(score, questions.length);
      var isBest = score > prevBest;
      var text = "動物雑学○×クイズで" + questions.length + "問中" + score + "問正解でした!" +
        (stats.streak > 1 ? "(連続" + stats.streak + "日挑戦中)" : "") + " | Tiny Wonders";
      var url = "https://deskanimals114510-ai.github.io/tiny-wonders/zatsugaku-quiz.html";
      scoreHeadlineEl.innerHTML = questions.length + "問中<strong>" + score + "問</strong>正解でした!";
      if (streakNoteEl) {
        var streakParts = [];
        if (stats.streak > 1) streakParts.push("🔥 連続" + stats.streak + "日挑戦中");
        streakParts.push("自己ベスト " + stats.bestScore + "/" + questions.length + (isBest ? "(更新!)" : ""));
        streakNoteEl.textContent = streakParts.join(" ・ ");
      }
      shareContainer.innerHTML = buildShareRow(text, url);
      resultBox.hidden = false;
      scoreHeadlineEl.focus({ preventScroll: true });
      resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      if (window.TWTrack) window.TWTrack("tool_complete", { tool_name: "zatsugaku_quiz", score: score, total: questions.length });
    }

    choicesEl.addEventListener("click", function (e) {
      var btn = e.target.closest(".quiz-choice");
      if (!btn) return;
      handleAnswer(btn.getAttribute("data-answer") === "true");
    });

    nextBtn.addEventListener("click", function () {
      index++;
      if (index >= questions.length) {
        finishQuiz();
      } else {
        renderQuestion();
        questionEl.focus();
      }
    });

    retryBtn.addEventListener("click", function () {
      index = 0;
      score = 0;
      quizCard.hidden = false;
      resultBox.hidden = true;
      renderQuestion();
      questionEl.focus();
    });

    renderQuestion();
  });
})();
