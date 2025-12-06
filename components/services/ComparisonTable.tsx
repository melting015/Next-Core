"use client";

import { Check, X, Minus } from "lucide-react";
import { clsx } from "clsx";

const data = [
    {
        service: "업무 자동화 (RPA)",
        target: "반복 작업 많은 기업",
        duration: "1~3주",
        budget: "낮음",
        effect: "시간 절약 (연 500시간+)",
        recommended: true,
    },
    {
        service: "클라우드 이전",
        target: "서버 운영 중인 기업",
        duration: "2~4주",
        budget: "중간",
        effect: "안정성 & 비용 절감",
        recommended: false,
    },
    {
        service: "데이터 통합",
        target: "보고서/시트 많은 기업",
        duration: "3~6주",
        budget: "중~고",
        effect: "자동 리포트 & 인사이트",
        recommended: false,
    },
    {
        service: "맞춤 개발",
        target: "자체 사내 툴 필요",
        duration: "4~12주",
        budget: "중~고",
        effect: "프로세스 최적화",
        recommended: false,
    },
];

export function ComparisonTable() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-4">
                        어떤 서비스가 필요하신가요?
                    </h2>
                    <p className="text-slate-600">
                        기업의 상황과 예산에 맞춰 가장 효과적인 솔루션을 제안합니다.
                    </p>
                </div>

                {/* Mobile Card View */}
                <div className="grid grid-cols-1 gap-6 md:hidden">
                    {data.map((row, index) => (
                        <div
                            key={index}
                            className={clsx(
                                "p-6 rounded-xl border border-slate-200",
                                row.recommended ? "bg-secondary/5 border-secondary/50 shadow-md ring-1 ring-secondary/20" : "bg-white"
                            )}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-bold text-slate-900">
                                    {row.service}
                                </h3>
                                {row.recommended && (
                                    <span className="px-2 py-0.5 rounded-full bg-secondary text-white text-[10px] uppercase font-bold tracking-wide">
                                        Popular
                                    </span>
                                )}
                            </div>

                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">적합 대상</span>
                                    <span className="text-slate-700 font-medium text-right">{row.target}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">구축 기간</span>
                                    <span className="text-slate-700 font-medium">{row.duration}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-500">예산 범위</span>
                                    <span className={clsx(
                                        "px-2 py-1 rounded text-xs font-medium",
                                        row.budget === "낮음" ? "bg-green-100 text-green-700" :
                                            row.budget === "중간" ? "bg-blue-100 text-blue-700" :
                                                "bg-orange-100 text-orange-700"
                                    )}>
                                        {row.budget}
                                    </span>
                                </div>
                                <div className="pt-3 border-t border-slate-100 mt-3 flex justify-between">
                                    <span className="text-slate-500">기대 효과</span>
                                    <span className="text-secondary font-bold">{row.effect}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr>
                                <th className="p-4 border-b-2 border-slate-100 text-slate-500 font-medium text-sm">서비스</th>
                                <th className="p-4 border-b-2 border-slate-100 text-slate-500 font-medium text-sm">적합 대상</th>
                                <th className="p-4 border-b-2 border-slate-100 text-slate-500 font-medium text-sm">구축 기간</th>
                                <th className="p-4 border-b-2 border-slate-100 text-slate-500 font-medium text-sm">예산 범위</th>
                                <th className="p-4 border-b-2 border-slate-100 text-slate-500 font-medium text-sm">기대 효과</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((row, index) => (
                                <tr
                                    key={index}
                                    className={clsx(
                                        "hover:bg-slate-50 transition-colors",
                                        row.recommended ? "bg-secondary/5" : ""
                                    )}
                                >
                                    <td className="p-6 border-b border-slate-100 font-bold text-slate-900">
                                        {row.service}
                                        {row.recommended && (
                                            <span className="ml-2 inline-block px-2 py-0.5 rounded-full bg-secondary text-white text-[10px] uppercase font-bold tracking-wide">
                                                Popular
                                            </span>
                                        )}
                                    </td>
                                    <td className="p-6 border-b border-slate-100 text-slate-700">{row.target}</td>
                                    <td className="p-6 border-b border-slate-100 text-slate-700">{row.duration}</td>
                                    <td className="p-6 border-b border-slate-100 text-slate-700">
                                        <span className={clsx(
                                            "px-2 py-1 rounded text-xs font-medium",
                                            row.budget === "낮음" ? "bg-green-100 text-green-700" :
                                                row.budget === "중간" ? "bg-blue-100 text-blue-700" :
                                                    "bg-orange-100 text-orange-700"
                                        )}>
                                            {row.budget}
                                        </span>
                                    </td>
                                    <td className="p-6 border-b border-slate-100 text-secondary font-medium">{row.effect}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );

}
