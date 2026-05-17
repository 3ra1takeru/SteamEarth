export interface LiffProfile {
  userId: string;
  displayName: string;
  pictureUrl?: string;
  statusMessage?: string;
}

// LIFF SDKのモックラッパー
export const liffMock = {
  init: async (): Promise<void> => {
    console.log("LIFF Initialization Mocked");
    return new Promise((resolve) => setTimeout(resolve, 500));
  },
  getProfile: async (): Promise<LiffProfile> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          userId: "U_MOCK_USER_1234567890",
          displayName: "モックユーザー",
          pictureUrl: "https://via.placeholder.com/150",
        });
      }, 500);
    });
  },
  closeWindow: () => {
    console.log("LIFF closeWindow Mocked");
    alert("LINE画面を閉じます");
  }
};
