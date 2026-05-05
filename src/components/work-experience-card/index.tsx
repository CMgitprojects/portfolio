import { Fragment } from 'react';
import { AiOutlineAudit } from 'react-icons/ai';
import { SanitizedExperience } from '../../interfaces/sanitized-config';
import { skeleton } from '../../utils';

const WorkExperienceCard = ({
  experiences,
  loading,
}: {
  experiences: SanitizedExperience[];
  loading: boolean;
}) => {
  if (!loading && experiences.length === 0) {
    return;
  }

  const renderSkeleton = () => {
    const array = [];
    for (let index = 0; index < 2; index++) {
      array.push(
        <div className="card shadow-md card-sm bg-base-100" key={index}>
          <div className="p-8 h-full w-full">
            {skeleton({
              widthCls: 'w-40',
              heightCls: 'h-5',
              className: 'mb-3',
            })}
            {skeleton({
              widthCls: 'w-56',
              heightCls: 'h-4',
              className: 'mb-2',
            })}
            {skeleton({ widthCls: 'w-32', heightCls: 'h-4' })}
          </div>
        </div>,
      );
    }

    return array;
  };

  const renderExperiences = () => {
    return experiences.map((experience, index) => {
      const content = (
        <div className="card shadow-md card-sm bg-base-100" key={index}>
          <div className="p-8 h-full w-full">
            <div className="text-base-content/60 text-xs sm:text-sm mb-2">
              {experience.from} - {experience.to}
            </div>
            <h2 className="font-semibold text-lg text-base-content">
              {experience.position}
            </h2>
            <p className="mt-1 text-base-content/70 text-sm">
              {experience.company}
            </p>
            {experience.highlights && experience.highlights.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-base-content/80">
                {experience.highlights.map((highlight, highlightIndex) => (
                  <li key={highlightIndex}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      );

      if (!experience.companyLink) {
        return content;
      }

      return (
        <a
          className="block"
          href={experience.companyLink}
          key={index}
          target="_blank"
          rel="noreferrer"
        >
          {content}
        </a>
      );
    });
  };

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
                    <AiOutlineAudit className="text-2xl" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-base-content truncate">
                    {loading
                      ? skeleton({ widthCls: 'w-48', heightCls: 'h-8' })
                      : 'Work Experience'}
                  </h3>
                  <div className="text-base-content/60 text-xs sm:text-sm mt-1 truncate">
                    {loading
                      ? skeleton({ widthCls: 'w-32', heightCls: 'h-4' })
                      : 'Professional roles and responsibilities'}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {loading ? renderSkeleton() : renderExperiences()}
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default WorkExperienceCard;
