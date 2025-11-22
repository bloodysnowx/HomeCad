'use client';

import dynamic from 'next/dynamic';

const Canvas = dynamic(() => import('./Canvas'), {
    ssr: false,
    loading: () => <div className="w-full h-full flex items-center justify-center">Loading Canvas...</div>,
} as any);

export default Canvas;
