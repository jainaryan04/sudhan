'use client';

import { Plus, X } from 'lucide-react';

interface KeyValueEditorProps {
  label: string;
  value: Record<string, string>;
  onChange: (value: Record<string, string>) => void;
}

export function KeyValueEditor({ label, value, onChange }: KeyValueEditorProps) {
  const entries = Object.entries(value);

  const updateEntry = (index: number, key: string, val: string) => {
    const next: Record<string, string> = {};
    entries.forEach(([k, v], i) => {
      if (i === index) {
        if (key) next[key] = val;
      } else {
        next[k] = v;
      }
    });
    onChange(next);
  };

  const add = () => onChange({ ...value, '': '' });
  const remove = (key: string) => {
    const next = { ...value };
    delete next[key];
    onChange(next);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">{label}</label>
      <div className="space-y-2">
        {entries.map(([k, v], i) => (
          <div key={i} className="flex gap-2">
            <input
              type="text"
              value={k}
              onChange={(e) => updateEntry(i, e.target.value, v)}
              placeholder="Key (e.g. Size)"
              className="w-1/3 px-3 py-2 text-sm border border-gray-300 rounded-lg"
            />
            <input
              type="text"
              value={v}
              onChange={(e) => updateEntry(i, k, e.target.value)}
              placeholder="Value"
              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg"
            />
            <button
              type="button"
              onClick={() => remove(k)}
              className="p-2 hover:text-red-600 rounded-lg"
            >
              <X size={18} />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={add}
        className="inline-flex items-center gap-1 text-sm text-orange-600 font-medium"
      >
        <Plus size={16} />
        Add specification
      </button>
    </div>
  );
}
