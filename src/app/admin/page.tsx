import { Shell } from "@/components/shell";

const rows = [
  ["#OF-1082", "สมชาย ใจดี", "9 ดอกบัว", "฿9", "ชำระแล้ว"],
  ["#OF-1081", "สมหญิง บุญมาก", "99 บาท", "฿99", "ชำระแล้ว"],
  ["#OF-1080", "วิชัย รักษา", "ใบเซียมซี 23", "—", "เสร็จสิ้น"]
];

export default function AdminPage() {
  return (
    <Shell>
      <div className="page admin-page">
        <header className="admin-heading">
          <div><span>สำหรับผู้ดูแล</span><h1>ภาพรวม</h1></div>
          <button>สร้างกิจกรรม</button>
        </header>
        <section className="metric-grid">
          <article><span>การถวายเดือนนี้</span><strong>12,840</strong><small>+18.2%</small></article>
          <article><span>ยอดบริจาค</span><strong>฿184,260</strong><small>+12.6%</small></article>
          <article><span>คำอธิษฐานรออนุมัติ</span><strong>14</strong><small className="warning">ต้องตรวจสอบ</small></article>
          <article><span>ผู้ใช้ใหม่</span><strong>1,208</strong><small>+24.1%</small></article>
        </section>
        <section className="admin-table panel">
          <div className="section-heading"><h2>รายการล่าสุด</h2><button className="text-button">ดูทั้งหมด</button></div>
          <div className="table-scroll">
            <table>
              <thead><tr><th>รหัส</th><th>ผู้ใช้</th><th>รายการ</th><th>ยอดเงิน</th><th>สถานะ</th></tr></thead>
              <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </section>
        <nav className="admin-shortcuts" aria-label="เมนูผู้ดูแล">
          {["การถวาย", "การชำระเงิน", "คำอธิษฐาน", "เซียมซี", "ผู้ใช้", "ผู้สนับสนุน"].map((label) => (
            <button key={label}>{label}</button>
          ))}
        </nav>
      </div>
    </Shell>
  );
}
