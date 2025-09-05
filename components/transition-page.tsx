"use client"

import { AnimatePresence, motion } from "framer-motion";

// Variantes para transición horizontal
const transitionVariantsPageHorizontal = {
    initial: {
        x: "100%",
        width: "100%"
    },
    animate: {
        x: "0%",
        width: "0%"
    },
    exit: {
        x: ["0%", "100%"],
        width: ["0%", "100%"]
    }
};

const TransitionPage = () => {
    return (
        <AnimatePresence mode="wait">
            <div>
                <motion.div
                    className="fixed top-0 bottom-0 left-0 w-screen h-screen z-30 bg-[#2e2257]"
                    variants={transitionVariantsPageHorizontal}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ delay: 0.2, duration: 0.6, ease: "easeInOut" }}
                ></motion.div>
            </div>
        </AnimatePresence>
    );
}

export default TransitionPage;