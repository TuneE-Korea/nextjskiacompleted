"use client";
import Tab from "./Tab";

type navigationProps = {
  leftClick: () => void;
  rightClick: () => void;
  notYetCount: number;
  completedCount: number;
  On: boolean;
};

const Navigation = ({
  leftClick,
  rightClick,
  notYetCount,
  completedCount,
  On,
}: navigationProps) => {
  return (
    <nav style={{ display: "flex" }}>
      <Tab
        clickEventFuction={leftClick}
        count={notYetCount}
        isActive={On}
        tabContents="진행대기"
      />

      <Tab
        clickEventFuction={rightClick}
        count={completedCount}
        isActive={!On}
        tabContents="완료"
      />
    </nav>
  );
};

export default Navigation;
