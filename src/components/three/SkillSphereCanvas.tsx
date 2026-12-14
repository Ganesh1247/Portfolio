import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { PerformanceProfile } from '../../hooks/usePerformanceMode';
import type { PortfolioTheme } from '../../hooks/useTheme';

const PASTEL_ACCENTS = ['#38BDF8', '#F472B6', '#FBBF24', '#34D399'];

interface SkillNodeData {
  tag: string;
  dir: THREE.Vector3;
  quaternion: THREE.Quaternion;
  accent: string;
  splitBoost: number;
}

interface ClosedSkillBallProps {
  tags: string[];
  hovered: boolean;
  onHoverTargetChange: (source: 'core' | 'tile' | 'field', active: boolean) => void;
  reducedMotion: boolean;
  theme: PortfolioTheme;
}

function ClosedSkillBall({
  tags,
  hovered,
  onHoverTargetChange,
  reducedMotion,
  theme,
}: ClosedSkillBallProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const nodeRefs = useRef<(THREE.Group | null)[]>([]);
  const linesRef = useRef<THREE.LineSegments>(null);
  const splitProgress = useRef(0);

  const nodes = useMemo<SkillNodeData[]>(() => {
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const up = new THREE.Vector3(0, 0, 1);

    return tags.map((tag, i) => {
      const y = 1 - (i / (tags.length - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const dir = new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, dir);

      return {
        tag,
        dir,
        quaternion: quat,
        accent: PASTEL_ACCENTS[i % PASTEL_ACCENTS.length],
        splitBoost: 0.9 + (i % 4) * 0.14,
      };
    });
  }, [tags]);

  const linePositions = useMemo(() => new Float32Array(tags.length * 6), [tags.length]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetSplit = hovered ? 1 : 0;
    splitProgress.current = THREE.MathUtils.lerp(
      splitProgress.current,
      targetSplit,
      reducedMotion ? 1 : 0.09
    );

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += dt * (hovered ? 0.22 : 0.14);
    }

    if (coreRef.current) {
      const coreScale = THREE.MathUtils.lerp(1, 0.74, splitProgress.current);
      coreRef.current.scale.setScalar(coreScale);
    }

    const baseR = 1.62;
    const linePosAttr = linesRef.current?.geometry.getAttribute('position') as
      | THREE.BufferAttribute
      | undefined;

    nodes.forEach((node, idx) => {
      const el = nodeRefs.current[idx];
      if (!el) return;

      const currentR = THREE.MathUtils.lerp(
        baseR,
        2.78 * node.splitBoost,
        splitProgress.current
      );
      el.position.copy(node.dir).multiplyScalar(currentR);

      if (linePosAttr) {
        linePosAttr.setXYZ(idx * 2, 0, 0, 0);
        linePosAttr.setXYZ(
          idx * 2 + 1,
          node.dir.x * currentR,
          node.dir.y * currentR,
          node.dir.z * currentR
        );
      }
    });

    if (linePosAttr) {
      linePosAttr.needsUpdate = true;
    }

    if (linesRef.current) {
      const mat = linesRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = splitProgress.current * (theme === 'black' ? 0.35 : 0.24);
    }
  });

  const coreColor = theme === 'black' ? '#F5F5F3' : '#232327';
  const tileBg = theme === 'black' ? 'rgba(20, 20, 24, 0.94)' : 'rgba(255, 255, 255, 0.96)';

  return (
    <group ref={groupRef}>
      {/* Solid Closed Ball Core (dark in light theme, white in black theme) */}
      <mesh
        ref={coreRef}
        castShadow
        receiveShadow
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverTargetChange('core', true);
        }}
        onPointerOut={() => onHoverTargetChange('core', false)}
      >
        <sphereGeometry args={[1.45, 48, 48]} />
        <meshStandardMaterial
          color={coreColor}
          roughness={theme === 'black' ? 0.28 : 0.32}
          metalness={theme === 'black' ? 0.14 : 0.38}
        />
      </mesh>

      {/* Invisible expanded containment field active only while split so exploring tiles doesn't flicker */}
      {hovered && (
        <mesh
          onPointerOver={() => onHoverTargetChange('field', true)}
          onPointerOut={() => onHoverTargetChange('field', false)}
        >
          <sphereGeometry args={[3.15, 20, 20]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}

      {/* Radial connector beams appearing softly as tiles split apart */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={theme === 'black' ? '#F5F5F3' : '#171717'} transparent opacity={0} />
      </lineSegments>

      {/* Square Skill Tiles mounted on the closed ball surface */}
      {nodes.map((node, idx) => (
        <group
          key={node.tag}
          ref={(el) => {
            nodeRefs.current[idx] = el;
          }}
          position={[node.dir.x * 1.62, node.dir.y * 1.62, node.dir.z * 1.62]}
        >
          {/* Physical 3D square tile pad seated on the sphere */}
          <mesh
            quaternion={node.quaternion}
            onPointerOver={(e) => {
              e.stopPropagation();
              onHoverTargetChange('tile', true);
            }}
            onPointerOut={() => onHoverTargetChange('tile', false)}
          >
            <boxGeometry args={[0.38, 0.38, 0.05]} />
            <meshStandardMaterial
              color={node.accent}
              roughness={0.4}
              metalness={0.2}
              transparent
              opacity={0.85}
            />
          </mesh>

          <Html center distanceFactor={7.4} zIndexRange={[10, 0]}>
            <div
              onPointerEnter={() => onHoverTargetChange('tile', true)}
              onPointerLeave={() => onHoverTargetChange('tile', false)}
              className="pointer-events-auto flex h-[52px] w-[58px] cursor-pointer select-none flex-col items-center justify-center rounded-xl border px-1.5 text-center shadow-md backdrop-blur-sm transition-transform duration-300"
              style={{
                backgroundColor: tileBg,
                borderColor: hovered ? node.accent : 'var(--border-hairline)',
                color: 'var(--ink-primary)',
                transform: hovered ? 'scale(1.06)' : 'scale(1)',
              }}
            >
              <span
                className="mb-1 h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: node.accent }}
              />
              <span className="font-mono text-[9.5px] font-semibold leading-tight tracking-tight">
                {node.tag}
              </span>
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
}

interface SkillSphereCanvasProps {
  tags: string[];
  performance: PerformanceProfile;
  theme: PortfolioTheme;
  sectionHovered?: boolean;
}

export function SkillSphereCanvas({
  tags,
  performance,
  theme,
  sectionHovered = false,
}: SkillSphereCanvasProps) {
  const [hovered, setHovered] = useState(false);
  const isSplit = hovered || sectionHovered;
  const activeSources = useRef<{ core: boolean; tile: number; field: boolean }>({
    core: false,
    tile: 0,
    field: false,
  });
  const leaveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) window.clearTimeout(leaveTimerRef.current);
    };
  }, []);

  const handleHoverTargetChange = useCallback(
    (source: 'core' | 'tile' | 'field', active: boolean) => {
      if (source === 'tile') {
        activeSources.current.tile = Math.max(
          0,
          activeSources.current.tile + (active ? 1 : -1)
        );
      } else {
        activeSources.current[source] = active;
      }

      const anyActive =
        activeSources.current.core ||
        activeSources.current.tile > 0 ||
        activeSources.current.field;

      if (anyActive) {
        if (leaveTimerRef.current) {
          window.clearTimeout(leaveTimerRef.current);
          leaveTimerRef.current = null;
        }
        setHovered(true);
      } else {
        if (leaveTimerRef.current) window.clearTimeout(leaveTimerRef.current);
        leaveTimerRef.current = window.setTimeout(() => {
          setHovered(false);
        }, 120);
      }
    },
    []
  );

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        activeSources.current = { core: false, tile: 0, field: false };
        if (leaveTimerRef.current) window.clearTimeout(leaveTimerRef.current);
        setHovered(false);
      }}
      onClick={() => {
        if (performance.isMobile) setHovered((prev) => !prev);
      }}
      className="relative h-[380px] w-full cursor-grab active:cursor-grabbing sm:h-[440px]"
      aria-label="Interactive 3D closed skill ball that splits skills apart when hovering the section or globe"
    >
      <Canvas
        dpr={performance.dpr}
        camera={{ position: [0, 0, 6.8], fov: 45 }}
        gl={{ antialias: !performance.isLowPower, alpha: true }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[5, 6, 5]} intensity={1.3} color="#FFFFFF" />
        <pointLight position={[-5, -4, 3]} intensity={0.85} color="#FDE68A" />
        <pointLight position={[4, -3, -4]} intensity={0.65} color="#9CC8F8" />

        <Suspense fallback={null}>
          <ClosedSkillBall
            tags={tags}
            hovered={isSplit}
            onHoverTargetChange={handleHoverTargetChange}
            reducedMotion={performance.prefersReducedMotion}
            theme={theme}
          />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={!performance.prefersReducedMotion}
            autoRotateSpeed={isSplit ? 1.15 : 0.75}
            dampingFactor={0.07}
          />
        </Suspense>
      </Canvas>

      <div
        className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border px-3.5 py-1 font-mono text-[11px] shadow-sm transition-colors"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: isSplit ? 'var(--ink-primary)' : 'var(--border-hairline)',
          color: isSplit ? 'var(--ink-primary)' : 'var(--ink-secondary)',
        }}
      >
        {isSplit
          ? 'Skills Split · Drag to inspect'
          : performance.isMobile
            ? 'Tap ball to split skills'
            : 'Point anywhere here to split skills'}
      </div>
    </div>
  );
}
