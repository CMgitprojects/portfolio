import { Fragment } from 'react';
import { AiOutlineBook } from 'react-icons/ai';
import {
  SanitizedCertification,
  SanitizedEducation,
} from '../../interfaces/sanitized-config';
import { CERTIFICATE_PDFS } from '../../data/certificate-pdfs';
import { skeleton } from '../../utils';

const openCertificatePdf = (certificateKey: string) => {
  const base64Pdf = CERTIFICATE_PDFS[certificateKey];
  if (!base64Pdf) {
    return;
  }

  const byteCharacters = atob(base64Pdf);
  const byteNumbers = Array.from(byteCharacters, (character) =>
    character.charCodeAt(0),
  );
  const blob = new Blob([new Uint8Array(byteNumbers)], {
    type: 'application/pdf',
  });
  const blobUrl = URL.createObjectURL(blob);
  window.open(blobUrl, '_blank', 'noopener,noreferrer');
};

const EducationSummaryCard = ({
  educations,
  certifications,
  loading,
}: {
  educations: SanitizedEducation[];
  certifications: SanitizedCertification[];
  loading: boolean;
}) => {
  if (!loading && educations.length === 0 && certifications.length === 0) {
    return;
  }

  const itemCount = educations.length + certifications.length;

  const renderSkeleton = () => {
    const array = [];
    for (let index = 0; index < 2; index++) {
      array.push(
        <div className="card shadow-md card-sm bg-base-100" key={index}>
          <div className="p-8 h-full w-full">
            {skeleton({
              widthCls: 'w-36',
              heightCls: 'h-5',
              className: 'mb-3',
            })}
            {skeleton({
              widthCls: 'w-52',
              heightCls: 'h-4',
              className: 'mb-2',
            })}
            {skeleton({ widthCls: 'w-28', heightCls: 'h-4' })}
          </div>
        </div>,
      );
    }

    return array;
  };

  const renderEducation = () =>
    educations.map((education, index) => (
      <div className="card shadow-md card-sm bg-base-100" key={`edu-${index}`}>
        <div className="p-8 h-full w-full">
          <div className="text-base-content/60 text-xs sm:text-sm mb-2">
            {education.from} - {education.to}
          </div>
          <h2 className="font-semibold text-lg text-base-content">
            {education.degree}
          </h2>
          <p className="mt-1 text-base-content/70 text-sm">
            {education.institution}
          </p>
        </div>
      </div>
    ));

  const renderCertifications = () =>
    certifications.map((certification, index) => {
      const certificateKey = certification.link || '';

      return (
        <div
          className="card shadow-md card-sm bg-base-100 h-full"
          key={`cert-${index}`}
        >
          <div className="p-8 h-full w-full flex flex-col">
            <div>
              <div className="text-base-content/60 text-xs sm:text-sm mb-2">
                {certification.year}
              </div>
              <h2 className="font-semibold text-lg text-base-content">
                {certification.name}
              </h2>
              <p className="mt-1 text-base-content/70 text-sm">
                {certification.body}
              </p>
            </div>
            {certificateKey && CERTIFICATE_PDFS[certificateKey] && (
              <div className="mt-auto pt-6 text-right">
                <button
                  type="button"
                  className="text-primary text-sm font-medium hover:underline"
                  onClick={() => openCertificatePdf(certificateKey)}
                >
                  View PDF
                </button>
              </div>
            )}
          </div>
        </div>
      );
    });

  return (
    <Fragment>
      <div className="col-span-1 lg:col-span-2">
        <div className="card bg-base-200 shadow-xl border border-base-300">
          <div className="card-body p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div className="flex items-center space-x-3">
                {loading ? (
                  skeleton({
                    widthCls: 'w-12',
                    heightCls: 'h-12',
                    className: 'rounded-xl',
                  })
                ) : (
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl">
                    <AiOutlineBook className="text-2xl" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-base-content truncate">
                    {loading
                      ? skeleton({ widthCls: 'w-40', heightCls: 'h-8' })
                      : 'Education'}
                  </h3>
                  <div className="text-base-content/60 text-xs sm:text-sm mt-1 truncate">
                    {loading
                      ? skeleton({ widthCls: 'w-32', heightCls: 'h-4' })
                      : `Degrees and certifications${itemCount ? ` (${itemCount})` : ''}`}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {loading ? (
                renderSkeleton()
              ) : (
                <>
                  {renderEducation()}
                  {renderCertifications()}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default EducationSummaryCard;
