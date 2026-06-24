import CreativeEditorSDK from '@cesdk/cesdk-js';

import { useEffect, useRef, useState } from 'react';

const config = {
    license: process.env.NEXT_PUBLIC_CESDK_API_KEY || '',
    userId: 'guides-user',
    // Enable local uploads in Asset Library
    callbacks: { onUpload: 'local' as const }
};

export default function CreativeEditorSDKComponent() {
    const cesdkContainerRef = useRef<HTMLDivElement>(null);
    const [cesdk, setCesdk] = useState<CreativeEditorSDK | null>(null);
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(true);
    const dragRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setPosition({ x: window.innerWidth - 300, y: window.innerHeight - 150 });

        if (!cesdkContainerRef.current) return;

        let cleanedUp = false;
        let instance: CreativeEditorSDK;

        CreativeEditorSDK.create(cesdkContainerRef.current, config).then(
            async (_instance) => {
                instance = _instance;
                if (cleanedUp) {
                    instance.dispose();
                    return;
                }

                // Load assets first
                await Promise.all([
                    instance.addDefaultAssetSources(),
                    instance.addDemoAssetSources({ sceneMode: 'Design' })
                ]);

                // Create a new design scene and ensure it's ready
                const scene = await instance.createDesignScene();

                setCesdk(instance);
            }
        );

        return () => {
            cleanedUp = true;
            instance?.dispose();
            setCesdk(null);
        };
    }, []);

    // Generate an image on the server, then insert it into the Editor.
    const handleGenerateImage = async () => {
        if (!cesdk || !prompt) return;
        setLoading(true);
        try {
            const imageResponse = await fetch('/api/generate-image', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt }),
            });

            if (!imageResponse.ok) {
                throw new Error('Failed to generate image');
            }

            const blob = await imageResponse.blob();
            const proxiedUrl = URL.createObjectURL(blob);

            // Load the proxied image into the current editor scene
            await cesdk.engine.scene.createFromImage(proxiedUrl);

            URL.revokeObjectURL(proxiedUrl);
            const blocks = cesdk.engine.block.findByKind('image');
            if (blocks.length > 0) {
                cesdk.engine.block.setSelected(blocks[blocks.length - 1], true);
            }

            console.log('DALL-E image added successfully to scene');
        } catch (err) {
            console.error('Error generating/adding DALL-E image:', err);
        } finally {
            setLoading(false);
        }
    };

    // Add drag handlers
    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        const startX = e.pageX - position.x;
        const startY = e.pageY - position.y;

        const handleMouseMove = (e: MouseEvent) => {
            setPosition({
                x: e.pageX - startX,
                y: e.pageY - startY
            });
        };

        const handleMouseUp = () => {
            setIsDragging(false);
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    };

    return (
        <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
            {isVisible ? (
                <div
                    ref={dragRef}
                    style={{
                        position: 'fixed',
                        bottom: typeof window === 'undefined' ? 20 : window.innerHeight - position.y,
                        right: typeof window === 'undefined' ? 20 : window.innerWidth - position.x,
                        zIndex: 999,
                        background: 'rgba(255, 255, 255, 0.9)',
                        padding: '1rem',
                        borderRadius: '8px',
                        cursor: isDragging ? 'grabbing' : 'grab',
                        userSelect: 'none',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '0.5rem'
                        }}
                        onMouseDown={handleMouseDown}
                    >
                        <span>D.ai.y Image Generator</span>
                        <button
                            onClick={() => {
                                setIsVisible(false);
                                setPrompt('');
                                setPosition({ x: window.innerWidth - 20, y: window.innerHeight - 20 });
                            }}
                            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                            ✕
                        </button>
                    </div>
                    <input
                        type="text"
                        placeholder="Enter a prompt..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        style={{ width: '200px', marginRight: '0.5rem' }}
                    />
                    <button onClick={handleGenerateImage} disabled={loading || !prompt}>
                        {loading ? 'Generating...' : 'Generate with D.ai.y'}
                    </button>
                </div>
            ) : (
                <button
                    onClick={() => setIsVisible(true)}
                    style={{
                        position: 'fixed',
                        bottom: '20px',
                        right: '20px',
                        zIndex: 999,
                        padding: '0.5rem',
                        borderRadius: '4px',
                        background: 'rgba(255, 255, 255, 0.9)',
                        cursor: 'pointer'
                    }}
                >
                    Show D.ai.y Generator
                </button>
            )}

            {/* The CreativeEditor container */}
            <div
                ref={cesdkContainerRef}
                style={{ width: '100%', height: '100%' }}
            ></div>
        </div>
    );
}
