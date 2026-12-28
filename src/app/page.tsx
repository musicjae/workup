"use client";

import { useEffect, useMemo, useState } from "react";

type IconName = "grid" | "briefcase" | "users" | "bookmark" | "user" | "search" | "bell" | "plus" | "pin" | "clock" | "arrow" | "heart" | "chat" | "spark" | "chevron" | "close" | "check" | "sun";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  const paths: Record<IconName, React.ReactNode> = {
    grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></>,
    briefcase: <><rect x="3" y="7" width="18" height="13.5" rx="2"/><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 12h18M10 12v2h4v-2"/></>,
    users: <><path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20"/><circle cx="9.5" cy="7.5" r="3.5"/><path d="M17 4.2a3.5 3.5 0 0 1 0 6.7M21 20v-1.5a4 4 0 0 0-3-3.87"/></>,
    bookmark: <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z"/>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    heart: <path d="M20.8 8.8c0 5.4-8.8 10-8.8 10S3.2 14.2 3.2 8.8a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z"/>,
    chat: <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.6-3.6A7.5 7.5 0 1 1 20 11.5Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

type Job = { id: number; trade: string; title: string; site: string; place: string; pay: string; unit: string; date: string; tags: string[]; time: string; posted: string; company: string; verified: boolean; urgency?: string };

const jobs: Job[] = [
  { id: 1, trade: "철근", title: "아파트 지하주차장 철근공 모집", site: "성남 판교 신축 현장", place: "경기 성남시 분당구", pay: "24", unit: "만원 · 일당", date: "내일 시작 · 3개월", tags: ["숙식 제공", "기공"], time: "오전 6:50 집결", posted: "12분 전", company: "한결건설", verified: true, urgency: "4명 모집 중" },
  { id: 2, trade: "형틀", title: "상가 골조 형틀 목수 찾습니다", site: "수원 인계동 상가 현장", place: "경기 수원시 팔달구", pay: "23", unit: "만원 · 일당", date: "12월 31일 · 2개월", tags: ["출퇴근", "팀 단위 가능"], time: "오전 7:00 집결", posted: "38분 전", company: "우림건업", verified: true },
  { id: 3, trade: "설비", title: "오피스텔 배관 설비 보조", site: "서울 영등포 신길 현장", place: "서울 영등포구", pay: "17", unit: "만원 · 일당", date: "1월 2일 · 장기", tags: ["초보 가능", "점심 제공"], time: "오전 7:30 집결", posted: "1시간 전", company: "다온설비", verified: false },
  { id: 4, trade: "미장", title: "아파트 세대 미장공 2명", site: "하남 교산지구 현장", place: "경기 하남시", pay: "25", unit: "만원 · 일당", date: "1월 3일 · 6주", tags: ["기공", "주급"], time: "오전 7:00 집결", posted: "2시간 전", company: "서진산업", verified: true },
];

const topics = [
  { category: "오늘의 현장", title: "첫 출근할 때 안전화 말고 꼭 챙기는 것", author: "철근 12년 · 경기", replies: 18, time: "8분 전", hot: true },
  { category: "일당·정산", title: "이번 달 공수 계산이 맞는지 같이 봐주세요", author: "형틀 5년 · 서울", replies: 11, time: "24분 전", hot: false },
  { category: "사람 찾기", title: "성남 판교 쪽 철근팀 계신가요?", author: "팀장 · 성남", replies: 7, time: "46분 전", hot: false },
];

const filters = ["전체", "철근", "형틀", "설비", "미장", "전기"];

export default function Home() {
  const [section, setSection] = useState("둘러보기");
  const [feedTab, setFeedTab] = useState("추천 일감");
  const [trade, setTrade] = useState("전체");
  const [saved, setSaved] = useState<number[]>([]);
  const [applied, setApplied] = useState<number[]>([]);
  const [query, setQuery] = useState("");
  const [showCompose, setShowCompose] = useState(false);
  const [newPost, setNewPost] = useState("");
  const [toast, setToast] = useState("");
  const [posts, setPosts] = useState(topics);

  useEffect(() => {
    if (!showCompose) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = document.querySelector<HTMLElement>("[data-compose-dialog]");
    const focusable = () => dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), textarea, input, [href], [tabindex]:not([tabindex="-1"])');
    const handleKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setShowCompose(false); return; }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", handleKeys);
    return () => { document.removeEventListener("keydown", handleKeys); previousFocus?.focus(); };
  }, [showCompose]);

  const filteredJobs = useMemo(() => jobs.filter((job) => (trade === "전체" || job.trade === trade) && `${job.title} ${job.site} ${job.place} ${job.trade}`.toLowerCase().includes(query.toLowerCase())), [trade, query]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  }

  function toggleSave(id: number) {
    setSaved((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  }

  function handleApply(id: number) {
    if (applied.includes(id)) return;
    setApplied((items) => [...items, id]);
    notify("화면 예시로 지원 상태를 표시했어요. 실제 담당자에게 전달되지는 않아요.");
  }

  function addPost() {
    const body = newPost.trim();
    if (!body) return;
    setPosts((items) => [{ category: "오늘의 현장", title: body, author: "내가 쓴 글 · 지금", replies: 0, time: "방금", hot: false }, ...items]);
    setNewPost("");
    setShowCompose(false);
    notify("화면 예시에 글을 추가했어요. 서버에 저장되지는 않아요.");
  }

  const navItems: { label: string; icon: IconName }[] = [
    { label: "둘러보기", icon: "grid" }, { label: "일감 찾기", icon: "briefcase" }, { label: "현장 커뮤니티", icon: "users" }, { label: "저장한 일감", icon: "bookmark" }, { label: "내 경력", icon: "user" },
  ];

  function navigate(label: string) {
    setSection(label);
    setFeedTab(label === "저장한 일감" ? "저장한 일감" : label === "현장 커뮤니티" ? "현장 이야기" : "추천 일감");
  }

  function goToFeed() {
    navigate("둘러보기");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">본문 바로가기</a>
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="워크업 피드로 이동" onClick={goToFeed}><span className="brand-mark"><i/><i/><i/></span><span>workup<span className="brand-period">.</span></span></a>
        <div className="side-context"><span className="context-dot"/> 오늘도 현장은 돌아갑니다</div>
        <nav className="side-nav" aria-label="주 메뉴">
          {navItems.map((item) => <button key={item.label} className={`nav-item ${section === item.label ? "active" : ""}`} aria-label={item.label} aria-current={section === item.label ? "page" : undefined} onClick={() => navigate(item.label)}><Icon name={item.icon}/><span>{item.label}</span>{item.label === "저장한 일감" && saved.length > 0 && <span className="nav-count">{saved.length}</span>}</button>)}
        </nav>
        <div className="side-rule"/>
        <button className="crew-card" onClick={() => notify("팀 초대 기능은 준비 중이에요.")}>
          <span className="crew-icon"><Icon name="users" size={17}/></span><span className="crew-copy"><b>같이 일한 동료</b><small>팀을 만들고 서로를 추천해요</small></span><Icon name="chevron" size={16}/>
        </button>
        <div className="sidebar-bottom"><div className="mini-avatar">김</div><div className="person-copy"><b>김현수</b><small>철근 · 경력 8년</small></div><button className="dots-button" aria-label="계정 메뉴" onClick={() => notify("계정 메뉴는 준비 중이에요.")}>···</button></div>
      </aside>

      <main className="main-area" id="main-content" tabIndex={-1}>
        <header className="topbar" id="top">
          <button className="mobile-brand" aria-label="워크업 피드로 이동" onClick={goToFeed}><span className="brand-mark"><i/><i/><i/></span>workup<span className="brand-period">.</span></button>
          <div className="location-switch"><Icon name="pin" size={16}/><span>경기 성남시</span><button className="location-change" onClick={() => notify("지역 선택은 준비 중이에요.")}>변경</button></div>
          <div className="top-actions"><label className="search-box"><Icon name="search" size={17}/><span className="sr-only">일감·현장 검색</span><input aria-label="일감·현장 검색" placeholder="공종, 현장, 지역 검색" value={query} onChange={(e) => setQuery(e.target.value)}/><kbd>⌘ K</kbd></label><button className="icon-button notification" aria-label="알림" onClick={() => notify("새로운 알림이 없어요.")}><Icon name="bell"/><span/></button><button className="mobile-profile" onClick={() => navigate("내 경력")} aria-label="내 경력"><div className="mini-avatar">김</div></button></div>
        </header>

        <div className="page-grid">
          <section className="feed-column">
            <div className="welcome-row" data-section={section}>
              <div>
                <h1>{section === "현장 커뮤니티" || section === "둘러보기" ? <>현장 사람들과<br className="mobile-break"/> 오늘 이야기를 나눠요</> : section === "내 경력" ? <>현수님의 현장 경력</> : section === "저장한 일감" ? <>저장한 일감을<br className="mobile-break"/> 다시 확인해요</> : <>내일 나갈 현장을<br className="mobile-break"/> 찾아볼까요?</>}</h1>
                <p className="prototype-note">미리보기 · 현장 데이터 연동 전</p>
              </div>
              {section === "일감 찾기" && <button className="post-job-button" onClick={() => notify("공고 등록 화면은 준비 중이에요.")}><Icon name="plus" size={17}/>일감 올리기</button>}
            </div>

            {section !== "현장 커뮤니티" && section !== "내 경력" && <div className="quick-search"><div className="quick-search-icon"><Icon name="search" size={19}/></div><label className="quick-search-label" htmlFor="quick-search">공종·현장</label><input id="quick-search" aria-label="일감 검색어" placeholder="어떤 현장, 어떤 일을 찾으세요?" value={query} onChange={(e) => setQuery(e.target.value)}/><button onClick={() => document.getElementById("job-list")?.scrollIntoView({ behavior: "smooth" })}>찾아보기 <Icon name="arrow" size={16}/></button></div>}

            {section !== "현장 커뮤니티" && section !== "내 경력" && <section className="jobs-section" id="job-list">
              <div className="section-heading"><div><div className="section-title-line"><h2>{section === "저장한 일감" ? "다시 볼 현장" : "내일 나갈 수 있는 일감"}</h2><span className="live-dot"/> <span className="live-label">예시 공고</span></div><p>{section === "저장한 일감" ? "저장한 일감을 모아뒀어요" : "현장 조건과 공고를 읽는 방식이에요"}</p></div><button className="text-link" onClick={() => navigate("일감 찾기")}>일감 더 보기 <Icon name="arrow" size={15}/></button></div>
              <div className="filter-row" role="group" aria-label="공종 선택">{filters.map((item) => <button key={item} className={`filter-chip ${trade === item ? "selected" : ""}`} aria-pressed={trade === item} onClick={() => setTrade(item)}>{item}</button>)}</div>

              <div className="job-list">
                {filteredJobs.filter((job) => feedTab !== "저장한 일감" || saved.includes(job.id)).slice(0, 3).map((job) => <article className="job-card" key={job.id}>
                  <div className="job-card-top"><div className="company-mark">{job.company.slice(0, 1)}</div><div className="company-meta"><b>{job.company}{job.verified && <span className="verified"><Icon name="check" size={11}/> 확인</span>}</b><span>{job.site}</span></div><button className={`save-button ${saved.includes(job.id) ? "saved" : ""}`} aria-label={saved.includes(job.id) ? "저장 취소" : "일감 저장"} aria-pressed={saved.includes(job.id)} onClick={() => toggleSave(job.id)}><Icon name="bookmark" size={18}/></button></div>
                  <h3>{job.title}</h3><div className="job-facts"><span><Icon name="pin" size={14}/>{job.place}</span><span><Icon name="clock" size={14}/>{job.date}</span></div>
                  <div className="job-bottom"><div className="pay"><strong>{job.pay}<small>만원</small></strong><span> · {job.unit.split(" · ")[1]}</span><div className="job-tags">{job.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><button className={`apply-button ${applied.includes(job.id) ? "applied" : ""}`} onClick={() => handleApply(job.id)}>{applied.includes(job.id) ? "지원 완료" : "지원하기"}<Icon name={applied.includes(job.id) ? "check" : "arrow"} size={15}/></button></div>
                  <div className="job-foot"><span>{job.time}</span><span>{job.urgency ? <b className="urgency">{job.urgency}</b> : job.posted}</span></div>
                </article>)}
                {filteredJobs.filter((job) => feedTab !== "저장한 일감" || saved.includes(job.id)).length === 0 && <div className="empty-jobs"><Icon name={feedTab === "저장한 일감" ? "bookmark" : "search"} size={23}/><b>{feedTab === "저장한 일감" ? "아직 저장한 일감이 없어요" : "조건에 맞는 일감이 없어요"}</b><span>{feedTab === "저장한 일감" ? "마음에 드는 현장을 저장해 두세요." : "다른 공종이나 지역으로 다시 찾아보세요."}</span>{(trade !== "전체" || query) && <button onClick={() => { setTrade("전체"); setQuery(""); }}>전체 조건으로 다시 보기</button>}</div>}
              </div>
            </section>}

            {section !== "일감 찾기" && section !== "저장한 일감" && section !== "내 경력" && <section className="community-section">
              <div className="section-heading community-heading"><div><div className="section-title-line"><h2>현장 사람들 이야기</h2><span className="community-counter">게시판 예시</span></div><p>일 얘기도, 사는 얘기도 편하게 나눠요</p></div><button className="write-button" onClick={() => setShowCompose(true)}><Icon name="plus" size={16}/> 글쓰기</button></div>
              <div className="community-list">{posts.slice(0, 3).map((topic, i) => <article className="topic-row" key={`${topic.title}-${i}`}><div className={`topic-mark mark-${i % 3}`}>{topic.category === "오늘의 현장" ? "현" : topic.category === "일당·정산" ? "정" : "팀"}</div><div className="topic-main"><div className="topic-category">{topic.category}{topic.hot && <span className="hot-tag">많이 보는 글</span>}</div><h3>{topic.title}</h3><p>{topic.author}<span>·</span>{topic.time}</p></div><div className="reply-count"><Icon name="chat" size={15}/>{topic.replies}</div></article>)}</div>
              {section !== "현장 커뮤니티" && <button className="community-more" onClick={() => navigate("현장 커뮤니티")}>현장 이야기 더 보기 <Icon name="arrow" size={15}/></button>}
            </section>}

            {section === "내 경력" && <section className="profile-panel"><div className="profile-hero"><div className="profile-avatar">김</div><div><h2>김현수</h2><p>철근 · 경력 8년 · 경기 성남</p></div></div><div className="profile-section"><h3>주로 하는 일</h3><div className="profile-tags"><span>철근 기공</span><span>아파트 골조</span><span>팀 작업 가능</span></div></div><div className="profile-section"><h3>현장 경력</h3><p>판교 신축 아파트 · 2024.03 — 2025.02<br/>분당 오피스텔 골조 · 2022.08 — 2024.01</p></div><div className="profile-section"><h3>함께 일한 동료 추천</h3><p>“약속한 시간 잘 지키고, 작업 마무리가 꼼꼼합니다.”<br/>— 박○○ · 함께 일한 현장 확인</p></div><div className="profile-actions"><button onClick={() => notify("경력 확인 절차를 준비하고 있어요.")}>내 경력 확인 요청</button><button onClick={() => notify("공유할 경력 링크를 만들었어요.")}>경력 링크 공유</button></div></section>}
          </section>

          <aside className="right-column">
            <div className="weather-card"><div className="weather-top"><div><span className="weather-place">성남 분당구 · 예시</span><b>현장 날씨</b></div><span className="sun-icon" aria-hidden="true"><Icon name="sun" size={22}/></span></div><div className="weather-bottom"><strong>맑음 <small>−2°</small></strong><span>체감 −5° <i/> 강수 없음</span></div><div className="weather-note">날씨 데이터 연결 전 미리보기</div></div>

            <section className="side-panel condition-panel"><div className="panel-heading"><div><h2>공고 확인 기준</h2><p>구직자가 먼저 확인할 내용</p></div><span className="sparkle"><Icon name="spark" size={16}/></span></div><div className="condition-stat"><strong>정보 확인</strong><span>등록할 때 빠뜨리지 않기</span></div><div className="check-line"><span className="check-mark"><Icon name="check" size={12}/></span>일당·공수·지급일을 적어요</div><div className="check-line"><span className="check-mark"><Icon name="check" size={12}/></span>집결 위치와 시간을 알려요</div><div className="check-line"><span className="check-mark"><Icon name="check" size={12}/></span>모집 종료 시 공고를 닫아요</div><button className="panel-link" onClick={() => notify("공고 등록 화면에서 이 기준을 보여줄게요.")}>등록 흐름 미리보기 <Icon name="arrow" size={14}/></button></section>

            <section className="side-panel peer-panel"><div className="panel-heading"><div><h2>현수님과 일한 동료</h2><p>같이 일한 경력을 서로 확인해요</p></div></div><div className="peer-people"><div className="peer-avatar peer-one">박</div><div className="peer-avatar peer-two">이</div><div className="peer-avatar peer-three">최</div><div className="peer-avatar peer-four">+4</div><span>7명</span></div><p className="peer-quote">“현수 형님이랑 판교 현장에서<br/>같이 일했어요. 꼼꼼한 분입니다.”</p><button className="peer-link" onClick={() => setSection("내 경력")}>내 경력 페이지 만들기 <Icon name="arrow" size={14}/></button></section>

            <section className="side-panel crew-panel"><div className="crew-panel-icon"><Icon name="users" size={19}/></div><div><b>같이 일할 팀을 찾고 있나요?</b><p>공종과 지역이 맞는 동료를 연결해요.</p><button onClick={() => notify("동료 찾기를 준비하고 있어요.")}>내 팀 만들기 <Icon name="arrow" size={13}/></button></div></section>
            <footer className="side-footer"><span>이용약관</span><span>개인정보처리방침</span><span>도움말</span><small>© 2026 workup. 모든 현장 일꾼과 함께</small></footer>
          </aside>
        </div>
      </main>

      <nav className="mobile-nav" aria-label="모바일 메뉴">{navItems.slice(0, 4).map((item) => <button key={item.label} className={section === item.label ? "active" : ""} aria-current={section === item.label ? "page" : undefined} onClick={() => navigate(item.label)}><Icon name={item.icon} size={20}/><span>{item.label === "현장 커뮤니티" ? "커뮤니티" : item.label === "저장한 일감" ? "저장" : item.label}</span></button>)}</nav>

      {showCompose && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setShowCompose(false); }}><section className="compose-modal" data-compose-dialog role="dialog" aria-modal="true" aria-labelledby="compose-title"><div className="modal-header"><div><span className="modal-overline">현장 커뮤니티</span><h2 id="compose-title">어떤 이야기를 나눌까요?</h2></div><button className="icon-button" onClick={() => setShowCompose(false)} aria-label="닫기"><Icon name="close"/></button></div><label className="field-label" htmlFor="new-post">글 내용</label><textarea id="new-post" autoFocus placeholder="일 얘기도, 사는 얘기도 편하게 적어주세요." value={newPost} onChange={(e) => setNewPost(e.target.value)} maxLength={500}/><div className="modal-foot"><span>서로의 현장을 존중하는 이야기로 함께해요</span><button className="primary-button" disabled={!newPost.trim()} onClick={addPost}>글 올리기 <Icon name="arrow" size={15}/></button></div></section></div>}
      {toast && <div className="toast" role="status" aria-live="polite"><span><Icon name="check" size={15}/></span>{toast}</div>}
    </div>
  );
}
