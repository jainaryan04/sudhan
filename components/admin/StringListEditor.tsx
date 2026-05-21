'use client';

import { Plus, X } from 'lucide-react';

interface StringListEditorProps {
  label: string;
  value: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}

export function StringListEditor({
  label,
  value,
  onChange,
  placeholder = 'Add item',
}: StringListEditorProps) {
  const update = (index: number, text: string) => {
    const next = [...value];
    next[index] = text;
    onChange(next);
  };

  const add = () => onChange([...value, '']);
  const remove = (index: number) => onChange(value.filter((_, i) => i !== index));

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="space-y-2">
        {value.map((item, i) => (
          <div key={i} className="flex gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => update(i, e.target.value)}
              placeholder={placeholder}
              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600"
            />
            <button
              type="button"
              onClick={() => remove(i)}
              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
            >
              <X size={18} />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={add}
        className="inline-flex items-center gap-1 text-sm text-orange-600 hover:text-orange-700 font-medium"
      >
        <Plus size={16} />
        Add {label.toLowerCase().replace(/s$/, '')}
      </button>
    </div>
  );
}
