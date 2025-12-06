"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
    return (
        <>
            <section className="bg-slate-900 text-white py-32 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <h1 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
                            작은 기업도<br />
                            <span className="text-secondary">기술의 혜택</span>을 누려야 합니다.
                        </h1>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                            우리는 기술이 소수의 전유물이 되어서는 안 된다고 믿습니다.<br />
                            NextCore는 누구나 쉽게 디지털 혁신을 경험할 수 있도록 돕습니다.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats/Values */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div>
                            <div className="text-5xl font-bold text-slate-900 mb-4">Speed</div>
                            <h3 className="text-xl font-semibold mb-2">빠른 실행</h3>
                            <p className="text-slate-600">2~4주 내에 결과를 만들어냅니다.</p>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-slate-900 mb-4">Easy</div>
                            <h3 className="text-xl font-semibold mb-2">쉬운 설명</h3>
                            <p className="text-slate-600">어려운 전문 용어를 사용하지 않습니다.</p>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-slate-900 mb-4">Impact</div>
                            <h3 className="text-xl font-semibold mb-2">실질적 성과</h3>
                            <p className="text-slate-600">예쁜 화면보다 데이터 개선에 집중합니다.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-slate-900 mb-16 text-center">만드는 사람들</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "김대표", role: "CEO & Tech Lead", desc: "대기업 SI 10년, 스타트업 CTO 출신. 기술로 비즈니스 문제를 해결하는 것을 좋아합니다." },
                            { name: "이이사", role: "Product Manager", desc: "고객의 숨겨진 니즈를 찾아내어 가장 심플한 솔루션으로 기획합니다." },
                            { name: "박팀장", role: "Lead Developer", desc: "안정적이고 확장 가능한 시스템 아키텍처를 설계합니다." },
                        ].map((member, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-20 h-20 bg-slate-200 rounded-full mb-6 mx-auto" />
                                <h3 className="text-xl font-bold text-slate-900 text-center mb-1">{member.name}</h3>
                                <div className="text-sm text-secondary font-medium text-center mb-4">{member.role}</div>
                                <p className="text-slate-600 text-center leading-relaxed">{member.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* History */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h2 className="text-3xl font-bold text-slate-900 mb-16 text-center">NextCore가 걸어온 길</h2>
                    <div className="space-y-12 relative border-l-2 border-slate-100 ml-4 md:ml-0">
                        {[
                            { year: "2024.12", title: "누적 도입 기업 120개 돌파", desc: "고객 만족도 4.9점 달성" },
                            { year: "2024.06", title: "클라우드 관리 솔루션 런칭", desc: "AWS 파트너십 체결" },
                            { year: "2023.11", title: "NextCore 법인 설립", desc: "작은 기업을 위한 DX 서비스 시작" },
                            { year: "2023.01", title: "사내 벤처팀 결성", desc: "업무 자동화 MVP 개발" }
                        ].map((item, i) => (
                            <div key={i} className="relative pl-8 md:pl-0">
                                <div className="w-4 h-4 bg-secondary rounded-full absolute top-1.5 -left-[9px] border-4 border-white ring-1 ring-slate-100" />
                                <div className="md:flex items-baseline justify-between gap-8 group">
                                    <div className="text-lg font-bold text-secondary w-32 shrink-0">{item.year}</div>
                                    <div className="flex-grow">
                                        <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-secondary transition-colors">{item.title}</h4>
                                        <p className="text-slate-600">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
