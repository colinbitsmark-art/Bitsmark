import React, { useState } from "react";

const COMPANY = {
  msb: "C10001401",
  tcsp: "Pending",
  phone: "+852 5912 0431",
  email: "sevengoldengateshk@gmail.com",
  addressEN: "Shop B, 37 Carnarvon Road, Tsim Sha Tsui, Hong Kong",
  addressZH: "香港尖沙咀加拿分道37號B地舖",
};

const navItems = ["Home", "About", "Solutions", "Compliance", "Sign Up", "Client Portal", "KYC Admin", "Contact", "Terms"];

const t = {
  en: {
    lang: "中文",
    brandSub: "Treasury Infrastructure",
    nav: {
      Home: "Home",
      About: "About",
      Solutions: "Solutions",
      Compliance: "Compliance",
      "Sign Up": "Sign Up",
      "Client Portal": "Client Portal",
      "KYC Admin": "KYC Admin",
      Contact: "Contact",
      Terms: "Terms",
    },
    book: "Start Onboarding",
    heroBadge: "Global treasury architecture · Licensed network coordination",
    heroTitle: "Cross-Border Treasury Infrastructure for Modern Enterprises",
    heroText:
      "7GG PAY provides enterprise treasury advisory, payment technology access and global settlement coordination for companies operating across multiple jurisdictions.",
    ctaPrimary: "Start Onboarding",
    ctaSecondary: "View Solutions",
    trustHK: "Hong Kong Corporate Services",
    trustHKText:
      "Corporate secretarial services, business advisory, Hong Kong office setup and treasury structure consulting.",
    trustCA: "Canadian MSB Infrastructure",
    trustCAText:
      "Supports foreign exchange, funds transfer and virtual currency related infrastructure through licensed Canadian entity arrangements.",
    aboutLabel: "About 7GG PAY",
    aboutTitle: "We help companies build practical treasury workflows for global business.",
    solutionsLabel: "Solutions",
    solutionsTitle: "A full-stack service layer for cross-border treasury operations.",
    complianceLabel: "Compliance",
    complianceTitle: "Compliance-led onboarding, document review and licensed network coordination.",
    signupLabel: "Sign Up & KYC",
    signupTitle: "Create your 7GG PAY profile and begin compliance onboarding online.",
    contactLabel: "Contact",
    contactTitle: "Speak with our team about your cross-border treasury structure.",
    termsLabel: "Terms & Disclaimer",
    termsTitle: "Website legal wording for technology access, advisory services and partner-led execution.",
    submit: "Submit Enquiry",
    submitKyc: "Submit KYC Application",
    footerDesc:
      "Technology-enabled treasury infrastructure and cross-border business advisory platform connecting enterprises with licensed financial institutions and settlement networks.",
    legalEntities: "Legal Entities",
    documents: "Documents",
    address: "Hong Kong Office",
  },
  zh: {
    lang: "EN",
    brandSub: "企業財資基建平台",
    nav: {
      Home: "首頁",
      About: "關於我們",
      Solutions: "解決方案",
      Compliance: "合規架構",
      "Sign Up": "開戶 / KYC",
      "Client Portal": "客戶進度",
      "KYC Admin": "KYC 後台",
      Contact: "聯絡我們",
      Terms: "條款聲明",
    },
    book: "立即開戶 / KYC",
    heroBadge: "全球財資架構 · 持牌網絡協調",
    heroTitle: "為現代企業打造跨境財資基建",
    heroText:
      "7GG PAY 為跨境企業提供財資顧問、支付技術接入、商務流程外包及全球結算協調服務，協助企業更高效管理國際收付款流程。",
    ctaPrimary: "立即開戶 / KYC",
    ctaSecondary: "查看方案",
    trustHK: "香港企業服務",
    trustHKText: "企業秘書服務、商務顧問、香港辦事處設立及跨境財資架構規劃。",
    trustCA: "加拿大 MSB 基建",
    trustCAText: "透過加拿大註冊 MSB 實體，支援外匯、資金轉移及虛擬貨幣相關技術合規基建。",
    aboutLabel: "關於 7GG PAY",
    aboutTitle: "協助企業建立可執行、可解釋、可擴展的跨境財資流程。",
    solutionsLabel: "解決方案",
    solutionsTitle: "為跨境企業提供一站式財資與商務流程服務層。",
    complianceLabel: "合規架構",
    complianceTitle: "以 KYC / KYB、文件審查與持牌網絡協調作為服務入口。",
    signupLabel: "開戶 / KYC",
    signupTitle: "建立 7GG PAY 企業檔案，直接在線提交 KYC 資料。",
    contactLabel: "聯絡我們",
    contactTitle: "與我們團隊討論你的跨境財資及收付款流程安排。",
    termsLabel: "條款與聲明",
    termsTitle: "網站條款、平台接入聲明及合作金融機構執行安排。",
    submit: "提交查詢",
    submitKyc: "提交 KYC 申請",
    footerDesc: "企業財資基建及跨境商務顧問平台，連接企業、持牌金融機構及全球結算網絡。",
    legalEntities: "法律實體",
    documents: "網站文件",
    address: "香港門店地址",
  },
};

const services = {
  en: [
    ["▦", "Treasury Center Setup", "Assist enterprises in building Hong Kong-based treasury coordination and international commercial support structures."],
    ["▣", "Receivables & Payables Coordination", "Support cross-border business collection, supplier payment coordination and workflow documentation."],
    ["⌁", "Payment Infrastructure Access", "Connect business workflows with licensed financial institutions, clearing networks and technology channels."],
    ["≡", "Cross-border BPO Solutions", "Outsource administrative, documentation and payment workflow support for global commercial operations."],
    ["□", "KYC / KYB Documentation", "Prepare business background, transaction purpose, source-of-funds and corporate due diligence files."],
    ["◫", "Licensed Partner Coordination", "Coordinate with qualified partners for regulated execution where financial services are required."],
  ],
  zh: [
    ["▦", "企業財資中心建立", "協助企業在香港建立財資協調、辦事處支持及跨境商務服務架構。"],
    ["▣", "企業收付款協調", "支援跨境商務收款、供應商付款協調、流程文件及行政管理。"],
    ["⌁", "支付技術基建接入", "透過技術系統連接持牌金融機構、清算網絡及合作渠道。"],
    ["≡", "跨境商務流程外包", "為全球商務營運提供行政、文件、流程及支付工作流外包支持。"],
    ["□", "KYC / KYB 文件整理", "協助整理商業背景、交易目的、資金來源及企業盡職調查文件。"],
    ["◫", "持牌合作機構協調", "在涉及受規管金融服務時，協調合資格合作機構進行執行。"],
  ],
};

const useCases = {
  en: [
    "Import & Export Trading",
    "E-commerce Operators",
    "Web3 Companies",
    "Family Offices",
    "Digital Service Providers",
    "International Procurement",
  ],
  zh: ["進出口貿易", "跨境電商", "Web3 企業", "家族辦公室", "數字服務公司", "國際採購業務"],
};

const kycSteps = {
  en: ["Create Account", "Company Information", "Director / UBO Details", "Upload Documents", "Compliance Review", "Account Activation"],
  zh: ["建立帳戶", "企業資料", "董事 / 實益擁有人", "上載文件", "合規審查", "啟用服務"],
};

function Badge({ children }) {
  return <span className="badge">{children}</span>;
}

function Shell({ active, setActive, lang, setLang, children }) {
  const copy = t[lang];
  return (
    <div className="site-shell">
      <header className="site-header" aria-label="Primary navigation">
        <button className="brand" type="button" onClick={() => setActive("Home")}>
          <span className="brand-mark">7GG</span>
          <span>
            <strong>7GG PAY</strong>
            <small>{copy.brandSub}</small>
          </span>
        </button>

        <nav className="main-nav" aria-label="Main">
          {navItems.map((item) => (
            <button
              className={`nav-link ${active === item ? "is-active" : ""}`}
              key={item}
              type="button"
              onClick={() => setActive(item)}
            >
              {copy.nav[item]}
            </button>
          ))}
        </nav>

        <div className="header-controls">
          <button className="button button-ghost language-action" type="button" onClick={() => setLang(lang === "en" ? "zh" : "en")}>
            {copy.lang}
          </button>
          <button className="button button-light header-action" type="button" onClick={() => setActive("Sign Up")}>
            {copy.book}
          </button>
        </div>
      </header>

      <main className="page-main">{children}</main>

      <footer className="site-footer">
        <div>
          <strong>7GG PAY</strong>
          <p>{copy.footerDesc}</p>
          <div className="badge-row">
            <Badge>MSB {COMPANY.msb}</Badge>
            <Badge>TCSP {COMPANY.tcsp}</Badge>
          </div>
        </div>
        <div>
          <strong>{copy.legalEntities}</strong>
          <p>Canada MSB Registration No. - {COMPANY.msb}</p>
          <p>Hong Kong TCSP License No. - {COMPANY.tcsp}</p>
          <strong className="footer-subtitle">{copy.address}</strong>
          <p>{lang === "zh" ? COMPANY.addressZH : COMPANY.addressEN}</p>
        </div>
        <div>
          <strong>{copy.documents}</strong>
          <button type="button" onClick={() => setActive("Terms")}>Terms of Service</button>
          <button type="button" onClick={() => setActive("Terms")}>Privacy Policy</button>
          <button type="button" onClick={() => setActive("Compliance")}>Compliance Statement</button>
          <div className="footer-contact">
            <p>{COMPANY.phone}</p>
            <p>{COMPANY.email}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function PageWrap({ label, title, children }) {
  return (
    <section className="page-wrap">
      <div className="page-heading">
        <p className="label">{label}</p>
        <h1>{title}</h1>
      </div>
      {children}
    </section>
  );
}

function InfoCard({ icon, title, text, gold }) {
  return (
    <article className="info-card">
      <span className={`icon ${gold ? "icon-gold" : ""}`} aria-hidden="true">{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function TreasuryVisual({ lang }) {
  const zh = lang === "zh";
  return (
    <div className="network-panel" aria-label={zh ? "全球結算網絡圖" : "Global settlement map"}>
      <div className="panel-header">
        <span>
          <small>{zh ? "財資控制層" : "Treasury Control Layer"}</small>
          <strong>{zh ? "全球結算網絡圖" : "Global Settlement Map"}</strong>
        </span>
        <span className="status">{zh ? "網絡運行中" : "Live Network"}</span>
      </div>
      <div className="map-stage">
        <svg className="map-lines" viewBox="0 0 680 460" role="img" aria-label={zh ? "全球結算網絡圖" : "Global settlement map"}>
          <path d="M110 155 C230 70 350 90 455 190 S600 170 585 108" />
          <path d="M305 197 C260 300 420 365 490 352" />
          <path d="M110 155 C190 250 275 275 490 352" />
        </svg>
        <span className="node node-hk" />
        <span className="node node-core" />
        <span className="node node-ca" />
        <span className="node node-settle" />
        <div className="map-card map-card-hk"><small>{zh ? "香港節點" : "HK Node"}</small><strong>{zh ? "企業架構顧問" : "Corporate Advisory"}</strong></div>
        <div className="map-card map-card-ca"><small>{zh ? "加拿大節點" : "CA Node"}</small><strong>{zh ? "持牌基建網絡" : "Licensed Infrastructure"}</strong></div>
        <div className="rail-list">
          {["FX Routing", "Stablecoin Rails", "KYC Workflow"].map((item) => <span key={item}><i>✓</i>{item}</span>)}
        </div>
      </div>
    </div>
  );
}

function Home({ setActive, lang }) {
  const copy = t[lang];
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{copy.heroBadge}</p>
          <h1>{copy.heroTitle}</h1>
          <p className="hero-lede">{copy.heroText}</p>
          <div className="actions">
            <button className="button button-primary" type="button" onClick={() => setActive("Sign Up")}>{copy.ctaPrimary} →</button>
            <button className="button button-ghost" type="button" onClick={() => setActive("Solutions")}>{copy.ctaSecondary}</button>
          </div>
          <dl className="proof-points" aria-label="Coverage highlights">
            <div><dt>{lang === "zh" ? "香港" : "HK"}</dt><dd>{lang === "zh" ? "企業服務" : "Corporate Services"}</dd></div>
            <div><dt>{lang === "zh" ? "加拿大" : "CA"}</dt><dd>{lang === "zh" ? "MSB 網絡" : "MSB Network"}</dd></div>
            <div><dt>24/7</dt><dd>{lang === "zh" ? "全球路由" : "Global Routing"}</dd></div>
          </dl>
        </div>
        <TreasuryVisual lang={lang} />
      </section>

      <VisualStats lang={lang} />

      <section className="entity-band">
        <InfoCard icon="✓" title={copy.trustHK} text={copy.trustHKText} />
        <InfoCard icon="◎" title={copy.trustCA} text={copy.trustCAText} gold />
      </section>
    </>
  );
}

function VisualStats({ lang }) {
  const data = lang === "zh"
    ? [["⇄", "跨境流程", "收款 · 付款 · 文件 · 結算"], ["▥", "企業級看板", "即時追蹤流程狀態"], ["◔", "風險分層", "KYC / KYB 文件審查"], ["⌁", "全球路由", "多地合作網絡協調"]]
    : [["⇄", "Cross-border Flow", "Receivables · Payables · Documents"], ["▥", "Enterprise Dashboard", "Track workflow status in real time"], ["◔", "Risk Layering", "KYC / KYB documentation review"], ["⌁", "Global Routing", "Multi-region partner coordination"]];
  return (
    <section className="visual-stats">
      {data.map(([icon, title, text]) => <article className="data-card" key={title}><span className="icon">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}
    </section>
  );
}

function About({ lang }) {
  const copy = t[lang];
  return (
    <PageWrap label={copy.aboutLabel} title={copy.aboutTitle}>
      <div className="two-column">
        <ImagePanel icon="◎" title={lang === "zh" ? "我們的定位" : "Our Positioning"} text={lang === "zh" ? "7GG PAY 是一個以技術驅動的企業財資基建及跨境商務顧問平台，為企業提供架構設計、平台接入、流程協調及合規文件整理服務。" : "7GG PAY is a technology-enabled treasury infrastructure and cross-border business advisory platform for structuring, access, workflow coordination and compliance documentation."} />
        <ImagePanel icon="⇄" title={lang === "zh" ? "商務流程支持" : "Business Flow Support"} text={lang === "zh" ? "我們的服務圍繞企業收款、付款、文件、供應鏈及結算協調而設計。" : "Our service model is designed around enterprise receivables, payables, documentation and settlement coordination."} gold />
      </div>
    </PageWrap>
  );
}

function ImagePanel({ icon, title, text, gold }) {
  return (
    <article className="image-panel">
      <span className={`icon ${gold ? "icon-gold" : ""}`}>{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      <div className="mini-bars" aria-hidden="true">
        {[42, 72, 56].map((height) => <span key={height} style={{ height: `${height}%` }} />)}
      </div>
    </article>
  );
}

function Solutions({ lang }) {
  const copy = t[lang];
  return (
    <PageWrap label={copy.solutionsLabel} title={copy.solutionsTitle}>
      <div className="service-grid service-grid-wide">
        {services[lang].map(([icon, title, text]) => <InfoCard key={title} icon={icon} title={title} text={text} />)}
      </div>
      <ProcessChart lang={lang} />
      <section className="section-gap">
        <p className="label">Use Cases</p>
        <div className="usecase-grid">{useCases[lang].map((item) => <span key={item}>{item}</span>)}</div>
      </section>
    </PageWrap>
  );
}

function ProcessChart({ lang }) {
  const steps = lang === "zh" ? ["需求評估", "文件審查", "建立流程", "合作網絡", "完成協調"] : ["Needs Review", "Document Check", "Workflow Setup", "Partner Network", "Coordination"];
  return (
    <section className="process-chart section-gap">
      <div className="process-heading">
        <p className="label label-gold">{lang === "zh" ? "流程圖" : "Workflow Chart"}</p>
        <h2>{lang === "zh" ? "從查詢到啟用服務的清晰路徑" : "A clear path from enquiry to activation"}</h2>
      </div>
      <div className="process-grid">
        {steps.map((step, index) => (
          <article className="process-step" key={step}>
            <span>{index + 1}</span>
            <strong>{step}</strong>
            <div className="progress-track"><i style={{ width: `${(index + 1) * 18}%` }} /></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Compliance({ lang }) {
  const copy = t[lang];
  const rows = lang === "zh" ? ["公司註冊文件", "董事身份資料", "實益擁有人", "業務背景", "資金來源", "交易目的"] : ["Company Documents", "Director Identity", "UBO Details", "Business Background", "Source of Funds", "Transaction Purpose"];
  return (
    <PageWrap label={copy.complianceLabel} title={copy.complianceTitle}>
      <div className="framework-grid no-top-padding">
        <article className="framework-card">
          <span className="icon icon-gold">⌘</span>
          <h2>{lang === "zh" ? "合規與文件框架" : "Compliance & Documentation Framework"}</h2>
          <p>{lang === "zh" ? "7GG PAY 以企業資料審查、KYC / KYB、商業背景說明、交易目的及資金來源文件作為服務基礎。" : "7GG PAY uses corporate information review, KYC / KYB, business background, transaction purpose and source-of-funds documentation as the foundation for service onboarding."}</p>
        </article>
        <article className="dashboard-card">
          <div className="dashboard-header"><span className="label label-muted">KYC STATUS</span><Badge>{lang === "zh" ? "審查中" : "Reviewing"}</Badge></div>
          <div className="dashboard-list">
            {rows.map((row, index) => <div className="dashboard-row" key={row}><div><strong>{row}</strong><small>{index < 4 ? "Verified" : "Pending"}</small></div><div className="progress-track"><i style={{ width: index < 4 ? "92%" : "45%" }} /></div></div>)}
          </div>
        </article>
      </div>
    </PageWrap>
  );
}

function SignUp({ lang }) {
  const copy = t[lang];
  return (
    <PageWrap label={copy.signupLabel} title={copy.signupTitle}>
      <div className="kyc-step-grid">{kycSteps[lang].map((step, index) => <article className="kyc-step" key={step}><span>{index + 1}</span><strong>{step}</strong></article>)}</div>
      <div className="contact-grid section-gap">
        <article className="signup-intro">
          <span className="icon">＋</span>
          <h3>{lang === "zh" ? "在線提交企業 KYC" : "Online Business KYC"}</h3>
          <p>{lang === "zh" ? "客戶可直接在網站提交企業資料、董事資料、業務背景及所需文件。" : "Clients can submit company information, director details, business background and required documents online."}</p>
        </article>
        <form className="contact-form">
          <div className="form-title">{lang === "zh" ? "企業開戶資料" : "Business Account Information"}</div>
          <div className="form-grid">{["Company Name", "Jurisdiction", "Contact Person", "Position", "Email", "Phone / WhatsApp"].map((label) => <Input key={label} label={label} />)}</div>
          <label className="field field-full"><span>{lang === "zh" ? "服務需求" : "Service Requirements"}</span><textarea /></label>
          <div className="upload-box"><span className="icon">⇧</span><strong>{lang === "zh" ? "文件上載區" : "Document Upload Area"}</strong><p>{lang === "zh" ? "建議上載公司註冊證書、商業登記及董事身份證明。" : "Suggested uploads include incorporation, registration and director identity documents."}</p></div>
          <button className="button button-primary submit-button" type="button">{copy.submitKyc} →</button>
        </form>
      </div>
    </PageWrap>
  );
}

function Input({ label }) {
  return <label className="field"><span>{label}</span><input placeholder={label} /></label>;
}

function Contact({ lang }) {
  const copy = t[lang];
  return (
    <PageWrap label={copy.contactLabel} title={copy.contactTitle}>
      <div className="contact-grid">
        <article className="info-card contact-panel">
          <h3>{lang === "zh" ? "可諮詢範圍" : "Consultation Focus"}</h3>
          <div className="contact-lines">
            <span>✉ {COMPANY.email}</span>
            <span>☎ {COMPANY.phone}</span>
            <span>⌖ {lang === "zh" ? COMPANY.addressZH : COMPANY.addressEN}</span>
          </div>
        </article>
        <form className="contact-form">
          <div className="form-grid">{["Full Name", "Company", "Email", "Phone / WhatsApp"].map((label) => <Input key={label} label={label} />)}</div>
          <label className="field field-full"><span>{lang === "zh" ? "訊息" : "Message"}</span><textarea /></label>
          <button className="button button-primary submit-button" type="button">{copy.submit} →</button>
        </form>
      </div>
    </PageWrap>
  );
}

function ClientPortal({ lang }) {
  const zh = lang === "zh";
  return (
    <PageWrap
      label={zh ? "客戶進度" : "Client Portal"}
      title={zh ? "登入你的帳戶，查看 KYC 審核進度、補件要求及文件狀態。" : "Log in to view onboarding progress, supplement requests and document status."}
    >
      <div className="portal-grid">
        <form className="portal-login">
          <span className="icon">↪</span>
          <h3>{zh ? "客戶登入" : "Client Login"}</h3>
          <p>{zh ? "正式版本會接入安全登入及權限管理。" : "Production should connect secure authentication and permissions."}</p>
          <Input label="Email" />
          <Input label={zh ? "申請編號" : "Application ID"} />
          <button className="button button-primary submit-button" type="button">{zh ? "登入查看進度" : "Log In To View Progress"} →</button>
        </form>
        <section className="portal-dashboard">
          <div className="detail-header">
            <div>
              <p className="label">KYC-24018</p>
              <h2>Seven Golden Gates Trade Limited</h2>
              <p>{zh ? "目前狀態 · 需要補件" : "Current Status · Supplement Required"}</p>
            </div>
            <span className="status-pill supplement-required">{zh ? "需要補件" : "Supplement Required"}</span>
          </div>
          <div className="client-progress-card">
            <span>{zh ? "整體審核進度" : "Overall Review Progress"}</span>
            <strong>62%</strong>
            <div className="progress-track"><i style={{ width: "62%" }} /></div>
          </div>
        </section>
      </div>
    </PageWrap>
  );
}

function KycAdmin({ lang }) {
  const zh = lang === "zh";
  const docs = [
    ["Certificate of Incorporation", "Approved"],
    ["Director ID", "Reviewing"],
    ["UBO Ownership Chart", "Supplement Required"],
    ["Source of Funds Evidence", "Rejected"],
  ];
  return (
    <PageWrap
      label={zh ? "KYC 後台" : "KYC Admin"}
      title={zh ? "公司內部 KYC 管理平台：客戶分類、文件審查、補件原因與保留記錄一頁掌握。" : "Company-wide KYC operations dashboard for client classification, document review and retention records."}
    >
      <div className="admin-metrics">
        {[["總客戶", 3], ["需補件", 1], ["升級審查", 1], ["公司可見記錄", 12]].map(([label, value]) => (
          <article className="metric-card" key={label}><span>{zh ? label : label}</span><strong>{value}</strong></article>
        ))}
      </div>
      <div className="admin-shell section-gap">
        <aside className="admin-list">
          <button className="client-row is-selected" type="button">
            <strong>Seven Golden Gates Trade Limited</strong>
            <span>KYC-24018 · Import & Export</span>
            <i className="status-pill supplement-required">{zh ? "需要補件" : "Supplement Required"}</i>
          </button>
        </aside>
        <section className="admin-detail">
          <div className="detail-header">
            <div>
              <p className="label">KYC-24018</p>
              <h2>Seven Golden Gates Trade Limited</h2>
              <p>Compliance Team A · Retention until 2031-05-15</p>
            </div>
          </div>
          <div className="document-board">
            {docs.map(([name, status]) => (
              <article className="document-card" key={name}>
                <div className="document-top"><strong>{name}</strong><span className={`status-pill ${status.toLowerCase().replaceAll(" ", "-")}`}>{status}</span></div>
                <dl><div><dt>{zh ? "需要補充" : "Supplement Required"}</dt><dd>{zh ? "顯示補件原因或不通過原因。" : "Shows supplement request or rejection reason."}</dd></div></dl>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PageWrap>
  );
}

function Terms({ lang }) {
  const copy = t[lang];
  const blocks = lang === "zh"
    ? [["重要聲明", "7GG PAY 是一個以技術驅動的企業財資基建及跨境商務顧問平台。"], ["平台服務範圍", "網站內容僅作一般商務、技術接入及企業財資顧問用途。"], ["合作機構執行", "涉及受規管金融服務時，將按情況由合資格持牌實體或合作夥伴執行。"]]
    : [["Important Disclaimer", "7GG PAY is a technology-enabled treasury infrastructure and cross-border business advisory platform."], ["Scope of Platform Services", "Information on this website is provided for general business, technology access and treasury advisory purposes only."], ["Licensed Partner Execution", "Regulated financial services may be executed by qualified licensed entities or partners."]];
  return <PageWrap label={copy.termsLabel} title={copy.termsTitle}><div className="legal-list">{blocks.map(([title, text]) => <article className="legal-block" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></PageWrap>;
}

export default function SevenGGPayWebsite() {
  const [active, setActive] = useState("Home");
  const [lang, setLang] = useState("zh");
  const pages = {
    Home: <Home setActive={setActive} lang={lang} />,
    About: <About lang={lang} />,
    Solutions: <Solutions lang={lang} />,
    Compliance: <Compliance lang={lang} />,
    "Sign Up": <SignUp lang={lang} />,
    "Client Portal": <ClientPortal lang={lang} />,
    "KYC Admin": <KycAdmin lang={lang} />,
    Contact: <Contact lang={lang} />,
    Terms: <Terms lang={lang} />,
  };

  return (
    <Shell active={active} setActive={setActive} lang={lang} setLang={setLang}>
      {pages[active]}
    </Shell>
  );
}
