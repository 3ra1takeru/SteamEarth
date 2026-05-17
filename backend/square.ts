// Square決済連携のモック

/**
 * Square APIを用いて決済リンクを生成する
 * 実際はUrlFetchAppを使用してSquareのREST APIを叩きます
 */
function createSquarePaymentLink(uid: string, agencyId: string, ticketCount: number): string {
  // 環境変数からSquareのアクセストークンを取得
  // const token = PropertiesService.getScriptProperties().getProperty('SQUARE_ACCESS_TOKEN');
  
  // モックの返り値
  const mockId = Math.random().toString(36).substring(7);
  return `https://square.link/u/${mockId}?uid=${uid}&agency=${agencyId}`;
}

/**
 * SquareからのWebhookを処理する
 */
function handleSquareWebhook(payload: any) {
  // Webhookの内容からUIDと購入代理店IDを抽出し、DBに書き込む処理
  const uid = payload.custom_fields?.uid || 'UNKNOWN_UID';
  const agencyId = payload.custom_fields?.agency_id || 'UNKNOWN_AGENCY';
  
  // スプレッドシートの残回数を増やす
  addTicketBalanceToDB(uid, 11);
  
  // BigQuery（購入ログ）にインサートする
  insertPurchaseLogToBigQuery(uid, agencyId, 11);
  
  // (オプション) LINE Messaging APIでお客様に「購入完了」のメッセージを送信
}
