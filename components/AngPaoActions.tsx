'use client'

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface AngPaoProps {
  id: number
  giver_name: string
  amount: number
  relationship: string
  remark: string | null
}

export function AngPaoActions({ angpao }: { angpao: AngPaoProps }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  // edit form
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [name, setName] = useState(angpao.giver_name)
  const [amount, setAmount] = useState(angpao.amount.toString())
  const [relationship, setRelationship] = useState(angpao.relationship)
  const [remark, setRemark] = useState(angpao.remark || "")

  // delete
  const handleDelete = async () => {
    if (!confirm("确定要删除这笔记录吗？删了就找不回了哦！")) return

    setLoading(true)
    const supabase = createClient()
    
    const { error } = await supabase
      .from('angpaos')
      .delete()
      .eq('id', angpao.id)

    setLoading(false)
    
    if (error) {
      alert("删除失败: " + error.message)
    } else {
      router.refresh() // 刷新页面数据
    }
  }

  // update
  const handleUpdate = async () => {
    if (!name || !amount) return alert("名字和金额不能为空")

    setLoading(true)
    const supabase = createClient()

    const { error } = await supabase
      .from('angpaos')
      .update({
        giver_name: name,
        amount: parseFloat(amount),
        relationship: relationship,
        remark: remark
      })
      .eq('id', angpao.id)

    setLoading(false)

    if (error) {
      alert("更新失败: " + error.message)
    } else {
      setIsEditOpen(false) 
      router.refresh() 
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          
          <DropdownMenuItem onClick={() => setIsEditOpen(true)} className="cursor-pointer">
            <Pencil className="mr-2 h-4 w-4" />
            <span>Edit</span>
          </DropdownMenuItem>
          
          <DropdownMenuItem onClick={handleDelete} className="text-red-600 focus:text-red-600 cursor-pointer">
            <Trash2 className="mr-2 h-4 w-4" />
            <span>Delete</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* --- Edit Dialog (编辑弹窗) --- */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="sm:max-w-106.25 border-t-8 border-t-blue-500">
          <DialogHeader>
            <DialogTitle>编辑红包信息</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">谁给的</Label>
              <Input value={name} onChange={e => setName(e.target.value)} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">金额</Label>
              <Input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">关系</Label>
              <Select value={relationship} onValueChange={setRelationship}>
                <SelectTrigger className="col-span-3">
                  <SelectValue />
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
              <Textarea value={remark} onChange={e => setRemark(e.target.value)} className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleUpdate} disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
              {loading ? "保存中..." : "保存修改"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}