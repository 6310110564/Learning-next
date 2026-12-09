// แถบแจ้งเตือนด้านบนสุด: เว็บยังอยู่ระหว่างพัฒนา ข้อมูลเก็บแค่ในเบราว์เซอร์ (localStorage)
export default function DevBanner() {
  return (
    <div role="alert" className="border-b border-highlight/30 bg-highlight/15 px-4 py-1.5">
      <div className="mx-auto flex max-w-[1400px] items-center justify-center gap-2 text-xs">
        {/* ป้าย (ทองเข้ม ตัดกับพื้นเหลือง) */}
        <span className="shrink-0 rounded-full bg-highlight px-2 py-0.5 font-medium text-white">เวอร์ชันทดลอง</span>

        {/* ข้อความ */}
        <p className="text-expense">
          ข้อมูลเก็บไว้ในเบราว์เซอร์นี้เท่านั้น
          <span className="hidden sm:inline"> · อาจหายได้หากล้างข้อมูลเบราว์เซอร์หรือเปลี่ยนเครื่อง</span>
        </p>
      </div>
    </div>
  );
}
