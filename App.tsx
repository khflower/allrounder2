
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Character, LevelData, ProgressState } from './types';
import { CLASSES, TARGET_TOTAL_LEVEL, CUMULATIVE_COSTS } from './constants';
import LevelTable from './components/LevelTable';
import Dashboard from './components/Dashboard';
import DataManagement from './components/DataManagement';

const STORAGE_KEY = 'master_of_all_calculator_data';

const App: React.FC = () => {
  const [state, setState] = useState<ProgressState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved data", e);
      }
    }
    return {
      characters: [{ id: 'char-1', name: '캐릭터 1' }],
      levels: {}
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const handleAddCharacter = useCallback(() => {
    const newId = `char-${Date.now()}`;
    setState(prev => ({
      ...prev,
      characters: [...prev.characters, { id: newId, name: `캐릭터 ${prev.characters.length + 1}` }]
    }));
  }, []);

  const handleRemoveCharacter = useCallback((id: string) => {
    if (state.characters.length <= 1) {
      alert("최소 한 개의 캐릭터는 유지해야 합니다.");
      return;
    }
    if (confirm("정말 이 캐릭터 정보를 삭제하시겠습니까?")) {
      setState(prev => {
        const newLevels = { ...prev.levels };
        delete newLevels[id];
        return {
          characters: prev.characters.filter(c => c.id !== id),
          levels: newLevels
        };
      });
    }
  }, [state.characters.length]);

  const handleUpdateLevel = useCallback((charId: string, classId: string, level: number) => {
    const safeLevel = Math.max(0, Math.min(65, level)); // 최대 65레벨로 제한 (데이터 기준)
    setState(prev => ({
      ...prev,
      levels: {
        ...prev.levels,
        [charId]: {
          ...(prev.levels[charId] || {}),
          [classId]: safeLevel
        }
      }
    }));
  }, []);

  const handleUpdateCharacterName = useCallback((id: string, name: string) => {
    setState(prev => ({
      ...prev,
      characters: prev.characters.map(c => c.id === id ? { ...c, name } : c)
    }));
  }, []);

  const handleImportState = useCallback((newState: ProgressState) => {
    setState(newState);
  }, []);

  // 클래스별 최고 레벨과 그 레벨을 가진 캐릭터 ID
  const classStats = useMemo(() => {
    return CLASSES.reduce((acc, cls) => {
      let maxLevel = 0;
      let holderId = state.characters[0]?.id || ''; // 기본값

      state.characters.forEach(char => {
        const lv = state.levels[char.id]?.[cls.id] || 0;
        if (lv > maxLevel) {
          maxLevel = lv;
          holderId = char.id;
        }
      });

      acc[cls.id] = { maxLevel, holderId };
      return acc;
    }, {} as Record<string, { maxLevel: number, holderId: string }>);
  }, [state.characters, state.levels]);

  const classMaxLevels = useMemo(() => {
    const res: Record<string, number> = {};
    Object.keys(classStats).forEach((id) => {
      res[id] = classStats[id].maxLevel;
    });
    return res;
  }, [classStats]);

  const currentTotal = useMemo(() => {
    return Object.values(classMaxLevels).reduce((sum: number, val: number) => sum + val, 0);
  }, [classMaxLevels]);

  // 1205 달성을 위한 플랫한 목표 레벨 산출 및 캐릭터별 필요 재화 계산
  const targetCalculations = useMemo(() => {
    const targetLevels = { ...classMaxLevels };
    let currentSum = currentTotal;

    // 1205가 될 때까지 가장 낮은 레벨을 1씩 올림 (최대 65레벨까지)
    while (currentSum < TARGET_TOTAL_LEVEL) {
      let minLevel = 999;
      let targetClassId = '';

      CLASSES.forEach(cls => {
        const lv = targetLevels[cls.id] || 0;
        if (lv < minLevel && lv < 65) {
          minLevel = lv;
          targetClassId = cls.id;
        }
      });

      if (!targetClassId) break; // 더 이상 올릴 수 있는 직업이 없음

      targetLevels[targetClassId]++;
      currentSum++;
    }

    // 캐릭터별 필요 재화 계산
    const characterRequirements: Record<string, number> = {};
    state.characters.forEach(char => { characterRequirements[char.id] = 0; });

    CLASSES.forEach(cls => {
      const currentMax = classMaxLevels[cls.id] || 0;
      const targetMax = targetLevels[cls.id] || 0;
      
      if (targetMax > currentMax) {
        const holderId = classStats[cls.id].holderId;
        const cost = (CUMULATIVE_COSTS[targetMax] || 0) - (CUMULATIVE_COSTS[currentMax] || 0);
        if (holderId && characterRequirements.hasOwnProperty(holderId)) {
          characterRequirements[holderId] += cost;
        }
      }
    });

    return {
      targetLevels,
      characterRequirements,
      totalRequiredCost: Object.values(characterRequirements).reduce((a, b) => a + b, 0)
    };
  }, [classMaxLevels, currentTotal, state.characters, classStats]);

  const handleReset = useCallback(() => {
    if (confirm("모든 데이터를 초기화하시겠습니까?")) {
      const initialState = {
        characters: [{ id: 'char-1', name: '캐릭터 1' }],
        levels: {}
      };
      setState(initialState);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              올라운더 타이틀 계산기
            </h1>
            <p className="text-slate-400">계정 내 전직업 최고 레벨의 합 1205를 향해!</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <DataManagement state={state} onImport={handleImportState} />
            <button 
              onClick={handleReset}
              className="px-4 py-2 text-xs font-bold bg-red-900/20 text-red-500 border border-red-900/30 rounded-lg hover:bg-red-900/40 transition-colors"
            >
              전체 초기화
            </button>
          </div>
        </header>

        <Dashboard 
          currentTotal={currentTotal} 
          targetTotal={TARGET_TOTAL_LEVEL} 
          totalRequiredCost={targetCalculations.totalRequiredCost}
        />

        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          <LevelTable 
            characters={state.characters}
            levels={state.levels}
            classMaxLevels={classMaxLevels}
            characterRequirements={targetCalculations.characterRequirements}
            onUpdateLevel={handleUpdateLevel}
            onAddCharacter={handleAddCharacter}
            onRemoveCharacter={handleRemoveCharacter}
            onUpdateCharacterName={handleUpdateCharacterName}
          />
        </div>

        <footer className="text-center text-slate-500 text-sm py-4 space-y-1">
          <p>각 캐릭터의 해당 클래스 레벨을 입력하면 계정 내 최대값이 자동으로 계산됩니다.</p>
          <p>필요 재화는 '플랫 달성 전략(가장 낮은 레벨 우선 향상)'을 기준으로 계산됩니다.</p>
          <p className="opacity-50 italic">* 아이템 소모량 데이터는 65레벨까지만 반영되어 있습니다.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
