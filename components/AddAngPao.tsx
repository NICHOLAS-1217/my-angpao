'use client'

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export function AddAngPao() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  
  // Form Data
  const [name, setName] = useState("")
  const [amount, setAmount] = useState("")
  const [relationship, setRelationship] = useState("relative") 
  const [remark, setRemark] = useState("")

  const handleSubmit = async () => {

    if (!name || !amount) {
      alert("pls enter the amount or name")
      return
    }

    setLoading(true)
    const supabase = createClient()
    
    const { data: { user } } = await supabase.auth.getUser()

    console.log("Current User ID:", user?.id)

    if (!user) {
      alert("login session expired")
      setLoading(false)
      return
    }

    const { error } = await supabase.from('angpaos').insert({
      user_id: user.id,
      giver_name: name,
      amount: parseFloat(amount),
      relationship: relationship,
      remark: remark
    })

    setLoading(false)

    if (error) {
      console.error("add failed:", error)
      alert("failed to add: " + error.message)
    } else {
      setOpen(false)
      setName(""); setAmount(""); setRemark("")
      router.refresh()
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>

      <DialogTrigger asChild>
        <Button className="bg-red-600 hover:bg-red-700 text-white font-bold shadow-md">
          + 记一笔 (New Entry)
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-106.25 border-t-8 border-t-red-600">

        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-red-700">🧧 收入录入</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">谁给的</Label>
            <Input value={name} onChange={e => setName(e.target.value)} className="col-span-3" placeholder="e.g. 三叔公" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">金额 (RM)</Label>
            <Input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="col-span-3 font-bold text-red-600" placeholder="0.00" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">关系</Label>
            <Select value={relationship} onValueChange={setRelationship}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="选择关系" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relative">亲戚 (Family)</SelectItem>
                <SelectItem value="friend">朋友 (Friend)</SelectItem>
                <SelectItem value="colleague">同事 (Colleague)</SelectItem>
                <SelectItem value="boss">老板 (Boss)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">备注</Label>
            <Textarea value={remark} onChange={e => setRemark(e.target.value)} className="col-span-3" placeholder="祝福语或其他..." />
          </div>
        </div>
      
        <DialogFooter>
          <Button onClick={handleSubmit} disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-yellow-100">
            {loading ? "保存中..." : "确认入账"}
          </Button>
        </DialogFooter>
      
      </DialogContent>
    </Dialog>
  )
}