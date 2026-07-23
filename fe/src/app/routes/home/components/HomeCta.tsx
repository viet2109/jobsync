import { ButtonLink } from "@/components";
import { ROUTES } from "@/config/routes";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ReactElement } from "react";

export function HomeCta(): ReactElement {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="px-6 py-20 lg:px-8">
      <div className=" mx-auto max-w-7xl text-center px-4 sm:px-6 lg:px-8 ">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="rounded-3xl overflow-hidden py-16 relative bg-linear-to-br from-brand-600 to-match-600">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
                backgroundSize: "44px 44px",
                maskImage:
                  "radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 75%)",
              }}
            />

            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Your next match is already out there.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/80">
                Join thousands of candidates who stopped guessing and started
                applying with confidence.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                >
                  <ButtonLink
                    to={ROUTES.REGISTER}
                    variant="secondary"
                    size="lg"
                    className=" border-0 bg-white text-brand-700 shadow-none hover:bg-slate-50"
                    rightIcon={<ArrowRight className="size-4" />}
                  >
                    Find your matches
                  </ButtonLink>
                </motion.div>
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                >
                  <ButtonLink
                    to={ROUTES.REGISTER}
                    variant="outline"
                    size="lg"
                    className=" border-white/40 text-white hover:bg-white/10 hover:border-white/40"
                  >
                    Post a role
                  </ButtonLink>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
