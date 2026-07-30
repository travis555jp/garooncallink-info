import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "GaroonCalLinkにおけるGoogleユーザーデータの取り扱い方針です。",
};

export default function PrivacyPage() {
  return (
    <main className="policy-page">
      <a className="back-link" href="/">← GaroonCalLink ホームへ戻る</a>
      <p className="kicker">PRIVACY POLICY</p>
      <h1>プライバシーポリシー</h1>
      <p className="policy-lead">
        GaroonCalLink（以下「本ツール」）は、利用者が明示的に許可したGoogle
        Calendarデータを、予定同期の目的に限定して取り扱います。
      </p>

      <section>
        <h2>1. 取得する情報</h2>
        <ul>
          <li>Google Calendarの予定情報（件名、日時、説明、場所、公開状態など）</li>
          <li>OAuth認証トークンおよび同期先カレンダーID</li>
          <li>Garoonから取得する本人の予定情報</li>
          <li>Garoonログイン名およびパスワード（利用者のPC内でのみ使用）</li>
        </ul>
        <p>
          Google OAuthスコープは
          <code>https://www.googleapis.com/auth/calendar.events</code>
          のみを使用します。
        </p>
      </section>

      <section>
        <h2>2. 利用目的</h2>
        <p>
          取得した情報は、Garoonの予定を利用者が指定したGoogleカレンダーへ
          作成・更新・削除する一方向同期のためにのみ使用します。広告、利用者の
          プロファイリング、販売その他の目的には使用しません。
        </p>
      </section>

      <section>
        <h2>3. 保存と送信</h2>
        <p>
          OAuthトークン、設定、同期状態は利用者のWindows PC内に保存されます。
          GaroonパスワードはWindowsのユーザー保護機能を利用して暗号化します。
          運営者が管理する外部サーバーへ、カレンダー予定、トークン、
          Garoon認証情報を保存しません。
        </p>
        <p>
          同期に必要な通信は、Google Calendar APIおよび利用組織のGaroon
          環境との間で行われます。
        </p>
      </section>

      <section>
        <h2>4. 第三者提供</h2>
        <p>
          法令に基づく場合を除き、利用者データを第三者へ販売、貸与または提供
          しません。同期処理に不可欠なGoogleおよびGaroonとのAPI通信を除き、
          他サービスへ転送しません。
        </p>
      </section>

      <section>
        <h2>5. データの削除とアクセスの取り消し</h2>
        <p>利用を終了する場合、利用者は次の方法でデータを削除できます。</p>
        <ul>
          <li>Googleアカウントのセキュリティ設定から本ツールのアクセスを取り消す</li>
          <li>PC内のgoogle_token.json、設定ファイルおよび同期フォルダーを削除する</li>
          <li>同期先Googleカレンダーを削除する、または同期予定を削除する</li>
        </ul>
      </section>

      <section>
        <h2>6. セキュリティ</h2>
        <p>
          本ツールは、取得範囲の限定、ローカル保存、Windowsによる認証情報の
          保護など、合理的な安全対策を講じます。利用者は配布ファイル、
          OAuthトークンおよび認証情報を第三者へ渡さないでください。
        </p>
      </section>

      <section>
        <h2>7. お問い合わせ</h2>
        <p>
          本ポリシーおよびデータの取り扱いに関するお問い合わせは、Google
          OAuth同意画面に表示されるユーザーサポートメール
          （travis555jp@gmail.com）へご連絡ください。
        </p>
      </section>

      <section lang="en">
        <h2>English summary</h2>
        <p>
          GaroonCalLink uses Google Calendar event data solely to synchronize a
          user&apos;s Garoon schedule with a calendar selected by that user.
          Tokens, settings, and credentials are stored locally on the user&apos;s
          Windows PC. The operator does not maintain a server that stores or sells
          Google user data.
        </p>
      </section>

      <div className="policy-meta">
        制定日・最終更新日：2026年7月30日
      </div>
    </main>
  );
}
