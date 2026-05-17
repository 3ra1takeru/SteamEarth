import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { liffMock, LiffProfile } from "@/lib/liff"
import { api } from "@/lib/api"
import { Loader2, Ticket, CheckCircle2 } from "lucide-react"

export default function Purchase() {
  const [profile, setProfile] = useState<LiffProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [purchasing, setPurchasing] = useState(false)
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null)

  // URLから代理店IDを取得（モックとしてクエリパラメータを想定）
  const getAgencyId = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get("agency_id") || "AGENCY_DEFAULT";
  }

  useEffect(() => {
    const initLiff = async () => {
      try {
        await liffMock.init()
        const userProfile = await liffMock.getProfile()
        setProfile(userProfile)
      } catch (e) {
        console.error("LIFF initialization failed", e)
      } finally {
        setLoading(false)
      }
    }
    initLiff()
  }, [])

  const handlePurchase = async () => {
    if (!profile) return;
    setPurchasing(true)
    try {
      const res = await api.createPaymentLink({
        uid: profile.userId,
        agencyId: getAgencyId(),
        ticketCount: 11 // 11回数券を想定
      })
      setPaymentUrl(res.url)
    } catch (e) {
      console.error(e)
    } finally {
      setPurchasing(false)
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
            <Ticket className="h-12 w-12 text-primary" />
          </div>
        </div>
        <CardHeader className="text-center pt-8">
          <CardTitle className="text-2xl font-serif text-foreground">香り蒸し 回数券</CardTitle>
          <CardDescription className="text-muted-foreground mt-2">
            心と体を整える特別な時間。<br />お得な11回分のチケットです。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-secondary p-4 rounded-xl space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">お客様</span>
              <span className="font-medium">{profile?.displayName || "ゲスト"} 様</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">代理店コード</span>
              <span className="font-medium text-primary">{getAgencyId()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">価格</span>
              <span className="font-medium">¥33,000 (税込)</span>
            </div>
          </div>

          {paymentUrl ? (
            <div className="bg-green-50 p-4 rounded-xl flex items-start gap-3 border border-green-100">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
              <div className="text-sm text-green-800">
                <p className="font-semibold mb-1">準備が完了しました</p>
                <p className="mb-3">下のボタンから決済画面へ進んでください。</p>
                <a 
                  href={paymentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-green-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  Squareで決済する
                </a>
              </div>
            </div>
          ) : (
             <p className="text-xs text-center text-muted-foreground">
              ご購入後、お客様のLINEアカウントに自動で回数券が付与されます。
            </p>
          )}
        </CardContent>
        {!paymentUrl && (
          <CardFooter>
            <Button 
              className="w-full text-lg h-14 rounded-xl shadow-md transition-all hover:shadow-lg" 
              onClick={handlePurchase}
              disabled={purchasing}
            >
              {purchasing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  準備中...
                </>
              ) : (
                "回数券を購入する"
              )}
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  )
}
