import type { CSSProperties } from "react";

const NODES = [
  { label: "RAG", x: 18, y: 26, z: 42 },
  { label: "AI", x: 70, y: 18, z: -24 },
  { label: "API", x: 78, y: 68, z: 34 },
  { label: "DATA", x: 28, y: 76, z: -30 },
  { label: "UX", x: 50, y: 48, z: 64 },
];

export default function Scene3D() {
  return (
    <div className="scene-shell" aria-hidden="true">
      <div className="scene-grid" />
      <div className="orbital-stage">
        <div className="holo-core">
          <div className="cube cube-a">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="cube cube-b">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <div className="orbit orbit-c" />
        </div>

        <div className="node-field">
          {NODES.map((node, index) => (
            <span
              key={node.label}
              className="data-node"
              style={
                {
                  "--x": `${node.x}%`,
                  "--y": `${node.y}%`,
                  "--z": `${node.z}px`,
                  "--delay": `${index * 0.45}s`,
                } as CSSProperties
              }
            >
              {node.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
