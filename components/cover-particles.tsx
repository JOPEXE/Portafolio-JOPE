"use client"

import { useEffect, useState } from "react";
import { loadSlim } from "@tsparticles/slim";
import Particles, { initParticlesEngine } from "@tsparticles/react";



export const CoverParticles = () => {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    return (
        init &&
        <div className="w-[0px]">
            <Particles
                id="tsparticles"
                options={{
                    fpsLimit: 120,
                    interactivity: {
                        events: {
                            onClick: {
                                enable: true,
                                mode: "push",
                            },
                            onHover: {
                                enable: true,
                                mode: "repulse",
                            },
                        },
                        modes: {
                            push: {
                                quantity: 4,
                            },
                            repulse: {
                                distance: 20,
                                duration: 0.4,
                            },
                        },
                    },
                    particles: {
                        color: {
                            value: "#a812d6ff",
                        },
                        links: {
                            color: "#560a94ff",
                            distance: 150,
                            enable: true,
                            opacity: 10,
                            width: 4,
                        },
                        move: {
                            direction: "none",
                            enable: true,
                            outModes: {
                                default: "bounce",
                            },
                            random: false,
                            speed: 4
                        ,
                            straight: false,
                        },
                        number: {
                            density: {
                                enable: true,
                            },
                            value: 200,
                        },
                        opacity: {
                            value: 3,
                        },
                        shape: {
                            type: "hexagon",
                        },
                        size: {
                            value: { min: 40, max: 60 },
                        },
                    },
                    detectRetina: true,
                }}

            />
        </div>
    )
};

export default CoverParticles;
