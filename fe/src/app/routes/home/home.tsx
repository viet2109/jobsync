import type { ReactElement } from "react";
import {
  Features,
  Hero,
  HomeCta,
  HowItWorks,
  StatsStrip
} from "./components";

function HomeRoute(): ReactElement {
  return (
    <>
      <Hero />
      <StatsStrip />
      <HowItWorks />
      <Features />
      <HomeCta />
    </>
  );
}

export default HomeRoute;
