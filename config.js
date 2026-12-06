// MÏEU 予約・売上アプリの接続先（famiiyu+ の Supabase）
// ここに入れる「Publishable key」は、ブラウザに公開して使う前提のキーです（秘密ではありません）。
// 予約表・売上・お客様情報は、Supabase側の守り（RLS）でログインした管理者しか読めません。
// ※「secret」「service_role」と書かれたキーは絶対にここに入れないでください。
window.MIEU_CONFIG = {
  url: "https://sldzqjhghqkxxkehlpoi.supabase.co",
  key: "sb_publishable__0gvE9yXvAcFBLi1PuIzDw_kNH-5lDm",
  // LINEのLIFF ID（公開してよい番号）。空のあいだはLINE通知なしで動きます
  liffId: "2013022486-Xt5jRbid"
};
