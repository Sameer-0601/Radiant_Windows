import React from 'react';
import { Layers, Check } from 'lucide-react';

export const ProductSelector = ({
  products,
  activeProduct,
  onSelectProduct,
  activeVariant,
  onSelectVariant
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-[#E31B23]" />
          <span>Select Architectural System</span>
        </span>
        <span className="text-[11px] font-mono text-red-400">
          2 Core Systems
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {products.map((prod) => {
          const isSelected = activeProduct.id === prod.id;
          return (
            <button
              key={prod.id}
              onClick={() => onSelectProduct(prod)}
              className={`p-3.5 rounded-xl text-left transition-all duration-300 relative border flex flex-col justify-between ${
                isSelected
                  ? 'bg-gradient-to-br from-[#E31B23]/15 to-transparent border-[#E31B23] ring-1 ring-[#E31B23]/40 shadow-lg shadow-red-950/20'
                  : 'bg-white/[0.03] border-white/10 hover:border-white/20 hover:bg-white/[0.05]'
              }`}
            >
              <div className="flex justify-between items-start w-full mb-2">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/10 text-slate-300">
                  {prod.profileCode}
                </span>
                {isSelected && (
                  <span className="w-4 h-4 rounded-full bg-[#E31B23] text-white flex items-center justify-center text-[10px] shadow">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}
              </div>

              <div>
                <div className="text-white font-bold text-xs sm:text-sm">
                  {prod.shortName}
                </div>
                <div className="text-[11px] text-slate-400 font-light mt-0.5 line-clamp-1">
                  {prod.chambers} • {prod.depth}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Panel / Track Configuration Selector */}
      {activeProduct.variants && activeProduct.variants.length > 0 && (
        <div className="pt-2 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              {activeProduct.id === 'casement' ? 'Panel Configuration' : 'Track Configuration'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {activeProduct.variants.map((variant) => {
              const isVarSelected = activeVariant?.id === variant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => onSelectVariant && onSelectVariant(variant)}
                  className={`p-2.5 rounded-xl text-left transition-all border ${
                    isVarSelected
                      ? 'bg-[#E31B23]/15 border-[#E31B23] text-white'
                      : 'bg-white/[0.02] border-white/10 text-slate-300 hover:border-white/25'
                  }`}
                >
                  <div className="text-xs font-bold">{variant.label}</div>
                  <div className="text-[10px] text-slate-400 leading-snug mt-0.5 line-clamp-2">
                    {variant.shortDesc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
