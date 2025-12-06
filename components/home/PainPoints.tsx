"use client";

import { motion } from "framer-motion";
import { AlertCircle, Check } from "lucide-react";

const problems = [
    "매일 반복되는 엑셀 작업으로 야근이 잦은가요?",
    "고객 데이터가 여기저기 흩어져 있어 관리가 안 되나요?",
    "오래된 서버 비용이 부담스럽고 불안한가요?",
    "사내 시스템이 불편해도 참고 쓰고 계신가요?",
];

export function PainPoints() {
    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -top-10 -left-10 w-20 h-20 bg-red-100 rounded-full blur-2xl opacity-50" />
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-8 relative z-10">
                            혹시 이런 고민을<br />
                            하고 계신가요?
                        </h2>
                        <div className="space-y-4">
                            {problems.map((problem, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-start bg-white p-5 rounded-xl shadow-sm border border-slate-100"
                                >
                                    <AlertCircle className="text-red-500 shrink-0 mt-0.5 mr-4" size={20} />
                                    <span className="text-slate-700 font-medium">{problem}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-primary rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />

                        <h3 className="text-2xl font-bold mb-6">NEXTCORE 솔루션</h3>
                        <p className="text-slate-300 mb-8 leading-relaxed">
                            작은 기업도 대기업처럼 효율적으로 일할 수 있습니다.
                            NextCore가 제공하는 맞춤형 기술로 비효율을 제거하고 성장에 집중하세요.
                        </p>

                        <ul className="space-y-4">
                            <li className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                                    <Check size={16} strokeWidth={3} />
                                </div>
                                <span className="font-semibold">단순 반복 업무 90% 자동화</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                                    <Check size={16} strokeWidth={3} />
                                </div>
                                <span className="font-semibold">데이터 통합으로 실시간 경영 지표 확인</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                                    <Check size={16} strokeWidth={3} />
                                </div>
                                <span className="font-semibold">클라우드 전환으로 운영 비용 절감</span>
                            </li>
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
