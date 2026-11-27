"use client";

import { useState } from "react";
import { Shell } from "@/components/shell";

export default function SiamseePage() {
  const [drawing, setDrawing] = useState(false);
  const [result, setResult] = useState(false);

  function draw() {
    setDrawing(true);
    setResult(false);
    window.setTimeout(() => {
      setDrawing(false);
      setResult(true);
    }, 1800);
  }

  return (
    <Shell>
      <div className="page inner-page">
        <header className="page-heading">
          <span className="eyebrow">หยิบฟังธรรมะแห่งดวงใจ</span>
          <h1>เสี่ยงเซียมซี</h1>
        </header>
        <section className="fortune-layout">
          <div className={`fortune-cylinder ${drawing ? "shaking" : ""}`}>
            <div className="bamboo-rim top" />
            <div className="bamboo-body">
              {Array.from({ length: 10 }).map((_, i) => <i key={i} />)}
              <div className="fortune-sticks"><span /><span /><span /><span /><span /></div>
            </div>
            <div className="bamboo-rim bottom" />
          </div>
          {!result ? (
            <div className="fortune-action">
              <h2>ตั้งจิตให้สงบ แล้วเขย่าดูเรื่องราวของคุณ</h2>
              <button className="primary-button wide" onClick={draw} disabled={drawing}>
                {drawing ? "กำลังเขย่า..." : "เขย่าเซียมซี"}
              </button>
            </div>
          ) : (
            <article className="fortune-result" aria-live="polite">
              <span className="stick-number">23</span>
              <p className="stick-label">เซียมซีใบที่</p>
              <h2>ความอดทนนำมาซึ่งความสำเร็จ</h2>
              <div><strong>ข้อแนะนำ</strong><p>อย่ารีบร้อน สิ่งที่คุณตั้งใจไว้จะค่อย ๆ เป็นผลดี</p></div>
              <button className="merit-suggestion" onClick={() => window.location.assign("/lotus")}>
                <span>บุญแนะนำ</span>
                <strong>ถวายดอกบัว 9 ดอก →</strong>
              </button>
              <button className="outline-button" onClick={() => setResult(false)}>เสี่ยงอีกครั้ง</button>
            </article>
          )}
        </section>
      </div>
    </Shell>
  );
}
