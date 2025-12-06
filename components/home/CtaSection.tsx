"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CtaSection() {
    return (
        <section className="py-24 bg-primary relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto"
                >
                    <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
                        지금 바로 디지털 전환을 시작하세요
                    </h2>
                    <p className="text-slate-300 text-lg mb-10">
                        고민하는 시간에도 경쟁사는 벌써 앞서가고 있습니다.<br />
                        NextCore 전문가와 함께 빠르고 확실한 성장을 경험해보세요.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/contact">
                            <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2 px-8">
                                무료 상담 신청하기 <ArrowRight size={18} />
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
