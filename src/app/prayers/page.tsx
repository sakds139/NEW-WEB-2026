"use client";

import { useState } from "react";
import { Shell } from "@/components/shell";

const initialPrayers = [
  { name: "อร", text: "ขอให้ครอบครัวมีสุขภาพแข็งแรงและอยู่กันอย่างอบอุ่น", prayers: 24, time: "10 นาที" },
  { name: "บุญ", text: "ขอให้พ่อหายจากอาการเจ็บปวด ขออานิสงส์ผ่านสิ่งดี ๆ", prayers: 18, time: "24 นาที" },
  { name: "นภา", text: "ขอพรให้ทุกคนในครอบครัวพบกับโอกาสดี ๆ ในปีนี้", prayers: 31, time: "1 ชั่วโมง" }
];

export default function PrayersPage() {
  const [prayers, setPrayers] = useState(initialPrayers);
  const [draft, setDraft] = useState("");

  function addPrayer() {
    if (!draft.trim()) return;
    setPrayers([{ name: "คุณ", text: draft.trim(), prayers: 0, time: "ตอนนี้" }, ...prayers]);
    setDraft("");
  }

  return (
    <Shell>
      <div className="page inner-page">
        <header className="page-heading">
          <span className="eyebrow">แบ่งปันความหวัง</span>
          <h1>กำแพงคำอธิษฐาน</h1>
          <p>เขียนคำอธิษฐานและส่งกำลังใจให้ผู้อื่น</p>
        </header>
        <section className="prayer-compose">
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value.slice(0, 180))}
            placeholder="เขียนคำอธิษฐานของคุณ..."
            aria-label="คำอธิษฐาน"
          />
          <div><span>{draft.length}/180</span><button onClick={addPrayer} disabled={!draft.trim()}>โพสต์คำอธิษฐาน</button></div>
        </section>
        <section className="prayer-wall" aria-live="polite">
          {prayers.map((prayer, index) => (
            <article className="prayer-card" key={index}>
              <div className="prayer-avatar">{prayer.name.charAt(0)}</div>
              <div>
                <header><strong>{prayer.name}</strong><span>{prayer.time}</span></header>
                <p>“{prayer.text}”</p>
                <button onClick={() => {
                  setPrayers(prayers.map((item, i) => i === index ? { ...item, prayers: item.prayers + 1 } : item));
                }}>♡ ส่งกำลังใจ <span>{prayer.prayers}</span></button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </Shell>
  );
}
