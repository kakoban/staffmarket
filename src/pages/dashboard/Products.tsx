import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { Button } from '../../components/Button';
import { Plus, Search, Filter, Edit, Trash2, Loader2 } from 'lucide-react';
import { Input } from '../../components/Input';
import { supabase } from '../../lib/supabase';

export function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      if (!supabase) {
        setIsLoading(false);
        return;
      }
      
      try {
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) throw new Error('کاربر وارد نشده است');

        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        
        if (data) setProducts(data);
      } catch (error: any) {
        console.error('Error fetching products:', error);
      } finally {
        setIsLoading(false);
      }
    }
    
    loadProducts();
  }, []);

  const formatPrice = (price: number) => new Intl.NumberFormat('fa-IR').format(price);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">لیست محصولات</h2>
          <p className="text-sm text-slate-500 mt-1">شما {products.length} محصول ثبت شده در سیستم دارید.</p>
        </div>
        <Link to="/products/new">
          <Button className="gap-2">
            <Plus className="w-5 h-5" />
            افزودن محصول جدید
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
         <div className="relative flex-1">
           <Search className="w-5 h-5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
           <Input placeholder="جستجوی نام یا شناسه محصول..." className="pr-10" />
         </div>
         <div className="flex gap-2">
           <select className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm focus-visible:outline-none focus:ring-2 focus:border-primary-500">
             <option value="">همه دسته‌بندی‌ها</option>
             <option value="digital">کالای دیجیتال</option>
             <option value="accessories">لوازم جانبی</option>
           </select>
           <select className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm focus-visible:outline-none focus:ring-2 focus:border-primary-500">
             <option value="">وضعیت نمایش</option>
             <option value="approved">تایید شده</option>
             <option value="pending">در انتظار</option>
           </select>
           <Button variant="outline" size="icon">
             <Filter className="w-4 h-4" />
           </Button>
         </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500">
            <Loader2 className="w-8 h-8 animate-spin mb-4 text-primary-500" />
            <p>در حال دریافت اطلاعات محصولات...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500">
            <p className="mb-4 text-lg">شما هنوز هیچ محصولی ثبت نکرده‌اید.</p>
            <Link to="/products/new">
              <Button className="gap-2">
                <Plus className="w-5 h-5" />
                ثبت اولین محصول
              </Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 font-bold">نام محصول</th>
                  <th className="px-6 py-4 font-bold">دسته‌بندی</th>
                  <th className="px-6 py-4 font-bold">قیمت (تومان)</th>
                  <th className="px-6 py-4 font-bold">موجودی</th>
                  <th className="px-6 py-4 font-bold">وضعیت</th>
                  <th className="px-6 py-4 font-bold text-center">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {products.map((item) => (
                  <tr key={item.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {item.images && item.images.length > 0 ? (
                          <div className="w-10 h-10 rounded shadow-sm overflow-hidden flex-shrink-0 border border-slate-200">
                            <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded bg-slate-100 flex-shrink-0 border border-slate-200"></div>
                        )}
                        <span className="font-bold text-slate-900 line-clamp-1">{item.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{item.category}</td>
                    <td className="px-6 py-4 font-mono font-medium text-slate-900">{formatPrice(item.price)}</td>
                    <td className="px-6 py-4">
                      {item.stock_quantity > 0 ? (
                        <span className="font-medium">{item.stock_quantity} عدد</span>
                      ) : (
                        <span className="text-red-500 font-medium">ناموجود</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {item.status === 'approved' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">تایید شده</span>}
                      {item.status === 'pending' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">در انتظار بررسی</span>}
                      {item.status === 'rejected' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">رد شده</span>}
                    </td>
                    <td className="px-6 py-4 flex justify-center gap-2">
                       <button className="text-slate-400 hover:text-blue-500 transition-colors" title="ویرایش">
                         <Edit className="w-5 h-5" />
                       </button>
                       <button className="text-slate-400 hover:text-red-500 transition-colors" title="حذف">
                         <Trash2 className="w-5 h-5" />
                       </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
