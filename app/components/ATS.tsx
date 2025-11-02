import React from "react";

type Suggestion = {
    type: "good" | "improve";
    tip: string;
};

interface ATSProps {
    score: number;
    suggestions: Suggestion[];
}

const getGradientClass = (score: number) => {
    if (score > 69) return "from-green-100";
    if (score > 49) return "from-yellow-100";
    return "from-red-100";
};

const getIconSrc = (score: number) => {
    if (score > 69) return "/icons/ats-good.svg";
    if (score > 49) return "/icons/ats-warning.svg";
    return "/icons/ats-bad.svg";
};

const getSubtitle = (score: number) => {
    if (score > 69) return "Great Job!";
    if (score > 49) return "You're almost there!";
    return "Needs Improvement!";
};

const getDescription = (score: number) => (
    score > 69
        ? "This score represents how well your resume is likely to perform in Applicant Tracking Systems used by employers."
        : score > 49
            ? "Your resume is getting close to optimal ATS performance, but could use some final tuning."
            : "Your resume may have difficulties passing ATS filters. Consider making the suggested improvements."
);

const ATS: React.FC<ATSProps> = ({ score, suggestions }) => {
    const gradientClass = getGradientClass(score);
    const iconSrc = getIconSrc(score);
    const subtitle = getSubtitle(score);
    const description = getDescription(score);

    return (
        <div className={`bg-gradient-to-b ${gradientClass} p-6 rounded-xl shadow-md mb-6`}>
            <div className="flex items-center gap-3 mb-2">
                <img src={iconSrc} alt="ATS Score Icon" className="w-6 h-6" />
                <h3 className="font-bold text-lg text-gray-800">
                    ATS Score – {score}/100
                </h3>
            </div>
            <div className="mb-2">
                <p className="font-bold text-green-800">{subtitle}</p>
                <p className="text-sm text-gray-600">{description}</p>
            </div>
            <div className="space-y-2 mb-2">
                {suggestions.map((suggestion, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                        <img
                            src={
                                suggestion.type === "good"
                                    ? "/icons/check.svg"
                                    : "/icons/warning.svg"
                            }
                            alt={suggestion.type}
                            className="w-4 h-4"
                        />
                        <p
                            className={
                                suggestion.type === "good"
                                    ? "text-green-700"
                                    : "text-yellow-800"
                            }
                        >
                            {suggestion.tip}
                        </p>
                    </div>
                ))}
            </div>
            <p className="text-gray-700 italic text-sm mt-2">
                Keep refining your resume to improve your chances of getting past ATS filters and into the hands of recruiters.
            </p>
        </div>
    );
};

export default ATS;
