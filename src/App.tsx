import { useCallback, useEffect, useMemo, useState, type MouseEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Video,
  Phone,
  MoreVertical,
  Smile,
  Plus,
  Mic,
  Bot,
  Send,
  BarChart3,
  Workflow,
  Sparkles,
  Users,
  Briefcase,
  Building2,
  ArrowRight,
  CheckCircle2,
  Database,
  Shield,
  Link2,
  Cpu,
  MessageSquare,
  HelpCircle,
} from 'lucide-react';

type SlideProps = {
  active: boolean;
};

const containerStyle =
  'w-full h-full relative overflow-hidden text-[#0E3C2D] bg-[linear-gradient(145deg,#f9f5e6_0%,#edf6ef_45%,#e7f4ee_100%)]';

const SlideContainer = ({ children }: { children: ReactNode }) => (
  <div className={containerStyle}>
    <DoodleBackground variant={useMemo(() => Math.floor(Math.random() * 4), [])} />
    <div className="relative z-10 h-full w-full px-16 py-12">{children}</div>
  </div>
);

const SlideHeader = ({ tag, title, subtitle }: { tag?: string; title: string; subtitle?: string }) => (
  <div className="pt-7 mb-8">
    {tag && <p className="text-sm tracking-[0.25em] font-extrabold uppercase opacity-70 mb-3">{tag}</p>}
    <h1 className="text-7xl font-black tracking-tight mb-2 leading-none">{title}</h1>
    {subtitle && <p className="text-2xl leading-snug max-w-[1180px] opacity-90">{subtitle}</p>}
  </div>
);

const doodleSets = [
  [
    { top: '8%', left: '5%', size: 150, rotate: -8, delay: 0, shape: 'rounded-[40%]' },
    { top: '22%', right: '7%', size: 130, rotate: 12, delay: 0.35, shape: 'rounded-full' },
    { bottom: '10%', right: '10%', size: 210, rotate: -12, delay: 0.6, shape: 'rounded-[28%]' },
  ],
  [
    { top: '7%', right: '14%', size: 180, rotate: 6, delay: 0.1, shape: 'rounded-[16%]' },
    { bottom: '13%', left: '8%', size: 160, rotate: -14, delay: 0.4, shape: 'rounded-full' },
    { bottom: '7%', right: '5%', size: 130, rotate: 18, delay: 0.7, shape: 'rounded-[42%]' },
  ],
  [
    { top: '15%', left: '4%', size: 110, rotate: 14, delay: 0.1, shape: 'rounded-full' },
    { top: '6%', right: '9%', size: 160, rotate: -7, delay: 0.45, shape: 'rounded-[36%]' },
    { bottom: '8%', left: '18%', size: 210, rotate: 8, delay: 0.7, shape: 'rounded-[24%]' },
  ],
  [
    { top: '9%', left: '22%', size: 145, rotate: -11, delay: 0.1, shape: 'rounded-[44%]' },
    { top: '24%', right: '5%', size: 170, rotate: 9, delay: 0.4, shape: 'rounded-[22%]' },
    { bottom: '6%', right: '18%', size: 190, rotate: -5, delay: 0.75, shape: 'rounded-full' },
  ],
] as const;

const DoodleBackground = ({ variant }: { variant: number }) => {
  const doodles = doodleSets[variant % doodleSets.length];

  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'radial-gradient(#0E3C2D22 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      {doodles.map((d, idx) => (
        <motion.div
          key={idx}
          className={`absolute border-2 border-[#0E3C2D]/20 ${d.shape}`}
          style={{ ...d, width: d.size, height: d.size }}
          animate={{ y: [0, -11, 0], rotate: [d.rotate, d.rotate + 4, d.rotate] }}
          transition={{ duration: 7 + idx, repeat: Infinity, delay: d.delay, ease: 'easeInOut' }}
        />
      ))}
      <motion.div
        className="absolute top-12 left-[44%] w-56 h-56 rounded-full blur-3xl bg-[#5BE2B833]"
        animate={{ x: [0, 28, -16, 0], y: [0, 8, -8, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
};

const ReactBits = () => (
  <div className="absolute top-8 right-10 z-20 flex gap-3">
    {['React', 'Framer', 'Motion', 'Bits'].map((bit, i) => (
      <motion.div
        key={bit}
        className="px-4 py-2 rounded-full text-xs font-extrabold tracking-wider uppercase bg-[#0E3C2D] text-[#F6F2DE]"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: i * 0.08 }}
      >
        {bit}
      </motion.div>
    ))}
  </div>
);

const PhoneMockup = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 1200);
    const timer2 = setTimeout(() => setStep(2), 3000);
    const timer3 = setTimeout(() => setStep(3), 5200);
    const timer4 = setTimeout(() => setStep(4), 7300);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  return (
    <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }} className="relative w-full max-w-[320px] mx-auto">
      <div className="relative bg-white rounded-[3rem] border-[12px] border-slate-900 shadow-2xl overflow-hidden aspect-[9/19] [transform:perspective(2000px)_rotateY(-10deg)_rotateX(5deg)] hover:[transform:perspective(2000px)_rotateY(0deg)_rotateX(0deg)] transition-transform duration-700 ease-out">
        <div className="absolute top-0 inset-x-0 h-7 bg-slate-900 z-30 rounded-b-3xl w-[50%] mx-auto" />

        <div className="bg-[#008069] p-4 pt-10 text-white flex items-center gap-3 shadow-md relative z-20">
          <svg className="w-6 h-6 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          <div className="flex-1 flex items-center gap-2.5">
            <div className="size-10 rounded-full bg-white flex items-center justify-center shadow-sm">
              <Bot className="text-[#008069]" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-base leading-tight">TextCFO AI</h3>
              <span className="text-[11px] text-green-100 font-medium">{step < 4 ? 'typing...' : 'Online'}</span>
            </div>
          </div>
          <div className="flex gap-4 pr-1">
            <Video size={20} />
            <Phone size={20} />
            <MoreVertical size={20} />
          </div>
        </div>

        <div className="bg-[#E5DDD5] h-full overflow-y-auto p-4 pt-5 flex flex-col gap-3 pb-30 relative scroll-smooth">
          <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(#0e3c2d 1px, transparent 1px)', backgroundSize: '22px 22px' }} />

          <AnimatePresence>
            {step >= 1 && (
              <motion.div key="step-1" initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="self-end max-w-[85%] relative z-10 mt-2">
                <div className="bg-[#dcf8c6] text-slate-800 p-3 rounded-2xl shadow-sm text-[15px] leading-snug relative rounded-tr-sm">
                  <p>aaja mero sales kati bhayo?</p>
                  <div className="flex justify-end items-center gap-1 mt-1">
                    <span className="text-[10px] text-slate-500">10:42 AM</span>
                  </div>
                </div>
              </motion.div>
            )}

            {step >= 2 && (
              <motion.div key="step-2" initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="self-start max-w-[90%] relative z-10">
                <div className="bg-white text-slate-800 p-3.5 rounded-2xl shadow-sm text-[15px] leading-snug relative rounded-tl-sm">
                  <p className="font-bold text-[#008069] text-xs mb-1">TextCFO</p>
                  <p className="mb-2">tapai ko aaja sales 70,000 npr bhayeko cha.</p>
                  <div className="aspect-video w-[190px] rounded-xl bg-black/70 border border-[#2f8d76] relative overflow-hidden mb-2">
                    <motion.div
                      className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent)]"
                      animate={{ x: ['-120%', '120%'] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-white text-[10px] tracking-widest uppercase">Daily Sales Video</div>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-1.5 text-right">10:42 AM</span>
                </div>
              </motion.div>
            )}

            {step >= 3 && (
              <motion.div key="step-3" initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="self-end max-w-[85%] relative z-10">
                <div className="bg-[#dcf8c6] text-slate-800 p-3 rounded-2xl shadow-sm text-[15px] leading-snug relative rounded-tr-sm">
                  <p>ahh cha dekhau</p>
                  <div className="flex justify-end items-center gap-1 mt-1">
                    <span className="text-[10px] text-slate-500">10:43 AM</span>
                  </div>
                </div>
              </motion.div>
            )}

            {step >= 4 && (
              <motion.div key="step-4" initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="self-start max-w-[90%] relative z-10">
                <div className="bg-white text-slate-800 p-3.5 rounded-2xl shadow-sm text-[15px] leading-snug relative rounded-tl-sm">
                  <p className="font-bold text-[#008069] text-xs mb-1">TextCFO</p>
                  <p className="mb-2">Huss! Aaja ko kharcha (Expenses) yesto cha:</p>
                  <div className="text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div className="flex justify-between mb-2 pb-2 border-b border-slate-200 border-dashed">
                      <span className="text-slate-600">Chiya/Khaja</span>
                      <span className="font-mono font-bold text-red-500">Rs 450</span>
                    </div>
                    <div className="flex justify-between mb-2 pb-2 border-b border-slate-200 border-dashed">
                      <span className="text-slate-600">Transport</span>
                      <span className="font-mono font-bold text-red-500">Rs 1,200</span>
                    </div>
                    <div className="flex justify-between pt-1">
                      <span className="font-bold text-slate-800">Total Kharcha</span>
                      <span className="font-mono font-extrabold text-red-600">Rs 1,650</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-2 text-right">10:43 AM</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="absolute bottom-0 inset-x-0 bg-[#f0f2f5] p-2 flex items-center gap-2 z-20 pb-5 pt-3 px-3">
          <Smile className="text-slate-500" size={24} />
          <Plus className="text-slate-500" size={24} />
          <div className="flex-1 bg-white rounded-full h-10 px-4 flex items-center text-slate-400 text-sm shadow-sm">
            {step < 3 ? 'Type a message...' : 'Message sent'}
          </div>
          <div className="size-10 rounded-full bg-[#008069] flex items-center justify-center text-white shadow-md">
            {step < 3 ? <Mic size={20} /> : <Send size={18} className="ml-0.5" />}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Slide1 = ({ active }: SlideProps) => (
  <SlideContainer>
    <ReactBits />
    <div className="grid grid-cols-2 gap-10 h-full items-center">
      <div className="h-full flex flex-col justify-center">
        <div className="inline-block px-5 py-2 rounded-full bg-[#0E3C2D] text-[#F6F2DE] text-sm font-extrabold tracking-[0.2em] uppercase mb-8 w-fit">
          TECH PROJECT MENTORSHIP
        </div>
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={active ? { y: 0, opacity: 1 } : {}}
          className="text-[138px] leading-none font-black tracking-[-0.03em]"
        >
          TextCFO.
        </motion.h1>
        <h2 className="text-5xl font-black mb-5">GATE Presentation - Mentorship Series</h2>
        <p className="text-2xl max-w-[760px] mb-10">
          Empowering data-driven decisions through Business Intelligence directly on WhatsApp.
        </p>
        <div className="grid grid-cols-2 gap-6 max-w-[640px]">
          <div className="rounded-2xl bg-white/60 border border-[#0E3C2D]/15 p-5">
            <p className="text-xs tracking-[0.2em] uppercase font-bold opacity-60">Presented By</p>
            <p className="text-2xl font-extrabold mt-2">Team Tally</p>
          </div>
          <div className="rounded-2xl bg-white/60 border border-[#0E3C2D]/15 p-5">
            <p className="text-xs tracking-[0.2em] uppercase font-bold opacity-60">Status</p>
            <p className="text-2xl font-extrabold mt-2">Live MVP</p>
          </div>
        </div>
      </div>
      <div className="flex justify-end pr-6">
        <PhoneMockup />
      </div>
    </div>
  </SlideContainer>
);

const Slide2 = () => (
  <SlideContainer>
    <SlideHeader
      tag="DISCOVERY PHASE"
      title="Problem Identification"
      subtitle="The critical gap between vast financial data and timely decision-making."
    />
    <div className="grid grid-cols-3 gap-4 mb-6">
      {[
        ['SME Dependency', 'Millions rely on accounting tools daily'],
        ['Data Locked', 'Critical numbers stay inside desktop systems'],
        ['Decision Delay', 'Slow reporting impacts timely actions'],
      ].map(([title, text]) => (
        <div key={title} className="rounded-2xl bg-white/70 border border-[#0E3C2D]/15 px-5 py-4">
          <p className="text-sm uppercase tracking-[0.16em] font-black opacity-65 mb-1">{title}</p>
          <p className="text-[21px] font-semibold leading-snug">{text}</p>
        </div>
      ))}
    </div>
    <div className="grid grid-cols-2 gap-10 h-[66%] mt-3">
      <div className="rounded-3xl bg-white/70 border border-[#0E3C2D]/15 p-8">
        <h3 className="text-3xl font-black mb-5 flex items-center gap-3"><Users className="w-8 h-8" />Background</h3>
        <ul className="space-y-5 text-[28px] leading-snug">
          <li>Millions of SMEs rely on accounting software like Tally Prime, Tigg, and QuickBooks.</li>
          <li>Crucial data (sales, cash flow, payables) remains locked inside desktop-bound systems.</li>
          <li>Owners depend entirely on accountants to navigate complex software for simple, everyday answers.</li>
        </ul>
      </div>
      <div className="rounded-3xl bg-[#0E3C2D] text-[#F6F2DE] p-8 shadow-xl">
        <h3 className="text-3xl font-black mb-5 flex items-center gap-3"><BarChart3 className="w-8 h-8" />The Problem</h3>
        <ul className="space-y-6 text-[26px] leading-snug">
          <li><b>No Instant Access:</b> Decision-makers lack real-time visibility into their own operational numbers.</li>
          <li><b>Delayed Decisions:</b> Waiting for reports delays pivoting and often hides urgent cash flow issues.</li>
          <li><b>Inaccessible Language:</b> No ability to ask a natural language question and receive an instant, accurate figure.</li>
        </ul>
      </div>
    </div>
  </SlideContainer>
);

const Slide3 = () => (
  <SlideContainer>
    <SlideHeader title="Who We Talked To" subtitle="In-depth insights from diverse stakeholders in the Tally ecosystem" />
    <div className="grid grid-cols-3 gap-6 mb-5">
      {[
        ['10', 'SME Owners', 'Active Tally Prime users focusing on daily operations and growth.', Users],
        ['6', 'Accountants', 'Managing multiple client books and handling regulatory compliance.', Briefcase],
        ['8', 'Managers', 'Decision makers lacking direct software access, relying on reports.', Building2],
      ].map(([n, t, d, Icon]) => (
        <div key={t} className="rounded-2xl bg-white/70 border border-[#0E3C2D]/15 p-6">
          <div className="flex flex-col items-center mb-2">
            <p className="text-8xl font-black leading-none text-center">{n}</p>
            <Icon className="w-8 h-8 opacity-70 mt-3" />
          </div>
          <p className="text-3xl font-black my-2 text-center">{t}</p>
          <p className="text-xl">{d}</p>
        </div>
      ))}
    </div>
    <div className="grid grid-cols-3 gap-5 text-[23px] leading-snug mt-7">
      <div className="rounded-xl p-5 bg-[#0E3C2D]/10"><b>The WhatsApp Habit:</b> Owners check WhatsApp 40+ times daily for business, yet rarely open accounting software.</div>
      <div className="rounded-xl p-5 bg-[#0E3C2D]/10"><b>Conversational Need:</b> "I just want to ask a question and get a number. I don't want to learn software."</div>
      <div className="rounded-xl p-5 bg-[#0E3C2D]/10"><b>Repetitive Queries:</b> Accountants report 70% of questions (profit, top expenses) are repetitive lookups requiring no human judgment.</div>
    </div>
    <div className="grid grid-cols-4 gap-4 mt-4">
      {['40+ WhatsApp checks/day', 'Top asks: Profit, Cash, Expenses', '70% repetitive queries', 'High need for conversational BI'].map((item) => (
        <div key={item} className="rounded-xl bg-white/70 border border-[#0E3C2D]/15 px-4 py-3 text-lg font-bold text-center">{item}</div>
      ))}
    </div>
  </SlideContainer>
);

const Slide4 = () => (
  <SlideContainer>
    <SlideHeader title="Competitor Analysis" subtitle="Benchmarking TextCFO against traditional BI and general-purpose AI platforms." />
    <div className="rounded-2xl overflow-hidden border border-[#0E3C2D]/20 bg-white/80">
      <table className="w-full text-left text-[24px]">
        <thead className="bg-[#0E3C2D] text-[#F6F2DE]">
          <tr>
            {['FEATURE', 'Traditional BI (Tableau)', 'General AI (ChatGPT)', 'TextCFO'].map((h) => (
              <th key={h} className="p-5 font-black tracking-wide">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['Interface', 'Complex Dashboards', 'Browser / App', 'WhatsApp'],
            ['Data Source', 'Manual ETL', 'Manual CSV Upload', 'Auto-sync (Tally/Cloud)'],
            ['Setup', 'High', 'Medium', 'Zero'],
            ['Target', 'Data Analysts', 'General Public', 'SME Owners'],
            ['Accessibility', 'Desktop', 'Desktop / Mobile', 'Already in pocket'],
          ].map((r) => (
            <tr key={r[0]} className="odd:bg-white even:bg-[#0E3C2D]/5 border-b border-[#0E3C2D]/10">
              <td className="p-5 font-black">{r[0]}</td>
              <td className="p-5">{r[1]}</td>
              <td className="p-5">{r[2]}</td>
              <td className="p-5 font-black text-[#1A8768]">{r[3]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="grid grid-cols-3 gap-4 mt-5">
      {['No setup friction', 'WhatsApp-native experience', 'SME-first use case'].map((x) => (
        <div key={x} className="rounded-xl bg-white/75 border border-[#0E3C2D]/15 px-4 py-3 text-xl font-black text-center">{x}</div>
      ))}
    </div>
    <div className="mt-4 rounded-2xl bg-[#0E3C2D] text-[#F6F2DE] p-5 text-[28px] leading-snug flex items-start gap-3">
      <Sparkles className="w-7 h-7 mt-1 shrink-0" />
      <b>Key Finding:</b> No existing tool combines live accounting data, WhatsApp delivery, and natural language Q&A specifically built for SMEs.
    </div>
  </SlideContainer>
);

const Slide5 = () => (
  <SlideContainer>
    <SlideHeader title="Strategic Advantages" subtitle="Navigating the shift from traditional accounting to AI-driven insights with native accessibility." />
    <div className="grid grid-cols-2 gap-8 h-[66%]">
      <div className="rounded-2xl border border-[#0E3C2D]/15 bg-white/70 p-7">
        <p className="text-xs tracking-[0.2em] uppercase font-black opacity-60 mb-3 flex items-center gap-2"><Workflow className="w-4 h-4" />Desk Research</p>
        <div className="space-y-6 text-[25px] leading-snug">
          <p><b>Informal Decision-Making:</b> SMEs rely on calls and delayed accountant summaries rather than real-time data, creating a lag in critical business responses.</p>
          <p><b>On-Premise Dominance:</b> Despite SaaS growth, core accounting remains heavily siloed in legacy on-premise systems, preventing seamless data interoperability.</p>
        </div>
      </div>
      <div className="rounded-2xl border border-[#0E3C2D]/15 bg-white/70 p-7">
        <p className="text-xs tracking-[0.2em] uppercase font-black opacity-60 mb-3 flex items-center gap-2"><Sparkles className="w-4 h-4" />Strategic Pillars</p>
        <div className="grid grid-cols-1 gap-4 text-[24px] leading-snug">
          <div className="rounded-xl bg-[#0E3C2D]/10 p-4 flex items-start gap-3"><MessageSquare className="w-6 h-6 mt-1 shrink-0" /><span><b>Chat with Data:</b> A revolutionary shift in how SMEs interact with financial insights through natural language.</span></div>
          <div className="rounded-xl bg-[#0E3C2D]/10 p-4 flex items-start gap-3"><Cpu className="w-6 h-6 mt-1 shrink-0" /><span><b>Global Trend:</b> Data teams are being augmented by AI worldwide, enabling instant, error-free analysis at scale.</span></div>
          <div className="rounded-xl bg-[#0E3C2D]/10 p-4 flex items-start gap-3"><Phone className="w-6 h-6 mt-1 shrink-0" /><span><b>Native Presence:</b> We are present in our customer's most native and frequently used app: WhatsApp.</span></div>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-4 mt-4">
      <div className="rounded-xl bg-[#0E3C2D] text-[#F6F2DE] px-5 py-4 text-center">
        <p className="text-xs uppercase tracking-[0.2em] opacity-70">Adoption Path</p>
        <p className="text-3xl font-black mt-1">Chat First</p>
      </div>
      <div className="rounded-xl bg-white/75 border border-[#0E3C2D]/15 px-5 py-4 text-center">
        <p className="text-xs uppercase tracking-[0.2em] opacity-70">Trust Layer</p>
        <p className="text-3xl font-black mt-1">Local + Secure</p>
      </div>
      <div className="rounded-xl bg-white/75 border border-[#0E3C2D]/15 px-5 py-4 text-center">
        <p className="text-xs uppercase tracking-[0.2em] opacity-70">Business Impact</p>
        <p className="text-3xl font-black mt-1">Faster Decisions</p>
      </div>
    </div>
  </SlideContainer>
);

const Slide6 = () => (
  <SlideContainer>
    <SlideHeader title="Tech Stack" subtitle="A high-performance, privacy-first data infrastructure" />
    <div className="grid grid-cols-12 gap-6 h-[74%]">
      <div className="col-span-7 grid grid-cols-2 gap-5">
        {[
          ['Interface & AI Engine', 'WhatsApp Business API (Primary user interface for queries & alerts); Vanna AI + LLM (Open-source Text-to-SQL framework & plain-text narration)', MessageSquare],
          ['Database', 'DuckDB (Ultra-fast, lightweight local analytics engine); ChromaDB (Vector store for context-aware embeddings)', Database],
          ['Connectors', 'Tally Prime (Built-in XML server integration); QuickBooks & Tigg (Secure REST API connectivity)', Link2],
          ['Security', 'Local-first architecture that keeps data private and local', Shield],
        ].map(([title, text, Icon]) => (
          <div key={title} className="rounded-2xl bg-white/70 border border-[#0E3C2D]/15 p-6">
            <h3 className="text-3xl font-black mb-3 flex items-center gap-3"><Icon className="w-7 h-7" />{title}</h3>
            <p className="text-2xl leading-snug">{text}</p>
          </div>
        ))}
      </div>
      <div className="col-span-5 rounded-2xl bg-[#0E3C2D] text-[#F6F2DE] p-6 relative overflow-hidden">
        <p className="text-xs tracking-[0.2em] uppercase font-black opacity-70 mb-3 flex items-center gap-2"><Workflow className="w-4 h-4" />Architecture Flow</p>
        <div className="absolute left-[27px] top-[62px] bottom-[32px] w-[2px] bg-white/20" />
        <div className="space-y-3">
          {[
            ['1', 'Extract', 'Background agent pulls lightweight summary data only.', Database],
            ['2', 'Normalize', 'Data structured and stored in local DuckDB & ChromaDB.', Link2],
            ['3', 'Translate', 'AI reads schema (never raw data) and writes SQL.', Cpu],
            ['4', 'Execute', 'Local engine runs query and texts back the answer.', Send],
          ].map(([num, title, desc, Icon], idx) => (
            <motion.div
              key={title}
              initial={{ x: 14, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.08 + 0.05 }}
              className="relative rounded-xl border border-white/15 bg-white/8 p-4 pl-12"
            >
              <div className="absolute left-[13px] top-[18px] w-6 h-6 rounded-full bg-[#5BE2B8] text-[#0E3C2D] text-xs font-black flex items-center justify-center">{num}</div>
              <div className="flex items-center gap-2 mb-1">
                <Icon className="w-5 h-5" />
                <h4 className="text-2xl font-black">{title}</h4>
                {idx < 3 && <ArrowRight className="w-4 h-4 opacity-70" />}
              </div>
              <p className="text-[20px] leading-snug text-white/90">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </SlideContainer>
);

const Slide7 = () => (
  <SlideContainer>
    <div className="grid grid-cols-2 gap-8 h-full items-center">
      <div>
        <p className="text-xs tracking-[0.2em] uppercase font-black opacity-70 mb-3">Product Innovation</p>
        <h1 className="text-6xl font-black leading-tight mb-5">A WhatsApp-integrated assistant for Tally Prime insights.</h1>
        <p className="text-2xl mb-7">We've built a powerful bridge between your local accounting data and your daily messaging app, turning complex Tally Prime data into conversational answers.</p>
        <div className="space-y-4 text-2xl">
          <p className="rounded-xl p-4 bg-white/65 border border-[#0E3C2D]/15 flex items-start gap-3"><MessageSquare className="w-6 h-6 mt-1 shrink-0" /><span><b>Plain English Interaction:</b> Ask questions like "What is my net profit?" without needing any SQL or Excel skills.</span></p>
          <p className="rounded-xl p-4 bg-white/65 border border-[#0E3C2D]/15 flex items-start gap-3"><Shield className="w-6 h-6 mt-1 shrink-0" /><span><b>Efficient Local Sync:</b> Daily summary sync (&lt; 50MB) ensuring your database stays private and local.</span></p>
        </div>
      </div>
      <div className="rounded-3xl bg-white/70 border border-[#0E3C2D]/15 p-8 h-[85%] flex flex-col justify-between">
        <div>
          <h3 className="text-3xl font-black mb-4">Sample Queries Supported</h3>
          <div className="space-y-3 text-2xl">
            <p className="rounded-xl p-4 bg-[#0E3C2D]/10">"What is my net profit?"</p>
            <p className="rounded-xl p-4 bg-[#0E3C2D]/10">"Who owes us money?"</p>
            <p className="rounded-xl p-4 bg-[#0E3C2D]/10">"Show me my top expenses."</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-[#F6F2DE]">
          <div className="rounded-xl p-4 bg-[#0E3C2D]">
            <p className="text-xs tracking-widest uppercase opacity-70 flex items-center gap-2"><Database className="w-4 h-4" />Data Footprint</p>
            <p className="text-3xl font-black">&lt; 50 MB / Day</p>
          </div>
          <div className="rounded-xl p-4 bg-[#09271E]">
            <p className="text-xs tracking-widest uppercase opacity-70 flex items-center gap-2"><Shield className="w-4 h-4" />Security</p>
            <p className="text-3xl font-black">Local Tally Sync</p>
          </div>
        </div>
      </div>
    </div>
  </SlideContainer>
);

const Slide8 = () => (
  <SlideContainer>
    <div className="h-full flex flex-col items-center justify-center text-center">
      <h1 className="text-7xl font-black mb-4">Core Keywords</h1>
      <p className="text-2xl max-w-[950px] mb-10">The foundational technologies driving our local-first intelligence platform.</p>
      <div className="grid grid-cols-3 gap-4 w-[1400px]">
        {['WhatsApp BI', 'Chat with your Data', 'Text-to-SQL', 'SME Analytics', 'DuckDB', 'Local-First AI', 'Conversational Finance'].map((k, i) => (
          <motion.div
            key={k}
            className="rounded-2xl p-6 text-3xl font-black bg-white/80 border border-[#0E3C2D]/15"
            whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 1 : -1 }}
          >
            {k}
          </motion.div>
        ))}
      </div>
    </div>
  </SlideContainer>
);

const Slide9 = () => (
  <SlideContainer>
    <div className="h-full flex flex-col">
      <h1 className="text-6xl font-black mb-3">Boards / Mockup</h1>
      <p className="text-2xl mb-6">Project visual assets, design iterations, and high-fidelity prototypes.</p>
      <div className="flex-1 rounded-3xl bg-white/80 border border-[#0E3C2D]/15 p-7 grid grid-cols-2 gap-7">
        <div className="rounded-2xl bg-[#0E3C2D]/10 flex items-center justify-center text-4xl font-black">Visual Assets</div>
        <div className="rounded-2xl bg-white p-7 border border-[#0E3C2D]/15 flex flex-col justify-center">
          <h3 className="text-4xl font-black mb-3">Canva Design Boards</h3>
          <p className="text-lg p-4 rounded-lg bg-[#F6F2DE] border border-[#0E3C2D]/10 break-all mb-4">https://www.canva.com/design/DAHDg3hcMbA/I6J5_VdCqL108rM6ZEhbyw/edit</p>
          <p className="text-lg opacity-70">*Full interactive design suite access</p>
        </div>
      </div>
      <p className="text-xl mt-6">
        This slide serves as a centralized hub for all project boards and mockups. This consolidated view replaces all previous individual board slides for improved workflow and navigation.
      </p>
    </div>
  </SlideContainer>
);

const Slide10 = () => (
  <SlideContainer>
    <SlideHeader title="MoSCoW Prioritization" tag="STRATEGIC ROADMAP" />
    <div className="grid grid-cols-2 gap-5 h-[75%] text-[24px]">
      <div className="rounded-2xl p-6 bg-white/80 border-t-[10px] border-[#0E3C2D]">
        <h3 className="text-4xl font-black mb-4 flex items-center gap-2"><CheckCircle2 className="w-7 h-7" />Must Have</h3>
        <ul className="space-y-3">
          <li>WhatsApp integration</li>
          <li>Tally Prime read-only data extraction</li>
          <li>Natural language to SQL translation</li>
        </ul>
      </div>
      <div className="rounded-2xl p-6 bg-white/80 border-t-[10px] border-[#1A8768]">
        <h3 className="text-4xl font-black mb-4 flex items-center gap-2"><CheckCircle2 className="w-7 h-7" />Should Have</h3>
        <ul className="space-y-3">
          <li>Automated chart generation sent as images</li>
          <li>Anomaly alerts for unusual expenses</li>
        </ul>
      </div>
      <div className="rounded-2xl p-6 bg-white/70 border-t-[10px] border-black/30">
        <h3 className="text-4xl font-black mb-4 flex items-center gap-2"><CheckCircle2 className="w-7 h-7" />Could Have</h3>
        <ul className="space-y-3">
          <li>QuickBooks and Tigg API connectors</li>
          <li>Scheduled weekly push reports</li>
        </ul>
      </div>
      <div className="rounded-2xl p-6 bg-white/55 border-t-[10px] border-black/15">
        <h3 className="text-4xl font-black mb-4 flex items-center gap-2"><CheckCircle2 className="w-7 h-7" />Won't Have</h3>
        <ul className="space-y-3">
          <li>Write-access to accounting software (strictly read-only)</li>
        </ul>
      </div>
    </div>
  </SlideContainer>
);

const Slide11 = () => (
  <SlideContainer>
    <div className="grid grid-cols-12 gap-8 h-full items-center">
      <div className="col-span-5">
        <p className="text-xs tracking-[0.2em] uppercase font-black opacity-70 mb-3 flex items-center gap-2"><HelpCircle className="w-4 h-4" />Support Center</p>
        <h1 className="text-6xl font-black leading-tight mb-5">Frequently Asked Questions</h1>
        <p className="text-2xl mb-5">Key strategic questions regarding data architecture, market positioning, and AI capabilities.</p>
        <div className="rounded-2xl bg-[#0E3C2D] text-[#F6F2DE] p-5 text-xl">
          <b>Security First:</b> Our local-first DuckDB architecture ensures the data engine runs securely on the user's own network.
        </div>
      </div>
      <div className="col-span-7 space-y-3 text-3xl">
        {[
          'Are you making a complete DB replica?',
          "Isn't Text-to-SQL too hard?",
          'Is AI inference too expensive?',
          'Will businesses share data to the cloud?',
          "Why doesn't Tally do this themselves?",
        ].map((q) => (
          <motion.div key={q} whileHover={{ x: 8 }} className="rounded-2xl p-5 bg-white/80 border border-[#0E3C2D]/15 font-black flex justify-between">
            <span>{q}</span>
            <span>&rarr;</span>
          </motion.div>
        ))}
      </div>
    </div>
  </SlideContainer>
);

const Slide12 = () => (
  <SlideContainer>
    <div className="h-full flex flex-col items-center justify-center text-center">
      <h1 className="text-[160px] leading-none font-black tracking-[-0.04em] mb-3">TextCFO</h1>
      <p className="text-2xl max-w-[980px] mb-8">Working prototype available for demo. Experience the future of financial operations today.</p>
      <div className="w-[1480px] h-[600px] rounded-[32px] bg-[#0E3C2D] p-10 mb-8 shadow-xl">
        <div className="h-full flex items-end gap-2">
          {[40, 70, 45, 90, 60, 85, 50, 100, 75, 65, 80, 55, 95, 60, 85].map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 bg-[#5BE2B8] rounded-t-md"
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: i * 0.05 + 0.2, duration: 0.45 }}
            />
          ))}
        </div>
      </div>
      <h2 className="text-5xl font-black mb-6">Ready to transform your financial operations?</h2>
      <div className="flex gap-12 text-2xl font-bold">
        <span>contact@textcfo.ai</span>
        <span>www.textcfo.ai</span>
      </div>
    </div>
  </SlideContainer>
);

const slides = [
  Slide1,
  Slide2,
  Slide3,
  Slide4,
  Slide5,
  Slide6,
  Slide7,
  Slide8,
  Slide9,
  Slide10,
  Slide11,
  Slide12,
];

const BASE_W = 1920;
const BASE_H = 1080;

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const sx = window.innerWidth / BASE_W;
      const sy = window.innerHeight / BASE_H;
      // Keep the whole 16:9 frame visible with a little breathing room.
      setScale(Math.min(sx, sy) * 0.94);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space' || e.key === 'Enter') {
        nextSlide();
      }
      if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextSlide, prevSlide]);

  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.clientX > window.innerWidth / 2) {
      nextSlide();
    } else {
      prevSlide();
    }
  };

  const CurrentSlide = slides[currentSlide];

  return (
    <div className="w-screen h-screen overflow-hidden select-none relative p-6 bg-[radial-gradient(circle_at_10%_10%,#ffffff66,transparent_45%),linear-gradient(140deg,#e5eadf_0%,#dce9df_48%,#d7e9e1_100%)]" onClick={onClick}>
      <div
        className="absolute top-1/2 left-1/2 rounded-[28px] overflow-hidden shadow-[0_28px_80px_rgba(15,61,46,0.22)]"
        style={{ width: BASE_W, height: BASE_H, transform: `translate(-50%, -50%) scale(${scale})`, transformOrigin: 'center center' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.38, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <CurrentSlide active />
            <div className="absolute bottom-5 right-7 px-3 py-1 rounded-full bg-black/15 text-[#0E3C2D] text-sm font-black tracking-[0.16em]">
              {String(currentSlide + 1).padStart(2, '0')} / {slides.length}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
