"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { CheckCircle, Upload, Send } from "lucide-react";
import { clsx } from "clsx";

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        company: "",
        contact: "",
        budget: "",
        schedule: "",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setSubmitted(true);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, 1000);
    };

    return (
        <>
            <section className="bg-slate-50 py-16 lg:py-24">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-slate-900 mb-4">
                            무료 상담 문의
                        </h1>
                        <p className="text-lg text-slate-600">
                            프로젝트 내용을 남겨주시면 <span className="text-secondary font-bold">3시간 이내</span>에 전문가가 직접 회신드립니다.
                        </p>
                    </div>

                    <div className="bg-white p-8 lg:p-12 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
                        <AnimatePresence mode="wait">
                            {submitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-16"
                                >
                                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                                        <CheckCircle size={40} />
                                    </div>
                                    <h2 className="text-3xl font-bold text-slate-900 mb-4">문의가 접수되었습니다!</h2>
                                    <p className="text-slate-600 mb-8">
                                        담당자가 내용을 확인 후 빠르게 연락드리겠습니다.<br />
                                        잠시만 기다려주세요.
                                    </p>
                                    <Button onClick={() => setSubmitted(false)} variant="outline">
                                        다른 문의하기
                                    </Button>
                                </motion.div>
                            ) : (
                                <motion.form
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onSubmit={handleSubmit}
                                    className="space-y-8"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700">담당자 성함</label>
                                            <input
                                                required
                                                type="text"
                                                className="w-full h-12 px-4 rounded-lg border border-slate-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
                                                placeholder="홍길동"
                                                value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700">회사명</label>
                                            <input
                                                required
                                                type="text"
                                                className="w-full h-12 px-4 rounded-lg border border-slate-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
                                                placeholder="(주)넥스트코어"
                                                value={formData.company}
                                                onChange={e => setFormData({ ...formData, company: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700">연락처 (이메일 또는 전화)</label>
                                            <input
                                                required
                                                type="text"
                                                className="w-full h-12 px-4 rounded-lg border border-slate-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
                                                placeholder="010-1234-5678 / email@example.com"
                                                value={formData.contact}
                                                onChange={e => setFormData({ ...formData, contact: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700">예상 일정</label>
                                            <select
                                                className="w-full h-12 px-4 rounded-lg border border-slate-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all bg-white"
                                                value={formData.schedule}
                                                onChange={e => setFormData({ ...formData, schedule: e.target.value })}
                                            >
                                                <option value="">선택해주세요</option>
                                                <option value="immediate">즉시 착수 가능</option>
                                                <option value="1month">1개월 이내</option>
                                                <option value="3month">3개월 이내</option>
                                                <option value="undecided">미정</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="text-sm font-semibold text-slate-700">예산 범위</label>
                                        <div className="flex flex-wrap gap-3">
                                            {["500만 원 미만", "500~1,000만 원", "1,000~3,000만 원", "3,000만 원 이상", "미정"].map((b) => (
                                                <button
                                                    type="button"
                                                    key={b}
                                                    onClick={() => setFormData({ ...formData, budget: b })}
                                                    className={clsx(
                                                        "px-4 py-2 rounded-full text-sm font-medium border transition-all",
                                                        formData.budget === b
                                                            ? "bg-secondary text-white border-secondary"
                                                            : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                                    )}
                                                >
                                                    {b}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">문의 내용 / 프로젝트 요구사항</label>
                                        <textarea
                                            required
                                            className="w-full h-40 p-4 rounded-lg border border-slate-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all resize-none"
                                            placeholder="현재 겪고 있는 문제점이나 원하시는 서비스에 대해 자유롭게 적어주세요."
                                            value={formData.message}
                                            onChange={e => setFormData({ ...formData, message: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">참고 파일 (선택)</label>
                                        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                                            <Upload className="mx-auto text-slate-400 mb-2" />
                                            <span className="text-sm text-slate-500">클릭하여 파일을 업로드하세요 (Max 10MB)</span>
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <Button type="submit" size="lg" className="w-full text-lg h-14">
                                            무료 상담 신청하기 <Send size={18} className="ml-2" />
                                        </Button>
                                        <p className="text-center text-xs text-slate-400 mt-4">
                                            보내주신 정보는 상담 목적으로만 사용되며, 안전하게 보호됩니다.
                                        </p>
                                    </div>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </section>
        </>
    );
}
