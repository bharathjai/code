"use client";

import React, { useEffect, useRef } from 'react';

const StarfieldBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        let animationFrameId: number;

        const stars: Star[] = [];
        // Adjust numStars based on screen size for better density
        const numStars = Math.floor((width * height) / 1500); 

        class Star {
            x: number;
            y: number;
            z: number;
            pz: number;
            color: string;
            
            constructor() {
                this.x = Math.random() * 2 * width - width;
                this.y = Math.random() * 2 * height - height;
                this.z = Math.random() * width;
                this.pz = this.z;
                this.color = Math.random() > 0.5 ? 'hsl(var(--primary))' : 'hsl(var(--accent))'
            }

            update() {
                this.z = this.z - 2; // speed
                if (this.z < 1) {
                    this.z = width;
                    this.x = Math.random() * 2 * width - width;
                    this.y = Math.random() * 2 * height - height;
                    this.pz = this.z;
                }
            }

            draw() {
                if (!ctx) return;
                
                ctx.fillStyle = 'hsl(var(--primary-foreground))';
                ctx.strokeStyle = this.color;

                ctx.save();
                ctx.translate(width / 2, height / 2);

                const sx = (this.x / this.z) * width/2;
                const sy = (this.y / this.z) * height/2;
                
                const r = Math.max(0.1, (1 - this.z / width) * 2.5);
                ctx.beginPath();
                ctx.arc(sx, sy, r, 0, Math.PI * 2);
                ctx.fill();

                const px = (this.x / this.pz) * width/2;
                const py = (this.y / this.pz) * height/2;
                
                this.pz = this.z;

                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.lineTo(sx, sy);
                ctx.stroke();
                
                ctx.restore();
            }
        }

        const init = () => {
            stars.length = 0;
            for (let i = 0; i < numStars; i++) {
                stars.push(new Star());
            }
        };

        const animate = () => {
            if (!ctx) return;
            ctx.fillStyle = 'hsl(var(--background))';
            ctx.fillRect(0, 0, width, height);

            stars.forEach(star => {
                star.update();
                star.draw();
            });
            
            animationFrameId = requestAnimationFrame(animate);
        };

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            init();
        };

        window.addEventListener('resize', handleResize);

        init();
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <div className="plexus-bg">
            <canvas ref={canvasRef} className="plexus-canvas"></canvas>
        </div>
    );
};

export default StarfieldBackground;
