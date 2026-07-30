import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "利用規約",
  description: "GaroonCalLinkの利用条件です。",
};

export default function TermsPage() {
  return (
    <main className="policy-page">
      <a className="back-link" href="/">← GaroonCalLink ホームへ戻る</a>
      <p className="kicker">TERMS OF USE</p>
      <h1>利用規約</h1>
      <p className="policy-lead">
        本規約は、GaroonCalLinkを安全に試験利用するための基本条件を定めます。
      </p>

      <section>
        <h2>1. 利用目的</h2>
        <p>
          本ツールは、許可された利用者本人のGaroon予定を、本人が指定した
          Googleカレンダーへ同期する目的で利用します。
        </p>
      </section>

      <section>
        <h2>2. 利用者の責任</h2>
        <ul>
          <li>個人のメインカレンダーではなく、同期専用カレンダーを使用すること</li>
          <li>認証情報、OAuthトークンおよび配布ファイルを第三者へ渡さないこと</li>
          <li>予定の追加・変更・削除は原則としてGaroon側で行うこと</li>
          <li>所属組織の情報セキュリティ規程およびGoogle利用規程を守ること</li>
        </ul>
      </section>

      <section>
        <h2>3. 禁止事項</h2>
        <p>
          不正アクセス、他人のアカウントの利用、配布対象外への再配布、
          本ツールまたは外部サービスへ過度な負荷を与える行為を禁止します。
        </p>
      </section>

      <section>
        <h2>4. 提供の変更・停止</h2>
        <p>
          外部サービスの仕様変更、学校の運用方針、保守または安全上の理由により、
          本ツールの提供内容を変更または停止する場合があります。
        </p>
      </section>

      <section>
        <h2>5. 免責</h2>
        <p>
          利用前に同期先と内容を確認してください。本ツールは予定の完全性、
          常時稼働または外部サービスの継続提供を保証するものではありません。
          法令上許される範囲で、利用により生じた間接的損害について責任を負いません。
        </p>
      </section>

      <div className="policy-meta">
        制定日・最終更新日：2026年7月30日
      </div>
    </main>
  );
}
