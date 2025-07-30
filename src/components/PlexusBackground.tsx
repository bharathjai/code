"use client";

import React, { useEffect, useRef } from 'react';

const PlexusBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        let animationFrameId: number;

        const points: Point[] = [];
        const numPoints = Math.floor((width * height) / 9000);

        const mouse = {
            x: -1000,
            y: -1000,
            radius: 150,
        };

        class Point {
            x: number;
            y: number;
            vx: number;
            vy: number;
            radius: number;

            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.radius = Math.random() * 1.5 + 1;
            }

            draw() {
                ctx!.beginPath();
                ctx!.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx!.fillStyle = '#FFD700';
                ctx!.fill();
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                this.draw();
            }
        }

        const init = () => {
            points.length = 0;
            for (let i = 0; i < numPoints; i++) {
                points.push(new Point());
            }
        };

        const connect = () => {
            let opacityValue = 1;
            for (let a = 0; a < points.length; a++) {
                for (let b = a; b < points.length; b++) {
                    const distance = Math.sqrt(
                        (points[a].x - points[b].x) * (points[a].x - points[b].x) +
                        (points[a].y - points[b].y) * (points[a].y - points[b].y)
                    );

                    if (distance < 100) {
                        opacityValue = 1 - distance / 100;
                        ctx!.strokeStyle = `rgba(255, 215, 0, ${opacityValue})`;
                        ctx!.lineWidth = 1;
                        ctx!.beginPath();
                        ctx!.moveTo(points[a].x, points[a].y);
                        ctx!.lineTo(points[b].x, points[b].y);
                        ctx!.stroke();
                    }
                }
            }
        };
        
        const animate = () => {
            ctx!.clearRect(0, 0, width, height);
            points.forEach(point => point.update());
            connect();
            animationFrameId = requestAnimationFrame(animate);
        };

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            init();
        };

        const handleMouseMove = (event: MouseEvent) => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
        }

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);

        init();
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <div className="plexus-bg">
            <canvas ref={canvasRef} className="plexus-canvas"></canvas>
        </div>
    );
};

export default PlexusBackground;
