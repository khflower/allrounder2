
import React from 'react';
import { Character, LevelData } from '../types';
import { CLASSES } from '../constants';

interface LevelTableProps {
  characters: Character[];
  levels: LevelData;
  classMaxLevels: Record<string, number>;
  characterRequirements: Record<string, number>;
  onUpdateLevel: (charId: string, classId: string, level: number) => void;
  onAddCharacter: () => void;
  onRemoveCharacter: (id: string) => void;
  onUpdateCharacterName: (id: string, name: string) => void;
}

const LevelTable: React.FC<LevelTableProps> = ({
  characters,
  levels,
  classMaxLevels,
  characterRequirements,
  onUpdateLevel,
  onAddCharacter,
  onRemoveCharacter,
  onUpdateCharacterName,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead className="bg-slate-950/80 sticky top-0 z-10">
          <tr>
            <th className="p-4 text-left border-b border-slate-800 w-48 min-w-[150px]">
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 uppercase">Class Name</span>
                <span className="text-sm font-bold">클래스명</span>
              </div>
            </th>
            {characters.map((char) => (
              <th key={char.id} className="p-4 border-b border-slate-800 min-w-[140px] group">
                <div className="flex flex-col items-center gap-1">
                  <input
                    type="text"
                    value={char.name}
                    onChange={(e) => onUpdateCharacterName(char.id, e.target.value)}
                    className="bg-transparent border-b border-transparent hover:border-slate-600 focus:border-blue-500 text-center text-sm font-bold focus:outline-none transition-colors w-full text-blue-300"
                  />
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] text-emerald-500 font-medium">필요 흔적</span>
                    <span className="text-xs text-emerald-400 font-bold">
                      {Math.ceil(characterRequirements[char.id] || 0).toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={() => onRemoveCharacter(char.id)}
                    className="opacity-0 group-hover:opacity-100 text-[10px] text-red-500 hover:text-red-400 transition-opacity mt-1"
                  >
                    삭제
                  </button>
                </div>
              </th>
            ))}
            <th className="p-4 border-b border-slate-800 min-w-[120px]">
              <button
                onClick={onAddCharacter}
                className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded text-xs font-bold transition-colors text-blue-400"
              >
                + 캐릭터 추가
              </button>
            </th>
            <th className="p-4 text-center border-b border-slate-800 bg-blue-900/20 w-32">
              <div className="flex flex-col items-center">
                <span className="text-xs text-blue-400 uppercase">Max Level</span>
                <span className="text-sm font-bold text-blue-300">최대 레벨</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {CLASSES.map((cls) => (
            <tr key={cls.id} className="hover:bg-slate-800/30 transition-colors">
              <td className="p-4 font-semibold text-slate-300 text-sm">
                {cls.name}
              </td>
              {characters.map((char) => {
                const currentLevel = levels[char.id]?.[cls.id] || 0;
                const isMax = currentLevel > 0 && currentLevel === classMaxLevels[cls.id];
                
                return (
                  <td key={char.id} className="p-2">
                    <input
                      type="number"
                      value={currentLevel === 0 ? '' : currentLevel}
                      placeholder="0"
                      onChange={(e) => onUpdateLevel(char.id, cls.id, parseInt(e.target.value) || 0)}
                      className={`w-full bg-slate-900/50 border rounded-lg p-2 text-center text-sm transition-all focus:ring-1 focus:ring-blue-500 focus:outline-none ${
                        isMax 
                          ? 'border-emerald-500/50 text-emerald-400 font-bold shadow-[0_0_10px_rgba(16,185,129,0.1)]' 
                          : 'border-slate-700 text-slate-400'
                      }`}
                    />
                  </td>
                );
              })}
              <td className="p-2">
                {/* Spacer */}
              </td>
              <td className="p-4 text-center bg-blue-900/10 font-black text-lg text-blue-400">
                {classMaxLevels[cls.id] || 0}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-slate-900/80">
            <td className="p-6 font-bold text-right" colSpan={characters.length + 2}>
              <span className="text-slate-400 mr-4">전체 합계:</span>
            </td>
            <td className="p-6 text-center text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              {Object.values(classMaxLevels).reduce((s: number, v: number) => s + v, 0)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default LevelTable;
