import { useEffect, useRef } from "react";
import { ArcRotateCamera } from "@babylonjs/core/Cameras/arcRotateCamera";
import { Color3, Color4 } from "@babylonjs/core/Maths/math.color";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { Engine } from "@babylonjs/core/Engines/engine";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { Mesh } from "@babylonjs/core/Meshes/mesh";
import { VertexData } from "@babylonjs/core/Meshes/mesh.vertexData";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { Scene } from "@babylonjs/core/scene";
import { TransformNode } from "@babylonjs/core/Meshes/transformNode";
import { SPIN_PRIZES } from "@/game/spinLottery";

type SpinLotteryCanvasProps = {
  rotation: number;
  selectedIndex: number | null;
  isSpinning: boolean;
};

const hexToColor = (hex: string) => Color3.FromHexString(hex);

function createSector(scene: Scene, start: number, end: number, color: string, parent: TransformNode, index: number) {
  const steps = 18;
  const positions = [0, 0, 0];
  const indices: number[] = [];
  const radius = 2.55;
  for (let step = 0; step <= steps; step += 1) {
    const angle = start + ((end - start) * step) / steps;
    positions.push(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
  }
  for (let step = 1; step <= steps; step += 1) indices.push(0, step, step + 1);

  const mesh = new Mesh(`wheel-segment-${index}`, scene);
  const data = new VertexData();
  data.positions = positions;
  data.indices = indices;
  data.applyToMesh(mesh);
  const material = new StandardMaterial(`wheel-material-${index}`, scene);
  material.diffuseColor = hexToColor(color);
  material.specularColor = new Color3(0.25, 0.18, 0.07);
  material.emissiveColor = hexToColor(color).scale(0.13);
  mesh.material = material;
  mesh.parent = parent;
  return { mesh, material };
}

export function SpinLotteryCanvas({ rotation, selectedIndex, isSpinning }: SpinLotteryCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const initializedRef = useRef(false);
  const wheelRef = useRef<TransformNode | null>(null);
  const materialsRef = useRef<StandardMaterial[]>([]);

  useEffect(() => {
    if (!canvasRef.current || initializedRef.current) return;
    initializedRef.current = true;
    const engine = new Engine(canvasRef.current, true, { preserveDrawingBuffer: true, stencil: true });
    const scene = new Scene(engine);
    scene.clearColor = new Color4(0.015, 0.07, 0.1, 1);
    const camera = new ArcRotateCamera("spin-camera", -Math.PI / 2, Math.PI / 2, 8.5, Vector3.Zero(), scene);
    camera.lowerRadiusLimit = 8.5;
    camera.upperRadiusLimit = 8.5;
    camera.attachControl(canvasRef.current, false);
    const light = new HemisphericLight("spin-light", new Vector3(-1, 1, 1), scene);
    light.intensity = 1.35;

    const wheel = new TransformNode("spin-wheel", scene);
    wheelRef.current = wheel;
    const segmentAngle = (Math.PI * 2) / SPIN_PRIZES.length;
    materialsRef.current = SPIN_PRIZES.map((prize, index) =>
      createSector(scene, -Math.PI / 2 + index * segmentAngle, -Math.PI / 2 + (index + 1) * segmentAngle, prize.accent, wheel, index).material
    );
    engine.runRenderLoop(() => scene.render());
    const resize = () => engine.resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      engine.dispose();
      wheelRef.current = null;
      materialsRef.current = [];
      initializedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!wheelRef.current) return;
    wheelRef.current.rotation.z = (-rotation * Math.PI) / 180;
    materialsRef.current.forEach((material, index) => {
      material.emissiveColor = hexToColor(SPIN_PRIZES[index].accent).scale(index === selectedIndex ? 0.42 : 0.13);
    });
  }, [rotation, selectedIndex]);

  const selectedPrize = selectedIndex === null ? null : SPIN_PRIZES[selectedIndex];
  const label = isSpinning
    ? "Spin Surprise wheel in motion"
    : selectedPrize
      ? `Spin Surprise wheel stopped on ${selectedPrize.title}`
      : "Spin Surprise promotional wheel ready to play";

  return <canvas ref={canvasRef} role="img" aria-label={label} className="h-full w-full touch-none" />;
}
