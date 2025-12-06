"use client";

import { motion } from "framer-motion";
import { Bot, Cloud, Database, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
    {
        icon: Bot,
        title: "업무 자동화 (RPA)",
        description: "반복적인 업무를 자동화하여 직원이 더 가치 있는 일에 집중할 수 있도록 돕습니다.",
        features: ["송장/견적서 자동 발행", "이메일 자동 응답", "재고 관리 자동화"],
        link: "/services#automation"
    },
    {
        icon: Cloud,
        title: "클라우드 구축",
        description: "안전하고 유연한 클라우드 환경으로 전환하여 언제 어디서나 업무가 가능해집니다.",
        features: ["서버 비용 최적화", "재택근무 환경 구성", "데이터 백업 체계"],
        link: "/services#cloud"
    },
    {
        icon: Database,
        title: "데이터 통합 & 시각화",
        description: "흩어진 데이터를 한곳에 모아 실시간 대시보드로 경영 인사이트를 제공합니다.",
        features: ["매출 데이터 통합", "자동 보고서 생성", "실시간 지표 모니터링"],
        link: "/services#data"
    },
];

export function ServicePreview() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                        성장을 위한 핵심 기술 서비스
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        디지털 전환, 어렵지 않습니다. NextCore가 꼭 필요한 기술만 골라 맞춤형으로 제공합니다.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="group p-8 rounded-2xl border border-slate-100 bg-white shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-secondary/10 transition-all"
                        >
                            <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                                <service.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                            <p className="text-slate-600 mb-6 leading-relaxed">
                                {service.description}
                            </p>
                            <ul className="space-y-2 mb-8">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-sm text-slate-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-secondary mr-2" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href={service.link}
                                className="inline-flex items-center text-secondary font-semibold hover:text-secondary/80 transition-colors"
                            >
                                자세히 알아보기 <ArrowRight size={16} className="ml-1" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
