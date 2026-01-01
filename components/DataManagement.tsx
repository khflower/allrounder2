
import React, { useRef } from 'react';
import { ProgressState } from '../types';

interface DataManagementProps {
  state: ProgressState;
  onImport: (newState: ProgressState) => void;
}

const DataManagement: React.FC<DataManagementProps> = ({ state, onImport }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExportFile = () => {
    const dataStr = JSON.stringify(state, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `all_rounder_data_${new Date().toISOString().slice(0, 10)}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImportFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        if (json.characters && json.levels) {
          onImport(json);
          alert('데이터를 성공적으로 불러왔습니다!');
        } else {
          throw new Error('올바르지 않은 데이터 형식입니다.');
        }
      } catch (err) {
        alert('파일을 읽는 중 오류가 발생했습니다: ' + (err as Error).message);
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleCopyToClipboard = () => {
    const dataStr = JSON.stringify(state);
    navigator.clipboard.writeText(dataStr).then(() => {
      alert('데이터가 클립보드에 복사되었습니다. 메모장 등에 붙여넣어 보관하세요!');
    });
  };

  const handlePasteFromClipboard = () => {
    const text = prompt('복사했던 데이터 텍스트를 여기에 붙여넣어 주세요:');
    if (!text) return;

    try {
      const json = JSON.parse(text);
      if (json.characters && json.levels) {
        onImport(json);
        alert('클립보드 데이터를 성공적으로 불러왔습니다!');
      } else {
        throw new Error('올바르지 않은 데이터 형식입니다.');
      }
    } catch (err) {
      alert('데이터를 파싱하는 중 오류가 발생했습니다.');
    }
  };

  return (
    <div className="flex flex-wrap gap-2 items-center">
      <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
        <button
          onClick={handleExportFile}
          className="px-3 py-1.5 text-xs font-semibold hover:bg-slate-700 rounded transition-colors flex items-center gap-1.5"
          title="파일로 저장"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          파일 저장
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-3 py-1.5 text-xs font-semibold hover:bg-slate-700 rounded transition-colors flex items-center gap-1.5"
          title="파일 불러오기"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          불러오기
        </button>
      </div>

      <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
        <button
          onClick={handleCopyToClipboard}
          className="px-3 py-1.5 text-xs font-semibold hover:bg-slate-700 rounded transition-colors flex items-center gap-1.5"
          title="텍스트로 복사"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
          </svg>
          코드 복사
        </button>
        <button
          onClick={handlePasteFromClipboard}
          className="px-3 py-1.5 text-xs font-semibold hover:bg-slate-700 rounded transition-colors flex items-center gap-1.5"
          title="텍스트 붙여넣기"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          코드 입력
        </button>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImportFile}
        accept=".json"
        className="hidden"
      />
    </div>
  );
};

export default DataManagement;
