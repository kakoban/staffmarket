import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { toast } from '../../components/Toaster';
import { ArrowRight, ImagePlus, Loader2, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export function AddProduct() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [stockQuantity, setStockQuantity] = useState('0');
  
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...filesArray]);
      
      const newPreviews = filesArray.map(file => URL.createObjectURL(file));
      setPreviewUrls((prev) => [...prev, ...newPreviews]);
    }
    // reset input so same files can be chosen again if needed
    e.target.value = '';
  };

  const removeImage = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setPreviewUrls(prev => {
      const newUrls = [...prev];
      URL.revokeObjectURL(newUrls[index]);
      newUrls.splice(index, 1);
      return newUrls;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      toast.error('سرویس دیتابیس تنظیم نشده است');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) throw new Error('کاربر وارد نشده است');

      const { data: storeData, error: storeError } = await supabase
        .from('stores')
        .select('id')
        .eq('user_id', user.id)
        .single();
        
      if (storeError || !storeData) {
        toast.error('لطفاً ابتدا پروفایل فروشگاه خود را تکمیل کنید.');
        setIsSubmitting(false);
        return;
      }

      const uploadedImageUrls: string[] = [];
      for (const file of selectedFiles) {
        const fileExt = file.name.split('.').pop();
        const safeName = file.name.replace(/[^a-zA-Z0-9-_]/g, '');
        const filePath = `${user.id}/${Date.now()}_${safeName}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from('product_images')
          .upload(filePath, file);
          
        if (uploadError) {
          throw new Error(`خطا در آپلود تصویر: ${uploadError.message}`);
        }
        
        const { data: publicUrlData } = supabase.storage
          .from('product_images')
          .getPublicUrl(filePath);
          
        uploadedImageUrls.push(publicUrlData.publicUrl);
      }

      const { error: insertError } = await supabase
        .from('products')
        .insert({
          store_id: storeData.id,
          user_id: user.id,
          title,
          description,
          category,
          price: parseInt(price, 10),
          stock_quantity: parseInt(stockQuantity, 10),
          images: uploadedImageUrls,
          status: 'pending'
        });

      if (insertError) throw insertError;
      
      toast.success('محصول با موفقیت ثبت شد و در انتظار تایید است');
      
      setTitle('');
      setDescription('');
      setCategory('');
      setPrice('');
      setStockQuantity('0');
      setSelectedFiles([]);
      previewUrls.forEach(url => URL.revokeObjectURL(url));
      setPreviewUrls([]);
      
    } catch (error: any) {
      console.error('Error adding product:', error);
      if (error.message === 'Failed to fetch' || error.message?.includes('fetch')) {
         toast.info('حالت آفلاین: درخواست محصول ذخیره نشد.');
      } else {
         toast.error(error.message || 'خطا در ثبت محصول');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <div className="flex items-center gap-4 mb-8 text-sm">
        <button 
          onClick={() => navigate('/products')}
          className="text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1"
        >
          <ArrowRight className="w-4 h-4" />
          بازگشت به لیست محصولات
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-800">ثبت محصول جدید</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8">
          
          <section className="space-y-6">
            <h3 className="font-bold text-slate-700 pb-2 border-b border-slate-100 mb-4">اطلاعات پایه</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="col-span-full">
                <label className="block text-sm font-medium text-slate-700 mb-1">عنوان محصول <span className="text-red-500">*</span></label>
                <Input 
                  required 
                  placeholder="مثال: قاب سیلیکونی آیفون 13 پرو مکس" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              
              <div className="col-span-full md:col-span-1">
                <label className="block text-sm font-medium text-slate-700 mb-1">دسته‌بندی <span className="text-red-500">*</span></label>
                <select 
                  required 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-10 rounded-md border border-slate-300 bg-white px-3 text-sm focus-visible:outline-none focus:ring-2 focus:border-primary-500"
                >
                  <option value="">انتخاب کنید...</option>
                  <option value="موبایل و تبلت">موبایل و تبلت</option>
                  <option value="لوازم جانبی">لوازم جانبی</option>
                  <option value="قطعات الکترونیک">قطعات الکترونیک</option>
                  <option value="ابزارآلات">ابزارآلات</option>
                </select>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="font-bold text-slate-700 pb-2 border-b border-slate-100 mb-4">موجودی و قیمت‌گذاری</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">قیمت فروش (تومان) <span className="text-red-500">*</span></label>
                <Input 
                  type="number" 
                  required 
                  dir="ltr" 
                  className="text-right font-mono" 
                  placeholder="0" 
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">موجودی انبار (عدد) <span className="text-red-500">*</span></label>
                <Input 
                  type="number" 
                  required 
                  dir="ltr" 
                  className="text-right font-mono" 
                  placeholder="0" 
                  value={stockQuantity}
                  onChange={(e) => setStockQuantity(e.target.value)}
                />
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="font-bold text-slate-700 pb-2 border-b border-slate-100 mb-4">ویژگی‌ها و جزئیات</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">شرح کامل محصول <span className="text-red-500">*</span></label>
                <textarea 
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 resize-none min-h-[150px]"
                  placeholder="ویژگی‌ها، کارایی، ابعاد و توضیحات کامل محصول..."
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="font-bold text-slate-700 pb-2 border-b border-slate-100 mb-4">تصاویر محصول</h3>
            <p className="text-sm text-slate-500 mb-2">حداقل یک تصویر با کیفیت بالا آپلود کنید. (فرمت‌های مجاز: JPG, PNG)</p>
            
            <div className="flex flex-wrap gap-4 pb-4">
               {previewUrls.map((url, i) => (
                 <div key={i} className="relative w-32 h-32 flex-shrink-0 border border-slate-200 rounded-xl overflow-hidden group">
                   <img src={url} alt={`Preview ${i}`} className="w-full h-full object-cover" />
                   <button 
                     type="button" 
                     onClick={() => removeImage(i)}
                     className="absolute top-2 right-2 bg-white/90 p-1 rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                   >
                     <X className="w-4 h-4" />
                   </button>
                 </div>
               ))}
               
               <label className="w-32 h-32 flex-shrink-0 border-2 border-dashed border-primary-300 bg-primary-50 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-primary-100 transition-colors text-primary-600">
                  <ImagePlus className="w-8 h-8 mb-2" />
                  <span className="text-xs font-bold font-sans text-center">افزودن تصویر</span>
                  <input type="file" required={selectedFiles.length === 0} accept="image/*" multiple onChange={handleFileChange} className="hidden" />
               </label>
            </div>
          </section>

          <div className="border-t border-slate-200 pt-6 mt-8 flex flex-col-reverse sm:flex-row gap-4 sm:items-center sm:justify-between sticky bottom-0 bg-white/80 backdrop-blur pb-4">
            <Button type="button" variant="ghost" onClick={() => navigate('/products')}>
              انصراف
            </Button>
            <Button type="submit" size="lg" disabled={isSubmitting} className="min-w-[200px] gap-2 shadow-lg shadow-primary-500/30">
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSubmitting ? 'در حال ثبت...' : 'ثبت و ارسال برای بررسی'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
