"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Tag } from "lucide-react";

interface Project {
    id: number;
    category: "커머스" | "IT/스타트업" | "교육" | "제조";
    title: string;
    description: string;
    before: string;
    after: string;
    metrics: string[];
    tech: string[];
}

const projects: Project[] = [
    {
        id: 1,
        category: "제조",
        title: "A 제조사 재고 관리 자동화",
        description: "수기 장부로 관리하던 재고 현황을 바코드 시스템과 연동하여 실시간 자동화함.",
        before: "매일 2시간 수기 입력",
        after: "바코드 스캔으로 1초 처리",
        metrics: ["재고 오차율 0%", "업무 시간 90% 단축"],
        tech: ["Python", "Google Sheets", "Barcode API"],
    },
    {
        id: 2,
        category: "커머스",
        title: "B 의류 쇼핑몰 CS 통합",
        description: "3개 쇼핑몰(자사몰, 에이블리, 지그재그) 문의를 슬랙 하나로 통합 관리.",
        before: "각 사이트 로그인/로그아웃 반복",
        after: "슬랙에서 모든 문의 실시간 응대",
        metrics: ["응대 속도 3배 향상", "CS 담당자 스트레스 감소"],
        tech: ["Slack API", "Selenium", "AWS Lambda"],
    },
    {
        id: 3,
        category: "교육",
        title: "C 어학원 수강생 관리 시스템",
        description: "수강생 출석 및 상담 일지를 엑셀에서 웹 기반 대시보드로 전환.",
        before: "데이터 공유 불가능, 버전 관리 실패",
        after: "실시간 동시 접속 및 데이터 시각화",
        metrics: ["상담 성공률 20% 증가", "행정 업무 시간 50% 절감"],
        tech: ["Next.js", "Supabase", "Chart.js"],
    },
    {
        id: 4,
        category: "IT/스타트업",
        title: "D 핀테크 스타트업 클라우드 이전",
        description: "IDC 서버에서 AWS로 전체 인프라 무중단 이전 및 오토스케일링 적용.",
        before: "트래픽 폭주 시 서버 다운",
        after: "자동 확장으로 무중단 운영",
        metrics: ["서버 가용성 99.99%", "운영 비용 30% 절감"],
        tech: ["AWS EC2", "Docker", "Terraform"],
    },
];

const categories = ["전체", "커머스", "IT/스타트업", "교육", "제조"];

export default function PortfolioPage() {
    const [filter, setFilter] = useState("전체");

    const filteredProjects = projects.filter(
        (p) => filter === "전체" || p.category === filter
    );

    return (
        <>
            <section className="bg-slate-50 py-24">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                        프로젝트 성공 사례
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        120개 이상의 기업이 경험한 놀라운 변화를 확인해보세요.
                    </p>
                </div>
            </section>

            <section className="py-24 bg-white min-h-[600px]">
                <div className="container mx-auto px-4">
                    {/* Filter */}
                    <div className="flex flex-wrap justify-center gap-2 mb-16">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${filter === cat
                                        ? "bg-secondary text-white shadow-lg shadow-secondary/25 ring-2 ring-secondary ring-offset-2"
                                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <AnimatePresence>
                            {filteredProjects.map((project) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                    key={project.id}
                                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow flex flex-col"
                                >
                                    <div className="p-8 flex-grow">
                                        <div className="flex justify-between items-start mb-4">
                                            <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
                                                {project.category}
                                            </span>
                                        </div>

                                        <h3 className="text-2xl font-bold text-slate-900 mb-3">{project.title}</h3>
                                        <p className="text-slate-600 mb-8 leading-relaxed">{project.description}</p>

                                        <div className="grid grid-cols-2 gap-4 bg-slate-50 p-6 rounded-xl mb-6">
                                            <div className="border-r border-slate-200 pr-4">
                                                <span className="block text-xs font-bold text-slate-400 mb-1 uppercase tracking-wide">Before</span>
                                                <span className="text-sm text-slate-700">{project.before}</span>
                                            </div>
                                            <div className="pl-4">
                                                <span className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wide">After</span>
                                                <span className="text-sm font-semibold text-slate-900">{project.after}</span>
                                            </div>
                                        </div>

                                        <div className="mb-6">
                                            <h4 className="text-sm font-bold text-slate-900 mb-2">핵심 성과</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {project.metrics.map(m => (
                                                    <span key={m} className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded border border-green-100">
                                                        {m}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
                                        <div className="flex gap-2">
                                            {project.tech.map(t => <span key={t}>#{t}</span>)}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    <div className="mt-24 text-center">
                        <div className="inline-block p-10 bg-slate-900 rounded-3xl text-white">
                            <h3 className="text-2xl font-bold mb-4">우리 기업도 이렇게 바뀔 수 있을까요?</h3>
                            <p className="text-slate-400 mb-8">유사한 사례가 있는지 무료로 상담받아보세요.</p>
                            <Button variant="secondary" size="lg">내 프로젝트 문의하기 <ArrowRight className="ml-2" size={18} /></Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
