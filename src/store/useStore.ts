import { create } from 'zustand';
import { FloorPlan, Wall, Item, Point } from '@/types';
import { v4 as uuidv4 } from 'uuid';

interface AppState {
    floorPlan: FloorPlan;
    selectedId: string | null;
    tool: 'select' | 'wall' | 'door' | 'window' | 'furniture';

    // Actions
    setTool: (tool: AppState['tool']) => void;
    selectItem: (id: string | null) => void;

    addWall: (start: Point, end: Point) => void;
    updateWall: (id: string, updates: Partial<Wall>) => void;
    removeWall: (id: string) => void;

    addItem: (item: Omit<Item, 'id'>) => void;
    updateItem: (id: string, updates: Partial<Item>) => void;
    removeItem: (id: string) => void;

    loadFloorPlan: (floorPlan: FloorPlan) => void;
}

export const useStore = create<AppState>((set) => ({
    floorPlan: {
        walls: [],
        rooms: [],
        items: [],
    },
    selectedId: null,
    tool: 'select',

    setTool: (tool) => set({ tool }),
    selectItem: (id) => set({ selectedId: id }),

    addWall: (start, end) =>
        set((state) => ({
            floorPlan: {
                ...state.floorPlan,
                walls: [
                    ...state.floorPlan.walls,
                    {
                        id: uuidv4(),
                        start,
                        end,
                        thickness: 10, // Default thickness
                    },
                ],
            },
        })),

    updateWall: (id, updates) =>
        set((state) => ({
            floorPlan: {
                ...state.floorPlan,
                walls: state.floorPlan.walls.map((w) =>
                    w.id === id ? { ...w, ...updates } : w
                ),
            },
        })),

    removeWall: (id) =>
        set((state) => ({
            floorPlan: {
                ...state.floorPlan,
                walls: state.floorPlan.walls.filter((w) => w.id !== id),
            },
        })),

    addItem: (item) =>
        set((state) => ({
            floorPlan: {
                ...state.floorPlan,
                items: [
                    ...state.floorPlan.items,
                    { ...item, id: uuidv4() },
                ],
            },
        })),

    updateItem: (id, updates) =>
        set((state) => ({
            floorPlan: {
                ...state.floorPlan,
                items: state.floorPlan.items.map((i) =>
                    i.id === id ? { ...i, ...updates } : i
                ),
            },
        })),

    removeItem: (id) =>
        set((state) => ({
            floorPlan: {
                ...state.floorPlan,
                items: state.floorPlan.items.filter((i) => i.id !== id),
            },
        })),

    loadFloorPlan: (floorPlan) => set({ floorPlan }),
}));
