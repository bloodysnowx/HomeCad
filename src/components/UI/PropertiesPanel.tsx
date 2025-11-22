'use client';

import React from 'react';
import { useStore } from '@/store/useStore';

const PropertiesPanel = () => {
    const { selectedId, floorPlan, updateWall, updateItem } = useStore();

    const selectedWall = floorPlan.walls.find((w) => w.id === selectedId);
    const selectedItem = floorPlan.items.find((i) => i.id === selectedId);

    if (!selectedId) {
        return (
            <div className="absolute right-4 top-4 w-64 bg-white shadow-lg rounded-lg p-4 z-10">
                <h3 className="font-semibold text-gray-700 mb-2">Properties</h3>
                <p className="text-gray-500 text-sm">Select an object to edit properties.</p>
            </div>
        );
    }

    return (
        <div className="absolute right-4 top-4 w-64 bg-white shadow-lg rounded-lg p-4 z-10">
            <h3 className="font-semibold text-gray-700 mb-4">Properties</h3>

            {selectedWall && (
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Thickness</label>
                        <input
                            type="number"
                            value={selectedWall.thickness}
                            onChange={(e) => updateWall(selectedWall.id, { thickness: Number(e.target.value) })}
                            className="w-full border rounded px-2 py-1 text-sm"
                        />
                    </div>
                    <div className="text-xs text-gray-400">
                        ID: {selectedWall.id.slice(0, 8)}...
                    </div>
                </div>
            )}

            {selectedItem && (
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Name</label>
                        <input
                            type="text"
                            value={selectedItem.name}
                            onChange={(e) => updateItem(selectedItem.id, { name: e.target.value })}
                            className="w-full border rounded px-2 py-1 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Width</label>
                        <input
                            type="number"
                            value={selectedItem.width}
                            onChange={(e) => updateItem(selectedItem.id, { width: Number(e.target.value) })}
                            className="w-full border rounded px-2 py-1 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Height</label>
                        <input
                            type="number"
                            value={selectedItem.height}
                            onChange={(e) => updateItem(selectedItem.id, { height: Number(e.target.value) })}
                            className="w-full border rounded px-2 py-1 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Rotation</label>
                        <input
                            type="number"
                            value={selectedItem.rotation}
                            onChange={(e) => updateItem(selectedItem.id, { rotation: Number(e.target.value) })}
                            className="w-full border rounded px-2 py-1 text-sm"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default PropertiesPanel;
