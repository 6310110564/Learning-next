import React from "react";
import Card from "../Common/Card";
import PercentBar from "../Common/PercentBar"

function BalanceCard({ props }: any) {
  // สีตัวอักษรตามพื้นการ์ด: การ์ดเข้ม (isPrimary) ใช้สี inverse, การ์ดขาวใช้สีปกติ
  const textColor = props.isPrimary ? "text-inverse-foreground" : "text-foreground";
  const mutedColor = props.isPrimary ? "text-inverse-muted" : "text-muted";

  return (
    <Card bg={props.isPrimary ? "bg-inverse" : "bg-card"}>
      <div className="p-2">
        <h2 className={`text-base font-bold ${textColor}`}>{props.title}</h2>
      </div>
      <div className="px-2">
        <p className={`text-2xl font-bold ${textColor}`}>{props.value}</p>
      </div>

<div className="px-2">
      <PercentBar percent={props.percent}/>
      <p className={`mt-2 text-sm ${mutedColor}`}>ใช้ไป {props.percent}% ของรายรับ</p>
      </div>
    </Card>
  );
}

export default BalanceCard;
