export type Point = {
  x: number;
  y: number;
};

export type Wall = {
  id: string;
  start: Point;
  end: Point;
  thickness: number;
};

export type Room = {
  id: string;
  name: string;
  walls: string[]; // IDs of walls forming the room
};

export type ItemType = 'door' | 'window' | 'furniture';

export type Item = {
  id: string;
  type: ItemType;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  wallId?: string; // If attached to a wall (like door/window)
};

export type FloorPlan = {
  walls: Wall[];
  rooms: Room[];
  items: Item[];
};
