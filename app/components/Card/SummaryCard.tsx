import React from 'react'
import Card from '../Common/Card'

function SummaryCard({ props }: any) {

    console.log("props", props)
  return (
        <Card>
            <div className="text-white p-2">
                <h2 className="text-base font-bold">{props.title}</h2>
            </div>
            <div className="px-2">
                <p className={`text-2xl font-bold mt-2 ${props.color}`}>{props.value}</p>
                <p className="text-gray-600 mt-5">จำนวน: {props.couter} รายการ</p>
            </div>
        </Card>
  )
}

export default SummaryCard