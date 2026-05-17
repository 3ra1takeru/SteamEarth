// GAS（Google Apps Script）との通信モック

const MOCK_GAS_DELAY = 1500;

export interface PurchaseRequest {
  uid: string;
  agencyId: string;
  ticketCount: number;
}

export interface CheckinRequest {
  uid: string;
  shopId: string;
}

export const api = {
  // 回数券購入のための決済リンク発行リクエスト
  createPaymentLink: async (req: PurchaseRequest): Promise<{ url: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Mock Payment Link Created for", req);
        resolve({
          url: "https://square.link/u/mock-payment-url-12345"
        });
      }, MOCK_GAS_DELAY);
    });
  },

  // 残回数の取得
  getTicketBalance: async (uid: string): Promise<number> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Mock balance fetched for UID:", uid);
        resolve(3); // モックとして残回数3を返す
      }, MOCK_GAS_DELAY);
    });
  },

  // 利用（チェックイン）処理
  useTicket: async (req: CheckinRequest): Promise<{ success: boolean; newBalance: number }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Mock ticket used:", req);
        resolve({ success: true, newBalance: 2 });
      }, MOCK_GAS_DELAY);
    });
  }
};
