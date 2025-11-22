import Canvas from '@/components/Canvas';
import Toolbar from '@/components/UI/Toolbar';
import PropertiesPanel from '@/components/UI/PropertiesPanel';

export default function Home() {
    return (
        <main className="relative w-screen h-screen overflow-hidden bg-gray-50">
            <Toolbar />
            <PropertiesPanel />
            <Canvas />
        </main>
    );
}
