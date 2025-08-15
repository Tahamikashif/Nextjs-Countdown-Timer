"use client";

import { useState, useEffect, ChangeEvent, useRef } from "react";
import { Input } from "@/app/Component/components/ui/input";
import { Button } from "@/app/Component/components/ui/button";

export default function Countdown() {
  const [Duration, setDuration] = useState<number | string>("");
  const [Timeleft, setTimeleft] = useState<number>(0);
  const [isActive, setisActive] = useState<boolean>(false);
  const [isPaused, setisPaused] = useState<boolean>(false);
  const Ref = useRef<NodeJS.Timeout | null>(null);

  const handleSetDuration = (): void => {
    if (typeof Duration === "number" && Duration > 0) {
      setTimeleft(Duration);
      setisActive(false);
      setisPaused(false);

      if (Ref.current) {
        clearInterval(Ref.current);
      }
    }
  };

  const HandleStart = (): void => {
    if (Timeleft > 0) {
      setisActive(true);
      setisPaused(false);
    }
  };

  const handlePause = (): void => {
    if (isActive) {
      setisActive(false);
      setisPaused(true);
    }
  };

  const handleReset = (): void => {
    setisActive(false);
    setisPaused(false);
    setTimeleft(typeof Duration === "number" ? Duration : 0);

    if (Ref.current) {
      clearInterval(Ref.current);
    }
  };

  useEffect(() => {
    if (isActive && !isPaused) {
      Ref.current = setInterval(() => {
        setTimeleft((prevTime) => {
          if (prevTime <= 1) {
            clearInterval(Ref.current!);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => {
      if (Ref.current) {
        clearInterval(Ref.current);
      }
    };
  }, [isActive, isPaused]);

  const FormatTime = (time: number): string => {
    const Min = Math.floor(time / 60);
    const Sec = time % 60;

    return `${String(Min).padStart(2, "0")}:${String(Sec).padStart(2, "0")}`;
  };

  const handleChangeDuration = (e: ChangeEvent<HTMLInputElement>): void => {
    setDuration(Number(e.target.value));
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
      {/* Timer box container */}
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8 w-full max-w-md">
        {/* Title of the countdown timer */}
        <h1 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200 text-center">
          Countdown Timer
        </h1>
        {/* Input and set button container */}
        <div className="flex items-center mb-6">
          <Input
            type="number"
            id="duration"
            placeholder="Enter duration in seconds"
            value={Duration}
            onChange={handleChangeDuration}
            className="flex-1 mr-4 rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200"
          />
          <Button
            onClick={handleSetDuration}
            variant="outline"
            className="text-gray-800 dark:text-gray-200"
          >
            Set
          </Button>
        </div>
        {/* Display the formatted time left */}
        <div className="text-6xl font-bold text-gray-800 dark:text-gray-200 mb-8 text-center">
          {FormatTime(Timeleft)}
        </div>
        {/* Buttons to start, pause, and reset the timer */}
        <div className="flex justify-center gap-4">
          <Button
            onClick={HandleStart}
            variant="outline"
            className="text-gray-800 dark:text-gray-200"
          >
            {isPaused ? "Resume" : "Start"}
          </Button>
          <Button
            onClick={handlePause}
            variant="outline"
            className="text-gray-800 dark:text-gray-200"
          >
            Pause
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            className="text-gray-800 dark:text-gray-200"
          >
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}



















































































































