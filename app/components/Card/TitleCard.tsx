import React from 'react'
import Card from '../Common/Card'
import Image from "next/image";

function TitleCard({ title }: {title: string}) {
  return (
    // <div>TitleCard</div>

    <Card>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
            <Image src="/icons/wallet.svg" alt="" width={20} height={20} />
          </div>
          <div>
            <h1 className="text-base md:text-xl font-bold">Expense Tracker</h1>
            <p className="text-sm text-muted">บันทึกค่าใช้จ่าย</p>
          </div>
        </div>

        <button className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
          + {title}
        </button>
      </div>
    </Card>
  )
}

export default TitleCard