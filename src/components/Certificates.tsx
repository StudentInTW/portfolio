"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  AcademicCapIcon,
  TrophyIcon,
  DocumentCheckIcon,
  EyeIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
// Certificate data lives in src/data/certificates.json.
// Files go in public/certificates/ and are referenced as "/certificates/<name>".
import certificateData from "@/data/certificates.json";

type Certificate = {
  title: string;
  issuer: string;
  date: string;
  type: string;
  color: string;
  description: string;
  files: { label: string; src: string }[];
};

const certificates: Certificate[] = certificateData;

const typeIcons: Record<string, typeof DocumentCheckIcon> = {
  language: AcademicCapIcon,
  achievement: TrophyIcon,
};

const iconFor = (type: string) => typeIcons[type] ?? DocumentCheckIcon;

const colorClasses: Record<
  string,
  { bg: string; border: string; text: string; icon: string }
> = {
  cyan: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    text: "text-cyan-400",
    icon: "text-cyan-400",
  },
  purple: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    text: "text-purple-400",
    icon: "text-purple-400",
  },
  green: {
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    text: "text-green-400",
    icon: "text-green-400",
  },
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    text: "text-blue-400",
    icon: "text-blue-400",
  },
  yellow: {
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
    text: "text-yellow-400",
    icon: "text-yellow-400",
  },
  pink: {
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
    text: "text-pink-400",
    icon: "text-pink-400",
  },
  orange: {
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    text: "text-orange-400",
    icon: "text-orange-400",
  },
  rose: {
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    text: "text-rose-400",
    icon: "text-rose-400",
  },
};

// Certificate Preview Modal Component
function CertificateModal({
  isOpen,
  onClose,
  certificate,
}: {
  isOpen: boolean;
  onClose: () => void;
  certificate: Certificate | null;
}) {
  const [fileIndex, setFileIndex] = useState(0);

  if (!certificate) return null;

  const file = certificate.files[fileIndex] ?? certificate.files[0];
  const isPDF = file?.src.endsWith(".pdf");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative bg-[#12121a] border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  {certificate.title}
                </h3>
                <p className="text-sm text-gray-400">{certificate.issuer}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <XMarkIcon className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* File Tabs (when a certificate has more than one file) */}
            {certificate.files.length > 1 && (
              <div className="flex flex-wrap gap-2 px-4 pt-4">
                {certificate.files.map((f, i) => (
                  <button
                    key={f.src}
                    onClick={() => setFileIndex(i)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      f.src === file.src
                        ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
                        : "bg-white/5 text-gray-400 hover:text-white border border-white/10"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}

            {/* Content */}
            <div className="p-4 overflow-auto max-h-[calc(90vh-140px)]">
              {isPDF ? (
                // PDF Display
                <iframe
                  key={file.src}
                  src={file.src}
                  className="w-full h-[70vh] rounded-lg"
                  title={certificate.title}
                />
              ) : (
                // Image Display
                <div key={file.src} className="flex items-center justify-center">
                  <img
                    src={file.src}
                    alt={`${certificate.title} - ${file.label}`}
                    className="max-w-full max-h-[70vh] object-contain rounded-lg"
                    onError={(e) => {
                      // Show default message if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                      target.parentElement!.innerHTML = `
                        <div class="flex flex-col items-center justify-center p-12 text-center">
                          <svg class="w-16 h-16 text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <p class="text-gray-400 text-lg mb-2">Certificate file not uploaded yet</p>
                          <p class="text-gray-500 text-sm">Please place the file in public/certificates/ folder</p>
                        </div>
                      `;
                    }}
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 p-4 border-t border-white/10">
              <a
                href={file.src}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-sm font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-shadow"
              >
                Open in New Tab
              </a>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Certificates() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (cert: Certificate) => {
    setSelectedCertificate(cert);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedCertificate(null), 300);
  };

  return (
    <>
      <section id="certificates" className="relative py-24 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            {/* <span className="text-cyan-400 font-mono text-sm mb-4 block">
              &lt;certificates&gt;
            </span> */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="gradient-text">
                Certifications & Achievements
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Professional certifications and achievements
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Center Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 via-purple-500 to-pink-500 transform md:-translate-x-1/2" />

            <div className="space-y-8">
              {certificates.map((cert, index) => {
                const colors = colorClasses[cert.color] ?? colorClasses.cyan;
                const Icon = iconFor(cert.type);
                const isEven = index % 2 === 0;

                return (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`relative flex items-center ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Timeline Dot */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
                      className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full ${colors.bg} border-2 ${colors.border} transform -translate-x-1/2 z-10`}
                    />

                    {/* Content */}
                    <div
                      className={`w-full md:w-1/2 ${
                        isEven ? "md:pr-12" : "md:pl-12"
                      } pl-12 md:pl-0`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.02, y: -4 }}
                        className={`${colors.bg} border ${colors.border} rounded-2xl p-6 backdrop-blur-sm`}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`p-3 rounded-xl ${colors.bg} border ${colors.border}`}
                          >
                            <Icon className={`w-6 h-6 ${colors.icon}`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span
                                className={`text-xs font-mono ${colors.text}`}
                              >
                                {cert.date}
                              </span>
                              {cert.type === "achievement" && (
                                <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-full">
                                  Achievement
                                </span>
                              )}
                            </div>
                            <h3 className="text-lg font-semibold text-white mb-1">
                              {cert.title}
                            </h3>
                            <p className="text-gray-500 text-sm mb-2">
                              {cert.issuer}
                            </p>
                            <p className="text-gray-400 text-sm mb-4">
                              {cert.description}
                            </p>

                            {/* View Certificate Button */}
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => openModal(cert)}
                              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${colors.bg} border ${colors.border} ${colors.text} text-sm font-medium hover:bg-white/10 transition-colors`}
                            >
                              <EyeIcon className="w-4 h-4" />
                              {cert.files.length > 1
                                ? `View Certificates (${cert.files.length})`
                                : "View Certificate"}
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-center mt-16"
          >
            {/* <span className="text-cyan-400 font-mono text-sm">
              &lt;/certificates&gt;
            </span> */}
          </motion.div>
        </div>
      </section>

      {/* Certificate Modal */}
      <CertificateModal
        key={selectedCertificate?.title}
        isOpen={isModalOpen}
        onClose={closeModal}
        certificate={selectedCertificate}
      />
    </>
  );
}
