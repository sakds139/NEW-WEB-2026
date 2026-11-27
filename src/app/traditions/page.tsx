import { Shell } from "@/components/shell";

const traditions = [
  { month: "มิ.ย.", title: "วันอาสาฬหบูชา", detail: "เวียนเทียนออนไลน์ 3 รอบ", status: "กำลังดำเนินการ", tone: "gold" },
  { month: "ก.ค.", title: "วันเข้าพรรษา", detail: "ตักบาตรออนไลน์และปฏิบัติธรรม", status: "เร็ว ๆ นี้", tone: "green" },
  { month: "ต.ค.", title: "วันออกพรรษา", detail: "ต้อนรับประเพณีลอยกระทง", status: "กำลังจะเปิด", tone: "pink" }
];

export default function TraditionsPage() {
  return (
    <Shell>
      <div className="page inner-page">
        <header className="page-heading">
          <span className="eyebrow">รักษาและส่งต่อ</span>
          <h1>ประเพณีไทย</h1>
          <p>ร่วมกิจกรรมตามวันสำคัญทางพุทธศาสนาและวัฒนธรรมไทย</p>
        </header>
        <div className="tradition-grid">
          {traditions.map((item) => (
            <article className={`tradition-tile ${item.tone}`} key={item.title}>
              <span className="month-chip">{item.month}</span>
              <h2>{item.title}</h2>
              <p>{item.detail}</p>
              <span className="status-chip">{item.status}</span>
              <button>ดูรายละเอียด</button>
            </article>
          ))}
        </div>
      </div>
    </Shell>
  );
}
