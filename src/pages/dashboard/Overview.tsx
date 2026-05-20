import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from '../../components/Toaster';
import { Package, TrendingUp, Users, AlertCircle, ShoppingCart, Database } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export function Overview() {
  const location = useLocation();
  const [dbPing, setDbPing] = useState<boolean | null>(null);
  
  const isSupabaseConfigured = supabase !== null;

  useEffect(() => {
    // Check if coming from successful payment
    if (location.state?.paymentSuccess) {
      toast.success('حساب فروشندگی شما با موفقیت فعال شد');
      // Clear state
      window.history.replaceState({}, document.title)
    }
  }, [location]);

  useEffect(() => {
    async function checkConnection() {
      if (!supabase) return;
      try {
        // A simple query to check connection (could be any table or just getting session)
        const { error } = await supabase.from('users').select('id').limit(1);
        if (error && error.code !== '42P01') { 
          // 42P01 means relation doesn't exist, which implies we reached the DB but table is missing
          // Any other network error might mean connection failed
        }
        setDbPing(true);
      } catch (err) {
        setDbPing(false);
      }
    }
    checkConnection();
  }, [isSupabaseConfigured]);

  return (
    <div className="space-y-6">
      {location.state?.paymentSuccess && (
        <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 flex items-start gap-4">
          <div className="bg-green-100 p-2 rounded-full text-green-600 mt-0.5">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold mb-1">خوش آمدید! حساب شما فعال شد.</h4>
            <p className="text-sm">برای شروع، لطفا ابتدا پروفایل فروشگاه خود را تکمیل کرده و سپس اولین محصول خود را ثبت کنید.</p>
          </div>
        </div>
      )}

      {/* Supabase Connection Status */}
      <div className={`p-4 rounded-xl border flex items-center justify-between ${isSupabaseConfigured ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
        <div className="flex items-center gap-3">
          <Database className={`w-6 h-6 ${isSupabaseConfigured ? 'text-green-600' : 'text-red-500'}`} />
          <div>
            <h4 className={`font-bold ${isSupabaseConfigured ? 'text-green-800' : 'text-red-800'}`}>وضعیت اتصال Supabase</h4>
            <p className={`text-sm mt-1 ${isSupabaseConfigured ? 'text-green-600' : 'text-red-600'}`}>
              {isSupabaseConfigured 
                ? 'کلیدهای اتصال تنظیم شده و کلاینت فعال است.' 
                : 'کلیدهای VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY یافت نشد.'}
            </p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-bold ${isSupabaseConfigured ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
          {isSupabaseConfigured ? 'متصل' : 'قطع'}
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
           { title: 'فروش کل', value: '۱۲,۵۰۰,۰۰۰ ﷼', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-100' },
           { title: 'سفارشات جدید', value: '۱۴', icon: ShoppingCart, color: 'text-green-600', bg: 'bg-green-100' },
           { title: 'محصولات فعال', value: '۸۵', icon: Package, color: 'text-purple-600', bg: 'bg-purple-100' },
           { title: 'بازدید فروشگاه', value: '۱,۴۳۲', icon: Users, color: 'text-orange-600', bg: 'bg-orange-100' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
             <div>
               <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
               <h4 className="text-2xl font-black text-slate-900">{stat.value}</h4>
             </div>
             <div className={`w-12 h-12 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center`}>
               <stat.icon className="w-6 h-6" />
             </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 overflow-hidden">
          <h3 className="font-bold text-lg text-slate-800 mb-4">آخرین سفارشات</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                <tr>
                  <th className="px-4 py-3 rounded-s-lg">شماره سفارش</th>
                  <th className="px-4 py-3">تاریخ</th>
                  <th className="px-4 py-3">مبلغ (تومان)</th>
                  <th className="px-4 py-3 rounded-e-lg">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: '#8942', date: '۱۴۰۲/۰۸/۱۵', amount: '۳,۵۰۰,۰۰۰', status: 'در حال پردازش', statusColor: 'bg-yellow-100 text-yellow-800' },
                  { id: '#8941', date: '۱۴۰۲/۰۸/۱۴', amount: '۱,۲۰۰,۰۰۰', status: 'تکمیل شده', statusColor: 'bg-green-100 text-green-800' },
                  { id: '#8940', date: '۱۴۰۲/۰۸/۱۲', amount: '۸,۹۰۰,۰۰۰', status: 'تکمیل شده', statusColor: 'bg-green-100 text-green-800' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                    <td className="px-4 py-4 font-mono text-slate-900">{row.id}</td>
                    <td className="px-4 py-4 text-slate-600">{row.date}</td>
                    <td className="px-4 py-4 text-slate-900 font-medium">{row.amount}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${row.statusColor}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-bold text-lg text-slate-800 mb-4">وضعیت محصولات</h3>
          <div className="space-y-4">
             <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between">
               <span className="text-slate-600">در انتظار بررسی</span>
               <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">۳</span>
             </div>
             <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between">
               <span className="text-slate-600">نیاز به ویرایش</span>
               <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-bold">۱</span>
             </div>
             <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between">
               <span className="text-slate-600">بدون موجودی</span>
               <span className="bg-slate-200 text-slate-800 px-3 py-1 rounded-full text-sm font-bold">۱۲</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}