'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { MousePointer2, BrickWall, DoorOpen, AppWindow, Armchair, Save, Upload, Image as ImageIcon } from 'lucide-react';

const Toolbar = () => {
    const { tool, setTool, floorPlan, loadFloorPlan } = useStore();

    const tools = [
        { id: 'select', icon: MousePointer2, label: 'Select' },
        { id: 'wall', icon: BrickWall, label: 'Wall' },
        { id: 'door', icon: DoorOpen, label: 'Door' },
        { id: 'window', icon: AppWindow, label: 'Window' },
        { id: 'furniture', icon: Armchair, label: 'Furniture' },
    ] as const;

    const handleSave = () => {
        const data = JSON.stringify(floorPlan);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'floorplan.json';
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleLoad = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const json = JSON.parse(event.target?.result as string);
                loadFloorPlan(json);
            } catch (error) {
                console.error('Failed to load floor plan', error);
                alert('Invalid file format');
            }
        };
        reader.readAsText(file);
    };

    const handleExport = () => {
        // Find the stage and export it
        const stage = document.querySelector('canvas')?.parentElement; // This is a bit hacky, better to use ref in Canvas but Toolbar is sibling.
        // Actually, Konva creates a canvas element.
        // A better way is to use the stageRef from Canvas, but it's not accessible here.
        // We can trigger an event or put the export logic in the store? No, store shouldn't know about DOM.
        // Let's use a simple query selector for the canvas element created by Konva.
        const canvas = document.querySelector('canvas');
        if (canvas) {
            const dataUrl = canvas.toDataURL();
            const a = document.createElement('a');
            a.href = dataUrl;
            a.download = 'floorplan.png';
            a.click();
        }
    };

    return (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-lg p-2 flex gap-2 z-10">
            {tools.map((t) => (
                <button
                    key={t.id}
                    onClick={() => setTool(t.id)}
                    className={`p-3 rounded-md transition-colors flex flex-col items-center gap-1 min-w-[80px] ${tool === t.id
                            ? 'bg-blue-100 text-blue-600'
                            : 'hover:bg-gray-100 text-gray-600'
                        }`}
                >
                    <t.icon size={24} />
                    <span className="text-xs font-medium">{t.label}</span>
                </button>
            ))}

            <div className="w-px bg-gray-200 mx-2" />

            <button onClick={handleSave} className="p-3 rounded-md hover:bg-gray-100 text-gray-600 flex flex-col items-center gap-1 min-w-[60px]">
                <Save size={24} />
                <span className="text-xs font-medium">Save</span>
            </button>

            <label className="p-3 rounded-md hover:bg-gray-100 text-gray-600 flex flex-col items-center gap-1 min-w-[60px] cursor-pointer">
                <Upload size={24} />
                <span className="text-xs font-medium">Load</span>
                <input type="file" accept=".json" onChange={handleLoad} className="hidden" />
            </label>

            <button onClick={handleExport} className="p-3 rounded-md hover:bg-gray-100 text-gray-600 flex flex-col items-center gap-1 min-w-[60px]">
                <ImageIcon size={24} />
                <span className="text-xs font-medium">Export</span>
            </button>
        </div>
    );
};

export default Toolbar;
