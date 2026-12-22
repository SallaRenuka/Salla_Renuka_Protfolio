import React, { useEffect, useState } from 'react';
import { Award, Download, FileText, FolderPlus, X, ZoomIn } from 'lucide-react';
import {
  RESUME_CERTIFICATIONS,
  UPLOADED_CERTIFICATES,
  UploadedCertificate,
} from '../data/certificates';

export const Certifications: React.FC = () => {
  const [previewCert, setPreviewCert] = useState<UploadedCertificate | null>(null);

  useEffect(() => {
    if (!previewCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [previewCert]);

  return (
    <section className="portfolio-section portfolio-section--alt" id="certifications">
      <div className="portfolio-container">
        <span className="section-eyebrow reveal">06 · Credentials</span>
        <h2 className="section-title reveal">Certifications</h2>

        {/* Dynamic Gallery for Manually Uploaded PDF / Image Certificates */}
        {UPLOADED_CERTIFICATES.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {UPLOADED_CERTIFICATES.map((cert, idx) => (
              <article
                key={cert.id}
                className="glass-card glass-card--hover overflow-hidden flex flex-col reveal"
                style={{ transitionDelay: `${Math.min(idx * 70, 350)}ms` }}
              >
                {cert.type === 'image' ? (
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="group relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg)] border-b border-[var(--border)] cursor-zoom-in text-left"
                    aria-label={`View full-size preview of ${cert.title}`}
                  >
                    <img
                      src={cert.fileUrl}
                      alt={`${cert.title} certificate issued by ${cert.issuer}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-[#050a18]/0 group-hover:bg-[#050a18]/45 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#050a18]/80 px-3 py-1.5 rounded-full border border-white/20">
                        <ZoomIn size={14} aria-hidden="true" />
                        Full Size
                      </span>
                    </span>
                  </button>
                ) : (
                  <div className="aspect-[4/3] w-full bg-[var(--surface-inset)] border-b border-[var(--border)] flex flex-col items-center justify-center gap-2.5 px-6 text-center">
                    <span className="w-12 h-12 rounded-2xl bg-[var(--electric-soft)] border border-[var(--border-accent)] text-[var(--accent-electric)] inline-flex items-center justify-center">
                      <FileText size={22} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-[var(--subtle)]">
                      PDF Certificate
                    </span>
                  </div>
                )}

                <div className="p-5 flex-1 flex flex-col">
                  <span className="font-mono text-[0.73rem] text-[var(--accent-electric)] mb-1">
                    {cert.date}
                  </span>
                  <h3 className="font-display text-[1.06rem] font-bold text-[var(--heading)] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-[0.88rem] text-[var(--muted)] mt-1 flex-1">
                    {cert.issuer}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-[var(--border)]">
                    {cert.type === 'pdf' ? (
                      <a
                        href={cert.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[0.79rem] font-semibold px-3 py-1.5 rounded-lg text-white flex-1 justify-center transition-all hover:brightness-110"
                        style={{ background: 'linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)' }}
                      >
                        View Certificate
                        <span aria-hidden="true">↗️</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex items-center gap-1.5 text-[0.79rem] font-semibold px-3 py-1.5 rounded-lg text-white flex-1 justify-center transition-all hover:brightness-110"
                        style={{ background: 'linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)' }}
                      >
                        <ZoomIn size={13} aria-hidden="true" />
                        View Certificate
                      </button>
                    )}

                    <a
                      href={cert.fileUrl}
                      download={cert.downloadName ?? true}
                      className="inline-flex items-center gap-1.5 text-[0.79rem] font-semibold px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-inset)] text-[var(--text)] hover:text-[var(--accent-electric)] hover:border-[var(--border-accent)] flex-1 justify-center transition-colors"
                    >
                      <Download size={13} aria-hidden="true" />
                      Download
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="glass-card p-6 sm:p-7 mb-6 flex flex-col sm:flex-row sm:items-center gap-4 border-dashed border-[var(--border-accent)] reveal">
            <span className="w-11 h-11 rounded-xl bg-[var(--electric-soft)] border border-[var(--border-accent)] text-[var(--accent-electric)] inline-flex items-center justify-center shrink-0">
              <FolderPlus size={20} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-[1.02rem] font-semibold text-[var(--heading)]">
                Certificate Files Ready for Upload
              </h3>
              <p className="text-[0.9rem] text-[var(--muted)] mt-1 leading-relaxed">
                Drop your PDF or image certificates inside{' '}
                <code className="font-mono text-[0.82rem] px-1.5 py-0.5 rounded bg-[var(--electric-soft)] text-[var(--accent-electric)]">
                  public/certificates/
                </code>{' '}
                and register them in{' '}
                <code className="font-mono text-[0.82rem] px-1.5 py-0.5 rounded bg-[var(--electric-soft)] text-[var(--accent-electric)]">
                  src/data/certificates.ts
                </code>{' '}
                to automatically show interactive previews, full-size viewing, and download buttons.
              </p>
            </div>
          </div>
        )}

        {/* Additional Certifications on Resume (no duplicate entries) */}
        {RESUME_CERTIFICATIONS.length > 0 && (
          <div className="glass-card p-6 sm:p-8 reveal">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-accent)] text-[var(--accent-electric)] inline-flex items-center justify-center shrink-0">
                <Award size={18} aria-hidden="true" />
              </span>
              <h3 className="font-display text-[1.08rem] font-semibold text-[var(--heading)]">
                Additional Certifications on Resume
              </h3>
            </div>

            <ul className="flex flex-col">
              {RESUME_CERTIFICATIONS.map((cert, idx) => (
                <li
                  key={`${cert.name}-${cert.issuer}`}
                  className={`flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 py-3.5 ${
                    idx !== RESUME_CERTIFICATIONS.length - 1
                      ? 'border-b border-[var(--border)]'
                      : ''
                  } ${idx === 0 ? 'pt-0' : ''} ${
                    idx === RESUME_CERTIFICATIONS.length - 1 ? 'pb-0' : ''
                  }`}
                >
                  <div className="text-[0.96rem]">
                    <span className="font-medium text-[var(--heading)]">{cert.name}</span>
                    <span className="text-[var(--muted)]"> — {cert.issuer}</span>
                  </div>
                  <span className="font-mono text-[0.78rem] text-[var(--subtle)] whitespace-nowrap">
                    {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Full-size Image Lightbox Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-[300] bg-[#020617]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="relative max-w-4xl w-full glass-card overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--border)]">
              <div>
                <h3 className="font-display text-[1rem] font-semibold text-[var(--heading)]">
                  {previewCert.title}
                </h3>
                <p className="text-[0.8rem] text-[var(--muted)]">
                  {previewCert.issuer} · {previewCert.date}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewCert.fileUrl}
                  download={previewCert.downloadName ?? true}
                  className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text)] hover:text-[var(--accent-electric)] hover:border-[var(--border-accent)]"
                >
                  <Download size={14} aria-hidden="true" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="icon-btn"
                  aria-label="Close certificate preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="p-4 bg-[var(--bg)] flex items-center justify-center max-h-[78vh] overflow-auto">
              <img
                src={previewCert.fileUrl}
                alt={`${previewCert.title} full view`}
                className="max-w-full max-h-[72vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
