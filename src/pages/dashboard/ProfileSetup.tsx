import React, { useState, useEffect } from 'react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { toast } from '../../components/Toaster';
import { supabase } from '../../lib/supabase';
import { Store, Loader2 } from 'lucide-react';

export function ProfileSetup() {
  const [storeName, setStoreName] = useState('');
  const [address, setAddress] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [description, setDescription] = useState('');
  const [licenseUrl, setLicenseUrl] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      if (!supabase) {
        setIsLoading(false);
        return;
      }
      
      
      try {
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        
        if (user) {
          const { data, error } = await supabase
            .from('stores')
            .select('*')
            .eq('user_id', user.id)
            .single();
            
          if (data && !error) {
            setStoreName(data.store_name || '');
            setAddress(data.address || '');
            setContactInfo(data.contact_info || '');
            setDescription(data.description || '');
            setLicenseUrl(data.license_url || '');
            return;
          }
        }
      } catch (error: any) {
        console.error('Error loading profile from DB:', error);
      } 
      
      // Fallback to local storage
      const savedProfile = localStorage.getItem('staffmarket_store_profile');
      if (savedProfile) {
        try {
          const parsed = JSON.parse(savedProfile);
          setStoreName(parsed.store_name || '');
          setAddress(parsed.address || '');
          setContactInfo(parsed.contact_info || '');
          setDescription(parsed.description || '');
          setLicenseUrl(parsed.license_url || '');
        } catch(e) {}
      }
      
      setIsLoading(false);
    }
    
    loadProfile();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!supabase) {
      toast.error('سرویس دیتابیس در دسترس نیست');
      return;
    }
    
    setIsSaving(true);
    
    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError && !authError.message.includes('session missing')) {
         console.warn('Auth check issue:', authError);
      }

      if (user) {
        const { error } = await supabase
          .from('stores')
          .upsert({
            user_id: user.id,
            store_name: storeName,
            address,
            contact_info: contactInfo,
            description,
            license_url: licenseUrl
          }, { onConflict: 'user_id' });
          
        if (error) throw error;
      } else {
        // Mock save if user doesn't exist
        throw new Error('Fallback to local storage');
      }
      
      toast.success('پروفایل با موفقیت ذخیره شد');
    } catch (error: any) {
      console.error('Save error (fallback triggered):', error);
      
      // Save locally as a fallback
      localStorage.setItem('staffmarket_store_profile', JSON.stringify({
        store_name: storeName,
        address,
        contact_info: contactInfo,
        description,
        license_url: licenseUrl
      }));
      
      toast.success('پروفایل بصورت آفلاین ذخیره شد (حالت تستی)');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto flex justify-center items-center py-20">
        <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">تکمیل اطلاعات فروشگاه</h2>
            <p className="text-sm text-slate-500 mt-1">
              برای شروع فروش، اطلاعات دقیق کسب‌وکار خود را وارد کنید. این اطلاعات به خریداران نمایش داده می‌شود.
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="p-6 md:p-8 space-y-8">
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">نام فروشگاه یا شرکت <span className="text-red-500">*</span></label>
                <Input 
                  required 
                  placeholder="مثال: بازرگانی محمدی" 
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">شماره تماس پشتیبانی <span className="text-red-500">*</span></label>
                <Input 
                  required 
                  dir="ltr" 
                  className="text-right" 
                  placeholder="021-xxxxxxxx" 
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">لینک یا آدرس آپلود جواز کسب (موقت)</label>
                <Input 
                  dir="ltr" 
                  className="text-left" 
                  placeholder="https://..." 
                  value={licenseUrl}
                  onChange={(e) => setLicenseUrl(e.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-col">
               <label className="block text-sm font-medium text-slate-700 mb-1">توضیحات کسب‌وکار <span className="text-red-500">*</span></label>
               <textarea 
                 className="flex-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 resize-none min-h-[120px]"
                 placeholder="زمینه فعالیت، سوابق، و توانمندی‌های تامین خود را شرح دهید..."
                 required
                 value={description}
                 onChange={(e) => setDescription(e.target.value)}
               ></textarea>
            </div>
          </div>

          <div className="col-span-full">
            <label className="block text-sm font-medium text-slate-700 mb-1">آدرس کامل دفتر / انبار <span className="text-red-500">*</span></label>
            <Input 
              required 
              placeholder="استان، شهر، خیابان..." 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-slate-100">
            <Button type="submit" size="lg" disabled={isSaving || isLoading} className="w-full sm:w-auto px-12 gap-2">
              {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSaving ? 'در حال ذخیره...' : 'ذخیره اطلاعات'}
            </Button>
            <Button type="button" variant="ghost" size="lg" className="w-full sm:w-auto">انصراف</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
