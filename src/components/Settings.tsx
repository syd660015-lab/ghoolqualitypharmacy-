import React, { useState } from 'react';
import { Settings as SettingsIcon, Building2, Save, Trash2, Edit3 } from 'lucide-react';
import { motion } from 'motion/react';

interface SettingsProps {
  facilityName: string;
  setFacilityName: (name: string) => void;
}

export const Settings: React.FC<SettingsProps> = ({ facilityName, setFacilityName }) => {
  const [tempName, setTempName] = useState(facilityName);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    setFacilityName(tempName);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (confirm('هل أنت متأكد من حذف اسم المنشأة؟ سيتم تعيين اسم افتراضي.')) {
      setFacilityName('منشأة صحية غير معرفة');
      setTempName('منشأة صحية غير معرفة');
      setIsEditing(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm border-t-4 border-t-slate-900">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-slate-100 rounded-lg">
            <SettingsIcon size={20} className="text-slate-600" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">إعدادات المنظمة</h1>
        </div>

        <div className="max-w-xl space-y-6">
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 italic">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Building2 size={16} className="text-blue-500" />
                <span className="text-sm font-bold text-slate-700 uppercase tracking-widest">اسم المنشأة الصحية</span>
              </div>
              {!isEditing && (
                <div className="flex gap-2">
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button 
                    onClick={handleDelete}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              )}
            </div>

            {isEditing ? (
              <div className="space-y-3">
                <input 
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="w-full p-2.5 text-sm font-bold rounded border border-blue-200 focus:ring-1 focus:ring-blue-500 outline-none bg-white font-sans"
                  placeholder="أدخل اسم المنشأة..."
                  dir="rtl"
                />
                <div className="flex gap-2">
                  <button 
                    onClick={handleSave}
                    className="flex-1 bg-blue-600 text-white py-2 rounded text-[10px] uppercase font-black tracking-widest hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Save size={14} /> حفظ التغييرات
                  </button>
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 bg-white border border-slate-200 text-slate-500 rounded text-[10px] uppercase font-black tracking-widest hover:bg-slate-50 transition-colors"
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-lg font-black text-slate-900 not-italic">{facilityName}</p>
            )}
          </div>

          <div className="pt-6 border-t border-slate-100">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">معلومات النظام</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 rounded border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase mb-1">الإصدار</p>
                <p className="text-xs font-bold text-slate-800">Quality-Tech v2.4.0</p>
              </div>
              <div className="p-3 bg-slate-50 rounded border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase mb-1">آخر مزامنة</p>
                <p className="text-xs font-bold text-slate-800">اليوم، 11:20 صباحاً</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
