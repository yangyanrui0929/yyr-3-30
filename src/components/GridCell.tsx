import React, { useState } from 'react';
import { GridCell as GridCellType, ToolType } from '../utils/constants';
import { Building } from './Building';
import { RepairMenu } from './RepairMenu';

interface GridCellProps {
  cell: GridCellType;
  selectedTool: ToolType;
  onClick: () => void;
  onRightClick: (e: React.MouseEvent) => void;
  onNormalRepair: () => void;
  onEmergencyRepair: () => void;
  isFatigued: boolean;
  emergencyRepairCount: number;
}

export const GridCellComponent: React.FC<GridCellProps> = ({
  cell,
  selectedTool,
  onClick,
  onRightClick,
  onNormalRepair,
  onEmergencyRepair,
  isFatigued,
  emergencyRepairCount,
}) => {
  const [showRepairMenu, setShowRepairMenu] = useState(false);
  const isEmpty = cell.type === 'empty';
  const canPlace = isEmpty && selectedTool !== 'remove';
  const canRemove = !isEmpty && selectedTool === 'remove';
  const canRepair = cell.faulty;

  const handleClick = () => {
    if (canRepair) {
      setShowRepairMenu(true);
    } else {
      onClick();
    }
  };

  return (
    <div
      onClick={handleClick}
      onContextMenu={onRightClick}
      className={`
        relative w-14 h-14 border border-green-600/30 cursor-pointer
        transition-all duration-150 select-none
        ${isEmpty ? 'bg-green-400/40 hover:bg-green-300/60' : 'bg-green-500/50'}
        ${canPlace ? 'hover:ring-2 hover:ring-blue-400 hover:ring-inset' : ''}
        ${canRemove ? 'hover:ring-2 hover:ring-red-400 hover:ring-inset' : ''}
        ${canRepair ? 'ring-2 ring-orange-400 ring-inset animate-pulse' : ''}
        ${cell.powered && !cell.faulty ? 'bg-green-400/60' : ''}
      `}
      style={{
        borderRadius: '4px',
      }}
    >
      <Building cell={cell} />
      {canRepair && !showRepairMenu && (
        <div className="absolute inset-0 flex items-center justify-center bg-orange-500/20 z-10">
          <span className="text-xs font-bold text-white drop-shadow-lg">🔧维修</span>
        </div>
      )}
      {showRepairMenu && canRepair && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={(e) => {
              e.stopPropagation();
              setShowRepairMenu(false);
            }}
          />
          <RepairMenu
            x={cell.x}
            y={cell.y}
            onNormalRepair={onNormalRepair}
            onEmergencyRepair={onEmergencyRepair}
            onClose={() => setShowRepairMenu(false)}
            isFatigued={isFatigued}
            emergencyRepairCount={emergencyRepairCount}
          />
        </>
      )}
    </div>
  );
};
