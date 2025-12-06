"use client";

import { ComparisonTable } from "@/components/services/ComparisonTable";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2, Zap, Shield, BarChart3, Cloud } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
    return (
        <>
            <section className="bg-slate-50 py-24">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                        고객에게 꼭 필요한<br className="md:hidden" /> <span className="text-secondary">핵심 기술 서비스</span>
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        비효율적인 업무는 줄이고, 성과는 높이세요. NextCore가 최적의 기술 솔루션을 제공합니다.
                    </p>
                </div>
            </section>

            <ComparisonTable />

            {/* Service Details */}
            <section id="automation" className="py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 mb-8">
                            <Zap size={32} />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">업무 자동화 (RPA)</h2>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            매일 반복되는 엑셀 작업, 영수증 정리, 이메일 발송 등 단순 업무를 소프트웨어 로봇이 대신합니다. 직원은 더 창의적이고 가치 있는 일에 집중하세요.
                        </p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center gap-3 text-slate-700">
                                <CheckCircle2 className="text-blue-500" size={20} />
                                <span>엑셀 데이터 가공 및 리포트 자동 생성</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-700">
                                <CheckCircle2 className="text-blue-500" size={20} />
                                <span>매출/재고 현황 자동 업데이트</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-700">
                                <CheckCircle2 className="text-blue-500" size={20} />
                                <span>카카오알림톡/이메일 자동 발송 시스템</span>
                            </li>
                        </ul>
                        <Link href="/contact">
                            <Button>이 서비스 상담하기 <ArrowRight size={16} className="ml-2" /></Button>
                        </Link>
                    </div>
                    <div className="order-1 lg:order-2 bg-slate-100 rounded-3xl h-[400px] flex items-center justify-center text-slate-400">
                        {/* Placeholder for Image */}
                        <div className="text-center">
                            <span className="block mb-2 text-6xl">🤖</span>
                            <span>Automation Illustration</span>
                        </div>
                    </div>
                </div>
            </section>

            <section id="cloud" className="py-24 bg-slate-50">
                <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="bg-white rounded-3xl h-[400px] flex items-center justify-center text-slate-400 shadow-sm border border-slate-100">
                        {/* Placeholder for Image */}
                        <div className="text-center">
                            <span className="block mb-2 text-6xl">☁️</span>
                            <span>Cloud Architecture</span>
                        </div>
                    </div>
                    <div>
                        <div className="w-16 h-16 rounded-2xl bg-cyan-100 flex items-center justify-center text-cyan-600 mb-8">
                            <Cloud size={32} />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">클라우드 구축 & 이전</h2>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            노후화된 사내 서버를 아마존 웹 서비스(AWS) 등 최신 클라우드로 안전하게 이전합니다. 재택근무 환경 구축과 데이터 이중화 백업까지 한 번에 해결하세요.
                        </p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center gap-3 text-slate-700">
                                <CheckCircle2 className="text-cyan-500" size={20} />
                                <span>초기 서버 구매 비용 0원 (사용한 만큼 지불)</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-700">
                                <CheckCircle2 className="text-cyan-500" size={20} />
                                <span>랜섬웨어 방지 및 완벽한 보안 백업</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-700">
                                <CheckCircle2 className="text-cyan-500" size={20} />
                                <span>트래픽 폭주에도 끄떡없는 자동 확장</span>
                            </li>
                        </ul>
                        <Link href="/contact">
                            <Button>이 서비스 상담하기 <ArrowRight size={16} className="ml-2" /></Button>
                        </Link>
                    </div>
                </div>
            </section>

            <section id="data" className="py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 mb-8">
                            <BarChart3 size={32} />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">데이터 통합 & 시각화</h2>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            엑셀, 마케팅 채널, ERP 등에 흩어진 데이터를 한곳에 모아 실시간 대시보드로 보여드립니다. 감이 아닌 데이터로 의사결정하세요.
                        </p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center gap-3 text-slate-700">
                                <CheckCircle2 className="text-indigo-500" size={20} />
                                <span>구글 스프레드시트/Excel 데이터 연동</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-700">
                                <CheckCircle2 className="text-indigo-500" size={20} />
                                <span>실시간 경영 지표 대시보드 (매출, 마케팅 등)</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-700">
                                <CheckCircle2 className="text-indigo-500" size={20} />
                                <span>이상 징후 자동 알림 시스템</span>
                            </li>
                        </ul>
                        <Link href="/contact">
                            <Button>이 서비스 상담하기 <ArrowRight size={16} className="ml-2" /></Button>
                        </Link>
                    </div>
                    <div className="order-1 lg:order-2 bg-slate-100 rounded-3xl h-[400px] flex items-center justify-center text-slate-400">
                        {/* Placeholder for Image */}
                        <div className="text-center">
                            <span className="block mb-2 text-6xl">📊</span>
                            <span>Dashboard Preview</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-24 bg-slate-900 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-16">어떻게 진행되나요?</h2>
                    <div className="flex flex-col md:flex-row gap-8 justify-center relative">
                        <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-700 -z-10" />

                        {[
                            { step: "01", title: "문의/상담", desc: "고객님의 현재 상황과\n문제를 파악합니다." },
                            { step: "02", title: "진단 및 제안", desc: "가장 적합한 기술과\n예산안을 제안드립니다." },
                            { step: "03", title: "구축 및 개발", desc: "정해진 기간 내에\n확실하게 구축합니다." },
                            { step: "04", title: "교육 및 이관", desc: "직접 운영하실 수 있도록\n교육을 진행합니다." },
                        ].map((item, i) => (
                            <div key={i} className="flex-1 relative bg-slate-900 p-4">
                                <div className="w-24 h-24 mx-auto rounded-full bg-slate-800 border-4 border-secondary flex items-center justify-center text-2xl font-bold text-secondary mb-6 shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-slate-400 whitespace-pre-line leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold text-slate-900 mb-12">사용하는 기술</h2>
                    <div className="flex flex-wrap justify-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all">
                        {/* Just Text Placeholders for Tech Logos to avoid image dependency */}
                        {["React", "Next.js", "Python", "AWS", "Google Cloud", "Slack API", "Notion API", "Discord"].map((tech) => (
                            <span key={tech} className="text-xl font-bold text-slate-400 border border-slate-200 px-6 py-3 rounded-lg bg-slate-50">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
