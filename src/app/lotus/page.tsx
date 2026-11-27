"use client";

import { useState } from "react";
import { Shell } from "@/components/shell";
import { LotusIcon } from "@/components/lotus";

export default function LotusPage() {
  const [count, setCount] = useState(9);
  const [step, setStep] = useState<"choose" | "pay" | "done">("choose");

  return (
    <Shell>
      <div className="page inner-page">
        <header className="page-heading">
          <span className="eyebrow">ด้วยจิตใจบริสุทธิ์</span>
          <h1>ถวายดอกบัว</h1>
          <p>เลือกจำนวนดอกบัวเพื่อส่งต่อความตั้งใจของคุณ</p>
        </header>

        {step === "choose" && (
          <section className="lotus-offering">
            <div className="lotus-visual" aria-label={`ดอกบัว ${count} ดอก`}>
              {[1, 2, 3, 4, 5].slice(0, count === 99 ? 5 : count === 19 ? 4 : 3).map((n) => (
                <LotusIcon size={n === 3 ? 150 : 110} key={n} />
              ))}
            </div>
            <div className="offering-options" role="radiogroup" aria-label="จำนวนดอกบัว">
              {[1, 9, 19, 99].map((value) => (
                <button
                  key={value}
                  role="radio"
                  aria-checked={count === value}
                  className={count === value ? "selected" : ""}
                  onClick={() => setCount(value)}
                >
                  <LotusIcon size={38} />
                  <strong>{value}</strong>
                  <span>ดอกบัว</span>
                </button>
              ))}
            </div>
            <button className="primary-button wide" onClick={() => setStep("pay")}>
              ถวายดอกบัว {count} ดอก
            </button>
          </section>
        )}

        {step === "pay" && (
          <section className="payment-card">
            <button className="back-button" onClick={() => setStep("choose")}>← กลับ</button>
            <h2>สแกนเพื่อชำระเงิน</h2>
            <p>PromptPay • จำนวน {count === 99 ? "99" : count} บาท</p>
            <div className="qr-placeholder" aria-label="QR PromptPay ตัวอย่าง">
              <div className="qr-code">
                {Array.from({ length: 25 }).map((_, i) => <i key={i} />)}
              </div>
            </div>
            <div className="payment-status"><span /> รอการชำระเงิน</div>
            <button className="outline-button" onClick={() => setStep("done")}>ตรวจสอบอีกครั้ง</button>
          </section>
        )}

        {step === "done" && (
          <section className="success-card">
            <div className="success-lotus"><LotusIcon size={140} /></div>
            <span className="success-badge">✓</span>
            <h2>ถวายดอกบัวเรียบร้อย</h2>
            <p>ขอให้สิ่งดี ๆ เข้ามาในชีวิตของคุณ</p>
            <button className="primary-button wide" onClick={() => setStep("choose")}>ถวายเพิ่ม</button>
            <button className="text-button" onClick={() => setStep("choose")}>ดูประวัติของฉัน</button>
          </section>
        )}
      </div>
    </Shell>
  );
}
