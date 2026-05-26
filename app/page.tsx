"use client";
import { useState, useEffect } from "react";

/* ─── Navbar ─── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      transition: "background 0.4s, box-shadow 0.4s",
      background: scrolled ? "rgba(255,255,255,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      boxShadow: scrolled ? "0 1px 24px rgba(15,23,42,0.07)" : "none",
      borderBottom: scrolled ? "1px solid #E2E8F0" : "none",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg, #059669, #10B981)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="7" cy="7" r="3.5" fill="white"/>
              <path d="M2 17c0-3.314 2.239-6 5-6s5 2.686 5 6" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
              <path d="M14 9l2 2 4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={{ fontFamily: "var(--font-dm), sans-serif", fontSize: 19, fontWeight: 800, color: scrolled ? "#0F172A" : "#fff", transition: "color 0.3s" }}>HR<span style={{ color: scrolled ? "var(--emerald)" : "#34D399" }}>Pro</span></span>
        </a>

        <div className="hidden md:flex" style={{ alignItems: "center", gap: 32 }}>
          {[["Tính năng", "#features"], ["Cách hoạt động", "#how-it-works"], ["Bảng giá", "#pricing"]].map(([label, href]) => (
            <a key={href} href={href} style={{ fontSize: 14, fontWeight: 500, color: scrolled ? "var(--text-mid)" : "rgba(255,255,255,0.85)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = scrolled ? "var(--emerald)" : "#fff")}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = scrolled ? "var(--text-mid)" : "rgba(255,255,255,0.85)")}
            >{label}</a>
          ))}
          <a href="/dashboard?key=hr2025" style={{ fontSize: 14, fontWeight: 500, color: scrolled ? "var(--text-mid)" : "rgba(255,255,255,0.85)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = scrolled ? "var(--emerald)" : "#fff")}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = scrolled ? "var(--text-mid)" : "rgba(255,255,255,0.85)")}
          >Dashboard</a>
          <a href="#pricing" style={{ padding: "9px 22px", borderRadius: 8, background: scrolled ? "var(--emerald)" : "rgba(255,255,255,0.15)", border: scrolled ? "none" : "1px solid rgba(255,255,255,0.4)", backdropFilter: "blur(8px)", fontSize: 14, fontWeight: 600, color: "#fff", textDecoration: "none", transition: "background 0.3s, opacity 0.2s" }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.opacity = "0.85")}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.opacity = "1")}
          >Dùng thử miễn phí</a>
        </div>

        <button className="md:hidden" onClick={() => setMenuOpen(v => !v)} style={{ background: "none", border: "none", cursor: "pointer", color: scrolled ? "var(--text-mid)" : "#fff", padding: 8 }}>
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
            {menuOpen ? <path strokeLinecap="round" d="M4 4 L18 18 M18 4 L4 18" /> : <><line x1="3" y1="7" x2="21" y2="7" strokeLinecap="round"/><line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round"/><line x1="3" y1="17" x2="21" y2="17" strokeLinecap="round"/></>}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div style={{ background: "rgba(255,255,255,0.97)", backdropFilter: "blur(20px)", padding: "16px 24px 24px", display: "flex", flexDirection: "column", gap: 14, borderTop: "1px solid var(--border)" }}>
          {[["Tính năng", "#features"], ["Cách hoạt động", "#how-it-works"], ["Bảng giá", "#pricing"], ["Dashboard", "/dashboard?key=hr2025"]].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)} style={{ fontSize: 14, fontWeight: 500, color: "var(--text-mid)", textDecoration: "none" }}>{label}</a>
          ))}
          <a href="#pricing" onClick={() => setMenuOpen(false)} style={{ padding: "11px", borderRadius: 8, background: "var(--emerald)", fontSize: 14, fontWeight: 600, textAlign: "center", color: "#fff", textDecoration: "none" }}>Dùng thử miễn phí</a>
        </div>
      )}
    </nav>
  );
}

export default function Home() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0F172A 0%, #1E293B 55%, #0D4A3A 100%)", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 68 }}>
        {/* Grid pattern */}
        <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "48px 48px", animation: "pulse-soft 4s ease-in-out infinite", pointerEvents: "none" }} />
        {/* Glow blobs */}
        <div style={{ position: "absolute", top: "20%", right: "10%", width: 500, height: 500, borderRadius: "50%", background: "rgba(5,150,105,0.12)", filter: "blur(100px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "15%", left: "0%", width: 350, height: 350, borderRadius: "50%", background: "rgba(16,185,129,0.08)", filter: "blur(80px)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", width: "100%", position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: 660 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 99, background: "rgba(5,150,105,0.15)", border: "1px solid rgba(5,150,105,0.3)", marginBottom: 28 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34D399", display: "block" }} />
              <span style={{ fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.88)" }}>Mới: Tích hợp chấm công khuôn mặt AI</span>
            </div>

            <h1 style={{ fontFamily: "var(--font-dm), sans-serif", fontSize: "clamp(34px, 5vw, 58px)", fontWeight: 800, lineHeight: 1.15, color: "#fff", marginBottom: 24 }}>
              Phần Mềm HR<br /><span style={{ color: "#34D399" }}>All-in-One</span> Cho<br />Doanh Nghiệp Việt
            </h1>

            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.70)", lineHeight: 1.7, marginBottom: 40, maxWidth: 540 }}>
              Quản lý nhân sự toàn diện — từ chấm công, phép nghỉ đến tính lương. Tiết kiệm <strong style={{ color: "#fff" }}>80% thời gian</strong> hành chính mỗi tháng.
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#pricing" style={{ padding: "14px 32px", borderRadius: 10, background: "linear-gradient(135deg, #059669, #10B981)", fontSize: 15, fontWeight: 700, color: "#fff", textDecoration: "none", boxShadow: "0 8px 24px rgba(5,150,105,0.40)", transition: "transform 0.2s" }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = "translateY(-2px)")}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = "")}
              >Dùng thử miễn phí 14 ngày</a>
              <a href="/dashboard?key=hr2025" style={{ padding: "14px 28px", borderRadius: 10, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.20)", fontSize: 15, fontWeight: 600, color: "#fff", textDecoration: "none", transition: "background 0.2s" }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.16)")}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)")}
              >Xem Demo Dashboard →</a>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 44 }}>
              <div style={{ display: "flex" }}>
                {["#059669", "#3B82F6", "#F59E0B", "#EC4899"].map((c, i) => (
                  <div key={i} style={{ width: 32, height: 32, borderRadius: "50%", background: c, border: "2px solid rgba(15,23,42,0.8)", marginLeft: i > 0 ? -10 : 0 }} />
                ))}
              </div>
              <span style={{ fontSize: 14, color: "rgba(255,255,255,0.70)" }}><strong style={{ color: "#fff" }}>1,200+</strong> doanh nghiệp tin dùng HRPro</span>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="hidden md:block" style={{ position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)", width: 380, background: "rgba(30,41,59,0.85)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.10)", borderRadius: 20, padding: 20, boxShadow: "0 40px 80px rgba(0,0,0,0.40)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#EF4444" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F59E0B" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#10B981" }} />
              <span style={{ marginLeft: 8, fontSize: 12, color: "rgba(255,255,255,0.4)" }}>hrpro.app/dashboard</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              {[["42", "Nhân viên", "#10B981"], ["96%", "Đi làm hôm nay", "#34D399"], ["3", "Xin nghỉ mới", "#F59E0B"], ["180M", "Quỹ lương T5", "#818CF8"]].map(([val, label, color]) => (
                <div key={label} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 10, padding: "12px 14px" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color, fontFamily: "var(--font-dm)" }}>{val}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(5,150,105,0.12)", border: "1px solid rgba(5,150,105,0.25)", borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginBottom: 8 }}>Chấm công hôm nay (26/05)</div>
              {[["Trần Minh Anh", "08:02", "#10B981", "✓"], ["Lê Thu Hà", "08:15", "#10B981", "✓"], ["Nguyễn Văn Hùng", "09:01", "#F59E0B", "⏰"]].map(([name, time, color, icon]) => (
                <div key={name as string} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.75)" }}>{name}</span>
                  <span style={{ fontSize: 12, color, fontWeight: 600 }}>{icon} {time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: "white", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 8 }}>
            {[["1,200+", "Doanh nghiệp tin dùng"], ["42,000+", "Nhân viên được quản lý"], ["99.5%", "Độ chính xác tính lương"], ["80%", "Tiết kiệm thời gian HR"]].map(([num, label]) => (
              <div key={label} style={{ textAlign: "center", padding: "16px 24px" }}>
                <div style={{ fontFamily: "var(--font-dm)", fontSize: 36, fontWeight: 800, color: "var(--emerald)", marginBottom: 4 }}>{num}</div>
                <div style={{ fontSize: 14, color: "var(--text-muted)" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" style={{ padding: "96px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ display: "inline-block", padding: "5px 16px", borderRadius: 99, background: "var(--emerald-pale)", color: "var(--emerald)", fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Tính Năng</span>
            <h2 style={{ fontFamily: "var(--font-dm)", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, color: "var(--text-dark)", marginBottom: 16 }}>Quản lý nhân sự không còn là gánh nặng</h2>
            <p style={{ fontSize: 17, color: "var(--text-muted)", maxWidth: 540, margin: "0 auto" }}>Tất cả công việc HR hàng ngày — tự động hóa, chính xác, không bỏ sót.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {[
              { icon: "👥", title: "Hồ sơ nhân viên", desc: "Lưu trữ toàn bộ thông tin nhân viên: hợp đồng, chứng chỉ, lịch sử công tác, bảo hiểm. Tra cứu nhanh trong 2 giây." },
              { icon: "🕐", title: "Chấm công tự động", desc: "Tích hợp máy chấm công, app mobile, nhận diện khuôn mặt AI. Dữ liệu real-time, không gian lận." },
              { icon: "📋", title: "Quản lý phép nghỉ", desc: "Nhân viên xin phép qua app, quản lý duyệt 1 click. Tự động trừ ngày phép, cập nhật lịch làm việc." },
              { icon: "💰", title: "Tính lương tự động", desc: "Tính lương chính xác từ dữ liệu chấm công, phép nghỉ, phụ cấp, thuế TNCN. Xuất bảng lương PDF/Excel." },
              { icon: "📊", title: "Báo cáo nhân sự", desc: "Dashboard realtime: tỷ lệ nghỉ việc, chi phí nhân sự, năng suất, dự báo turnover theo AI." },
              { icon: "⚙️", title: "Cấu hình linh hoạt", desc: "Tùy chỉnh theo quy trình doanh nghiệp: cơ cấu tổ chức, chính sách lương, loại hợp đồng, ca làm việc." },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="feature-card" style={{ background: "white", borderRadius: 16, padding: "28px 24px", border: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--emerald-pale)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{icon}</div>
                <div>
                  <div style={{ fontFamily: "var(--font-dm)", fontSize: 16, fontWeight: 700, color: "var(--text-dark)", marginBottom: 6 }}>{title}</div>
                  <div style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.6 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ background: "var(--emerald-pale)", padding: "96px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ display: "inline-block", padding: "5px 16px", borderRadius: 99, background: "white", color: "var(--emerald)", fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Quy Trình</span>
            <h2 style={{ fontFamily: "var(--font-dm)", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, color: "var(--text-dark)", marginBottom: 16 }}>Triển khai trong 1 ngày làm việc</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 32, maxWidth: 900, margin: "0 auto" }}>
            {[
              { step: "01", icon: "🚀", title: "Cài đặt & nhập dữ liệu", desc: "Import danh sách nhân viên từ Excel, Google Sheets hoặc phần mềm cũ. Hệ thống tự map dữ liệu trong vài phút." },
              { step: "02", icon: "⚡", title: "Kết nối thiết bị chấm công", desc: "Hỗ trợ 200+ model máy chấm công. Cài đặt 1 lần, dữ liệu tự đồng bộ hàng ngày." },
              { step: "03", icon: "✅", title: "Vận hành tự động", desc: "Tính lương tự động cuối tháng, báo cáo tự gửi email quản lý. HR chỉ cần xét duyệt và ký phê duyệt." },
            ].map(({ step, icon, title, desc }) => (
              <div key={step} style={{ background: "white", borderRadius: 20, padding: "36px 28px", position: "relative", boxShadow: "0 4px 20px rgba(5,150,105,0.06)" }}>
                <div style={{ position: "absolute", top: 20, right: 24, fontFamily: "var(--font-dm)", fontSize: 48, fontWeight: 800, color: "rgba(5,150,105,0.06)", lineHeight: 1 }}>{step}</div>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{icon}</div>
                <h3 style={{ fontFamily: "var(--font-dm)", fontSize: 18, fontWeight: 700, color: "var(--text-dark)", marginBottom: 10 }}>{title}</h3>
                <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ padding: "96px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ display: "inline-block", padding: "5px 16px", borderRadius: 99, background: "var(--emerald-pale)", color: "var(--emerald)", fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Bảng Giá</span>
            <h2 style={{ fontFamily: "var(--font-dm)", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, color: "var(--text-dark)", marginBottom: 16 }}>Giá theo số lượng nhân viên</h2>
            <p style={{ fontSize: 17, color: "var(--text-muted)" }}>Trả theo thực tế sử dụng. Không phí ẩn.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, maxWidth: 1000, margin: "0 auto" }}>
            <div className="pricing-card" style={{ background: "white", borderRadius: 20, padding: "36px 28px", border: "1px solid var(--border)" }}>
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Startup</div>
                <div style={{ fontFamily: "var(--font-dm)", fontSize: 38, fontWeight: 800, color: "var(--text-dark)" }}>49k <span style={{ fontSize: 16, fontWeight: 400, color: "var(--text-muted)" }}>/NV/tháng</span></div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>Tối đa 20 nhân viên · ~980k/tháng</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
                {["Hồ sơ nhân viên", "Chấm công cơ bản", "Quản lý phép nghỉ", "Tính lương tự động", "Báo cáo hàng tháng"].map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--text-mid)" }}>
                    <span style={{ color: "var(--emerald)", fontSize: 16 }}>✓</span>{f}
                  </div>
                ))}
              </div>
              <a href="#" style={{ display: "block", padding: "12px", borderRadius: 10, border: "2px solid var(--emerald)", textAlign: "center", fontSize: 14, fontWeight: 600, color: "var(--emerald)", textDecoration: "none", transition: "background 0.2s, color 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--emerald)"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--emerald)"; }}
              >Bắt đầu miễn phí</a>
            </div>

            <div className="pricing-card" style={{ background: "linear-gradient(160deg, #064E3B 0%, #065F46 100%)", borderRadius: 20, padding: "36px 28px", position: "relative", overflow: "hidden", boxShadow: "0 20px 50px rgba(5,150,105,0.30)" }}>
              <div style={{ position: "absolute", top: 20, right: 20, padding: "4px 12px", borderRadius: 99, background: "var(--amber)", fontSize: 11, fontWeight: 700, color: "white" }}>PHỔ BIẾN NHẤT</div>
              <div style={{ position: "absolute", top: 0, right: 0, width: 200, height: 200, borderRadius: "50%", background: "rgba(52,211,153,0.12)", transform: "translate(40%,-40%)", pointerEvents: "none" }} />
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.55)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Doanh Nghiệp</div>
                <div style={{ fontFamily: "var(--font-dm)", fontSize: 38, fontWeight: 800, color: "#fff" }}>39k <span style={{ fontSize: 16, fontWeight: 400, color: "rgba(255,255,255,0.55)" }}>/NV/tháng</span></div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.50)", marginTop: 4 }}>21–200 nhân viên · Tiết kiệm 20%</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
                {["Tất cả tính năng Startup", "Chấm công khuôn mặt AI", "Đa ca làm việc", "Báo cáo realtime", "Xuất lương PDF/Excel", "Hỗ trợ onboarding"].map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "rgba(255,255,255,0.85)" }}>
                    <span style={{ color: "#34D399", fontSize: 16 }}>✓</span>{f}
                  </div>
                ))}
              </div>
              <a href="#" style={{ display: "block", padding: "12px", borderRadius: 10, background: "linear-gradient(135deg, #10B981, #34D399)", textAlign: "center", fontSize: 14, fontWeight: 700, color: "#065F46", textDecoration: "none", boxShadow: "0 4px 16px rgba(16,185,129,0.35)", transition: "opacity 0.2s" }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.opacity = "0.88")}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.opacity = "1")}
              >Dùng thử 14 ngày miễn phí</a>
            </div>

            <div className="pricing-card" style={{ background: "white", borderRadius: 20, padding: "36px 28px", border: "1px solid var(--border)" }}>
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Tập Đoàn</div>
                <div style={{ fontFamily: "var(--font-dm)", fontSize: 38, fontWeight: 800, color: "var(--text-dark)" }}>Liên hệ</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>200+ nhân viên · Nhiều chi nhánh</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
                {["Tất cả tính năng DN", "API tích hợp ERP/HRM", "Quản lý đa chi nhánh", "SLA đảm bảo 99.9%", "Dedicated account manager", "Đào tạo & tư vấn quy trình"].map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--text-mid)" }}>
                    <span style={{ color: "var(--emerald)", fontSize: 16 }}>✓</span>{f}
                  </div>
                ))}
              </div>
              <a href="#" style={{ display: "block", padding: "12px", borderRadius: 10, border: "2px solid var(--border)", background: "var(--bg)", textAlign: "center", fontSize: 14, fontWeight: 600, color: "var(--text-mid)", textDecoration: "none", transition: "border-color 0.2s, color 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--emerald)"; (e.currentTarget as HTMLElement).style.color = "var(--emerald)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.color = "var(--text-mid)"; }}
              >Liên hệ tư vấn</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ background: "white", padding: "96px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ display: "inline-block", padding: "5px 16px", borderRadius: 99, background: "var(--emerald-pale)", color: "var(--emerald)", fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Khách Hàng</span>
            <h2 style={{ fontFamily: "var(--font-dm)", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, color: "var(--text-dark)" }}>HR nói gì về HRPro?</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {[
              { name: "Chị Phương Linh", role: "HR Manager — Công ty TNHH Bắc Sao", avatar: "#059669", quote: "Trước đây tốn 3 ngày để tính lương cho 85 nhân viên. Bây giờ chỉ mất 20 phút để kiểm tra và ký duyệt. HRPro thực sự thay đổi cách bộ phận HR của chúng tôi vận hành." },
              { name: "Anh Trọng Nghĩa", role: "CEO — Chuỗi cà phê 12 chi nhánh", avatar: "#3B82F6", quote: "Điều tôi thích nhất là báo cáo turnover theo AI — biết trước được nhân viên nào có nguy cơ nghỉ việc để có kế hoạch giữ chân. Tính năng này rất ít phần mềm HR làm được." },
              { name: "Chị Kim Thoa", role: "Trưởng phòng nhân sự — Nhà máy 200 CN", avatar: "#F59E0B", quote: "Kết nối máy chấm công 200 công nhân chỉ mất nửa ngày cài đặt. Từ đó không còn tranh cãi về giờ làm, không còn sai sót lương ca đêm, ca tăng ca. Rất đáng tiền." },
            ].map(({ name, role, avatar, quote }) => (
              <div key={name} style={{ background: "var(--bg)", borderRadius: 20, padding: "32px 28px", border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 40, color: "var(--emerald-pale)", fontWeight: 800, lineHeight: 1, marginBottom: 16 }}>❝</div>
                <p style={{ fontSize: 15, color: "var(--text-mid)", lineHeight: 1.7, marginBottom: 24 }}>{quote}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: avatar, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-dm)", fontWeight: 700, color: "#fff", fontSize: 16 }}>{name[0]}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-dark)" }}>{name}</div>
                    <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "linear-gradient(135deg, #064E3B 0%, #065F46 100%)", padding: "80px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", width: 500, height: 500, borderRadius: "50%", background: "rgba(52,211,153,0.08)", filter: "blur(80px)", transform: "translate(-50%,-50%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center", position: "relative" }}>
          <h2 style={{ fontFamily: "var(--font-dm)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: "#fff", marginBottom: 16 }}>Bắt đầu tối ưu HR ngay hôm nay?</h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.65)", marginBottom: 36 }}>Dùng thử miễn phí 14 ngày, không cần thẻ tín dụng.</p>
          <a href="#" style={{ display: "inline-block", padding: "15px 40px", borderRadius: 12, background: "linear-gradient(135deg, #10B981, #34D399)", fontSize: 16, fontWeight: 700, color: "#064E3B", textDecoration: "none", boxShadow: "0 8px 28px rgba(16,185,129,0.35)", transition: "transform 0.2s" }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = "translateY(-2px)")}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = "")}
          >Đăng ký dùng thử →</a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#0F172A", padding: "56px 24px 32px", color: "rgba(255,255,255,0.45)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr repeat(3, 1fr)", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #059669, #10B981)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><circle cx="7" cy="7" r="3.5" fill="white"/><path d="M2 17c0-3.314 2.239-6 5-6s5 2.686 5 6" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none"/><path d="M14 9l2 2 4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <span style={{ fontFamily: "var(--font-dm)", fontSize: 18, fontWeight: 800, color: "#fff" }}>HR<span style={{ color: "#34D399" }}>Pro</span></span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 280 }}>Phần mềm quản lý nhân sự all-in-one cho doanh nghiệp Việt Nam hiện đại.</p>
            </div>
            {[
              { title: "Sản phẩm", links: ["Tính năng", "Bảng giá", "Dashboard Demo", "API"] },
              { title: "Công ty", links: ["Về HRPro", "Blog HR", "Tuyển dụng", "Đối tác"] },
              { title: "Hỗ trợ", links: ["Help Center", "Liên hệ", "Zalo: 0779 854 336", "Tài liệu"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>{title}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {links.map(l => <a key={l} href="#" style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = "#fff")} onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.45)")}>{l}</a>)}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <span style={{ fontSize: 13 }}>© 2025 HRPro. Được xây dựng bởi Leo Studio.</span>
            <span style={{ fontSize: 13 }}>Điều khoản · Chính sách bảo mật</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
