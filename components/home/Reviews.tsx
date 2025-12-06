"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
    {
        company: "A 제조사",
        role: "생산관리 팀장",
        content: "매일 3시간씩 걸리던 재고 파악이 자동화 도입 후 10분으로 줄었습니다. 이제 진짜 중요한 기획 업무에 집중할 수 있게 되었어요.",
        rating: 5,
    },
    {
        company: "B 이커머스",
        role: "대표",
        content: "데이터가 흩어져 있어서 매출 분석이 어려웠는데, 대시보드 구축 후 실시간으로 현황을 파악하고 마케팅 전략을 세울 수 있게 되었습니다.",
        rating: 5,
    },
    {
        company: "C 교육기업",
        role: "운영 본부장",
        content: "클라우드 이전이 막막했는데, NextCore 덕분에 중단 없이 안전하게 전환했습니다. 서버 비용도 40%나 절감되었네요.",
        rating: 5,
    },
];

export function Reviews() {
    return (
        <section className="py-24 bg-white border-y border-slate-100">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">
                        고객의 성장이<br />
                        가장 확실한 증명입니다.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-slate-50 p-8 rounded-2xl relative"
                        >
                            <div className="flex gap-1 mb-4 text-amber-400">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-slate-700 mb-6 leading-relaxed">
                                "{review.content}"
                            </p>
                            <div>
                                <div className="font-bold text-slate-900">{review.company}</div>
                                <div className="text-sm text-slate-500">{review.role}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
