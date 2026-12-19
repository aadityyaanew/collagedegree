"use client";

import React, { useState, useMemo, useCallback, Suspense, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Plus,
  X,
  Check,
  Minus,
  ChevronDown,
  GraduationCap,
  Trophy,
  IndianRupee,
  TrendingUp,
  Star,
  Building2,
  Award,
  RotateCcw,
  ArrowRight,
  Layers,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { formatFees, formatPackage } from "@/lib/formatters";

function isEmptyValue(val, type = "text") {
  if (val === null || val === undefined || val === false || val === "") return true;
  if (type === "check") {
    return !val || val === "false" || val === 0 || val === "0";
  }
  if (typeof val === "string") {
    const trimmed = val.trim();
    if (
      trimmed === "" ||
      trimmed === "—" ||
      trimmed === "-" ||
      trimmed === "--" ||
      trimmed === "N/A" ||
      trimmed === "NA" ||
      trimmed === "n/a" ||
      trimmed === "null" ||
      trimmed === "undefined" ||
      trimmed === "None" ||
      trimmed === "#" ||
      trimmed === "#N/A" ||
      trimmed === "#undefined" ||
      trimmed === "undefined%" ||
      trimmed === "undefined/5" ||
      trimmed === "0%" ||
      trimmed === "0/5"
    ) {
      return true;
    }
  }
  return false;
}

const FEE_LABEL_MAP = {
  btech: "B.Tech Fees",
  mtech: "M.Tech Fees",
  mba: "MBA Fees",
  bba: "BBA Fees",
  bca: "BCA Fees",
  mca: "MCA Fees",
  bsc: "B.Sc Fees",
  msc: "M.Sc Fees",
  bcom: "B.Com Fees",
  mcom: "M.Com Fees",
  ba: "BA Fees",
  ma: "MA Fees",
  bed: "B.Ed Fees",
  llb: "LLB Fees",
  llm: "LLM Fees",
  mbbs: "MBBS Fees",
  bdes: "B.Des Fees",
  bpharm: "B.Pharm Fees",
  mpharm: "M.Pharm Fees",
  phd: "Ph.D Fees",
};

function getFeeLabel(key) {
  const lower = String(key).toLowerCase().replace(/[^a-z]/g, "");
  if (FEE_LABEL_MAP[lower]) return FEE_LABEL_MAP[lower];
  return `${key.toUpperCase()} Fees`;
}

function CollegeSelector({ selectedId, onSelect, excludeIds = [], collegeList = [], findCollege, index = 0 }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = (collegeList || []).filter((c) => !excludeIds.includes(c.id));
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (c) =>
          c.name?.toLowerCase().includes(q) ||
          c.shortName?.toLowerCase().includes(q) ||
          c.location?.city?.toLowerCase().includes(q) ||
          c.location?.state?.toLowerCase().includes(q)
      );
    }
    return result.slice(0, 10);
  }, [query, excludeIds, collegeList]);

  const selected = selectedId && findCollege ? findCollege(selectedId) : null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="w-full text-left p-0 border-0 bg-transparent outline-none">
        {selected ? (
          <div className="w-full bg-white border border-slate-200 rounded-xl p-2.5 sm:p-3 hover:border-crimson/40 hover:shadow-xs transition-all group cursor-pointer">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="h-10 w-12 sm:h-12 sm:w-14 rounded-lg overflow-hidden relative shrink-0 bg-slate-100 border border-slate-200/80">
                <Image
                  src={selected.campus || "/campus-placeholder.jpg"}
                  alt={selected.shortName}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="text-xs sm:text-sm font-bold text-navy truncate">
                    {selected.shortName}
                  </p>
                  <span className="text-[9px] px-1 py-0.2 rounded bg-crimson-light text-crimson font-semibold shrink-0">
                    Slot {index + 1}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 truncate">
                  {selected.location?.city || "Online"}, {selected.location?.state || "India"} &middot; #{selected.nirfRanking || "—"} NIRF
                </p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-400 group-hover:text-slate-600 shrink-0" />
            </div>
          </div>
        ) : (
          <div className="w-full h-full min-h-[78px] sm:min-h-[104px] border-2 border-dashed border-slate-200 hover:border-crimson/50 bg-white hover:bg-crimson-50/30 rounded-2xl p-3 sm:p-5 transition-all flex flex-row sm:flex-col items-center justify-center gap-2.5 sm:gap-2 cursor-pointer group shadow-2xs hover:shadow-sm">
            <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-xl bg-crimson-50 group-hover:bg-crimson flex items-center justify-center text-crimson group-hover:text-white transition-colors shrink-0">
              <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="text-left sm:text-center">
              <p className="text-xs sm:text-sm font-bold text-navy group-hover:text-crimson transition-colors">
                {index === 2 ? "Add 3rd University" : `Select University ${index + 1}`}
              </p>
              <p className="hidden sm:block text-[11px] text-slate-400">
                Click to search &amp; choose
              </p>
            </div>
          </div>
        )}
      </DialogTrigger>
      <DialogContent className="w-[94vw] max-w-md p-4 sm:p-6 rounded-2xl">
        <DialogHeader className="pb-2 border-b border-slate-100">
          <DialogTitle className="text-base sm:text-lg font-bold text-navy flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-crimson" />
            <span>Select College for Comparison</span>
          </DialogTitle>
        </DialogHeader>
        <div className="relative my-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, city, or short name..."
            aria-label="Search college to compare"
            className="w-full pl-9 pr-3 py-2 sm:py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/20 transition-all"
            autoFocus
          />
        </div>
        <div className="max-h-[55vh] sm:max-h-72 overflow-y-auto divide-y divide-slate-100 -mx-1 pr-1">
          {filtered.map((college) => (
            <button
              key={college.id}
              onClick={() => {
                onSelect(college.id);
                setOpen(false);
                setQuery("");
              }}
              className={`w-full flex items-center gap-2.5 sm:gap-3 p-2 sm:p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                selectedId === college.id
                  ? "bg-crimson-light/80 text-crimson"
                  : "hover:bg-slate-50 text-slate-800"
              }`}
            >
              <div className="h-10 w-12 relative rounded-lg overflow-hidden shrink-0 bg-slate-100 border border-slate-200">
                <Image
                  src={college.campus || "/campus-placeholder.jpg"}
                  alt={college.shortName}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-bold text-navy truncate">
                  {college.shortName}
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  {college.location?.city || (typeof college.location === "string" ? college.location : "Online")} &middot; {college.type || "Private"} &middot; NIRF #
                  {college.nirfRanking || "N/A"}
                </p>
              </div>
              {selectedId === college.id && (
                <Check className="h-4 w-4 text-crimson shrink-0" />
              )}
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-8">
              <p className="text-xs sm:text-sm text-slate-400">No colleges match your search</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function CompareRow({ label, values, type = "text", highlightBetter = null }) {
  if (!values || !Array.isArray(values) || values.length === 0 || values.every((v) => isEmptyValue(v, type))) {
    return null;
  }

  const getBetterIdx =
    highlightBetter === "higher"
      ? () => {
          const nums = values.map((v) => {
            if (isEmptyValue(v, type)) return -Infinity;
            if (typeof v === "number") return v;
            const parsed = parseFloat(String(v).replace(/[^0-9.]/g, ""));
            return isNaN(parsed) ? -Infinity : parsed;
          });
          const validNums = nums.filter((n) => n !== -Infinity);
          if (validNums.length === 0) return -1;
          const max = Math.max(...validNums);
          return nums.indexOf(max);
        }
      : highlightBetter === "lower"
      ? () => {
          const nums = values.map((v) => {
            if (isEmptyValue(v, type)) return Infinity;
            if (typeof v === "number") return v;
            const parsed = parseFloat(String(v).replace(/[^0-9.]/g, ""));
            return isNaN(parsed) || parsed <= 0 ? Infinity : parsed;
          });
          const validNums = nums.filter((n) => n !== Infinity);
          if (validNums.length === 0) return -1;
          const min = Math.min(...validNums);
          return nums.indexOf(min);
        }
      : null;

  const betterIdx = getBetterIdx ? getBetterIdx() : -1;
  const nonCount = values.filter((v) => !isEmptyValue(v, type)).length;

  return (
    <tr className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors">
      <td className="px-2.5 sm:px-5 py-2 sm:py-3 text-[11px] sm:text-sm text-slate-700 font-semibold bg-white sticky left-0 z-10 border-r border-slate-200/90 shadow-[2px_0_6px_-2px_rgba(0,0,0,0.06)] whitespace-normal w-28 sm:w-48 max-w-[110px] sm:max-w-none leading-tight break-words">
        {label}
      </td>
      {values.map((val, i) => {
        const empty = isEmptyValue(val, type);
        const isBetter = !empty && betterIdx === i && nonCount > 1;
        return (
          <td
            key={i}
            className={`px-2.5 sm:px-5 py-2 sm:py-3 text-[11px] sm:text-sm text-center min-w-[125px] sm:min-w-[180px] max-w-[160px] sm:max-w-none break-words leading-tight ${
              i >= 2 ? "hidden sm:table-cell" : ""
            } ${
              isBetter
                ? "text-emerald-700 font-bold bg-emerald-50/50"
                : "text-navy font-medium"
            }`}
          >
            {type === "check" ? (
              val && !empty ? (
                <div className="inline-flex items-center justify-center h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-emerald-100 text-emerald-600 mx-auto">
                  <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </div>
              ) : (
                <Minus className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-300 mx-auto" />
              )
            ) : empty ? (
              <span className="text-slate-300 font-normal">—</span>
            ) : (
              <span className={isBetter ? "inline-block px-1.5 py-0.5 rounded bg-emerald-100/70 text-emerald-800 font-bold" : ""}>
                {val}
              </span>
            )}
          </td>
        );
      })}
    </tr>
  );
}

function CompareSection({ title, id, colSpan, children }) {
  const childrenArray = React.Children.toArray(children);
  const hasVisibleRows = childrenArray.some((child) => {
    if (!child || !child.props) return false;
    const { values, type } = child.props;
    if (!values || !Array.isArray(values)) return true;
    return !values.every((v) => isEmptyValue(v, type));
  });

  if (!hasVisibleRows) return null;

  return (
    <>
      <tr id={id} className="scroll-mt-32 sm:scroll-mt-36">
        <td
          colSpan={colSpan}
          className="px-2.5 sm:px-5 py-2 sm:py-2.5 bg-slate-100/90 text-[10px] sm:text-xs font-bold text-crimson uppercase tracking-wider border-y border-slate-200/80"
        >
          <div className="sticky left-2.5 sm:left-5 inline-flex items-center gap-1.5 font-bold">
            <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-crimson inline-block shrink-0" />
            <span>{title}</span>
          </div>
        </td>
      </tr>
      {children}
    </>
  );
}

function CompareContent() {
  const searchParams = useSearchParams();
  const initialC1 = searchParams.get("c1") || "";
  const initialC2 = searchParams.get("c2") || "";

  const [selectedIds, setSelectedIds] = useState([
    initialC1,
    initialC2,
    "",
  ]);
  const [collegeList, setCollegeList] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const fetchColleges = async () => {
      try {
        const res = await fetch(`/api/colleges?t=${Date.now()}`, {
          cache: "no-store",
          headers: {
            "Pragma": "no-cache",
            "Cache-Control": "no-cache"
          }
        });
        if (res.ok) {
          const data = await res.json();
          if (isMounted && Array.isArray(data) && data.length > 0) {
            setCollegeList(data);
          }
        }
      } catch (err) {
        console.error("Failed to load colleges for comparison:", err);
      }
    };

    fetchColleges();

    const onFocus = () => fetchColleges();
    window.addEventListener("focus", onFocus);
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") fetchColleges();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    let bc;
    try {
      bc = new BroadcastChannel("cc_college_updates");
      bc.onmessage = () => {
        fetchColleges();
      };
    } catch (e) {}

    const onStorage = (e) => {
      if (e.key === "cc_last_college_update") {
        fetchColleges();
      }
    };
    window.addEventListener("storage", onStorage);

    const interval = setInterval(fetchColleges, 8000);

    return () => {
      isMounted = false;
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("storage", onStorage);
      if (bc) bc.close();
      clearInterval(interval);
    };
  }, []);

  const findCollege = useCallback((id) => {
    if (!id) return null;
    return collegeList.find(c => c.id === id || c.id?.toLowerCase() === id?.toLowerCase() || c._id === id);
  }, [collegeList]);

  const setCollegeAt = useCallback((index, id) => {
    setSelectedIds((prev) => {
      const next = [...prev];
      next[index] = id;
      return next;
    });
  }, []);

  const removeCollegeAt = useCallback((index) => {
    setSelectedIds((prev) => {
      const next = [...prev];
      next[index] = "";
      return next;
    });
  }, []);

  const selectedColleges = selectedIds
    .map((id) => findCollege(id))
    .filter(Boolean);

  const excludeIds = selectedIds.filter(Boolean);
  const hasComparison = selectedColleges.length >= 2;

  useEffect(() => {
    if (hasComparison) {
      try {
        const isSub = localStorage.getItem("cc_lead_submitted") === "true";
        if (!isSub) {
          import("@/components/shared/LeadPopupModal").then(({ openLeadModal }) => {
            openLeadModal({ mandatory: true });
          });
        }
      } catch (e) {
        console.warn("Storage check error:", e);
      }
    }
  }, [hasComparison]);

  const allFeeKeys = useMemo(() => {
    const defaultKeys = ["btech", "mtech", "mba", "bba", "bca", "mca", "bsc", "bcom", "llb", "bpharm"];
    const set = new Set(defaultKeys);
    selectedColleges.forEach((c) => {
      if (c.fees && typeof c.fees === "object") {
        Object.keys(c.fees).forEach((k) => {
          if (c.fees[k] !== undefined && c.fees[k] !== null && c.fees[k] !== "") {
            set.add(k);
          }
        });
      }
    });
    return Array.from(set);
  }, [selectedColleges]);

  const allComparedCourses = useMemo(() => {
    const defaultCourses = [
      "B.Tech",
      "M.Tech",
      "MBA",
      "MCA",
      "B.Sc",
      "M.Sc",
      "B.Com",
      "BBA",
      "BCA",
      "B.Arch",
      "B.Pharm",
      "LLB",
      "MBBS",
      "Ph.D",
    ];
    const set = new Set(defaultCourses);
    selectedColleges.forEach((c) => {
      (c.coursesOffered || []).forEach((course) => {
        if (course && typeof course === "string") set.add(course.trim());
      });
    });
    return Array.from(set);
  }, [selectedColleges]);

  const allComparedFacilities = useMemo(() => {
    const defaultFacilities = [
      "Central Library",
      "Sports Complex",
      "Swimming Pool",
      "Hospital",
      "Wi-Fi Campus",
      "Hostels",
      "Research Labs",
      "Innovation Center",
      "Cafeteria",
      "Auditorium",
    ];
    const set = new Set(defaultFacilities);
    selectedColleges.forEach((c) => {
      (c.facilities || []).forEach((f) => {
        if (f && typeof f === "string") set.add(f.trim());
      });
    });
    return Array.from(set);
  }, [selectedColleges]);

  const quickSections = [
    { id: "sec-basic", label: "Basic Info", icon: Building2 },
    { id: "sec-fees", label: "Fees", icon: IndianRupee },
    { id: "sec-placements", label: "Placements", icon: TrendingUp },
    { id: "sec-rankings", label: "Rankings", icon: Trophy },
    { id: "sec-courses", label: "Courses", icon: GraduationCap },
    { id: "sec-eligibility", label: "Eligibility", icon: Award },
    { id: "sec-facilities", label: "Facilities", icon: Star },
  ];

  return (
    <main className="flex-1 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-[#441014] text-white">
        <div className="container-main py-8 sm:py-11 px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-rose-100 text-[11px] font-bold uppercase tracking-wider mb-3">
                <Layers className="h-3.5 w-3.5" />
                Side-by-Side Comparison
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2">
                Compare Universities
              </h1>
              <p className="text-sm sm:text-base text-rose-100/85 max-w-2xl">
                Compare up to 3 universities on total fees, NAAC &amp; NIRF
                rankings, placements, courses, and eligibility in one clear view.
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              {hasComparison && (
                <button
                  onClick={() => setSelectedIds(["", "", ""])}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors cursor-pointer active:scale-95"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset All</span>
                </button>
              )}
              <Link
                href="/colleges"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-rose-50 text-[#441014] text-xs font-bold transition-colors"
              >
                <span>Browse All</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-5 pt-5 border-t border-white/15">
            {[
              { icon: IndianRupee, label: "Total Fees & EMI" },
              { icon: TrendingUp, label: "Avg & Highest Package" },
              { icon: Trophy, label: "NIRF & NAAC Grade" },
              { icon: GraduationCap, label: "Courses Offered" },
            ].map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-rose-50"
              >
                <chip.icon className="h-3.5 w-3.5 text-rose-200" />
                {chip.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="container-main py-6 sm:py-8 px-3 sm:px-4 pb-28 lg:pb-14">
        {/* College Selectors: 2 on mobile, 3 on sm/lg */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 mb-4 sm:mb-6">
          {selectedIds.map((id, i) => (
            <div key={i} className={`relative ${i >= 2 ? "hidden sm:block" : ""}`}>
              <CollegeSelector
                selectedId={id}
                onSelect={(newId) => setCollegeAt(i, newId)}
                excludeIds={excludeIds.filter((eid) => eid !== id)}
                collegeList={collegeList}
                findCollege={findCollege}
                index={i}
              />
              {id && (
                <button
                  onClick={() => removeCollegeAt(i)}
                  className="absolute -top-1.5 -right-1.5 h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-slate-200 hover:bg-red-500 hover:text-white text-slate-600 flex items-center justify-center transition-colors z-10 shadow-xs cursor-pointer"
                  title="Remove college"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        {hasComparison ? (
          <div>
            {/* Quick Section Nav Bar for Mobile & Desktop */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 mb-2.5 px-0.5">
              <span className="text-[11px] font-semibold text-slate-400 shrink-0 hidden sm:inline mr-1">
                Jump to:
              </span>
              {quickSections.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => {
                    const el = document.getElementById(sec.id);
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-crimson hover:border-crimson/30 hover:bg-crimson-50/50 text-[11px] sm:text-xs font-medium shrink-0 transition-colors cursor-pointer active:scale-95 flex items-center gap-1 shadow-2xs"
                >
                  <sec.icon className="h-3 w-3 text-slate-400 shrink-0" />
                  <span>{sec.label}</span>
                </button>
              ))}
            </div>

            {/* Mobile swipe helper text */}
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2 px-1 lg:hidden">
              <span className="inline-flex items-center gap-1 font-medium bg-white border border-slate-200 shadow-2xs px-2.5 py-1 rounded-lg text-slate-600 text-[10px] sm:text-xs">
                <span>👉 Side-by-side comparison (2 colleges)</span>
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  {/* Sticky Header with college names */}
                  <thead>
                    <tr className="bg-white border-b-2 border-slate-200">
                      <th className="px-2.5 sm:px-5 py-2.5 sm:py-4 text-left text-[11px] sm:text-xs font-bold text-slate-600 uppercase w-28 sm:w-48 bg-slate-50 sticky left-0 top-0 z-30 border-r border-slate-200 shadow-[2px_0_6px_-2px_rgba(0,0,0,0.06)]">
                        Parameter
                      </th>
                      {selectedColleges.map((c, idx) => (
                        <th
                          key={c.id}
                          className={`px-2.5 sm:px-5 py-2.5 sm:py-4 text-center min-w-[125px] sm:min-w-[180px] bg-white sticky top-0 z-20 ${
                            idx >= 2 ? "hidden sm:table-cell" : ""
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            <div className="h-11 w-18 sm:h-16 sm:w-24 relative rounded-md sm:rounded-lg overflow-hidden border border-slate-200 shadow-2xs">
                              <Image
                                src={c.campus || "/campus-placeholder.jpg"}
                                alt={c.shortName}
                                fill
                                sizes="96px"
                                className="object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                              <div className="absolute bottom-0.5 sm:bottom-1 left-1 sm:left-1.5 right-1 sm:right-1.5 flex justify-between items-center text-[8px] sm:text-[9px] text-white font-bold">
                                <span>#{c.nirfRanking || "N/A"} NIRF</span>
                              </div>
                            </div>
                            <span className="text-xs sm:text-sm font-bold text-navy leading-tight truncate max-w-[115px] sm:max-w-[160px]">
                              {c.shortName}
                            </span>
                            <span className="text-[10px] sm:text-[11px] text-slate-400 truncate max-w-[115px] sm:max-w-[160px]">
                              {c.location?.city || "Online"} &middot; {c.type || "Private"}
                            </span>
                            <Link
                              href={`/colleges/${c.id}`}
                              className="inline-flex items-center gap-0.5 text-[10px] text-crimson hover:underline font-semibold mt-0.5"
                            >
                              <span>View Profile</span>
                              <ArrowRight className="h-2.5 w-2.5" />
                            </Link>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {/* Basic Info */}
                    <CompareSection id="sec-basic" title="Basic Information" colSpan={selectedColleges.length + 1}>
                      <CompareRow
                        label="Type"
                        values={selectedColleges.map((c) => c.type)}
                      />
                      <CompareRow
                        label="Established"
                        values={selectedColleges.map((c) => c.established)}
                      />
                      <CompareRow
                        label="Location"
                        values={selectedColleges.map((c) =>
                          c.location?.city
                            ? `${c.location.city}, ${c.location.state || "India"}`
                            : (typeof c.location === "string" && c.location ? c.location : "")
                        )}
                      />
                      <CompareRow
                        label="NAAC Grade"
                        values={selectedColleges.map((c) => c.naacGrade)}
                      />
                      <CompareRow
                        label="Total Students"
                        values={selectedColleges.map((c) =>
                          c.totalStudents ? c.totalStudents.toLocaleString() : ""
                        )}
                        highlightBetter="higher"
                      />
                    </CompareSection>

                    {/* Fees */}
                    <CompareSection id="sec-fees" title="Fees" colSpan={selectedColleges.length + 1}>
                      {allFeeKeys.map((key) => (
                        <CompareRow
                          key={key}
                          label={getFeeLabel(key)}
                          values={selectedColleges.map((c) => {
                            const feeVal =
                              c.fees && typeof c.fees === "object"
                                ? c.fees[key] || (c.fees.get ? c.fees.get(key) : undefined)
                                : undefined;
                            return feeVal ? formatFees(feeVal) : "";
                          })}
                          highlightBetter="lower"
                        />
                      ))}
                    </CompareSection>

                    {/* Placements */}
                    <CompareSection id="sec-placements" title="Placements" colSpan={selectedColleges.length + 1}>
                      <CompareRow
                        label="Avg Package"
                        values={selectedColleges.map((c) =>
                          c.avgPackage ? formatPackage(c.avgPackage) : ""
                        )}
                        highlightBetter="higher"
                      />
                      <CompareRow
                        label="Highest Package"
                        values={selectedColleges.map((c) =>
                          c.highestPackage ? formatPackage(c.highestPackage) : ""
                        )}
                        highlightBetter="higher"
                      />
                      <CompareRow
                        label="Placement %"
                        values={selectedColleges.map((c) =>
                          c.placementPercentage ? `${c.placementPercentage}%` : ""
                        )}
                        highlightBetter="higher"
                      />
                      <CompareRow
                        label="Top Recruiters"
                        values={selectedColleges.map((c) =>
                          Array.isArray(c.topRecruiters) && c.topRecruiters.length > 0
                            ? c.topRecruiters.slice(0, 4).join(", ")
                            : ""
                        )}
                      />
                    </CompareSection>

                    {/* Rankings */}
                    <CompareSection id="sec-rankings" title="Rankings" colSpan={selectedColleges.length + 1}>
                      <CompareRow
                        label="NIRF Ranking"
                        values={selectedColleges.map((c) =>
                          c.nirfRanking ? `#${c.nirfRanking}` : ""
                        )}
                        highlightBetter="lower"
                      />
                      <CompareRow
                        label="Reviews"
                        values={selectedColleges.map((c) =>
                          c.reviewCount ? c.reviewCount.toLocaleString() : ""
                        )}
                        highlightBetter="higher"
                      />
                    </CompareSection>

                    {/* Courses */}
                    <CompareSection id="sec-courses" title="Courses Offered" colSpan={selectedColleges.length + 1}>
                      {allComparedCourses.map((course) => (
                        <CompareRow
                          key={course}
                          label={course}
                          values={selectedColleges.map((c) =>
                            (c.coursesOffered || []).some(
                              (co) =>
                                co &&
                                typeof co === "string" &&
                                co.toLowerCase().trim() === course.toLowerCase().trim()
                            )
                          )}
                          type="check"
                        />
                      ))}
                    </CompareSection>

                    {/* Eligibility */}
                    <CompareSection id="sec-eligibility" title="Eligibility & Cut-offs" colSpan={selectedColleges.length + 1}>
                      <CompareRow
                        label="Entrance Exams"
                        values={selectedColleges.map((c) =>
                          Array.isArray(c.entranceExams) && c.entranceExams.length > 0
                            ? c.entranceExams.join(", ")
                            : (c.cutoff && typeof c.cutoff === "object"
                                ? Object.entries(c.cutoff).map(([k, v]) => `${k}: ${v}`).join(", ")
                                : "")
                        )}
                      />
                    </CompareSection>

                    {/* Campus Facilities */}
                    <CompareSection id="sec-facilities" title="Campus Facilities" colSpan={selectedColleges.length + 1}>
                      {allComparedFacilities.map((facility) => (
                        <CompareRow
                          key={facility}
                          label={facility}
                          values={selectedColleges.map((c) =>
                            (c.facilities || []).some(
                              (f) =>
                                f &&
                                typeof f === "string" &&
                                f.toLowerCase().trim() === facility.toLowerCase().trim()
                            )
                          )}
                          type="check"
                        />
                      ))}
                    </CompareSection>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          /* Empty / Prompt State with Quick Popular Comparisons */
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center shadow-xs">
              <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-crimson-50 border border-crimson/15 flex items-center justify-center mx-auto mb-4 text-crimson">
                <Layers className="h-7 w-7 sm:h-8 sm:w-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-navy mb-2">
                Select at least 2 universities to compare
              </h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mb-8">
                Click any slot above to pick your favorite universities and see
                their fees, NAAC grade, placements, and courses side by side.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left">
                {[
                  { n: "01", title: "Pick Universities", desc: "Select 2 or 3 colleges from the slots above." },
                  { n: "02", title: "Compare Details", desc: "Check fees, NAAC, placements & facilities." },
                  { n: "03", title: "Decide Confidently", desc: "Book free counselling for your shortlist." },
                ].map((step) => (
                  <div
                    key={step.n}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                  >
                    <span className="text-xs font-extrabold text-crimson">
                      STEP {step.n}
                    </span>
                    <p className="text-sm font-bold text-navy mt-1">
                      {step.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {collegeList.length >= 2 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-crimson">
                      Suggested Pairs
                    </p>
                    <h4 className="text-lg font-extrabold text-navy">
                      Popular Comparisons
                    </h4>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {[
                    [0, 1],
                    [0, 2],
                    [1, 2],
                    [0, 3],
                    [1, 3],
                    [2, 3],
                  ]
                    .filter(([a, b]) => collegeList[a] && collegeList[b])
                    .map(([a, b], idx) => {
                      const cA = collegeList[a];
                      const cB = collegeList[b];
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedIds([cA.id, cB.id, ""])}
                          className="group bg-white border border-slate-200 hover:border-crimson/40 hover:shadow-lg rounded-2xl overflow-hidden text-left transition-all duration-200 cursor-pointer flex flex-col"
                        >
                          {/* Dual University Visual Tiles */}
                          <div className="relative grid grid-cols-2 gap-px bg-slate-200">
                            <div className="relative h-24 bg-slate-50 p-3 flex items-center justify-center">
                              {cA.logo ? (
                                <Image
                                  src={cA.logo}
                                  alt={cA.shortName}
                                  width={110}
                                  height={48}
                                  className="max-h-12 w-auto max-w-full object-contain"
                                />
                              ) : (
                                <span className="text-xs font-bold text-navy text-center line-clamp-2">
                                  {cA.shortName}
                                </span>
                              )}
                            </div>
                            <div className="relative h-24 bg-slate-50 p-3 flex items-center justify-center">
                              {cB.logo ? (
                                <Image
                                  src={cB.logo}
                                  alt={cB.shortName}
                                  width={110}
                                  height={48}
                                  className="max-h-12 w-auto max-w-full object-contain"
                                />
                              ) : (
                                <span className="text-xs font-bold text-navy text-center line-clamp-2">
                                  {cB.shortName}
                                </span>
                              )}
                            </div>

                            {/* Center VS Pill */}
                            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-crimson text-white text-[10px] font-extrabold flex items-center justify-center shadow-md ring-2 ring-white">
                              VS
                            </span>
                          </div>

                          {/* Card Body */}
                          <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                            <div className="grid grid-cols-2 gap-2 text-center">
                              <div>
                                <p className="text-xs font-bold text-navy line-clamp-1">
                                  {cA.shortName}
                                </p>
                                <p className="text-[10px] text-slate-500">
                                  NAAC {cA.naacGrade || "A"}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs font-bold text-navy line-clamp-1">
                                  {cB.shortName}
                                </p>
                                <p className="text-[10px] text-slate-500">
                                  NAAC {cB.naacGrade || "A"}
                                </p>
                              </div>
                            </div>

                            <div className="w-full py-2 px-3 rounded-xl bg-crimson-50 group-hover:bg-crimson text-crimson group-hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors">
                              <span>Compare Now</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default function CompareClient() {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={
          <main className="flex-1 bg-slate-50">
            <div className="container-main py-12 text-center">
              <p className="text-sm text-slate-500">Loading comparison...</p>
            </div>
          </main>
        }
      >
        <CompareContent />
      </Suspense>
      <Footer />
    </>
  );
}
