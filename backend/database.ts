// データベース連携モック (Spreadsheet / BigQuery)

/**
 * ユーザーの現在の残回数を取得する
 */
function getBalanceFromDB(uid: string): number {
  // 実際は SpreadsheetApp.openById(...) で取得
  return 3;
}

/**
 * ユーザーの残回数を増やす（購入時）
 */
function addTicketBalanceToDB(uid: string, addCount: number): void {
  // 実際は SpreadsheetApp を使用してセルを更新
  console.log(`UID: ${uid} の残回数を ${addCount} 回分追加しました。`);
}

/**
 * ユーザーの残回数を減らす（利用時）
 */
function useTicketInDB(uid: string, shopId: string): { success: boolean; newBalance: number } {
  const current = getBalanceFromDB(uid);
  if (current <= 0) {
    return { success: false, newBalance: current };
  }
  
  // 実際は SpreadsheetApp を使用してセルを-1に更新
  const newBalance = current - 1;
  
  // BigQuery（利用ログ）にインサートする
  insertUsageLogToBigQuery(uid, shopId);
  
  return { success: true, newBalance };
}

/**
 * BigQuery: 購入ログの記録
 */
function insertPurchaseLogToBigQuery(uid: string, agencyId: string, count: number) {
  // 実際は BigQuery API を叩いてレコードを追加
  console.log(`[BigQuery Insert] Purchase: uid=${uid}, agency=${agencyId}, count=${count}`);
}

/**
 * BigQuery: 利用ログの記録
 */
function insertUsageLogToBigQuery(uid: string, shopId: string) {
  // 実際は BigQuery API を叩いてレコードを追加
  console.log(`[BigQuery Insert] Usage: uid=${uid}, shop=${shopId}`);
}
