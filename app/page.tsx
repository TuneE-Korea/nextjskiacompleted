"use client";

import CarCard from "@/src/components/car/CarCard";
import Navigation from "@/src/components/navigation/Navigation";
import { cars } from "@/src/data/cars";
import { useState } from "react";

export default function Home() {
  const [isLeft, setIsLeft] = useState<boolean>(false);
  const click = (isLeftClick: boolean) => {
    setIsLeft(() => isLeftClick);
  };
  return (
    <>
      <Navigation
        notYetCount={cars.filter((v) => v.status != "completed").length}
        completedCount={cars.filter((v) => v.status == "completed").length}
        On={isLeft}
        leftClick={() => click(true)}
        rightClick={() => click(false)}
      />
      {cars
        .filter((v) =>
          !isLeft ? v.status == "completed" : v.status != "completed"
        )
        .map((v, i) => (
          <CarCard key={i} {...v} />
        ))}
    </>
  );
}
