import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

import { AddAngPao } from "@/components/AddAngPao";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AngPaoActions } from "@/components/AngPaoActions";

export default async function Dashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  console.log("Current User ID:", user?.id)

  if (!user) {
    redirect("/login")
  }

  // select all from angpaos where user_id = user.id order by descending
  const { data: angpaos } = await supabase
    .from("angpaos")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  // put angpao into list and make calculations
  const list = angpaos || [];
  const totalAmount = list.reduce((sum, item) => sum + Number(item.amount), 0);
  const totalCount = list.length;
  const maxAmount = list.length > 0 ? Math.max(...list.map(item => Number(item.amount))) : 0;
  const average = totalCount > 0 ? (totalAmount / totalCount).toFixed(0) : 0;

  return (
    <div className="min-h-screen space-y-8">
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-white">🧧 新年“收米”控制台</h1>
          <p className="text-slate-500">Welcome back, {user.email}</p>
        </div>
        <AddAngPao />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-t-4 border-t-red-600 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-white">总收入 (Total)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">RM {totalAmount.toLocaleString()}</div>
          </CardContent>
        </Card>
        
        <Card className="border-t-4 border-t-yellow-500 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-white">红包数量 (Count)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{totalCount} <span className="text-sm font-normal text-slate-400">个</span></div>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-indigo-500 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">MVP (最大包)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-indigo-600">RM {maxAmount}</div>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-white shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">平均 (Avg)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">RM {average}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-md border-0">
        <CardHeader>
          <CardTitle>收支明细 (Transactions)</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-25">时间</TableHead>
                <TableHead>谁给的 (From)</TableHead>
                <TableHead>关系 (Type)</TableHead>
                <TableHead>备注 (Note)</TableHead>
                <TableHead className="text-right">金额 (Amount)</TableHead>
                <TableHead className="w-12.5"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.length > 0 ? (
                list.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="text-slate-500">
                      {new Date(item.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="font-medium">{item.giver_name}</TableCell>
                    <TableCell>
                      {/* 这里可以做一个简单的 Badge 映射 */}
                      <Badge variant="outline" className={
                        item.relationship === 'boss' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' : 
                        item.relationship === 'relative' ? 'bg-red-50 text-red-600 border-red-200' : 
                        'bg-slate-100 text-slate-600'
                      }>
                        {item.relationship || '其他'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-500 text-sm max-w-75 truncate">
                      {item.remark || '-'}
                    </TableCell>
                    <TableCell className="text-right font-bold text-green-300">
                      + RM {item.amount}
                    </TableCell>
                    <TableCell>
                      <AngPaoActions angpao={item} />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-slate-400">
                    还没开张？快点击右上角记一笔！
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}