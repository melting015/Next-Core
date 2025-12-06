"use client";

import { motion } from "framer-motion";

const stats = [
    { id: 1, label: "DX 구축 기업", value: "120+", desc: "다양한 산업군 경험" },
    { id: 2, label: "평균 운영비 절감", value: "38%", desc: "효율적인 리소스 관리" },
    { id: 3, label: "고객 만족도", value: "4.9/5", desc: "신뢰할 수 있는 파트너" },
];

export function Stats() {
    return (
        <section className="bg-primary py-16 text-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-primary/20">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="p-4"
                        >
                            <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">
                                {stat.value}
                            </div>
                            <div className="text-lg font-medium text-white mb-1">{stat.label}</div>
                            <div className="text-sm text-slate-400">{stat.desc}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
