const features = [
  {
    title: "一方向の自動同期",
    text: "Garoonに登録した本人の予定を、利用者が指定した専用Googleカレンダーへ約4時間ごとに反映します。",
  },
  {
    title: "重複を防止",
    text: "同じ予定を繰り返し作成せず、変更時は対応するGoogleカレンダーの予定を更新します。",
  },
  {
    title: "必要最小限の転送",
    text: "参加者情報や招待通知は転送しません。非公開予定は詳細を送らず「予定あり」として扱います。",
  },
];

const dataItems = [
  ["Googleデータ", "指定されたカレンダー内の予定（表示・作成・変更・削除）"],
  ["利用目的", "Garoon予定を指定されたGoogleカレンダーへ同期するためだけに使用"],
  ["保存場所", "OAuthトークンと設定は利用者のWindows PC内に保存"],
  ["外部サーバー", "運営者が管理するサーバーへ予定・認証情報を保存しません"],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label="GaroonCalLink ホーム">
          <span className="brand-mark" aria-hidden="true">G</span>
          <span>GaroonCalLink</span>
        </a>
        <nav aria-label="主要ナビゲーション">
          <a href="#about">概要</a>
          <a href="#data">データ利用</a>
          <a href="/privacy">プライバシー</a>
        </nav>
      </header>

      <section className="hero">
        <div className="eyebrow">Garoon → Google Calendar</div>
        <h1>予定を、必要な場所へ。<br />安全に、シンプルに。</h1>
        <p className="hero-copy">
          GaroonCalLinkは、Garoonの本人予定を利用者が指定したGoogleカレンダーへ
          一方向に同期するWindows向けツールです。
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#about">仕組みを見る</a>
          <a className="button secondary" href="/privacy">プライバシーポリシー</a>
        </div>
        <div className="status-row" aria-label="サービス情報">
          <span>同期：4時間ごと</span>
          <span>方向：GaroonからGoogleへ</span>
          <span>対象：許可した予定のみ</span>
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-heading">
          <p className="kicker">WHAT IT DOES</p>
          <h2>同期に必要な機能だけを提供します</h2>
          <p>予定はGaroonを正として扱い、Google側は閲覧しやすい同期先として利用します。</p>
        </div>
        <div className="card-grid">
          {features.map((feature, index) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-number">0{index + 1}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section data-section" id="data">
        <div className="section-heading">
          <p className="kicker">DATA USE</p>
          <h2>Googleデータの取り扱い</h2>
          <p>
            使用するOAuthスコープは
            <code>https://www.googleapis.com/auth/calendar.events</code>
            です。
          </p>
        </div>
        <div className="data-table" role="table" aria-label="Googleデータの取り扱い">
          {dataItems.map(([label, value]) => (
            <div className="data-row" role="row" key={label}>
              <div className="data-label" role="rowheader">{label}</div>
              <div role="cell">{value}</div>
            </div>
          ))}
        </div>
        <aside className="notice">
          <strong>重要：</strong>
          本ツールはGoogle LLCまたはサイボウズ株式会社が提供・承認する製品ではありません。
          Google CalendarおよびGaroonは各社の商標または登録商標です。
        </aside>
      </section>

      <section className="section english-summary" lang="en">
        <div>
          <p className="kicker">ENGLISH SUMMARY</p>
          <h2>Purpose and data handling</h2>
        </div>
        <div>
          <p>
            GaroonCalLink is a Windows desktop utility that copies a user&apos;s
            Garoon schedule to a dedicated Google Calendar selected by that user.
          </p>
          <p>
            It uses Google Calendar event access only for synchronization. OAuth
            tokens and configuration remain on the user&apos;s PC; the operator
            does not maintain a server that stores calendar events or credentials.
          </p>
        </div>
      </section>

      <footer>
        <div>
          <strong>GaroonCalLink</strong>
          <p>Personal productivity integration for authorized school users.</p>
        </div>
        <div className="footer-links">
          <a href="/privacy">プライバシーポリシー</a>
          <a href="/terms">利用規約</a>
          <span>更新日：2026年7月30日</span>
        </div>
      </footer>
    </main>
  );
}
