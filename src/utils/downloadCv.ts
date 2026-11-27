import { Language, PERSONAL_INFO, PROJECTS, SKILL_GROUPS, TIMELINE_ITEMS } from '../data/portfolioData';

export function buildPrintableCvHtml(lang: Language): string {
  const isVi = lang === 'vi';
  const title = isVi
    ? 'CV — Lưu Phú An | UX/UI Designer & Frontend Developer'
    : 'Resume — Lưu Phú An | UX/UI Designer & Frontend Developer';

  const projectRows = PROJECTS.slice(0, 4)
    .map(
      (p) => `
      <div style="margin-bottom: 12px;">
        <div style="display:flex; justify-content:space-between; font-weight:700; font-size:13px;">
          <span>${p.title[lang]}</span>
          <span style="color:#475569;">${p.year}</span>
        </div>
        <div style="font-size:12px; color:#334155; margin-top:2px;">${p.subtitle[lang]}</div>
        <div style="font-size:11px; color:#1D4ED8; margin-top:2px;">${p.stack.join(' · ')}</div>
      </div>`
    )
    .join('');

  const timelineRows = TIMELINE_ITEMS.map(
    (item) => `
      <div style="margin-bottom: 12px;">
        <div style="display:flex; justify-content:space-between; font-weight:700; font-size:13px;">
          <span>${item.title[lang]} — ${item.organization[lang]}</span>
          <span style="color:#475569; white-space:nowrap; margin-left:12px;">${item.period[lang]}</span>
        </div>
        <div style="font-size:12px; color:#334155; margin-top:2px;">${item.description[lang]}</div>
        <div style="font-size:11px; font-weight:600; color:#111318; margin-top:2px;">${item.outcome[lang]}</div>
      </div>`
  ).join('');

  const skillRows = SKILL_GROUPS.map(
    (group) => `
      <div style="margin-bottom: 8px; font-size:12px;">
        <strong>${group.title[lang]}:</strong>
        ${group.items.map((i) => i.name[lang]).join(', ')}
      </div>`
  ).join('');

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #111318; max-width: 780px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
    h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 2px solid #111318; padding-bottom: 4px; margin-top: 22px; margin-bottom: 10px; }
    .sub { color: #1D4ED8; font-weight: 600; font-size: 14px; margin-top: 4px; }
    .meta { font-size: 12px; color: #475569; margin-top: 6px; }
    @media print { body { margin: 16px auto; } }
  </style>
</head>
<body>
  <header>
    <h1>${PERSONAL_INFO.name}</h1>
    <div class="sub">${PERSONAL_INFO.roles[lang]}</div>
    <div class="meta">${PERSONAL_INFO.email} · ${PERSONAL_INFO.location[lang]} · "${PERSONAL_INFO.tagline[lang]}"</div>
  </header>

  <section>
    <h2>${isVi ? 'Giới thiệu' : 'Summary'}</h2>
    <p style="font-size:12.5px; color:#1e293b;">
      ${
        isVi
          ? 'Sinh viên năm 3 chuyên ngành Kinh tế đối ngoại tại Đại học Ngoại thương (FTU, GPA 3.72/4.0), đồng thời là UX/UI Designer và Frontend Developer có khả năng tự tay nghiên cứu, thiết kế trên Figma và lập trình hoàn chỉnh các ứng dụng web hiện đại bằng React & TypeScript.'
          : 'Year 3 International Economics student at Foreign Trade University (FTU, GPA 3.72/4.0) and UX/UI Designer & Frontend Developer capable of owning digital products end-to-end from user research and Figma systems to React & TypeScript production apps.'
      }
    </p>
  </section>

  <section>
    <h2>${isVi ? 'Kinh nghiệm & Học vấn' : 'Experience & Education'}</h2>
    ${timelineRows}
  </section>

  <section>
    <h2>${isVi ? 'Dự án tiêu biểu' : 'Selected Projects'}</h2>
    ${projectRows}
  </section>

  <section>
    <h2>${isVi ? 'Kỹ năng & Công cụ' : 'Skills & Toolkit'}</h2>
    ${skillRows}
  </section>
</body>
</html>`;
}

export function triggerCvFileDownload(lang: Language) {
  const html = buildPrintableCvHtml(lang);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = lang === 'vi' ? 'CV_Luu_Phu_An_VI.html' : 'CV_Luu_Phu_An_EN.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
