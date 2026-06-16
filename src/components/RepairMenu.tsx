import React from 'react';

interface RepairMenuProps {
  x: number;
  y: number;
  onNormalRepair: () => void;
  onEmergencyRepair: () => void;
  onClose: () => void;
  isFatigued: boolean;
  emergencyRepairCount: number;
}

export const RepairMenu: React.FC<RepairMenuProps> = ({
  onNormalRepair,
  onEmergencyRepair,
  onClose,
  isFatigued,
  emergencyRepairCount,
}) => {
  return (
    <div
      className="absolute z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-2xl border border-white/60 overflow-hidden">
        <div className="px-3 py-2 bg-gradient-to-r from-orange-400 to-amber-500 text-white text-xs font-bold text-center">
          🔧 选择维修方式
        </div>
        <button
          onClick={() => {
            onNormalRepair();
            onClose();
          }}
          className="w-full px-3 py-2.5 text-left hover:bg-green-50 transition-colors flex items-center gap-2 border-b border-gray-100"
        >
          <span className="text-base">🛠️</span>
          <div>
            <p className="text-xs font-semibold text-gray-800">普通维修</p>
            <p className="text-[10px] text-gray-500">恢复正常运转</p>
          </div>
        </button>
        <button
          onClick={() => {
            onEmergencyRepair();
            onClose();
          }}
          className={`w-full px-3 py-2.5 text-left transition-colors flex items-center gap-2 ${
            isFatigued
              ? 'hover:bg-red-50 opacity-80'
              : 'hover:bg-orange-50'
          }`}
        >
          <span className="text-base">⚡</span>
          <div>
            <p className={`text-xs font-semibold ${isFatigued ? 'text-red-600' : 'text-orange-600'}`}>
              紧急维修
            </p>
            <p className="text-[10px] text-gray-500">
              {isFatigued
                ? `疲劳中！满意度↓ 蓄电量↓ (x${emergencyRepairCount})`
                : '立刻恢复，消耗蓄电量 & 降低满意度'}
            </p>
          </div>
        </button>
      </div>
    </div>
  );
};
