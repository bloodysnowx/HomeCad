'use client';

import React, { useRef } from 'react';
import { Rect, Group, Text, Circle } from 'react-konva';
import { Item } from '@/types';
import { useStore } from '@/store/useStore';

interface ItemNodeProps {
    item: Item;
}

const ItemNode: React.FC<ItemNodeProps> = ({ item }) => {
    const { selectItem, updateItem, selectedId, tool } = useStore();
    const shapeRef = useRef<any>(null);
    const isSelected = selectedId === item.id;

    const handleDragEnd = (e: any) => {
        updateItem(item.id, {
            x: e.target.x(),
            y: e.target.y(),
        });
    };

    const handleClick = (e: any) => {
        if (tool === 'select') {
            e.cancelBubble = true;
            selectItem(item.id);
        }
    };

    return (
        <Group
            name={item.id}
            x={item.x}
            y={item.y}
            width={item.width}
            height={item.height}
            rotation={item.rotation}
            draggable={tool === 'select'}
            onDragEnd={handleDragEnd}
            onClick={handleClick}
            onTap={handleClick}
            ref={shapeRef}
        >
            {/* Visual representation based on type */}
            {item.type === 'door' && (
                <>
                    <Rect
                        width={item.width}
                        height={item.height}
                        fill={isSelected ? '#bfdbfe' : '#e5e7eb'}
                        stroke={isSelected ? '#2563eb' : '#9ca3af'}
                        strokeWidth={2}
                    />
                    {/* Door swing arc simulation */}
                    <Circle
                        x={0}
                        y={item.height / 2}
                        radius={item.width}
                        stroke="#9ca3af"
                        strokeWidth={1}
                        dash={[5, 5]}
                        listening={false}
                    />
                </>
            )}

            {item.type === 'window' && (
                <Rect
                    width={item.width}
                    height={item.height}
                    fill="#bae6fd"
                    stroke={isSelected ? '#2563eb' : '#0ea5e9'}
                    strokeWidth={2}
                />
            )}

            {item.type === 'furniture' && (
                <>
                    <Rect
                        width={item.width}
                        height={item.height}
                        fill={isSelected ? '#fde68a' : '#fef3c7'}
                        stroke={isSelected ? '#d97706' : '#d97706'}
                        strokeWidth={2}
                        cornerRadius={5}
                    />
                    <Text
                        text={item.name}
                        width={item.width}
                        align="center"
                        y={item.height / 2 - 6}
                        fontSize={12}
                        fill="#78350f"
                        listening={false}
                    />
                </>
            )}

            {/* Selection Handle (simplified) - Transformer handles this now, but we can keep a visual indicator if needed */}
        </Group>
    );
};

export default ItemNode;
