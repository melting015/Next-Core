"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="text-2xl font-bold tracking-tight text-white mb-6 block">
                            Next<span className="text-secondary">Core</span>
                        </Link>
                        <p className="text-slate-400 mb-6 leading-relaxed">
                            작은 기업의 디지털 전환을 현실로 만듭니다.<br />
                            업무 자동화, 클라우드, 데이터 통합을 쉽고 빠르게 시작하세요.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="hover:text-white transition-colors"><Facebook size={20} /></Link>
                            <Link href="#" className="hover:text-white transition-colors"><Instagram size={20} /></Link>
                            <Link href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></Link>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Contact</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-secondary shrink-0" size={20} />
                                <span>서울시 강남구 테헤란로 123<br />디지털타워 4층</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-secondary shrink-0" size={20} />
                                <span>02-1234-5678</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-secondary shrink-0" size={20} />
                                <span>contact@nextcore.kr</span>
                            </li>
                        </ul>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Menu</h3>
                        <ul className="space-y-3">
                            <li><Link href="/services" className="hover:text-secondary transition-colors">서비스 소개</Link></li>
                            <li><Link href="/portfolio" className="hover:text-secondary transition-colors">고객 사례</Link></li>
                            <li><Link href="/about" className="hover:text-secondary transition-colors">회사 소개</Link></li>
                            <li><Link href="/contact" className="hover:text-secondary transition-colors">문의하기</Link></li>
                            <li><Link href="/blog" className="hover:text-secondary transition-colors">블로그</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Legal</h3>
                        <ul className="space-y-3">
                            <li><Link href="#" className="hover:text-secondary transition-colors">이용약관</Link></li>
                            <li><Link href="#" className="hover:text-secondary transition-colors">개인정보처리방침</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
                    <p>© {new Date().getFullYear()} NextCore. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
