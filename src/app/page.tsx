"use client";

import Link from "next/link";
import { Shell } from "@/components/shell";
import { LotusIcon } from "@/components/lotus";

const activities = [
  { icon: "🙏", text: "สมชาย ถวายดอกบัว 9 ดอก", time: "2 นาทีที่แล้ว" },
  { icon: "🙏", text: "สมหญิง ร่วมทำบุญ 99 บาท", time: "5 นาทีที่แล้ว" },
  { icon: "🎋", text: "วิชัย เสี่ยงเซียมซีได้เลข 23", time: "8 นาทีที่แล้ว" },
  { icon: "🌸", text: "นภา โพสต์คำอธิษฐานใหม่", time: "12 นาทีที่แล้ว" }
];

export default function HomePage() {
  return (
    <Shell>
      <div className="page home-page">
        <section className="hero-card">
          <div className="hero-copy">
            <span className="eyebrow">พื้นที่แห่งความสงบ</span>
            <h1>เริ่มความดีวันนี้<br />ด้วยจิตใจที่เบิกบาน</h1>
            <p>ถวายดอกบัว อธิษฐาน และร่วมกิจกรรมบุญกับชุมชน</p>
            <Link className="primary-button" href="/lotus">
              <LotusIcon size={24} /> ถวายดอกบัว
            </Link>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="lotus-pool">
              <LotusIcon size={130} />
              <LotusIcon size={82} />
              <LotusIcon size={62} />
            </div>
          </div>
        </section>

        <section className="feature-grid" aria-label="กิจกรรมหลัก">
          <Link className="feature-card lotus-feature" href="/lotus">
            <LotusIcon size={58} />
            <div><strong>ถวายดอกบัว</strong><span>ส่งความตั้งใจด้วยดอกไม้ดอกแรก</span></div>
            <b>›</b>
          </Link>
          <Link className="feature-card" href="/siamsee">
            <span className="feature-symbol">竹</span>
            <div><strong>เสี่ยงเซียมซี</strong><span>รับแนวทางและพรสู่หัวใจ</span></div>
            <b>›</b>
          </Link>
          <Link className="feature-card" href="/prayers">
            <span className="feature-symbol pink">♡</span>
            <div><strong>กำแพงคำอธิษฐาน</strong><span>แบ่งปันพรและกำลังใจ</span></div>
            <b>›</b>
          </Link>
        </section>

        <div className="content-grid">
          <section className="panel merit-feed">
            <div className="section-heading">
              <div><span className="live-dot" /> <h2>กิจกรรมบุญล่าสุด</h2></div>
              <button className="text-button">ดูทั้งหมด</button>
            </div>
            <div className="activity-list">
              {activities.map((item, index) => (
                <article className="activity-row" key={index}>
                  <span className="activity-icon">{item.icon}</span>
                  <div><strong>{item.text}</strong><small>{item.time}</small></div>
                </article>
              ))}
            </div>
          </section>

          <aside>
            <Link className="tradition-card" href="/traditions">
              <span className="tradition-kicker">ประเพณีเดือนนี้</span>
              <h2>วันมาฆบูชา</h2>
              <p>เวียนเทียนออนไลน์และร่วมกิจกรรมบุญ</p>
              <span className="small-link">ดูกิจกรรมทั้งหมด →</span>
            </Link>
            <div className="sponsor-card">
              <span>พื้นที่สนับสนุนจากชุมชน</span>
              <strong>วัดป่าภูแก้ว</strong>
            </div>
          </aside>
        </div>
      </div>
    </Shell>
  );
}
