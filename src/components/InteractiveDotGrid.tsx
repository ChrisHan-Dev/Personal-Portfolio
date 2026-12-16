"use client";

import { useEffect, useRef } from "react";

const DOT_RADIUS = 1.2;
const DOT_SPACING = 28;
const BASE_ALPHA = 0.14;
const MAX_ALPHA = 0.65;
const INTERACTION_RADIUS = 150;
const INTERACTION_RADIUS_SQ = INTERACTION_RADIUS * INTERACTION_RADIUS;
const MAX_DISPLACEMENT = 5;
const TAU = Math.PI * 2;

// 60fps-normalized smoothing factors
const POINTER_LERP = 0.16;
const PRESENCE_LERP = 0.11;
const DOT_LERP = 0.14;

export function InteractiveDotGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rectLeft = 0;
    let rectTop = 0;

    // Flat typed arrays for zero-allocation 60fps rendering
    let dotCount = 0;
    let baseX = new Float32Array(0);
    let baseY = new Float32Array(0);
    let currX = new Float32Array(0);
    let currY = new Float32Array(0);
    let currAlpha = new Float32Array(0);

    // Pointer tracking state
    let hasClientPointer = false;
    let lastClientX = 0;
    let lastClientY = 0;
    let targetX = -9999;
    let targetY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let isPointerActive = false;
    let pointerPresence = 0;

    let rafId: number | null = null;
    let lastFrameTime = 0;

    const updateRect = () => {
      const rect = canvas.getBoundingClientRect();
      rectLeft = rect.left;
      rectTop = rect.top;
      return rect;
    };

    const drawStaticGrid = () => {
      ctx.clearRect(0, 0, width, height);
      if (dotCount === 0) return;

      ctx.fillStyle = `rgba(255, 255, 255, ${BASE_ALPHA})`;
      ctx.beginPath();
      for (let i = 0; i < dotCount; i++) {
        const x = baseX[i];
        const y = baseY[i];
        ctx.moveTo(x + DOT_RADIUS, y);
        ctx.arc(x, y, DOT_RADIUS, 0, TAU);
      }
      ctx.fill();
    };

    const buildGrid = () => {
      const rect = updateRect();
      width = Math.max(0, Math.round(rect.width));
      height = Math.max(0, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (width === 0 || height === 0) {
        dotCount = 0;
        return;
      }

      const cols = Math.floor(width / DOT_SPACING);
      const rows = Math.floor(height / DOT_SPACING);
      const offsetX = (width - cols * DOT_SPACING) / 2;
      const offsetY = (height - rows * DOT_SPACING) / 2;

      dotCount = (cols + 1) * (rows + 1);
      baseX = new Float32Array(dotCount);
      baseY = new Float32Array(dotCount);
      currX = new Float32Array(dotCount);
      currY = new Float32Array(dotCount);
      currAlpha = new Float32Array(dotCount);

      let idx = 0;
      for (let r = 0; r <= rows; r++) {
        const y = offsetY + r * DOT_SPACING;
        for (let c = 0; c <= cols; c++) {
          const x = offsetX + c * DOT_SPACING;
          baseX[idx] = x;
          baseY[idx] = y;
          currX[idx] = x;
          currY[idx] = y;
          currAlpha[idx] = BASE_ALPHA;
          idx++;
        }
      }

      drawStaticGrid();
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now: number) => {
      rafId = null;

      if (reducedMotion || dotCount === 0) {
        drawStaticGrid();
        return;
      }

      const dt = lastFrameTime === 0 ? 16.667 : Math.min(32, now - lastFrameTime);
      lastFrameTime = now;
      const frameScale = dt / 16.667;

      // Frame-rate independent exponential smoothing
      const pointerFactor = 1 - Math.pow(1 - POINTER_LERP, frameScale);
      const presenceFactor = 1 - Math.pow(1 - PRESENCE_LERP, frameScale);
      const dotFactor = 1 - Math.pow(1 - DOT_LERP, frameScale);

      const targetPresence = isPointerActive ? 1 : 0;
      pointerPresence += (targetPresence - pointerPresence) * presenceFactor;
      if (Math.abs(targetPresence - pointerPresence) < 0.001) {
        pointerPresence = targetPresence;
      }

      smoothX += (targetX - smoothX) * pointerFactor;
      smoothY += (targetY - smoothY) * pointerFactor;

      ctx.clearRect(0, 0, width, height);

      // Batch all settled base-state dots into a single path for 60fps efficiency
      ctx.fillStyle = `rgba(255, 255, 255, ${BASE_ALPHA})`;
      ctx.beginPath();

      const activeIndices: number[] = [];
      let needsAnotherFrame =
        Math.abs(targetPresence - pointerPresence) >= 0.001 ||
        Math.abs(targetX - smoothX) > 0.05 ||
        Math.abs(targetY - smoothY) > 0.05;

      for (let i = 0; i < dotCount; i++) {
        const bx = baseX[i];
        const by = baseY[i];

        let desiredX = bx;
        let desiredY = by;
        let desiredAlpha = BASE_ALPHA;

        if (pointerPresence > 0.001) {
          const dx = bx - smoothX;
          const dy = by - smoothY;
          const distSq = dx * dx + dy * dy;

          if (distSq < INTERACTION_RADIUS_SQ) {
            const dist = Math.sqrt(distSq);
            const t = 1 - dist / INTERACTION_RADIUS;
            // Smoothstep radial spotlight falloff
            const ease = t * t * (3 - 2 * t);
            const influence = ease * pointerPresence;

            desiredAlpha = BASE_ALPHA + (MAX_ALPHA - BASE_ALPHA) * influence;

            if (dist > 0.001) {
              // Gentle taper right at center prevents sudden directional flips
              const centerDamping = dist < 14 ? dist / 14 : 1;
              const offset = MAX_DISPLACEMENT * influence * centerDamping;
              desiredX = bx + (dx / dist) * offset;
              desiredY = by + (dy / dist) * offset;
            }
          }
        }

        let cx = currX[i];
        let cy = currY[i];
        let ca = currAlpha[i];

        const dxCurr = desiredX - cx;
        const dyCurr = desiredY - cy;
        const daCurr = desiredAlpha - ca;

        const isAtBase =
          desiredAlpha === BASE_ALPHA &&
          desiredX === bx &&
          desiredY === by &&
          Math.abs(dxCurr) < 0.02 &&
          Math.abs(dyCurr) < 0.02 &&
          Math.abs(daCurr) < 0.002;

        if (isAtBase) {
          currX[i] = bx;
          currY[i] = by;
          currAlpha[i] = BASE_ALPHA;
          ctx.moveTo(bx + DOT_RADIUS, by);
          ctx.arc(bx, by, DOT_RADIUS, 0, TAU);
        } else {
          cx += dxCurr * dotFactor;
          cy += dyCurr * dotFactor;
          ca += daCurr * dotFactor;

          // Snap cleanly once settled back onto exact grid coordinates
          if (
            desiredAlpha === BASE_ALPHA &&
            Math.abs(bx - cx) < 0.02 &&
            Math.abs(by - cy) < 0.02 &&
            Math.abs(BASE_ALPHA - ca) < 0.002
          ) {
            currX[i] = bx;
            currY[i] = by;
            currAlpha[i] = BASE_ALPHA;
            ctx.moveTo(bx + DOT_RADIUS, by);
            ctx.arc(bx, by, DOT_RADIUS, 0, TAU);
          } else {
            currX[i] = cx;
            currY[i] = cy;
            currAlpha[i] = ca;
            activeIndices.push(i);
            if (
              Math.abs(desiredX - cx) > 0.02 ||
              Math.abs(desiredY - cy) > 0.02 ||
              Math.abs(desiredAlpha - ca) > 0.002
            ) {
              needsAnotherFrame = true;
            }
          }
        }
      }

      ctx.fill();

      // Render highlighted / displaced dots individually with smooth per-dot alpha
      for (let k = 0; k < activeIndices.length; k++) {
        const i = activeIndices[k];
        ctx.fillStyle = `rgba(255, 255, 255, ${currAlpha[i].toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(currX[i], currY[i], DOT_RADIUS, 0, TAU);
        ctx.fill();
      }

      if (needsAnotherFrame) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        lastFrameTime = 0;
      }
    };

    const startLoop = () => {
      if (reducedMotion || rafId !== null) return;
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const syncPointerFromClient = (clientX: number, clientY: number) => {
      const localX = clientX - rectLeft;
      const localY = clientY - rectTop;
      const inBounds =
        localX >= -INTERACTION_RADIUS &&
        localX <= width + INTERACTION_RADIUS &&
        localY >= -INTERACTION_RADIUS &&
        localY <= height + INTERACTION_RADIUS;

      if (inBounds) {
        targetX = localX;
        targetY = localY;
        if (!isPointerActive && pointerPresence < 0.01) {
          smoothX = localX;
          smoothY = localY;
        }
        isPointerActive = true;
        startLoop();
      } else if (isPointerActive) {
        isPointerActive = false;
        startLoop();
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      if (event.pointerType === "touch") return;
      hasClientPointer = true;
      lastClientX = event.clientX;
      lastClientY = event.clientY;
      syncPointerFromClient(lastClientX, lastClientY);
    };

    const handlePointerLeave = () => {
      if (reducedMotion) return;
      if (isPointerActive) {
        isPointerActive = false;
        startLoop();
      }
    };

    const handleScroll = () => {
      updateRect();
      if (!reducedMotion && hasClientPointer) {
        syncPointerFromClient(lastClientX, lastClientY);
      }
    };

    const handleResize = () => {
      buildGrid();
      if (!reducedMotion && (isPointerActive || pointerPresence > 0.001)) {
        startLoop();
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        stopLoop();
        isPointerActive = false;
        pointerPresence = 0;
        for (let i = 0; i < dotCount; i++) {
          currX[i] = baseX[i];
          currY[i] = baseY[i];
          currAlpha[i] = BASE_ALPHA;
        }
        drawStaticGrid();
      }
    };

    buildGrid();

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(canvas);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    />
  );
}
