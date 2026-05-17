import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { liffMock, LiffProfile } from "@/lib/liff"
import { api } from "@/lib/api"
import { Loader2, Leaf, CheckCircle2, AlertCircle } from "lucide-react"

export default function Checkin() {
  const [profile, setProfile] = useState<LiffProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [balance, setBalance] = useState<number | null>(null)
  const [using, setUsing] = useState(false)
  const [success, setSuccess] = useState(false)

  // QRコード等から読み取った店舗IDを想定
  const getShopId = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get("shop_id") || "SHOP_DEFAULT";
  }

  useEffect(() => {
    const initData = async () => {
      try {
        await liffMock.init()
        const userProfile = await liffMock.getProfile()
        setProfile(userProfile)
        
        // 残回数の取得
        const bal = await api.getTicketBalance(userProfile.userId)
        setBalance(bal)
      } catch (e) {
        console.error("Initialization failed", e)
      } finally {
        setLoading(false)
      }
    }
    initData()
  }, [])

  const handleUseTicket = async () => {
    if (!profile || balance === null || balance <= 0) return;
    setUsing(true)
    try {
      const res = await api.useTicket({
        uid: profile.userId,
        shopId: getShopId()
      })
      if (res.success) {
        setBalance(res.newBalance)
        setSuccess(true)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setUsing(false)
    }
  }

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4 sm:p-8 flex items-center justify-center">
      <Card className="w-full max-w-md mx-auto overflow-hidden border-none shadow-xl bg-white/80 backdrop-blur-sm">
        <div className="bg-primary/10 p-6 flex justify-center">
          <div className="bg-white p-4 rounded-full shadow-sm">
            <Leaf className="h-12 w-12 text-primary" />
          </div>
        </div>
        <CardHeader className="text-center pt-8">
          <CardTitle className="text-2xl font-serif text-foreground">香り蒸し ご利用</CardTitle>
          <CardDescription className="text-muted-foreground mt-2">
            チェックインありがとうございます。<br />本日の利用店舗: <span className="font-medium text-primary">{getShopId()}</span>
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {success ? (
             <div className="bg-green-50 p-6 rounded-xl flex flex-col items-center text-center border border-green-100 space-y-3">
               <CheckCircle2 className="h-12 w-12 text-green-500" />
               <div>
                 <p className="font-bold text-green-800 text-lg">受付完了しました</p>
                 <p className="text-sm text-green-700 mt-1">リラックスした時間をお過ごしください</p>
               </div>
             </div>
          ) : (
            <div className="bg-secondary p-6 rounded-xl space-y-4 text-center">
              <p className="text-sm text-muted-foreground">{profile?.displayName || "ゲスト"} 様の残りの回数券</p>
              <div className="flex items-end justify-center gap-2">
                <span className="text-5xl font-bold text-primary">{balance ?? "-"}</span>
                <span className="text-lg font-medium text-muted-foreground mb-1">回</span>
              </div>
              
              {balance !== null && balance <= 0 && (
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg flex items-center justify-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  回数券が不足しています
                </div>
              )}
            </div>
          )}
        </CardContent>

        {!success && (
          <CardFooter>
            <Button 
              className="w-full text-lg h-14 rounded-xl shadow-md transition-all hover:shadow-lg" 
              onClick={handleUseTicket}
              disabled={using || balance === null || balance <= 0}
            >
              {using ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  処理中...
                </>
              ) : (
                "1回分を利用する"
              )}
            </Button>
          </CardFooter>
        )}
        
        {success && (
          <CardFooter>
            <Button 
              variant="outline"
              className="w-full h-12 rounded-xl" 
              onClick={() => liffMock.closeWindow()}
            >
              閉じる
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  )
}
