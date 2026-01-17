import React from 'react';

interface MockScreenProps {
  variant: 'dashboard' | 'details' | 'success';
  className?: string;
}

export const MockScreen: React.FC<MockScreenProps> = ({ variant, className = "" }) => {
  return (
    <div className={`bg-[#FDFBF7] rounded-xl overflow-hidden border-2 border-[#2C2520]/10 flex flex-col shadow-sm ${className}`}>
      {/* Mini Header */}
      <div className="h-4 bg-[#EBE5DA] border-b border-[#2C2520]/5 flex items-center px-2 gap-1 flex-shrink-0">
        <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
      </div>
      
      <div className="flex flex-1 overflow-hidden">
        {/* Mini Sidebar */}
        <div className="w-10 bg-[#EBE5DA]/50 border-r border-[#2C2520]/5 flex flex-col items-center py-2 gap-2 flex-shrink-0">
            <div className="w-4 h-4 rounded bg-[#2C2520]/20"></div>
            <div className="w-4 h-0.5 rounded bg-[#2C2520]/10"></div>
            <div className="w-4 h-0.5 rounded bg-[#2C2520]/10"></div>
        </div>
        
        {/* Content */}
        <div className="flex-1 p-3 flex flex-col gap-2 overflow-hidden relative">
          {variant === 'dashboard' && (
            <>
              <div className="flex gap-2">
                <div className="w-1/3 h-10 rounded-lg bg-[#EBCDA6]/30"></div>
                <div className="w-1/3 h-10 rounded-lg bg-[#EBCDA6]/30"></div>
                <div className="w-1/3 h-10 rounded-lg bg-[#EBCDA6]/30"></div>
              </div>
              <div className="flex gap-2 flex-1 min-h-0">
                 <div className="flex-1 rounded-lg bg-[#EBE5DA]/30 p-1 gap-1 flex flex-col">
                    <div className="h-6 w-full bg-white rounded border border-[#2C2520]/5"></div>
                    <div className="h-6 w-full bg-white rounded border border-[#2C2520]/5"></div>
                 </div>
                 <div className="flex-1 rounded-lg bg-[#EBE5DA]/30"></div>
                 <div className="flex-1 rounded-lg bg-[#EBE5DA]/30"></div>
              </div>
            </>
          )}

          {variant === 'details' && (
            <>
              <div className="h-4 w-1/2 bg-[#2C2520]/10 rounded mb-2"></div>
              <div className="flex-1 bg-white rounded-lg border border-[#2C2520]/5 p-2 flex flex-col gap-2 min-h-0">
                 <div className="flex justify-between">
                    <div className="w-10 h-10 rounded-full bg-[#EBCDA6]"></div>
                    <div className="w-16 h-6 rounded bg-[#2C2520]/10"></div>
                 </div>
                 <div className="w-full h-2 bg-[#2C2520]/5 rounded"></div>
                 <div className="w-2/3 h-2 bg-[#2C2520]/5 rounded"></div>
                 <div className="mt-auto flex justify-end gap-1">
                    <div className="w-12 h-5 rounded bg-[#2C2520] opacity-80"></div>
                 </div>
              </div>
            </>
          )}

          {variant === 'success' && (
            <div className="flex-1 flex flex-col items-center justify-center gap-2">
               <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center border border-green-200">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
               </div>
               <div className="w-20 h-2 bg-[#2C2520]/20 rounded"></div>
               <div className="w-12 h-4 bg-[#2C2520] rounded mt-1"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};