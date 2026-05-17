// GASのエントリーポイント (doGet, doPost)

/**
 * LIFFからのGETリクエストやAPIエンドポイントとして機能
 */
function doGet(e: GoogleAppsScript.Events.DoGet) {
  const action = e.parameter.action;
  
  if (action === 'getTicketBalance') {
    const uid = e.parameter.uid;
    const balance = getBalanceFromDB(uid);
    return ContentService.createTextOutput(JSON.stringify({ balance }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  
  return ContentService.createTextOutput(JSON.stringify({ message: "Kaorimushi System API Active" }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * LIFFからのPOSTリクエストやSquareからのWebhookを受け取る
 */
function doPost(e: GoogleAppsScript.Events.DoPost) {
  try {
    const postData = JSON.parse(e.postData.contents);
    
    // 1. 回数券購入の決済リンク発行リクエスト
    if (postData.action === 'createPaymentLink') {
      const { uid, agencyId, ticketCount } = postData;
      const url = createSquarePaymentLink(uid, agencyId, ticketCount);
      return ContentService.createTextOutput(JSON.stringify({ url }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // 2. 利用（チェックイン）リクエスト
    if (postData.action === 'useTicket') {
      const { uid, shopId } = postData;
      const result = useTicketInDB(uid, shopId);
      return ContentService.createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // 3. Squareからの決済完了Webhook
    if (postData.type && postData.type.startsWith('payment')) {
      handleSquareWebhook(postData);
      return ContentService.createTextOutput("OK");
    }

  } catch (error) {
    console.error("Error in doPost:", error);
    return ContentService.createTextOutput(JSON.stringify({ error: error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
