// Reference facts checked against the official source on 2026-11-10 (UTC).
export const scrumReference = {
  edition: '2020年11月版',
  checkedAt: '2026-11-10',
  authors: 'Ken Schwaber / Jeff Sutherland',
  officialUrl: 'https://scrumguides.org/scrum-guide.html',
  japaneseUrl: 'https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Japanese.pdf',
  revisionsUrl: 'https://scrumguides.org/revisions.html',
}

export const terms = [
  { id: 1, term: 'スプリント（Sprint）', definition: '1か月以内の固定期間。計画・日々の作業・レビュー・振り返りをその中で行う。', color: 'purple', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
  { id: 2, term: 'プロダクトバックログ', definition: 'プロダクトに必要な機能・改善・バグ修正をすべてリスト化したもの。POが優先順位をつけて管理する。', color: 'blue', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
  { id: 3, term: 'スプリントバックログ', definition: 'スプリントゴール、選んだバックログ項目、実現するための計画。開発者が学びに応じて更新する。', color: 'teal', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
  { id: 4, term: 'デイリースクラム（Daily Scrum）', definition: '開発者が毎営業日15分でゴールへの進み具合を確認し、次の作業を調整する。朝・立席・三つの質問は必須ではない。', color: 'green', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
  { id: 5, term: 'スプリントレビュー', definition: 'スクラムチームと関係者が成果と環境の変化を確認し、次の対応を考える場。デモだけに限定しない。', color: 'yellow', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
  { id: 6, term: 'スプリントレトロスペクティブ', definition: 'スプリントの進め方を振り返り、次スプリントの改善点を決める内部ミーティング。', color: 'orange', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
  { id: 7, optionalPractice: true, term: 'ベロシティ（Velocity）', definition: '1スプリントでチームが完了できる作業量の指標。ストーリーポイントで測定する。', color: 'red', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
  { id: 8, optionalPractice: true, term: 'ユーザーストーリー', definition: '「〇〇として、△△したい。なぜなら□□だから」の形式でユーザー視点の要求を記述したもの。', color: 'pink', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
  { id: 9, optionalPractice: true, term: 'ストーリーポイント', definition: 'タスクの複雑さ・不確実性・工数を相対的に見積もる単位。時間ではなく相対値を使う。', color: 'purple', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
  { id: 10, term: 'Definition of Done（DoD）', definition: '「完了」と見なすための合意基準。コードレビュー・テスト通過・デプロイ完了など具体的に定義する。', color: 'blue', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
  { id: 11, term: 'インクリメント', definition: '完成の定義を満たし、利用できる成果の増分。スプリント中にも届けられ、レビューはリリースの承認ゲートではない。', color: 'teal', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
  { id: 12, optionalPractice: true, term: 'スクラムボード', definition: 'Todo・In Progress・Doneなどのカラムでタスク状況を可視化するボード。JiraやNotionで管理。', color: 'green', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
  { id: 13, optionalPractice: true, term: 'バーンダウンチャート', definition: 'スプリント内の残作業量を日々グラフ化したもの。進捗の遅れを早期に発見するために使う。', color: 'yellow', accentClass: 'bg-gradient-to-r from-brand-400 to-brand-600' },
]

export const roles = [
  {
    id: 'po',
    title: 'プロダクトオーナー（PO）',
    icon: '🎯',
    responsibilities: ['プロダクトバックログの作成・優先順位付け', 'ビジネス価値の最大化に責任を持つ', 'ステークホルダーとの調整・合意形成', 'スプリントレビューでのフィードバック収集', 'ROIを考慮した意思決定'],
    mindset: '「何を作るか」を決める人',
    color: 'from-purple-600 to-blue-600',
  },
  {
    id: 'sm',
    title: 'スクラムマスター（SM）',
    icon: '🛡️',
    responsibilities: ['スクラムプロセスの正しい実践を支援', 'チームの障害・ブロッカーを除去', '各種セレモニーのファシリテーション', 'チームの自己管理を支援', '組織へのスクラム文化の定着支援'],
    mindset: '「どう進めるか」を守る人',
    color: 'from-green-600 to-teal-600',
  },
  {
    id: 'dev',
    title: '開発者（Developers）',
    icon: '⚙️',
    responsibilities: ['スプリントバックログの実行', '自分たちで作業の分担・進め方を決める', 'チーム全体で価値の提供に必要なスキルを備える', 'デイリースクラムでの透明な進捗共有', 'Definition of Doneを満たす品質の担保'],
    mindset: '「作る」責任を持つ人たち',
    color: 'from-orange-600 to-red-600',
  },
]

export const sprintProcess = [
  { step: 1, name: 'スプリント計画', duration: '1か月スプリントでは最大8時間。短いスプリントでは通常より短くする', description: 'バックログから今スプリントでやるタスクを選定し、スプリントゴールを設定する。', participants: ['PO', 'SM', '開発者'] },
  { step: 2, name: 'デイリースクラム', duration: '毎営業日15分', description: '開発者がゴールへの進捗を確認して次の作業を調整する。POやSMもバックログの作業を行う場合は開発者として参加する。', participants: ['開発者'] },
  { step: 3, name: '開発・実装', duration: 'スプリント期間中', description: 'チームが自律的にタスクを実行。ボードを随時更新し、透明性を保つ。', participants: ['開発者'] },
  { step: 4, name: 'スプリントレビュー', duration: '1か月スプリントでは最大4時間。短いスプリントでは通常より短くする', description: '完成した成果物をデモ。ステークホルダーからフィードバックをもらい、バックログを更新。', participants: ['全員 + ステークホルダー'] },
  { step: 5, name: 'レトロスペクティブ', duration: '1か月スプリントでは最大3時間。短いスプリントでは通常より短くする', description: 'チーム内部でKPT（Keep/Problem/Try）などを使い、プロセス改善点を議論して次に活かす。', participants: ['PO', 'SM', '開発者'] },
]

export const practicalTips = [
  { category: 'ツール', icon: '🛠️', items: [{ name: 'Jira', desc: 'バックログ・スプリント管理の定番ツール。自動バーンダウンチャート生成可' }, { name: 'Notion', desc: '軽量チームにおすすめ。テンプレートでスクラムボードを素早く構築' }, { name: 'GitHub Projects', desc: 'エンジニア中心チームに最適。PRと連動したカンバン管理' }, { name: 'Miro', desc: 'レトロスペクティブやプランニングポーカーをオンラインで実施' }] },
  { category: '見積もり手法', icon: '🃏', items: [{ name: 'プランニングポーカー', desc: '全員が同時にカードを出すことで、バイアスなく見積もる手法' }, { name: 'Tシャツサイジング', desc: 'XS/S/M/L/XLで相対的な大きさを決める簡易見積もり' }, { name: 'フィボナッチ数列', desc: '1,2,3,5,8,13…を使ったストーリーポイント標準スケール' }] },
  { category: 'チーム運営', icon: '👥', items: [{ name: 'チームアグリーメント', desc: '作業時間・コミュニケーションルール・定義などをチームで合意し文書化' }, { name: 'ワーキングアグリーメント', desc: 'スクラムイベントの時間・場所・期待値をスプリント開始前に確認' }, { name: 'ふりかえりの型', desc: 'KPT・YWT・Fun/Done/Learnなど複数の型をローテーションして飽きを防ぐ' }] },
]

export const cautions = [
  { type: 'antipattern', title: 'スクラムの形だけやる', description: 'セレモニーはやるが、バックログが整理されていない・チームに自律性がない状態。', solution: 'SMがプロセスの目的を繰り返し説明し、各イベントの意義を体感させる。' },
  { type: 'antipattern', title: 'スプリントゴールを危険にさらす変更', description: 'スプリントゴールが守られず、チームの集中が分散する。', solution: '一律に変更を禁止せず、学びに応じてPOと開発者が範囲を調整する。ゴールと品質は守る。' },
  { type: 'antipattern', title: 'デイリーが進捗報告会になる', description: 'SMやPOへの報告の場になり、チームの協力・障害除去の機能が失われる。', solution: '「チームのための15分」という認識を徹底。報告ではなく同期と障害共有の場にする。' },
  { type: 'antipattern', title: 'ベロシティを目標にする', description: 'ポイントを稼ぐためにタスクを細分化・水増しする本末転倒な状態になる。', solution: 'ベロシティは計画精度向上のための参考値。ビジネス価値の提供を最優先指標にする。' },
  { type: 'caution', title: 'スプリント期間は短すぎず長すぎず', description: '1週間では計画コストが高くなり、4週間では方向転換が遅れる。', solution: '1か月以内で一定の期間を選び、学習とリスクに合う長さを検討する。2週間は必須ではない。' },
  { type: 'caution', title: 'POが忙しすぎる問題', description: 'POが不在がちだとバックログが陳腐化し、チームが迷走する。', solution: '必要な意思決定や対話に対応できる体制を確保する。ガイドは一律の稼働割合を定めていない。' },
]

export const examples = [
  { nextAction: '今のリリース頻度と完成の定義を記録し、短い期間で一つの成果を届けて比較する。', title: '新機能リリースサイクルの短縮', context: '30人規模のSaaS企業・開発チーム8名', before: 'ウォーターフォールで半年に1度リリース。要件ずれが多発し手戻りコスト大。', after: '2週間スプリントに切り替え、月1〜2回のリリースを実現。顧客フィードバックループが劇的に改善。', points: ['スプリントレビューに顧客を招待', 'バックログをユーザーストーリー形式に統一', 'CIパイプライン整備でDoD達成コストを削減'] },
  { nextAction: 'チームが相談できる時間帯と共有する作業情報を決め、次の振り返りで確かめる。', title: 'リモートチームでのスクラム導入', context: 'フルリモート・4カ国分散チーム', before: '非同期コミュニケーションが主で、進捗が不透明。タスクの重複や抜け漏れが頻発。', after: 'Miro + Jira でスクラムボードをオンライン化。デイリースクラムをビデオ会議で実施し、透明性が向上。', points: ['タイムゾーンを考慮した固定スプリントカレンダー設定', 'レトロはMiroの付箋ボードを活用', 'チームアグリーメントをNotionで可視化'] },
  { nextAction: '次に確かめたい利用者の課題を一つ選び、ゴールと完成条件をチームで言葉にする。', title: 'スタートアップの初期プロダクト開発', context: '5人スタートアップ（エンジニア3・デザイナー1・PO兼CEO1）', before: 'タスクが属人化し、何が終わっているか誰も把握できない状態。', after: '1週間スプリントでMVP機能を週次でリリース。投資家へのデモ資料がスプリントレビューそのものになった。', points: ['SMはエンジニアリーダーが兼任（小規模チームのため）', 'プランニングポーカーで見積もりの認識合わせ', 'レトロでスタックしている技術的負債を定期的に棚卸し'] },
]

export const companiesCheckedAt = '2026-12-25'

export const companies = [
  { name: 'Spotify', country: '🇸🇪 スウェーデン', description: '2012年の原典で、Squad／Tribe／Chapter／Guildという組織モデルを公開した。各Squadがスクラムやカンバンを選ぶ形で、現在の同社の形とは限らない。', category: 'tech', sourceLabel: 'Scaling Agile @ Spotify（2012年原典）', sourceUrl: 'https://blog.beule.fr/contenus/2013/02/SpotifyScaling.pdf' },
  { name: 'Amazon', country: '🇺🇸 アメリカ', description: '小さな自律チームの事例。AWS公式は、2枚のピザを目安に理想として10人未満のチームと説明している。スクラムそのものの事例ではない。', category: 'tech', sourceLabel: 'AWS Executive Insights「Amazon’s Two Pizza Teams」', sourceUrl: 'https://aws.amazon.com/executive-insights/content/amazon-two-pizza-team/' },
  { name: 'サイボウズ', country: '🇯🇵 日本', description: '公式採用ページでは、kintone開発の一例として「スクラム開発をベースに1週間を1スプリント」と紹介されている。別プロセスのチームもある。', category: 'jp', sourceLabel: 'サイボウズ公式採用ページ', sourceUrl: 'https://cybozu.co.jp/recruit/job/engineering.html' },
  { name: 'メルカリ', country: '🇯🇵 日本', description: '公式エンジニアリングブログで、Agile（Scrum）導入プログラムと、Agile Coach／Scrum Masterによるコーチングが紹介されている。', category: 'jp', sourceLabel: 'メルカリ公式エンジニアリングブログ', sourceUrl: 'https://engineering.mercari.com/blog/entry/20211217-bb39ce99f1/' },
  { name: 'ING Bank', country: '🇳🇱 オランダ', description: 'アジャイル組織変革の事例。McKinseyの当事者インタビューでは、2015年6月導入、約350の9人Squad・13 Tribe、本部約3,500人が語られている。', category: 'non-tech', sourceLabel: 'McKinsey「ING’s agile transformation」', sourceUrl: 'https://www.mckinsey.com/industries/financial-services/our-insights/ings-agile-transformation' },
  { name: 'Bosch', country: '🇩🇪 ドイツ', description: 'Bosch関係者が共著した事例研究論文で、自動車プロジェクト5件の調査で、4件がスクラムを採用し、5件すべてでスプリントなどの実践が報告されている。', category: 'non-tech', sourceLabel: 'XP 2017 事例研究論文', sourceUrl: 'https://link.springer.com/chapter/10.1007/978-3-319-57633-6_16' },
]

export const checklists = [
  {
    id: 'before',
    title: '導入前に決めること',
    rows: [
      ['プロダクトゴール', '何のために作るのかを、チーム全員が同じ言葉で言えるか'],
      ['完成の定義（DoD）', 'レビュー・テスト・デプロイなど、「完了」の条件を具体的に合意したか'],
      ['スプリントの長さ', '1か月以内で一定の期間を選び、学習とリスクに合う長さにしたか'],
      ['イベントの時間帯', '計画・デイリー・レビュー・レトロの時間と参加者を先に確保したか'],
      ['バックログの置き場所', '誰が見ても最新の優先順位が分かる場所を1つに決めたか'],
    ],
  },
  {
    id: 'events',
    title: '各イベントの進め方チェック',
    rows: [
      ['スプリント計画', 'スプリントゴールを1文で言えるか。選んだ項目と実現計画があるか'],
      ['デイリースクラム', '開発者がゴールへの進み具合を確認し、次の作業を調整しているか（報告会になっていないか）'],
      ['スプリントレビュー', '成果と環境の変化を関係者と確認し、バックログの次の対応を考えたか'],
      ['レトロスペクティブ', '改善点を1つに絞り、次スプリントで試す形にしたか'],
      ['インクリメント', '完成の定義を満たし、利用できる成果になっているか'],
    ],
  },
  {
    id: 'signals',
    title: 'うまくいっていない兆候 → 対処',
    rows: [
      ['デイリーが報告会になっている', '「チームのための15分」に戻し、障害の共有と作業調整を中心にする'],
      ['スプリントゴールが毎回崩れる', '範囲は学びに応じて調整し、ゴールと品質は守る。変更の理由を記録する'],
      ['ベロシティが目標化している', '計画の参考値に戻し、届いた価値で振り返る'],
      ['POに判断が集まって止まる', '意思決定できる体制と相談できる時間帯を確保する'],
      ['レトロの改善が積み上がらない', '改善を1つに絞り、次スプリントの計画に入れて確認する'],
    ],
  },
]
