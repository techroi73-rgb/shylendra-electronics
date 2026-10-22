import { createFileRoute } from"@tanstack/react-router";
import { useEffect, useRef, useState } from"react";
import {
 AlertCircle,
 ArrowRight,
 Award,
 Briefcase,
 CheckCircle2,
 ClipboardList,
 FileText,
 GraduationCap,
 MapPin,
 MessageSquare,
 RefreshCw,
 Sparkles,
 TrendingUp,
 Upload,
 UserCheck,
 Users,
 X,
} from"lucide-react";
import { SiteLayout } from"../components/layout/SiteLayout";

export const Route = createFileRoute("/careers")({
 head: () => ({
 meta: [
 { title:"Careers at Shylendra Electronics | Join Our Team" },
 {
 name:"description",
 content:
"Explore career opportunities at Shylendra Electronics and apply for technical roles in electrical and electronic testing solutions.",
 },
 { property:"og:title", content:"Careers at Shylendra Electronics | Join Our Team" },
 {
 property:"og:description",
 content:
"Apply for technical roles in electrical and electronic testing at Shylendra Electronics, Bangalore.",
 },
 ],
 links: [{ rel:"canonical", href:"/careers" }],
 }),
 component: CareersPage,
});

type Job = {
 id: string;
 title: string;
 experience: string;
 positions: string;
 location: string;
 profile: string;
 requirement: string;
};

const JOBS: Job[] = [
 {
 id:"application-support-executive",
 title:"Application Support Executive (Technical)",
 experience:"Minimum 1 to 2 years",
 positions:"04",
 location:"Bangalore",
 profile:
"Support business development through backend assistance while being flexible to work across multiple roles and responsibilities.",
 requirement:
"Diploma or Engineer in EE, ECE, Electronics or Instrumentation. Candidate should be proficient in Microsoft Office and possess good communication skills.",
 },
 {
 id:"application-engineer",
 title:"Application Engineer (Technical)",
 experience:"Minimum 1 to 2 years",
 positions:"04",
 location:"Bangalore",
 profile:
"Support business development with strong knowledge of product applications across industries and sound fundamentals in electrical engineering.",
 requirement:
"Engineer in EE, ECE, Electronics or Instrumentation. Candidate should be willing to travel and possess good communication skills.",
 },
];

function CareersPage() {
 const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
 const formRef = useRef<HTMLDivElement>(null);
 const jobsRef = useRef<HTMLDivElement>(null);

 const scrollToForm = () => {
 formRef.current?.scrollIntoView({ behavior:"smooth", block:"start" });
 };

 const onSelectJob = (id: string) => {
 setSelectedJobId(id);
 scrollToForm();
 };

 const scrollToJobs = () => {
 jobsRef.current?.scrollIntoView({ behavior:"smooth", block:"start" });
 };

 return (
 <SiteLayout>
 {/* Hero banner */}
 <section
 className="relative isolate overflow-hidden bg-[#041B3D] text-white"
 aria-label="Careers hero"
 >
 <div
 aria-hidden
 className="absolute inset-0 opacity-40"
 style={{
 backgroundImage:
"radial-gradient(circle at 85% 50%, rgba(232,32,39,0.35) 0%, transparent 45%), linear-gradient(120deg, #041B3D 0%, #062653 55%, #0a2f66 100%)",
 }}
 />
 <svg
 aria-hidden
 className="pointer-events-none absolute right-0 top-0 h-full w-3/5 opacity-20"
 viewBox="0 0 400 200"
 fill="none"
 >
 <path d="M0 100 H120 L140 80 H220 L240 120 H400" stroke="#fff" strokeWidth="1" />
 <path d="M0 40 H60 L80 60 H180 L200 40 H400" stroke="#fff" strokeWidth="1" />
 <path d="M0 160 H90 L110 140 H260 L280 170 H400" stroke="#fff" strokeWidth="1" />
 <circle cx="140" cy="80" r="3" fill="#E82027" />
 <circle cx="240" cy="120" r="3" fill="#fff" />
 <circle cx="200" cy="40" r="3" fill="#fff" />
 </svg>
 <div className="container-page relative flex min-h-[170px] flex-col justify-center py-10 md:min-h-[220px] md:py-14">
 <nav aria-label="Breadcrumb" className="mb-3 text-xs font-medium">
 <ol className="flex items-center gap-2 uppercase tracking-wider">
 <li className="text-white/70">Home</li>
 <li aria-hidden className="text-white/40">/</li>
 <li className="text-[#E82027]">Careers</li>
 </ol>
 </nav>
 <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl lg:text-[54px]">
 Careers
 </h1>
 <p className="mt-3 max-w-2xl text-sm text-white/80 md:text-base">
 Build your career with a team creating reliable electrical and electronic
 testing solutions.
 </p>
 </div>
 </section>

 {/* Introduction */}
 <section className="bg-white py-14 md:py-20">
 <div className="container-page text-center">
 <span className="inline-flex items-center rounded-full border border-[#DFE6EF] bg-[#F6F8FC] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#E82027]">
 Join Our Team
 </span>
 <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-bold leading-tight text-[#062653] md:text-4xl lg:text-[42px]">
 <span className="text-[#062653]">Build Your Career</span> with{""}
 <span className="text-[#E82027]">Shylendra Electronics</span>
 </h2>
 <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#526074]">
 Join a team of engineering and application professionals working across
 testing, measurement, power, railway, laboratory and industrial solutions.
 </p>

 <div className="mx-auto mt-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
 <TrustItem icon={TrendingUp} label="Technical Growth" />
 <TrustItem icon={Award} label="Industry Exposure" />
 <TrustItem icon={Sparkles} label="Meaningful Projects" />
 </div>
 </div>
 </section>

 {/* Current openings */}
 <section ref={jobsRef} className="scroll-mt-24 bg-[#F6F8FC] py-16 md:py-20">
 <div className="container-page">
 <div className="mx-auto max-w-2xl text-center">
 <h2 className="font-display text-3xl font-bold text-[#062653] md:text-4xl">
 Current <span className="text-[#E82027]">Openings</span>
 </h2>
 <p className="mt-3 text-[15px] text-[#526074]">
 Select a role to review the responsibilities and apply.
 </p>
 </div>

 <div className="mx-auto mt-10 grid w-full grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
 {JOBS.map((job) => (
 <JobCard
 key={job.id}
 job={job}
 selected={selectedJobId === job.id}
 onSelect={() => onSelectJob(job.id)}
 />
 ))}
 </div>
 </div>
 </section>

 {/* Application form */}
 <section ref={formRef} className="scroll-mt-24 bg-white py-16 md:py-20">
 <div className="container-page">
 <div className="mx-auto max-w-2xl text-center">
 <h2 className="font-display text-3xl font-bold text-[#062653] md:text-4xl">
 Submit Your <span className="text-[#E82027]">Application</span>
 </h2>
 <p className="mt-3 text-[15px] text-[#526074]">
 Complete the form and attach your CV. Our team will review your profile
 and contact shortlisted candidates.
 </p>
 </div>

 <div className="mx-auto mt-10 w-full">
 <ApplicationForm
 selectedJobId={selectedJobId}
 onSelectJob={setSelectedJobId}
 />
 </div>
 </div>
 </section>

 {/* Hiring process */}
 <section className="bg-[#F6F8FC] py-16 md:py-20">
 <div className="container-page">
 <div className="mx-auto max-w-2xl text-center">
 <h2 className="font-display text-3xl font-bold text-[#062653] md:text-4xl">
 Our Hiring <span className="text-[#E82027]">Process</span>
 </h2>
 <p className="mt-3 text-[15px] text-[#526074]">
 A simple, transparent path from application to selection.
 </p>
 </div>

 <div className="mx-auto mt-8 sm:mt-12 grid max-w-6xl grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
 <ProcessStep n={1} icon={ClipboardList} title="Submit Application" desc="Fill the form and attach your CV." />
 <ProcessStep n={2} icon={FileText} title="Profile Review" desc="Our HR team reviews your profile." />
 <ProcessStep n={3} icon={MessageSquare} title="Technical Discussion" desc="Interview with the engineering team." />
 <ProcessStep n={4} icon={UserCheck} title="Final Selection" desc="Offer, onboarding and role kick-off." />
 </div>
 </div>
 </section>

 {/* Final CTA */}
 <section className="relative isolate overflow-hidden bg-[#041B3D] py-14 text-white md:py-16">
 <div
 aria-hidden
 className="absolute inset-0 opacity-40"
 style={{
 backgroundImage:
"radial-gradient(circle at 15% 50%, rgba(232,32,39,0.35) 0%, transparent 45%), linear-gradient(120deg, #041B3D 0%, #062653 60%, #0a2f66 100%)",
 }}
 />
 <div className="container-page relative flex flex-col items-center gap-5 text-center">
 <h2 className="max-w-3xl font-display text-3xl font-bold md:text-4xl">
 Ready to Build Your <span className="text-[#E82027]">Future</span> with Us?
 </h2>
 <p className="max-w-2xl text-[15px] text-white/80">
 Explore current opportunities and take the next step in your engineering
 career.
 </p>
 <button
 type="button"
 onClick={scrollToJobs}
 className="group mt-1 inline-flex items-center gap-2 rounded-full bg-[#E82027] px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#c81a20]"
 >
 View Open Positions
 <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
 </button>
 </div>
 </section>
 </SiteLayout>
 );
}

function TrustItem({
 icon: Icon,
 label,
}: {
 icon: React.ComponentType<{ className?: string }>;
 label: string;
}) {
 return (
 <div className="flex items-center justify-center gap-3 rounded-xl border border-[#DFE6EF] bg-white px-4 py-4 shadow-sm">
 <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FDECEE] text-[#E82027]">
 <Icon className="h-5 w-5" />
 </span>
 <span className="text-sm font-semibold text-[#062653]">{label}</span>
 </div>
 );
}

function ProcessStep({
  n,
  icon: Icon,
  title,
  desc,
}: {
  n: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}) {
  return (
    <div className="relative flex flex-col items-center justify-between rounded-xl sm:rounded-2xl border border-[#DFE6EF] bg-white p-3.5 xs:p-4 sm:p-6 text-center shadow-xs sm:shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative mb-2.5 sm:mb-4">
        <span className="inline-flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#062653] text-white shadow-xs">
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
        </span>
        <span className="absolute -right-1.5 -top-1.5 sm:-right-2 sm:-top-2 inline-flex h-5 w-5 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-[#E82027] text-[10px] sm:text-xs font-bold text-white shadow">
          {n}
        </span>
      </div>
      <div>
        <h3 className="font-display text-xs xs:text-sm sm:text-base font-bold text-[#062653] leading-snug">{title}</h3>
        <p className="mt-1 sm:mt-1.5 text-[10.5px] xs:text-[11.5px] sm:text-sm leading-relaxed text-[#526074]">{desc}</p>
      </div>
    </div>
  );
}

function JobCard({
 job,
 selected,
 onSelect,
}: {
 job: Job;
 selected: boolean;
 onSelect: () => void;
}) {
 return (
 <div
 className={`relative flex min-h-[320px] flex-col overflow-hidden rounded-[18px] border bg-white shadow-sm transition ${
 selected
 ?"border-[#E82027] bg-[#FFF5F6] shadow-[0_18px_40px_-18px_rgba(232,32,39,0.35)]"
 :"border-[#DFE6EF] hover:-translate-y-0.5 hover:shadow-md"
 }`}
 >
 {selected && (
 <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-full bg-[#E82027] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow">
 <CheckCircle2 className="h-3.5 w-3.5" /> Selected Role
 </span>
 )}
 <div className="relative border-b border-[#DFE6EF] bg-[#062653] px-6 py-5 text-white">
 <span className="absolute left-0 top-0 h-full w-1.5 bg-[#E82027]" aria-hidden />
 <h3 className="pr-24 font-display text-[20px] font-bold leading-snug md:text-[22px]">
 {job.title}
 </h3>
 </div>

 <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
 <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
 <MetaItem icon={Briefcase} label="Experience" value={job.experience} />
 <MetaItem icon={Users} label="Positions" value={job.positions} />
 <MetaItem icon={MapPin} label="Location" value={job.location} />
 </div>

 <JobRow icon={FileText} label="Job Profile" value={job.profile} />
 <JobRow icon={GraduationCap} label="Requirement" value={job.requirement} />

 <div className="mt-auto pt-3">
 <button
 type="button"
 onClick={onSelect}
 aria-pressed={selected}
 className={`group inline-flex w-full items-center justify-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E82027] sm:w-auto ${
 selected
 ?"bg-[#062653] text-white hover:bg-[#041B3D]"
 :"bg-[#E82027] text-white hover:bg-[#c81a20]"
 }`}
 >
 {selected ?"Applying Below" :"Apply for this Role"}
 <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
 </button>
 </div>
 </div>
 </div>
 );
}

function MetaItem({
 icon: Icon,
 label,
 value,
}: {
 icon: React.ComponentType<{ className?: string }>;
 label: string;
 value: string;
}) {
 return (
 <div className="rounded-lg border border-[#DFE6EF] bg-[#F6F8FC] px-3 py-3">
 <div className="flex items-center gap-2 text-[#E82027]">
 <Icon className="h-4 w-4" />
 <span className="text-[11px] font-bold uppercase tracking-wider text-[#062653]">
 {label}
 </span>
 </div>
 <p className="mt-1 text-sm font-semibold text-[#062653]">{value}</p>
 </div>
 );
}

function JobRow({
 icon: Icon,
 label,
 value,
}: {
 icon: React.ComponentType<{ className?: string }>;
 label: string;
 value: string;
}) {
 return (
 <div className="flex items-start gap-3">
 <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FDECEE] text-[#E82027]">
 <Icon className="h-4 w-4" />
 </span>
 <div className="min-w-0 flex-1">
 <p className="text-[11px] font-bold uppercase tracking-wider text-[#062653]">
 {label}
 </p>
 <p className="mt-1 text-[14px] leading-relaxed text-[#526074]">{value}</p>
 </div>
 </div>
 );
}

type Errors = Partial<
 Record<
"position" |"experience" |"name" |"mobile" |"email" |"address" |"cv" |"captcha",
 string
 >
>;

function makeCaptcha() {
 const a = Math.floor(Math.random() * 9) + 1;
 const b = Math.floor(Math.random() * 9) + 1;
 return { a, b };
}

function ApplicationForm({
 selectedJobId,
 onSelectJob,
}: {
 selectedJobId: string | null;
 onSelectJob: (id: string | null) => void;
}) {
 const [position, setPosition] = useState("");
 const [experience, setExperience] = useState("");
 const [name, setName] = useState("");
 const [mobile, setMobile] = useState("");
 const [email, setEmail] = useState("");
 const [address, setAddress] = useState("");
 const [cvFile, setCvFile] = useState<File | null>(null);
 const [dragOver, setDragOver] = useState(false);
 const [captcha, setCaptcha] = useState(makeCaptcha);
 const [captchaAns, setCaptchaAns] = useState("");
 const [errors, setErrors] = useState<Errors>({});
 const [submitting, setSubmitting] = useState(false);
 const [success, setSuccess] = useState(false);
 const [duplicateError, setDuplicateError] = useState<string | null>(null);
 const [hasAlreadyApplied, setHasAlreadyApplied] = useState(false);
 const fileInputRef = useRef<HTMLInputElement>(null);

 useEffect(() => {
  try {
   const stored = localStorage.getItem("shylendra_career_applied");
   if (stored) {
    setHasAlreadyApplied(true);
   }
  } catch {}
 }, []);

 useEffect(() => {
 if (selectedJobId) {
 const job = JOBS.find((j) => j.id === selectedJobId);
 if (job) setPosition(job.title);
 }
 }, [selectedJobId]);

 const resetCaptcha = () => {
 setCaptcha(makeCaptcha());
 setCaptchaAns("");
 };

 const acceptFile = (file: File | null | undefined) => {
 if (!file) {
 setCvFile(null);
 return;
 }
 if (file.type !=="application/pdf") {
 setErrors((p) => ({ ...p, cv:"Only PDF files are allowed" }));
 setCvFile(null);
 if (fileInputRef.current) fileInputRef.current.value ="";
 return;
 }
 if (file.size > 5 * 1024 * 1024) {
 setErrors((p) => ({ ...p, cv:"File size must be below 5 MB" }));
 setCvFile(null);
 if (fileInputRef.current) fileInputRef.current.value ="";
 return;
 }
 setErrors((p) => ({ ...p, cv: undefined }));
 setCvFile(file);
 };

 const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
 acceptFile(e.target.files?.[0] ?? null);
 };

 const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
 e.preventDefault();
 setDragOver(false);
 acceptFile(e.dataTransfer.files?.[0] ?? null);
 };

 const removeFile = () => {
 setCvFile(null);
 if (fileInputRef.current) fileInputRef.current.value ="";
 };

 const validate = (): Errors => {
 const e: Errors = {};
 if (!position) e.position ="Please select a position";
 if (!experience) e.experience ="Please select your experience";
 if (name.trim().length < 2) e.name ="Please enter your full name";
 if (!/^(\+91)?[6-9]\d{9}$/.test(mobile.trim()))
 e.mobile ="Enter a valid 10-digit mobile number";
 if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
 e.email ="Enter a valid email address";
 if (address.trim().length < 6) e.address ="Please enter your full address";
 if (!cvFile) e.cv ="Please attach your CV";
 if (parseInt(captchaAns, 10) !== captcha.a + captcha.b)
 e.captcha ="Incorrect answer, please try again";
 return e;
 };

 const onSubmit = async (evt: React.FormEvent<HTMLFormElement>) => {
 evt.preventDefault();
 if (submitting) return;
 const eMap = validate();
 setErrors(eMap);
 if (Object.values(eMap).some(Boolean)) {
 resetCaptcha();
 return;
 }
 setSubmitting(true);
 try {
 const fd = new FormData();
 fd.append("jobTitle", position);
 fd.append("name", name.trim());
 fd.append("email", email.trim().toLowerCase());
 fd.append("phone", mobile.trim());
 fd.append("message", `Experience: ${experience}\nAddress: ${address.trim()}`);
 if (cvFile) {
 fd.append("resume", cvFile);
 }

 const res = await fetch("/api/careers/apply", {
  method: "POST",
  body: fd,
 });

 const data = await res.json().catch(() => ({}));

 if (res.status === 409 || data.alreadyApplied) {
  const errorMsg = data.error || "An application has already been submitted with this email address or phone number. Only 1 application is permitted per candidate.";
  setDuplicateError(errorMsg);
  setErrors((p) => ({ ...p, email: errorMsg }));
  resetCaptcha();
  return;
 }

 if (!res.ok) {
  throw new Error(data.error || "Application submission failed");
 }

 try {
  localStorage.setItem("shylendra_career_applied", JSON.stringify({
   email: email.trim().toLowerCase(),
   phone: mobile.trim(),
   jobTitle: position,
   submittedAt: new Date().toISOString()
  }));
  setHasAlreadyApplied(true);
 } catch {}

 setSuccess(true);
 setPosition("");
 setExperience("");
 setName("");
 setMobile("");
 setEmail("");
 setAddress("");
 removeFile();
 resetCaptcha();
 onSelectJob(null);
 } catch {
 setErrors({ captcha: "Submission failed. Please try again." });
 } finally {
 setSubmitting(false);
 }
 };

 return (
 <div className="rounded-[20px] border border-[#DFE6EF] bg-white p-6 shadow-[0_20px_50px_-25px_rgba(6,38,83,0.35)] md:p-10">
 {duplicateError && (
  <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
   <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
   <div>
    <p className="font-bold text-sm">Application Limit Notice</p>
    <p className="mt-1 text-xs text-amber-800 leading-relaxed">{duplicateError}</p>
   </div>
  </div>
 )}
 {success ? (
 <div role="status" aria-live="polite" className="py-6 text-center">
 <div className="mx-auto mb-4 inline-flex rounded-full bg-emerald-50 p-4 text-emerald-600">
 <CheckCircle2 className="h-10 w-10" />
 </div>
 <h3 className="font-display text-2xl font-bold text-[#062653]">
 Application submitted successfully!
 </h3>
 <p className="mx-auto mt-3 max-w-md text-[15px] text-[#526074]">
 Thank you for your interest in Shylendra Electronics. Your application has been recorded.
 Our team will review your profile and contact shortlisted candidates.
 </p>
 <div className="mt-6 flex flex-wrap justify-center gap-3">
  <button
   type="button"
   onClick={() => {
    setSuccess(false);
    setDuplicateError(null);
   }}
   className="inline-flex items-center gap-2 rounded-full bg-[#E82027] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c81a20]"
  >
   Apply for Another Role
  </button>
  <a
   href="/"
   className="inline-flex items-center gap-2 rounded-full bg-[#062653] px-6 py-3 text-sm font-semibold text-white hover:bg-[#041B3D]"
  >
   Return to Home
  </a>
  <a
   href="/products"
   className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
  >
   Explore Products
  </a>
 </div>
 </div>
 ) : (
 <form onSubmit={onSubmit} noValidate className="space-y-5">
  <div className="rounded-lg bg-blue-50/80 border border-blue-200/80 px-4 py-2.5 text-xs text-blue-900 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
   <span><strong>Application Policy:</strong> You may apply once for each open role (no duplicate submissions for the same role).</span>
   <span className="text-[11px] text-blue-700 font-semibold uppercase tracking-wider">1 Per Role Limit</span>
  </div>
 <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
 <div>
 <Label htmlFor="position">Position Applied</Label>
 <select
 id="position"
 value={position}
 onChange={(e) => {
 setPosition(e.target.value);
 const job = JOBS.find((j) => j.title === e.target.value);
 onSelectJob(job?.id ?? null);
 }}
 className={fieldCls(!!errors.position)}
 required
 >
 <option value="">Select Position</option>
 {JOBS.map((j) => (
 <option key={j.id} value={j.title}>
 {j.title}
 </option>
 ))}
 </select>
 <ErrorText msg={errors.position} />
 </div>

 <div>
 <Label htmlFor="experience">Experience</Label>
 <select
 id="experience"
 value={experience}
 onChange={(e) => setExperience(e.target.value)}
 className={fieldCls(!!errors.experience)}
 required
 >
 <option value="">Select Experience</option>
 <option>Fresher</option>
 <option>Less than 1 year</option>
 <option>1 to 2 years</option>
 <option>2 to 3 years</option>
 <option>3 to 5 years</option>
 <option>More than 5 years</option>
 </select>
 <ErrorText msg={errors.experience} />
 </div>

 <div>
 <Label htmlFor="name">Full Name</Label>
 <input
 id="name"
 type="text"
 value={name}
 onChange={(e) => setName(e.target.value)}
 placeholder="Enter your full name"
 maxLength={100}
 className={fieldCls(!!errors.name)}
 required
 />
 <ErrorText msg={errors.name} />
 </div>

 <div>
 <Label htmlFor="mobile">Mobile Number</Label>
 <input
 id="mobile"
 type="tel"
 value={mobile}
 onChange={(e) => setMobile(e.target.value.replace(/[^\d+]/g,""))}
 placeholder="Enter 10-digit mobile number"
 maxLength={13}
 className={fieldCls(!!errors.mobile)}
 required
 />
 <ErrorText msg={errors.mobile} />
 </div>

 <div>
 <Label htmlFor="email">Email Address</Label>
 <input
 id="email"
 type="email"
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 placeholder="your.email@example.com"
 maxLength={255}
 className={fieldCls(!!errors.email)}
 required
 />
 <ErrorText msg={errors.email} />
 </div>

 <div>
 <Label htmlFor="address">Current Location / Address</Label>
 <input
 id="address"
 type="text"
 value={address}
 onChange={(e) => setAddress(e.target.value)}
 placeholder="City, State"
 maxLength={500}
 className={fieldCls(!!errors.address)}
 required
 />
 <ErrorText msg={errors.address} />
 </div>
 </div>

 {/* CV upload */}
 <div>
 <Label htmlFor="cv">Attach CV</Label>
 <div
 onDragOver={(e) => {
 e.preventDefault();
 setDragOver(true);
 }}
 onDragLeave={() => setDragOver(false)}
 onDrop={onDrop}
 className={`flex flex-col items-center justify-center gap-2 rounded-[12px] border-2 border-dashed px-5 py-8 text-center transition ${
 errors.cv
 ?"border-red-400 bg-red-50/50"
 : dragOver
 ?"border-[#E82027] bg-[#FFF5F6]"
 :"border-[#DFE6EF] bg-[#F6F8FC]"
 }`}
 >
 <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#062653] shadow-sm">
 <Upload className="h-5 w-5" />
 </span>
 <p className="text-sm font-semibold text-[#062653]">
 Drag and drop your CV here or{""}
 <label
 htmlFor="cv"
 className="cursor-pointer text-[#E82027] underline underline-offset-2"
 >
 choose a file
 </label>
 </p>
 <p className="text-xs text-[#526074]">PDF only, maximum 5 MB</p>
 <input
 id="cv"
 ref={fileInputRef}
 type="file"
 accept="application/pdf,.pdf"
 onChange={onFileChange}
 className="sr-only"
 />
 {cvFile && (
 <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-full border border-[#DFE6EF] bg-white px-3 py-1.5 text-xs text-[#062653]">
 <FileText className="h-3.5 w-3.5 text-[#E82027]" />
 <span className="max-w-[220px] truncate font-medium">
 {cvFile.name}
 </span>
 <span className="text-[#526074]">
 ({(cvFile.size / 1024).toFixed(0)} KB)
 </span>
 <button
 type="button"
 onClick={removeFile}
 aria-label="Remove file"
 className="ml-1 rounded p-0.5 text-[#526074] hover:bg-[#F6F8FC]"
 >
 <X className="h-3.5 w-3.5" />
 </button>
 </div>
 )}
 </div>
 <ErrorText msg={errors.cv} />
 </div>

 {/* Captcha + Submit */}
 <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-2">
 <div>
 <Label htmlFor="captcha">Security Check</Label>
 <div className="flex items-center gap-2">
 <div className="inline-flex h-[52px] shrink-0 items-center rounded-[10px] border border-[#DFE6EF] bg-[#F6F8FC] px-4 font-mono text-base font-bold text-[#062653]">
 {captcha.a} + {captcha.b} =
 </div>
 <input
 id="captcha"
 type="number"
 inputMode="numeric"
 value={captchaAns}
 onChange={(e) => setCaptchaAns(e.target.value)}
 placeholder="Answer"
 className={fieldCls(!!errors.captcha)}
 required
 />
 <button
 type="button"
 onClick={resetCaptcha}
 aria-label="Refresh captcha"
 className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[10px] border border-[#DFE6EF] text-[#526074] hover:bg-[#F6F8FC]"
 >
 <RefreshCw className="h-4 w-4" />
 </button>
 </div>
 <ErrorText msg={errors.captcha} />
 </div>

 <div className="md:justify-self-end">
 <button
 type="submit"
 disabled={submitting}
 className="group inline-flex h-[52px] w-full min-w-[230px] items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-[#E82027] to-[#062653] px-6 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
 >
 {submitting ?"Submitting…" :"Submit Application"}
 <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
 </button>
 </div>
 </div>
 </form>
 )}
 </div>
 );
}

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor: string }) {
 return (
 <label
 htmlFor={htmlFor}
 className="mb-2 block text-[13px] font-bold uppercase tracking-wide text-[#062653]"
 >
 {children} <span className="text-[#E82027]">*</span>
 </label>
 );
}

function ErrorText({ msg }: { msg?: string }) {
 if (!msg) return null;
 return (
 <p role="alert" className="mt-1.5 text-xs font-medium text-[#E82027]">
 {msg}
 </p>
 );
}

function fieldCls(hasError: boolean) {
 return `h-[52px] w-full rounded-[10px] border bg-white px-4 text-sm text-[#062653] outline-none transition placeholder:text-[#8A98AC] focus:border-[#062653] focus:ring-2 focus:ring-[#062653]/10 ${
 hasError ?"border-red-400" :"border-[#DFE6EF]"
 }`;
}
