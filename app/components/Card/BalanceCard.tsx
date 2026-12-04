import React from "react";
import Card from "../Common/Card";

function BalanceCard({ props }: any) {
  return (
    // <div>BalanceCard</div>

    <Card>
      <div className="text-white p-2">
        <h2 className="text-base font-bold">{props.title}</h2>
      </div>
      <div className="px-2">
        <p className="text-lg font-bold">{props.value}</p>
      </div>
    </Card>
  );
}

export default BalanceCard;
