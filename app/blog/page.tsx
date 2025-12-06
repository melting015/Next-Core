"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const posts = [
    {
        id: 1,
        category: "자동화 팁",
        title: "직원이 3명뿐인 쇼핑몰이 월 매출 10억을 찍은 비결",
        excerpt: "반복 업무를 줄이고 마케팅에만 집중할 수 있었던 구체적인 자동화 세팅 방법을 공개합니다.",
        date: "2024.12.01",
        readTime: "5 min read",
    },
    {
        id: 2,
        category: "DX 가이드",
        title: "스타트업이 클라우드 도입 전 반드시 체크해야 할 3가지",
        excerpt: "무작정 도입했다가 요금 폭탄 맞지 않으려면? 초기 아키텍처 설계의 중요성.",
        date: "2024.11.28",
        readTime: "7 min read",
    },
    {
        id: 3,
        category: "데이터",
        title: "흩어진 고객 데이터를 모으면 돈이 보입니다",
        excerpt: "데이터 통합이 매출 상승으로 이어지는 프로세스를 실제 사례와 함께 알아봅니다.",
        date: "2024.11.15",
        readTime: "4 min read",
    },
];

export default function BlogPage() {
    return (
        <>
            <section className="bg-slate-50 py-24">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold text-slate-900 mb-6">
                        NextCore 인사이트
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        비즈니스 성장에 도움이 되는 기술 이야기와 노하우를 공유합니다.
                    </p>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map((post) => (
                            <Link href="#" key={post.id} className="group flex flex-col h-full bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1">
                                <div className="h-48 bg-slate-200 relative">
                                    {/* Placeholder for cover image */}
                                    <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-4xl">
                                        📝
                                    </div>
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-secondary">
                                        {post.category}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="text-xs text-slate-400 mb-3 flex items-center gap-2">
                                        <span>{post.date}</span>
                                        <span>•</span>
                                        <span>{post.readTime}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug group-hover:text-secondary transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="text-slate-600 mb-6 text-sm leading-relaxed line-clamp-3 flex-grow">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center text-secondary font-semibold text-sm mt-auto">
                                        자세히 읽기 <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
