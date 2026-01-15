import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { ArrowRight, PieChart, Wallet, ShieldCheck, Sparkles } from "lucide-react";

export default async function LandingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (

    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
      <main className="flex-1">

        <section className="w-full py-20 md:py-32 lg:py-40 bg-linear-to-b from-red-900 to-slate-950 border-b border-slate-800">
          <div className="container px-4 md:px-6 mx-auto text-center">
            <div className="flex flex-col items-center space-y-6">

              <div className="inline-block rounded-full bg-red-900/30 px-3 py-1 text-sm font-semibold text-red-400 mb-4 animate-bounce border border-red-900/50">
                🐍 Essential for Year of the Snake 2026
              </div>

              <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-white max-w-4xl">
                Don't lose track of your <br className="hidden sm:inline" />
   
                <span className="text-transparent bg-clip-text bg-linear-to-r from-red-500 to-yellow-500">CNY Angpaos</span> this year
              </h1>
          
              <p className="mx-auto max-w-175 text-slate-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                The simplest way to track your red envelopes. Record in seconds, visualize your wealth, and find out who the most generous relative is.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 min-w-50 pt-4">
                <Link href={user ? "/dashboard" : "/auth/sign-up"}>
       
                  <Button size="lg" className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white text-lg px-8 h-12 shadow-lg shadow-red-900/50">
                    {user ? "View My AngPaos" : "Start Tracking Free"} 
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
              <p className="text-xs text-slate-500">Secure Data · Cloud Sync · Forever Free</p>
            </div>
          </div>
        </section>


        <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-950">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Feature 1 */}
              <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl border border-slate-800 shadow-sm hover:shadow-md hover:shadow-red-900/20 transition-all bg-slate-900/50">
                <div className="p-4 bg-red-900/30 rounded-full text-red-500">
                  <Wallet className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-white">Quick Entry</h3>
                <p className="text-slate-400">
                  Too busy visiting relatives? Log transactions in 3 seconds. Select relationship, enter amount, and you're done.
                </p>
              </div>

              <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl border border-slate-800 shadow-sm hover:shadow-md hover:shadow-yellow-900/20 transition-all bg-slate-900/50">
                <div className="p-4 bg-yellow-900/30 rounded-full text-yellow-500">
                  <PieChart className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-white">Wealth Insights</h3>
                <p className="text-slate-400">
                  Auto-calculate Total, Average, and MVP (Max Value Packet). Visualize your harvest with beautiful charts.
                </p>
              </div>


              <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl border border-slate-800 shadow-sm hover:shadow-md hover:shadow-blue-900/20 transition-all bg-slate-900/50">
                <div className="p-4 bg-blue-900/30 rounded-full text-blue-500">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-white">Cloud Sync</h3>
                <p className="text-slate-400">
                  Powered by Supabase. Your data is safe and accessible from any device—phone, tablet, or desktop.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 bg-slate-900 border-t border-slate-800">
          <div className="container px-4 text-center">
            <div className="max-w-2xl mx-auto space-y-4">
              <Sparkles className="h-8 w-8 text-yellow-500 mx-auto" />
              <blockquote className="text-2xl font-medium text-slate-200 italic">
                "I used to wonder where all my Angpao money went. With this tool, I realized I'm actually rich!"
              </blockquote>
              <div className="font-bold text-white">— A Happy User</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-6 bg-slate-950 border-t border-slate-800">
        <div className="container px-4 md:px-6 mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2026 My Angpao. Gong Xi Fa Cai!</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-300 transition-colors">Contact Us</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}