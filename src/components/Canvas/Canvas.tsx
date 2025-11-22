'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Stage, Layer, Line, Transformer } from 'react-konva';
import { useStore } from '@/store/useStore';
import { KonvaEventObject } from 'konva/lib/Node';
import { Vector2d } from 'konva/lib/types';
import ItemNode from './ItemNode';

const GRID_SIZE = 50;

const Canvas = () => {
    const { tool, addWall, addItem, floorPlan, selectedId, selectItem } = useStore();
    const stageRef = useRef<any>(null);
    const transformerRef = useRef<any>(null);
    const [scale, setScale] = useState(1);
    const [position, setPosition] = useState<Vector2d>({ x: 0, y: 0 });
    const [isDrawing, setIsDrawing] = useState(false);
    const [startPoint, setStartPoint] = useState<{ x: number; y: number } | null>(null);
    const [currentPoint, setCurrentPoint] = useState<{ x: number; y: number } | null>(null);

    // Handle Selection & Transformer
    useEffect(() => {
        if (selectedId && transformerRef.current) {
            // We need to find the node. 
            // For items, we can find by name or id if we set it.
            // For walls, we might not use transformer yet (just thickness editor), but let's see.
            // Let's assume we only transform Items for now.
            const stage = stageRef.current;
            const selectedNode = stage.findOne('.' + selectedId);

            if (selectedNode) {
                transformerRef.current.nodes([selectedNode]);
                transformerRef.current.getLayer().batchDraw();
            } else {
                transformerRef.current.nodes([]);
            }
        } else if (transformerRef.current) {
            transformerRef.current.nodes([]);
        }
    }, [selectedId, floorPlan.items]); // Update when selection or items change

    // Handle Zoom
    const handleWheel = (e: KonvaEventObject<WheelEvent>) => {
        e.evt.preventDefault();
        const stage = stageRef.current;
        if (!stage) return;

        const oldScale = stage.scaleX();
        const pointer = stage.getPointerPosition();
        if (!pointer) return;

        const scaleBy = 1.1;
        const newScale = e.evt.deltaY < 0 ? oldScale * scaleBy : oldScale / scaleBy;

        const mousePointTo = {
            x: (pointer.x - stage.x()) / oldScale,
            y: (pointer.y - stage.y()) / oldScale,
        };

        const newPos = {
            x: pointer.x - mousePointTo.x * newScale,
            y: pointer.y - mousePointTo.y * newScale,
        };

        setScale(newScale);
        setPosition(newPos);
    };

    const getRelativePointerPosition = () => {
        const stage = stageRef.current;
        if (!stage) return { x: 0, y: 0 };
        const transform = stage.getAbsoluteTransform().copy();
        transform.invert();
        const pos = stage.getPointerPosition();
        if (!pos) return { x: 0, y: 0 };
        return transform.point(pos);
    };

    const handleMouseDown = (e: KonvaEventObject<MouseEvent>) => {
        if (e.evt.button === 1) return; // Middle click

        const pos = getRelativePointerPosition();
        const snappedX = Math.round(pos.x / (GRID_SIZE / 2)) * (GRID_SIZE / 2);
        const snappedY = Math.round(pos.y / (GRID_SIZE / 2)) * (GRID_SIZE / 2);

        if (tool === 'wall' && e.evt.button === 0) {
            setIsDrawing(true);
            setStartPoint({ x: snappedX, y: snappedY });
            setCurrentPoint({ x: snappedX, y: snappedY });
        } else if (['door', 'window', 'furniture'].includes(tool)) {
            const width = tool === 'door' ? 80 : tool === 'window' ? 100 : 60;
            const height = tool === 'door' ? 10 : tool === 'window' ? 10 : 60;

            addItem({
                type: tool as any,
                name: tool,
                x: snappedX,
                y: snappedY,
                width,
                height,
                rotation: 0,
            });
            // Optional: Switch back to select or keep placing
        } else if (tool === 'select') {
            const clickedOnEmpty = e.target === e.target.getStage();
            if (clickedOnEmpty) {
                selectItem(null);
            }
        }
    };

    const handleMouseMove = () => {
        if (!isDrawing || !startPoint) return;

        const pos = getRelativePointerPosition();
        const snappedX = Math.round(pos.x / (GRID_SIZE / 2)) * (GRID_SIZE / 2);
        const snappedY = Math.round(pos.y / (GRID_SIZE / 2)) * (GRID_SIZE / 2);

        setCurrentPoint({ x: snappedX, y: snappedY });
    };

    const handleMouseUp = () => {
        if (isDrawing && startPoint && currentPoint) {
            if (startPoint.x !== currentPoint.x || startPoint.y !== currentPoint.y) {
                addWall(startPoint, currentPoint);
            }
            setIsDrawing(false);
            setStartPoint(null);
            setCurrentPoint(null);
        }
    };

    // Grid Component
    const Grid = () => {
        const width = 5000;
        const height = 5000;
        const lines = [];

        for (let i = -width; i <= width; i += GRID_SIZE) {
            lines.push(
                <Line
                    key={`v${i}`}
                    points={[i, -height, i, height]}
                    stroke="#ddd"
                    strokeWidth={1}
                    listening={false}
                />
            );
        }
        for (let i = -height; i <= height; i += GRID_SIZE) {
            lines.push(
                <Line
                    key={`h${i}`}
                    points={[-width, i, width, i]}
                    stroke="#ddd"
                    strokeWidth={1}
                    listening={false}
                />
            );
        }
        return <>{lines}</>;
    };

    return (
        <div className="w-full h-full bg-gray-50 overflow-hidden">
            <Stage
                width={typeof window !== 'undefined' ? window.innerWidth : 800}
                height={typeof window !== 'undefined' ? window.innerHeight : 600}
                onWheel={handleWheel}
                scaleX={scale}
                scaleY={scale}
                x={position.x}
                y={position.y}
                draggable={tool === 'select'}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                ref={stageRef}
            >
                <Layer>
                    <Grid />
                    {/* Walls */}
                    {floorPlan.walls.map((wall) => (
                        <Line
                            key={wall.id}
                            points={[wall.start.x, wall.start.y, wall.end.x, wall.end.y]}
                            stroke={selectedId === wall.id ? "blue" : "black"}
                            strokeWidth={wall.thickness}
                            lineCap="round"
                            lineJoin="round"
                            onClick={(e) => {
                                if (tool === 'select') {
                                    e.cancelBubble = true;
                                    selectItem(wall.id);
                                }
                            }}
                            onTap={(e) => { // Touch support
                                if (tool === 'select') {
                                    e.cancelBubble = true;
                                    selectItem(wall.id);
                                }
                            }}
                        />
                    ))}

                    {/* Items */}
                    {floorPlan.items.map((item) => (
                        <ItemNode key={item.id} item={item} />
                    ))}

                    {/* Drawing Preview */}
                    {isDrawing && startPoint && currentPoint && (
                        <Line
                            points={[startPoint.x, startPoint.y, currentPoint.x, currentPoint.y]}
                            stroke="blue"
                            strokeWidth={10}
                            opacity={0.5}
                        />
                    )}

                    <Transformer ref={transformerRef} />
                </Layer>
            </Stage>
        </div>
    );
};

export default Canvas;
