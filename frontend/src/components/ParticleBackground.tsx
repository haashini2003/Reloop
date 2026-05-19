import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { useCallback } from "react";

export default function ParticlesBackground() {
  const particlesInit = useCallback(async (engine: any) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: true, zIndex: 0 },

        background: {
          color: "transparent",
        },

        particles: {
          number: {
            value: 60,
            density: {
              enable: true,
              area: 800,
            },
          },

          color: {
            value: "#00ff88",
          },

          shape: {
            type: "circle",
          },

          opacity: {
            value: 0.5,
          },

          size: {
            value: { min: 1, max: 4 },
          },

          move: {
            enable: true,
            speed: 1,
            direction: "none",
            outModes: {
              default: "out",
            },
          },

          links: {
            enable: true,
            color: "#00c2ff",
            distance: 150,
            opacity: 0.3,
            width: 1,
          },
        },

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "repulse",
            },
          },
          modes: {
            repulse: {
              distance: 100,
            },
          },
        },

        detectRetina: true,
      }}
    />
  );
}