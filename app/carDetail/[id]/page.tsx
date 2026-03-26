"use client";
import { useParams } from "next/navigation";
import { cars } from "@/src/data/cars";
import { StatusType } from "@/src/components/car/CarStatus";
import { COLOR } from "@/src/types/colors";
import Paragraph from "@/src/components/typography/Paragraph";
import Title from "@/src/components/typography/Title";

const Page = () => {
  const { id } = useParams();
  // TS는 아래와 같이 안되는 case에 대해서 처리를 해줘야 함.
  if (!id) {
    return <div>id를 입력하세요.</div>;
  }
  const target = cars.find((v) => v.id == +id);
  if (!target) return <div>없는 차 입니다.</div>;
  const carCardObj: Record<StatusType, any> = {
    incompleted: {
      backgroundColor: COLOR.RedLigthBg,
      color: COLOR.RedDefaultNormal,
      contents: "미완료",
    },
    holding: {
      backgroundColor: COLOR.GreenLigthBg,
      color: COLOR.GreenDefaultNormal,
      contents: "대기",
    },
    completed: {
      backgroundColor: COLOR.CoolGrey5,
      color: COLOR.CoolGrey40,
      contents: "완료",
    },
  };

  return (
    <>
      <div
        style={{
          padding: "24px",
          backgroundColor: carCardObj[target.status].color,
        }}
      >
        <Paragraph
          level="B2"
          color={carCardObj[target.status].color}
          contents={carCardObj[target.status].contents}
        ></Paragraph>
        <Title level="H1" color={"Black"} contents={"인증검수"}></Title>
      </div>
      <div
        style={{
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <Title level="H2" color={"Black"} contents={"차량 정보"}></Title>
        <div style={{ width: "480px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Paragraph
              level="B1"
              color={"CoolGrey60"}
              contents={"차량번호"}
            ></Paragraph>
            <Paragraph
              level="B1"
              color={carCardObj[target.status].color}
              contents={target.carNumber}
            ></Paragraph>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Paragraph
              level="B1"
              color={"CoolGrey60"}
              contents={"차량명"}
            ></Paragraph>
            <Paragraph
              level="B1"
              color={carCardObj[target.status].color}
              contents={target.carName}
            ></Paragraph>
            {/* home test */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
