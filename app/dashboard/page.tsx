"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

/* ─── Mock data ─── */
const EMPLOYEES = [
  { id: "E001", name: "Trần Minh Anh",   dept: "Kỹ thuật",    pos: "Senior Dev",       join: "15/03/2023", salary: 22000000, status: "active",  avatar: "#059669", phone: "0901 234 567" },
  { id: "E002", name: "Lê Thu Hà",       dept: "Kinh doanh",  pos: "Sales Manager",    join: "01/07/2022", salary: 18500000, status: "active",  avatar: "#3B82F6", phone: "0912 345 678" },
  { id: "E003", name: "Nguyễn Văn Hùng", dept: "Kỹ thuật",    pos: "Mid Dev",          join: "10/01/2024", salary: 15000000, status: "active",  avatar: "#8B5CF6", phone: "0923 456 789" },
  { id: "E004", name: "Phạm Thị Lan",    dept: "Hành chính",  pos: "Kế toán",          join: "20/06/2021", salary: 12000000, status: "active",  avatar: "#F59E0B", phone: "0934 567 890" },
  { id: "E005", name: "Hoàng Quang Tú",  dept: "Marketing",   pos: "Content Manager",  join: "05/09/2023", salary: 14000000, status: "active",  avatar: "#EC4899", phone: "0945 678 901" },
  { id: "E006", name: "Vũ Thị Ngọc",     dept: "Kinh doanh",  pos: "Sales Executive",  join: "12/04/2024", salary: 10500000, status: "trial",   avatar: "#0D9488", phone: "0956 789 012" },
  { id: "E007", name: "Đỗ Minh Khoa",    dept: "Kỹ thuật",    pos: "Junior Dev",       join: "01/03/2025", salary: 9000000,  status: "trial",   avatar: "#6366F1", phone: "0967 890 123" },
  { id: "E008", name: "Bùi Thị Hương",   dept: "Hành chính",  pos: "HR Executive",     join: "28/11/2022", salary: 11000000, status: "leave",   avatar: "#D97706", phone: "0978 901 234" },
];

const ATTENDANCE_DAYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26];
const WEEKEND_DAYS = [4, 5, 11, 12, 18, 19, 25, 26]; // Sat/Sun

// P = present, A = absent, L = late, N = leave, W = weekend
type AttStatus = "P" | "A" | "L" | "N" | "W" | "-";
const ATTENDANCE_DATA: Record<string, AttStatus[]> = {
  "E001": ["P","P","P","W","W","P","L","P","P","W","W","P","P","P","P","P","W","W","P","P","P","P","P","W","W","P"],
  "E002": ["P","P","P","W","W","P","P","P","P","W","W","P","P","P","A","P","W","W","P","P","P","P","P","W","W","P"],
  "E003": ["P","L","P","W","W","P","P","P","P","W","W","P","P","P","P","P","W","W","P","P","P","L","P","W","W","P"],
  "E004": ["P","P","P","W","W","P","P","A","P","W","W","P","P","P","P","P","W","W","N","N","P","P","P","W","W","P"],
  "E005": ["P","P","P","W","W","P","P","P","P","W","W","L","P","P","P","P","W","W","P","P","P","P","P","W","W","P"],
  "E006": ["P","P","P","W","W","P","P","P","A","W","W","P","P","P","P","P","W","W","P","P","P","P","P","W","W","P"],
  "E007": ["P","P","L","W","W","P","P","P","P","W","W","P","A","P","P","P","W","W","P","P","P","P","P","W","W","P"],
  "E008": ["P","P","P","W","W","N","N","N","N","W","W","N","N","N","N","N","W","W","P","P","P","P","P","W","W","P"],
};

const LEAVES = [
  { id: "L001", emp: "Phạm Thị Lan",    type: "Phép năm",     from: "19/05", to: "20/05", days: 2, reason: "Du lịch gia đình",        status: "approved" },
  { id: "L002", emp: "Bùi Thị Hương",   type: "Phép bệnh",    from: "06/05", to: "15/05", days: 8, reason: "Phẫu thuật & nghỉ dưỡng", status: "approved" },
  { id: "L003", emp: "Vũ Thị Ngọc",     type: "Phép không lương", from: "28/05", to: "28/05", days: 1, reason: "Việc gia đình riêng", status: "pending" },
  { id: "L004", emp: "Hoàng Quang Tú",  type: "Phép năm",     from: "02/06", to: "06/06", days: 5, reason: "Nghỉ lễ kết hợp",         status: "pending" },
  { id: "L005", emp: "Nguyễn Văn Hùng", type: "Phép bù",      from: "30/05", to: "30/05", days: 1, reason: "Làm thêm cuối tuần T4",   status: "approved" },
  { id: "L006", emp: "Trần Minh Anh",   type: "Phép năm",     from: "10/06", to: "13/06", days: 4, reason: "Nghỉ hè",                  status: "rejected" },
];

type TabId = "overview" | "employees" | "attendance" | "leaves" | "payroll" | "settings";

const TABS: { id: TabId; icon: string; label: string }[] = [
  { id: "overview",    icon: "▤",  label: "Tổng quan" },
  { id: "employees",   icon: "👥", label: "Nhân viên" },
  { id: "attendance",  icon: "🕐", label: "Chấm công" },
  { id: "leaves",      icon: "📋", label: "Phép & Nghỉ" },
  { id: "payroll",     icon: "💰", label: "Lương tháng" },
  { id: "settings",   icon: "⚙️", label: "Cài đặt" },
];

function StatusBadge({ status }: { status: string }) {
  const cls: Record<string, string> = { active: "badge-active", trial: "badge-trial", leave: "badge-leave", off: "badge-off", approved: "badge-approved", pending: "badge-pending", rejected: "badge-rejected", paid: "badge-paid", unpaid: "badge-unpaid" };
  const label: Record<string, string> = { active: "Chính thức", trial: "Thử việc", leave: "Đang nghỉ", off: "Đã nghỉ việc", approved: "Đã duyệt", pending: "Chờ duyệt", rejected: "Từ chối", paid: "Đã trả", unpaid: "Chưa trả" };
  return <span className={`badge ${cls[status] || ""}`}>{label[status] || status}</span>;
}

/* ─── Overview ─── */
function OverviewTab() {
  const presentToday = ATTENDANCE_DATA["E001"][25] === "P" ? 7 : 6; // mock
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
        {[
          { label: "Tổng nhân viên",   value: EMPLOYEES.length, icon: "👥", color: "#059669", bg: "#ECFDF5" },
          { label: "Đi làm hôm nay",   value: "96%",            icon: "✅", color: "#3B82F6", bg: "#DBEAFE" },
          { label: "Xin nghỉ chờ duyệt", value: LEAVES.filter(l => l.status === "pending").length, icon: "📋", color: "#F59E0B", bg: "#FEF3C7" },
          { label: "Quỹ lương tháng 5", value: "180M",          icon: "💰", color: "#8B5CF6", bg: "#EDE9FE" },
        ].map(({ label, value, icon, color, bg }) => (
          <div key={label} className="kpi-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{icon}</div>
            </div>
            <div style={{ fontFamily: "var(--font-dm)", fontSize: 28, fontWeight: 800, color }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Phân bổ phòng ban */}
        <div style={{ background: "white", borderRadius: 14, padding: "22px", border: "1px solid var(--border)" }}>
          <div style={{ fontFamily: "var(--font-dm)", fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Phân bổ nhân sự</div>
          <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 20 }}>Theo phòng ban</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { dept: "Kỹ thuật", count: 3, pct: 38, color: "#059669" },
              { dept: "Kinh doanh", count: 2, pct: 25, color: "#3B82F6" },
              { dept: "Hành chính", count: 2, pct: 25, color: "#F59E0B" },
              { dept: "Marketing", count: 1, pct: 12, color: "#EC4899" },
            ].map(({ dept, count, pct, color }) => (
              <div key={dept}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 14, color: "var(--text-mid)", fontWeight: 500 }}>{dept} <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>({count} NV)</span></span>
                  <span style={{ fontSize: 13, fontWeight: 600, color }}>{pct}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tỷ lệ chấm công tháng này */}
        <div style={{ background: "white", borderRadius: 14, padding: "22px", border: "1px solid var(--border)" }}>
          <div style={{ fontFamily: "var(--font-dm)", fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Chấm công tháng 05</div>
          <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 20 }}>Tổng hợp toàn bộ nhân viên</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "Đúng giờ", pct: 87, color: "#059669" },
              { label: "Đi trễ",   pct: 6,  color: "#F59E0B" },
              { label: "Nghỉ phép", pct: 5, color: "#3B82F6" },
              { label: "Vắng mặt", pct: 2,  color: "#EF4444" },
            ].map(({ label, pct, color }) => (
              <div key={label}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 14, color: "var(--text-mid)", fontWeight: 500 }}>{label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color }}>{pct}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Đơn xin nghỉ chờ duyệt */}
      <div style={{ background: "white", borderRadius: 14, border: "1px solid var(--border)", overflow: "hidden" }}>
        <div style={{ padding: "18px 22px 14px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "var(--font-dm)", fontSize: 15, fontWeight: 700 }}>Đơn xin nghỉ cần duyệt</div>
          <span style={{ fontSize: 13, color: "var(--emerald)", cursor: "pointer", fontWeight: 500 }}>Xem tất cả →</span>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead><tr><th>Nhân viên</th><th>Loại phép</th><th>Thời gian</th><th>Số ngày</th><th>Lý do</th><th>Trạng thái</th><th></th></tr></thead>
            <tbody>
              {LEAVES.filter(l => l.status === "pending").map(l => (
                <tr key={l.id}>
                  <td style={{ fontWeight: 500 }}>{l.emp}</td>
                  <td>{l.type}</td>
                  <td>{l.from} – {l.to}</td>
                  <td style={{ fontWeight: 600 }}>{l.days} ngày</td>
                  <td style={{ color: "var(--text-muted)" }}>{l.reason}</td>
                  <td><StatusBadge status={l.status} /></td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button style={{ padding: "4px 12px", borderRadius: 6, background: "var(--emerald)", border: "none", color: "#fff", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>Duyệt</button>
                      <button style={{ padding: "4px 12px", borderRadius: 6, background: "#FEE2E2", border: "none", color: "#991B1B", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>Từ chối</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ─── Employees ─── */
function EmployeesTab() {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("all");
  const filtered = EMPLOYEES.filter(e => {
    const ms = e.name.toLowerCase().includes(search.toLowerCase()) || e.id.toLowerCase().includes(search.toLowerCase());
    const md = dept === "all" || e.dept === dept;
    return ms && md;
  });
  const depts = [...new Set(EMPLOYEES.map(e => e.dept))];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1 1 240px" }}>
          <span style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: "var(--text-muted)" }}>🔍</span>
          <input className="hr-input" style={{ paddingLeft: 36 }} placeholder="Tìm nhân viên..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="hr-input" style={{ flex: "0 0 180px" }} value={dept} onChange={e => setDept(e.target.value)}>
          <option value="all">Tất cả phòng ban</option>
          {depts.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        <button style={{ padding: "8px 20px", borderRadius: 8, background: "var(--emerald)", border: "none", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>+ Thêm nhân viên</button>
      </div>

      <div style={{ background: "white", borderRadius: 14, border: "1px solid var(--border)", overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead><tr><th>Mã NV</th><th>Nhân viên</th><th>Phòng ban</th><th>Chức vụ</th><th>Ngày vào</th><th>Lương cơ bản</th><th>Trạng thái</th><th></th></tr></thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.id}>
                  <td><span style={{ fontWeight: 600, color: "var(--emerald)", fontSize: 13 }}>{e.id}</span></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: "50%", background: e.avatar, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 14 }}>{e.name.split(" ").pop()?.[0]}</div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-dark)" }}>{e.name}</div>
                        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{e.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td><span style={{ padding: "3px 10px", borderRadius: 99, background: "var(--emerald-pale)", color: "var(--emerald)", fontSize: 12, fontWeight: 500 }}>{e.dept}</span></td>
                  <td>{e.pos}</td>
                  <td>{e.join}</td>
                  <td style={{ fontWeight: 600 }}>{e.salary.toLocaleString("vi")}đ</td>
                  <td><StatusBadge status={e.status} /></td>
                  <td>
                    <button style={{ padding: "4px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "white", fontSize: 12, cursor: "pointer", color: "var(--text-mid)", transition: "border-color 0.2s" }}
                      onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = "var(--emerald)")}
                      onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
                    >Hồ sơ</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ─── Attendance ─── */
function AttendanceTab() {
  const attClass: Record<AttStatus, string> = { P: "att-present", A: "att-absent", L: "att-late", N: "att-leave", W: "att-weekend", "-": "att-weekend" };
  const attLabel: Record<AttStatus, string> = { P: "●", A: "✗", L: "⏰", N: "N", W: "—", "-": "—" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <div style={{ fontFamily: "var(--font-dm)", fontSize: 18, fontWeight: 700 }}>Bảng chấm công tháng 05/2025</div>
          <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 2 }}>Từ ngày 01/05 đến 26/05/2025</div>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {[["●", "#059669", "Đúng giờ"], ["⏰", "#F59E0B", "Đi trễ"], ["✗", "#EF4444", "Vắng"], ["N", "#3B82F6", "Nghỉ phép"]].map(([icon, color, label]) => (
            <div key={label as string} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13, color: "var(--text-muted)" }}>
              <span style={{ color: color as string, fontWeight: 700 }}>{icon}</span>{label}
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: "white", borderRadius: 14, border: "1px solid var(--border)", overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table" style={{ minWidth: 900 }}>
            <thead>
              <tr>
                <th style={{ minWidth: 160 }}>Nhân viên</th>
                {ATTENDANCE_DAYS.map(d => (
                  <th key={d} style={{ width: 32, padding: "10px 4px", textAlign: "center", background: WEEKEND_DAYS.includes(d) ? "#F8FAFC" : "white", color: WEEKEND_DAYS.includes(d) ? "#94A3B8" : "var(--text-muted)" }}>{d}</th>
                ))}
                <th>P</th><th>T</th><th>N</th>
              </tr>
            </thead>
            <tbody>
              {EMPLOYEES.map(emp => {
                const att = ATTENDANCE_DATA[emp.id] || [];
                const present = att.filter(a => a === "P").length;
                const late = att.filter(a => a === "L").length;
                const absent = att.filter(a => a === "A").length;
                return (
                  <tr key={emp.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 28, height: 28, borderRadius: "50%", background: emp.avatar, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 12, flexShrink: 0 }}>{emp.name.split(" ").pop()?.[0]}</div>
                        <span style={{ fontWeight: 500, fontSize: 14 }}>{emp.name}</span>
                      </div>
                    </td>
                    {att.map((a, i) => (
                      <td key={i} className={`att-cell ${attClass[a]}`} style={{ padding: "8px 4px", background: WEEKEND_DAYS.includes(i + 1) ? "#F8FAFC" : "white" }}>
                        {attLabel[a]}
                      </td>
                    ))}
                    <td style={{ fontWeight: 700, color: "#059669", fontSize: 13 }}>{present}</td>
                    <td style={{ fontWeight: 700, color: "#F59E0B", fontSize: 13 }}>{late}</td>
                    <td style={{ fontWeight: 700, color: "#EF4444", fontSize: 13 }}>{absent}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ─── Leaves ─── */
function LeavesTab() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? LEAVES : LEAVES.filter(l => l.status === filter);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <select className="hr-input" style={{ flex: "0 0 180px" }} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">Tất cả</option>
          <option value="pending">Chờ duyệt</option>
          <option value="approved">Đã duyệt</option>
          <option value="rejected">Từ chối</option>
        </select>
        <button style={{ padding: "8px 20px", borderRadius: 8, background: "var(--emerald)", border: "none", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>+ Tạo đơn nghỉ</button>
      </div>

      {/* Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14 }}>
        {[
          { label: "Phép còn lại TB", value: "10.4 ngày", color: "#059669", bg: "#ECFDF5" },
          { label: "Đã nghỉ TB", value: "1.6 ngày", color: "#F59E0B", bg: "#FEF3C7" },
          { label: "Chờ duyệt", value: LEAVES.filter(l => l.status === "pending").length, color: "#3B82F6", bg: "#DBEAFE" },
        ].map(({ label, value, color, bg }) => (
          <div key={label} style={{ background: bg, borderRadius: 12, padding: "16px 18px" }}>
            <div style={{ fontFamily: "var(--font-dm)", fontSize: 22, fontWeight: 800, color, marginBottom: 4 }}>{value}</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "white", borderRadius: 14, border: "1px solid var(--border)", overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead><tr><th>Mã</th><th>Nhân viên</th><th>Loại phép</th><th>Từ</th><th>Đến</th><th>Số ngày</th><th>Lý do</th><th>Trạng thái</th><th></th></tr></thead>
            <tbody>
              {filtered.map(l => (
                <tr key={l.id}>
                  <td><span style={{ fontWeight: 600, color: "var(--emerald)", fontSize: 13 }}>{l.id}</span></td>
                  <td style={{ fontWeight: 500 }}>{l.emp}</td>
                  <td>{l.type}</td>
                  <td>{l.from}</td>
                  <td>{l.to}</td>
                  <td style={{ fontWeight: 700 }}>{l.days}</td>
                  <td style={{ color: "var(--text-muted)", maxWidth: 200 }}>{l.reason}</td>
                  <td><StatusBadge status={l.status} /></td>
                  <td>
                    {l.status === "pending" && (
                      <div style={{ display: "flex", gap: 6 }}>
                        <button style={{ padding: "4px 10px", borderRadius: 6, background: "var(--emerald)", border: "none", color: "#fff", fontSize: 12, cursor: "pointer" }}>✓</button>
                        <button style={{ padding: "4px 10px", borderRadius: 6, background: "#FEE2E2", border: "none", color: "#991B1B", fontSize: 12, cursor: "pointer" }}>✕</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ─── Payroll ─── */
function PayrollTab() {
  const PAYROLL = EMPLOYEES.map(e => {
    const att = ATTENDANCE_DATA[e.id] || [];
    const present = att.filter(a => a === "P" || a === "L").length;
    const absent = att.filter(a => a === "A").length;
    const leave = att.filter(a => a === "N").length;
    const workDays = 22; // standard
    const actualDays = present + leave;
    const gross = Math.round(e.salary * actualDays / workDays);
    const insurance = Math.round(gross * 0.105);
    const tax = gross > 11000000 ? Math.round((gross - 11000000) * 0.05) : 0;
    const net = gross - insurance - tax;
    return { ...e, present, absent, leave, gross, insurance, tax, net, paid: Math.random() > 0.3 };
  });

  const totalNet = PAYROLL.reduce((s, p) => s + p.net, 0);
  const totalGross = PAYROLL.reduce((s, p) => s + p.gross, 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <div style={{ fontFamily: "var(--font-dm)", fontSize: 18, fontWeight: 700 }}>Bảng lương tháng 05/2025</div>
          <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 2 }}>Tính đến ngày 26/05/2025</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ padding: "8px 18px", borderRadius: 8, border: "1px solid var(--border)", background: "white", fontSize: 14, cursor: "pointer", color: "var(--text-mid)" }}>📥 Xuất Excel</button>
          <button style={{ padding: "8px 18px", borderRadius: 8, border: "none", background: "var(--emerald)", fontSize: 14, cursor: "pointer", color: "#fff", fontWeight: 600 }}>Duyệt tất cả</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
        {[
          { label: "Tổng gross", value: `${(totalGross / 1e6).toFixed(1)}M`, color: "#059669" },
          { label: "Tổng net thực nhận", value: `${(totalNet / 1e6).toFixed(1)}M`, color: "#8B5CF6" },
          { label: "Đã duyệt", value: `${PAYROLL.filter(p => p.paid).length}/${PAYROLL.length}`, color: "#3B82F6" },
        ].map(({ label, value, color }) => (
          <div key={label} className="kpi-card">
            <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>{label}</div>
            <div style={{ fontFamily: "var(--font-dm)", fontSize: 26, fontWeight: 800, color }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "white", borderRadius: 14, border: "1px solid var(--border)", overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead><tr><th>Nhân viên</th><th>Phòng ban</th><th>Ngày công</th><th>Lương gross</th><th>BHXH (10.5%)</th><th>Thuế TNCN</th><th>Thực nhận</th><th>Trạng thái</th></tr></thead>
            <tbody>
              {PAYROLL.map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: p.avatar, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 12 }}>{p.name.split(" ").pop()?.[0]}</div>
                      <span style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</span>
                    </div>
                  </td>
                  <td>{p.dept}</td>
                  <td>{p.present + p.leave}/22 <span style={{ fontSize: 12, color: "var(--text-muted)" }}>({p.absent > 0 ? `${p.absent} vắng` : "✓"})</span></td>
                  <td style={{ fontWeight: 600 }}>{p.gross.toLocaleString("vi")}đ</td>
                  <td style={{ color: "#F59E0B" }}>-{p.insurance.toLocaleString("vi")}đ</td>
                  <td style={{ color: p.tax > 0 ? "#EF4444" : "var(--text-muted)" }}>{p.tax > 0 ? `-${p.tax.toLocaleString("vi")}đ` : "—"}</td>
                  <td style={{ fontWeight: 700, color: "#059669" }}>{p.net.toLocaleString("vi")}đ</td>
                  <td><StatusBadge status={p.paid ? "paid" : "unpaid"} /></td>
                </tr>
              ))}
              <tr style={{ background: "#F8FAFC" }}>
                <td colSpan={3} style={{ fontWeight: 700, color: "var(--text-dark)" }}>Tổng cộng</td>
                <td style={{ fontWeight: 700 }}>{totalGross.toLocaleString("vi")}đ</td>
                <td></td><td></td>
                <td style={{ fontWeight: 700, color: "#059669" }}>{totalNet.toLocaleString("vi")}đ</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ─── Settings ─── */
function SettingsTab() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 720 }}>
      {[
        {
          title: "Thông tin công ty",
          fields: [
            { label: "Tên công ty", value: "Công ty TNHH Demo HRPro", type: "text" },
            { label: "Mã số thuế", value: "0123456789", type: "text" },
            { label: "Địa chỉ", value: "123 Nguyễn Văn Linh, TP.HCM", type: "text" },
            { label: "Email HR", value: "hr@demohpro.vn", type: "email" },
          ],
        },
        {
          title: "Chính sách lương & phép",
          fields: [
            { label: "Ngày làm việc/tháng", value: "22", type: "number" },
            { label: "Phép năm/năm (ngày)", value: "12", type: "number" },
            { label: "Ngày trả lương", value: "5", type: "number" },
            { label: "Hệ số làm thêm giờ", value: "1.5", type: "number" },
          ],
        },
        {
          title: "Thông báo",
          fields: [
            { label: "Email nhận báo cáo", value: "admin@demohpro.vn", type: "email" },
            { label: "Gửi báo cáo lúc (giờ)", value: "08:00", type: "time" },
          ],
        },
      ].map(({ title, fields }) => (
        <div key={title} style={{ background: "white", borderRadius: 16, padding: "24px 28px", border: "1px solid var(--border)" }}>
          <div style={{ fontFamily: "var(--font-dm)", fontSize: 16, fontWeight: 700, marginBottom: 20, paddingBottom: 14, borderBottom: "1px solid var(--border)" }}>{title}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {fields.map(({ label, value, type }) => (
              <div key={label}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "var(--text-muted)", marginBottom: 6 }}>{label}</label>
                <input className="hr-input" type={type} defaultValue={value} />
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, display: "flex", justifyContent: "flex-end" }}>
            <button style={{ padding: "9px 24px", borderRadius: 8, background: "var(--emerald)", border: "none", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Lưu thay đổi</button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Dashboard layout ─── */
function DashboardContent() {
  const searchParams = useSearchParams();
  const key = searchParams.get("key");
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  if (key !== "hr2025") {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)" }}>
        <div style={{ background: "white", borderRadius: 20, padding: "48px 40px", textAlign: "center", border: "1px solid var(--border)", maxWidth: 400 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔐</div>
          <div style={{ fontFamily: "var(--font-dm)", fontSize: 22, fontWeight: 800, color: "var(--text-dark)", marginBottom: 8 }}>Truy cập bị từ chối</div>
          <div style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 28 }}>Demo: <code style={{ background: "var(--emerald-pale)", padding: "1px 6px", borderRadius: 4, color: "var(--emerald)" }}>?key=hr2025</code></div>
          <a href="/" style={{ display: "inline-block", padding: "10px 24px", borderRadius: 8, background: "var(--emerald)", color: "#fff", textDecoration: "none", fontSize: 14, fontWeight: 600 }}>← Về trang chủ</a>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", height: "100vh", background: "var(--bg)", overflow: "hidden" }}>
      {/* Sidebar — dark */}
      <aside style={{ width: 228, flexShrink: 0, background: "var(--slate-900)", display: "flex", flexDirection: "column", padding: "0 12px", overflowY: "auto" }} className="hidden md:flex">
        {/* Logo */}
        <div style={{ padding: "20px 8px 24px", borderBottom: "1px solid rgba(255,255,255,0.07)", marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg, #059669, #10B981)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><circle cx="7" cy="7" r="3.5" fill="white"/><path d="M2 17c0-3.314 2.239-6 5-6s5 2.686 5 6" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none"/><path d="M14 9l2 2 4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <span style={{ fontFamily: "var(--font-dm)", fontSize: 17, fontWeight: 800, color: "#fff" }}>HR<span style={{ color: "#34D399" }}>Pro</span></span>
          </div>
          <div style={{ marginTop: 10, fontSize: 12, color: "rgba(255,255,255,0.35)", fontWeight: 500 }}>Demo Company — Admin</div>
        </div>

        <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3, paddingTop: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.25)", textTransform: "uppercase", letterSpacing: "0.08em", padding: "8px 14px 4px" }}>Menu</div>
          {TABS.map(tab => (
            <button key={tab.id} className={`hr-tab ${activeTab === tab.id ? "active" : ""}`} onClick={() => setActiveTab(tab.id)}>
              <span>{tab.icon}</span>{tab.label}
            </button>
          ))}
        </nav>

        <div style={{ padding: "16px 0 24px", borderTop: "1px solid rgba(255,255,255,0.07)", marginTop: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #059669, #10B981)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 13 }}>A</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Admin HR</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>Quản trị viên</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <header style={{ background: "white", borderBottom: "1px solid var(--border)", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <span style={{ fontFamily: "var(--font-dm)", fontSize: 18, fontWeight: 700, color: "var(--text-dark)" }}>{TABS.find(t => t.id === activeTab)?.label}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ position: "relative" }}>
              <button style={{ width: 36, height: 36, borderRadius: 8, border: "1px solid var(--border)", background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🔔</button>
              <span style={{ position: "absolute", top: 6, right: 6, width: 8, height: 8, borderRadius: "50%", background: "#EF4444", border: "2px solid white" }} />
            </div>
            <a href="/" style={{ padding: "7px 16px", borderRadius: 8, border: "1px solid var(--border)", fontSize: 13, fontWeight: 500, color: "var(--text-mid)", textDecoration: "none" }}>← Trang chủ</a>
          </div>
        </header>

        {/* Mobile tabs */}
        <div className="md:hidden" style={{ background: "white", borderBottom: "1px solid var(--border)", display: "flex", overflowX: "auto", padding: "0 16px" }}>
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ padding: "12px 12px", border: "none", background: "none", cursor: "pointer", whiteSpace: "nowrap", fontSize: 12, fontWeight: 500, color: activeTab === tab.id ? "var(--emerald)" : "var(--text-muted)", borderBottom: activeTab === tab.id ? "2px solid var(--emerald)" : "2px solid transparent", transition: "color 0.2s" }}>{tab.icon} {tab.label}</button>
          ))}
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
          {activeTab === "overview"   && <OverviewTab />}
          {activeTab === "employees"  && <EmployeesTab />}
          {activeTab === "attendance" && <AttendanceTab />}
          {activeTab === "leaves"     && <LeavesTab />}
          {activeTab === "payroll"    && <PayrollTab />}
          {activeTab === "settings"   && <SettingsTab />}
        </div>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)", fontSize: 14, color: "var(--text-muted)" }}>Đang tải...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
