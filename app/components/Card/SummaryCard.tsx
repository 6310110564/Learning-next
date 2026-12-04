import React from 'react'
import Card from '../Common/Card'

function SummaryCard({ props }: any) {
  return (
    <main>
        {/* <div>SummaryCard</div> */}

        <Card>
            <div className="text-white p-2">
                <h2 className="text-base font-bold">{props.title}</h2>
            </div>
            <div className="px-2">
                <p className="text-lg font-bold">{props.value}</p>
                <p className="text-gray-600">จำนวน: {props.couter} รายการ</p>
            </div>
        </Card>
    </main>
  )
}

export default SummaryCard