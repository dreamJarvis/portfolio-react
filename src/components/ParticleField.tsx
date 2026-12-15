import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

interface Particle {
	x: number;
	y: number;
	vx: number;
	vy: number;
	r: number;
}

const LINK_DISTANCE = 130;
const POINTER_DISTANCE = 170;
const AREA_PER_PARTICLE = 15000;

/**
 * A light "constellation" background for the hero: drifting dots joined by
 * faint lines, which also reach toward the mouse pointer. It pauses while
 * off-screen or in a background tab and stays still for reduced-motion users.
 */
export default function ParticleField() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const reducedMotion = usePrefersReducedMotion();

	useEffect(() => {
		const canvas = canvasRef.current;
		const host = canvas?.parentElement;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !host || !ctx) return;

		let width = 0;
		let height = 0;
		let frame = 0;
		let onScreen = true;
		const particles: Particle[] = [];
		const pointer = { x: 0, y: 0, active: false };

		const spawn = (): Particle => ({
			x: Math.random() * width,
			y: Math.random() * height,
			vx: (Math.random() - 0.5) * 0.45,
			vy: (Math.random() - 0.5) * 0.45,
			r: Math.random() * 1.5 + 0.6,
		});

		const line = (ax: number, ay: number, bx: number, by: number, color: string) => {
			ctx.strokeStyle = color;
			ctx.beginPath();
			ctx.moveTo(ax, ay);
			ctx.lineTo(bx, by);
			ctx.stroke();
		};

		const draw = (move: boolean) => {
			ctx.clearRect(0, 0, width, height);

			if (move) {
				for (const p of particles) {
					p.x += p.vx;
					p.y += p.vy;
					if (p.x < -10) p.x = width + 10;
					else if (p.x > width + 10) p.x = -10;
					if (p.y < -10) p.y = height + 10;
					else if (p.y > height + 10) p.y = -10;
				}
			}

			ctx.lineWidth = 1;
			for (let i = 0; i < particles.length; i++) {
				const a = particles[i];
				for (let j = i + 1; j < particles.length; j++) {
					const b = particles[j];
					const distance = Math.hypot(a.x - b.x, a.y - b.y);
					if (distance < LINK_DISTANCE) {
						const alpha = (1 - distance / LINK_DISTANCE) * 0.2;
						line(a.x, a.y, b.x, b.y, `rgba(160, 168, 184, ${alpha})`);
					}
				}
				if (pointer.active) {
					const distance = Math.hypot(a.x - pointer.x, a.y - pointer.y);
					if (distance < POINTER_DISTANCE) {
						const alpha = (1 - distance / POINTER_DISTANCE) * 0.45;
						line(a.x, a.y, pointer.x, pointer.y, `rgba(255, 138, 122, ${alpha})`);
					}
				}
			}

			ctx.fillStyle = "rgba(232, 234, 240, 0.5)";
			for (const p of particles) {
				ctx.beginPath();
				ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
				ctx.fill();
			}
		};

		const loop = () => {
			draw(true);
			frame = requestAnimationFrame(loop);
		};
		const start = () => {
			if (!reducedMotion && onScreen && !document.hidden && frame === 0) {
				frame = requestAnimationFrame(loop);
			}
		};
		const stop = () => {
			cancelAnimationFrame(frame);
			frame = 0;
		};

		const resize = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = host.clientWidth;
			height = host.clientHeight;
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			// Keep existing particles (no jump on resize); just top up or trim.
			const target = Math.max(24, Math.min(90, Math.round((width * height) / AREA_PER_PARTICLE)));
			while (particles.length < target) particles.push(spawn());
			particles.length = target;
			for (const p of particles) {
				p.x = Math.min(p.x, width);
				p.y = Math.min(p.y, height);
			}
			draw(false);
		};

		const onPointerMove = (event: PointerEvent) => {
			if (event.pointerType !== "mouse") return;
			const rect = host.getBoundingClientRect();
			pointer.x = event.clientX - rect.left;
			pointer.y = event.clientY - rect.top;
			pointer.active = true;
			if (reducedMotion) draw(false);
		};
		const onPointerLeave = () => {
			pointer.active = false;
			if (reducedMotion) draw(false);
		};
		const onVisibilityChange = () => (document.hidden ? stop() : start());

		resize();

		const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
		resizeObserver?.observe(host);

		const visibilityObserver =
			typeof IntersectionObserver !== "undefined"
				? new IntersectionObserver(([entry]) => {
						onScreen = entry.isIntersecting;
						if (onScreen) start();
						else stop();
					})
				: null;
		visibilityObserver?.observe(host);

		host.addEventListener("pointermove", onPointerMove);
		host.addEventListener("pointerleave", onPointerLeave);
		document.addEventListener("visibilitychange", onVisibilityChange);
		start();

		return () => {
			stop();
			resizeObserver?.disconnect();
			visibilityObserver?.disconnect();
			host.removeEventListener("pointermove", onPointerMove);
			host.removeEventListener("pointerleave", onPointerLeave);
			document.removeEventListener("visibilitychange", onVisibilityChange);
		};
	}, [reducedMotion]);

	return <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />;
}
