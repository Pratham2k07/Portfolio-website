import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider
} from "@react-three/rapier";

const textureLoader = new THREE.TextureLoader();

type SkillTextureDef =
  | { label: string; image: string }
  | { label: string; bg: string; fg: string; sub?: string };

const stackItems: SkillTextureDef[] = [
  // Languages
  { label: "C", image: "/images/c.png" },
  { label: "C++", image: "/images/cpp.png" },
  { label: "Python", image: "/images/python.png" },
  { label: "JavaScript", image: "/images/javascript.webp" },
  { label: "TypeScript", image: "/images/typescript.webp" },
  { label: "HTML", bg: "#e34f26", fg: "#ffffff", sub: "5" },
  { label: "CSS", image: "/images/css.png" },
  // Frontend
  { label: "React", image: "/images/react.webp" },
  { label: "Next.js", image: "/images/next.webp" },
  { label: "React\nNative", bg: "#20232a", fg: "#61dafb" },
  { label: "Expo", bg: "#111115", fg: "#ffffff" },
  { label: "Tailwind\nCSS", bg: "#0f172a", fg: "#38bdf8" },
  // Backend / Data
  { label: "Node.js", image: "/images/node.webp" },
  { label: "Supabase", bg: "#1c1c1c", fg: "#3ecf8e" },
  { label: "MySQL", image: "/images/mysql.webp" },
  // 3D / Graphics
  { label: "WebGL", bg: "#990000", fg: "#ffffff" },
  { label: "Three.js", bg: "#0d0d12", fg: "#ffffff" },
  { label: "R3F", bg: "#1b1433", fg: "#c2a4ff", sub: "3D" },
  { label: "Blender", bg: "#ea7600", fg: "#ffffff" },
  // Tools
  { label: "Git", bg: "#f05032", fg: "#ffffff" },
  { label: "GitHub", bg: "#181717", fg: "#ffffff" },
  { label: "VS Code", bg: "#007acc", fg: "#ffffff" },
];

function createLabelTexture(label: string, bg: string, fg: string, sub?: string) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle radial highlight for glossy sphere feel
  const grad = ctx.createRadialGradient(
    size * 0.35,
    size * 0.3,
    size * 0.05,
    size * 0.5,
    size * 0.5,
    size * 0.6
  );
  grad.addColorStop(0, "rgba(255,255,255,0.18)");
  grad.addColorStop(1, "rgba(0,0,0,0.22)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = fg;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const lines = label.split("\n");
  if (lines.length === 1) {
    const fontSize = label.length > 6 ? 78 : label.length > 4 ? 96 : 118;
    ctx.font = `700 ${fontSize}px Geist, system-ui, sans-serif`;
    ctx.fillText(label, size / 2, sub ? size / 2 - 20 : size / 2);
    if (sub) {
      ctx.font = "600 44px Geist, system-ui, sans-serif";
      ctx.globalAlpha = 0.8;
      ctx.fillText(sub, size / 2, size / 2 + 54);
      ctx.globalAlpha = 1;
    }
  } else {
    ctx.font = "700 68px Geist, system-ui, sans-serif";
    ctx.fillText(lines[0], size / 2, size / 2 - 38);
    ctx.fillText(lines[1], size / 2, size / 2 + 40);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

const spheres = [...Array(Math.max(30, stackItems.length))].map((_, i) => ({
  scale: [0.75, 1, 0.85, 1, 0.9][i % 5],
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<any>(null);

  useFrame((_state, delta) => {
    if (!isActive) return;
    delta = Math.min(0.1, delta);
    const impulse = vec
      .copy(api.current!.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );

    api.current?.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<any>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const threshold = document
        .getElementById("work")!
        .getBoundingClientRect().top;
      setIsActive(scrollY > threshold);
    };
    document.querySelectorAll(".header a").forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", () => {
        const interval = setInterval(() => {
          handleScroll();
        }, 10);
        setTimeout(() => {
          clearInterval(interval);
        }, 1000);
      });
    });
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const { materials, texturesToDispose } = useMemo(() => {
    const texList: THREE.Texture[] = [];
    const mats = stackItems.map((item) => {
      const texture =
        "image" in item
          ? textureLoader.load(item.image)
          : createLabelTexture(item.label, item.bg, item.fg, item.sub);
      texList.push(texture);
      return new THREE.MeshPhysicalMaterial({
        map: texture,
        emissive: "#ffffff",
        emissiveMap: texture,
        emissiveIntensity: 0.3,
        metalness: 0.5,
        roughness: 1,
        clearcoat: 0.1,
      });
    });
    return { materials: mats, texturesToDispose: texList };
  }, []);

  useEffect(() => {
    return () => {
      texturesToDispose.forEach((tex) => tex.dispose());
      materials.forEach((mat) => mat.dispose());
    };
  }, [materials, texturesToDispose]);

  return (
    <div className="techstack">
      <Canvas
        shadows
        gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
        camera={{ position: [0, 12, 20], fov: 35, near: 1, far: 100 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
        className="tech-canvas"
      >
        <ambientLight intensity={1} />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="white"
          castShadow
          shadow-mapSize={[512, 512]}
        />
        <directionalLight position={[0, 5, -4]} intensity={2} />
        <Physics gravity={[0, 0, 0]}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              {...props}
              material={materials[i % materials.length]}
              isActive={isActive}
            />
          ))}
        </Physics>
        <Environment
          files="/models/char_enviorment.hdr"
          environmentIntensity={0.5}
          environmentRotation={[0, 4, 2]}
        />
        <EffectComposer enableNormalPass={false}>
          <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default TechStack;
