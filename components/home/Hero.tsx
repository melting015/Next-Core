"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-slate-50 pt-16 pb-32 lg:pt-32 lg:pb-40">
            {/* Background Shapes */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute -top-[20%] -right-[10%] w-[700px] h-[700px] rounded-full bg-secondary/5 blur-3xl opacity-70" />
                <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl opacity-70" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-6">
                            NextCore Digital Transformation
                        </span>
                        <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
                            작은 기업의 <span className="text-secondary">디지털 전환</span>을<br />
                            현실로 만듭니다.
                        </h1>
                        <p className="text-lg sm:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                            업무 자동화, 클라우드 이전, 데이터 통합까지.<br className="hidden md:block" />
                            복잡한 기술을 작은 기업 맞춤형으로 쉽고 빠르게 제공합니다.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link href="/contact" className="w-full sm:w-auto">
                            <Button size="lg" className="w-full sm:w-auto gap-2">
                                무료 상담 신청하기 <ArrowRight size={18} />
                            </Button>
                        </Link>
                        <Link href="/services" className="w-full sm:w-auto">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                서비스 자세히 보기
                            </Button>
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="mt-8 sm:mt-12 flex flex-wrap justify-center gap-3 sm:gap-6 text-sm text-slate-500"
                    >
                        <div className="flex items-center gap-2 bg-white/50 px-3 py-1 rounded-full sm:bg-transparent sm:px-0 sm:py-0">
                            <CheckCircle size={16} className="text-secondary" /> 2~4주 빠른 구축
                        </div>
                        <div className="flex items-center gap-2 bg-white/50 px-3 py-1 rounded-full sm:bg-transparent sm:px-0 sm:py-0">
                            <CheckCircle size={16} className="text-secondary" /> 합리적인 비용
                        </div>
                        <div className="flex items-center gap-2 bg-white/50 px-3 py-1 rounded-full sm:bg-transparent sm:px-0 sm:py-0">
                            <CheckCircle size={16} className="text-secondary" /> 유지보수 지원
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
