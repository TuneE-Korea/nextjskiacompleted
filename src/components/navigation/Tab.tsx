import { COLOR } from "@/src/types/colors";

type TabProps = {
  clickEventFuction: () => void;
  isActive: boolean;
  tabContents: "진행대기" | "완료";
  count: number;
};

const Tab = ({ clickEventFuction, isActive, tabContents, count }: TabProps) => {
  return (
    <div
      onClick={clickEventFuction}
      style={{
        padding: "10px 40px",
        textAlign: "center",
        flex: "1",
        borderBottom: `2px solid ${isActive ? COLOR.Black : "white"}`,
        color: isActive ? COLOR.Black : COLOR.CoolGrey40,
      }}
    >
      {tabContents} {count}
    </div>
  );
};

export default Tab;
