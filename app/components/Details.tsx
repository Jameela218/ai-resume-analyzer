import React from "react";
import { cn } from "~/lib/utils";
import {
    Accordion,
    AccordionItem,
    AccordionHeader,
    AccordionContent
} from "./Accordion";

// --- Types ---
type Tip = {
    type: "good" | "improve";
    tip: string;
    explanation: string;
};
type Category = {
    title: string;
    score: number;
    tips: Tip[];
};
type Feedback = {
    toneAndStyle: Category;
    content: Category;
    structure: Category;
    skills: Category;
};

// --- ScoreBadge ---
const ScoreBadge: React.FC<{ score: number }> = ({ score }) => {
    const getColor = () => {
        if (score > 69) return "bg-green-100 text-green-600";
        if (score > 39) return "bg-yellow-100 text-yellow-600";
        return "bg-red-100 text-red-600";
    };
    const getIcon = () => {
        if (score > 69) return (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 10-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
        );
        if (score > 39) return (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-0.293V14h2v2.707C11.688 16.924 10.858 17 10 17s-1.688-.076-2-.293zM10 4a1 1 0 00-1 1v8a1 1 0 002 0V5a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
        );
        return (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9 8a1 1 0 012 0v3a1 1 0 01-2 0V8zm0 5a1 1 0 002 0 1 1 0 00-2 0z" clipRule="evenodd" /></svg>
        );
    };
    return (
        <span className={cn("flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold", getColor())}>
      {getIcon()} {score}/100
    </span>
    );
};

// --- CategoryHeader ---
const CategoryHeader: React.FC<{ title: string; categoryScore: number }> = ({
                                                                                title,
                                                                                categoryScore
                                                                            }) => (
    <div className="flex items-center justify-between w-full">
        <h3 className="text-base font-medium">{title}</h3>
        <ScoreBadge score={categoryScore} />
    </div>
);

// --- CategoryContent ---
const CategoryContent: React.FC<{ tips: Tip[] }> = ({ tips }) => (
    <div className="space-y-4">
        {/* Tips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-2">
                    {tip.type === "good" ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 10-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-600" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-0.293V14h2v2.707C11.688 16.924 10.858 17 10 17s-1.688-.076-2-.293zM10 4a1 1 0 00-1 1v8a1 1 0 002 0V5a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                    )}
                    <span className="text-sm">{tip.tip}</span>
                </div>
            ))}
        </div>
        {/* Explanation Boxes */}
        <div className="space-y-3">
            {tips.map((tip, index) => (
                <div
                    key={index}
                    className={cn(
                        "p-3 rounded-lg text-sm",
                        tip.type === "good"
                            ? "bg-green-50 border border-green-100"
                            : "bg-yellow-50 border border-yellow-100"
                    )}
                >
                    <p>{tip.explanation}</p>
                </div>
            ))}
        </div>
    </div>
);

// --- Main Details Accordion ---
const Details: React.FC<{ feedback: Feedback }> = ({ feedback }) => (
    <div className="w-full">
        <Accordion className="w-full">
            <AccordionItem id="tone-style" className="rounded-lg border border-gray-200 mb-3">
                <AccordionHeader itemId="tone-style">
                    <CategoryHeader
                        title="Tone & Style"
                        categoryScore={feedback.toneAndStyle.score}
                    />
                </AccordionHeader>
                <AccordionContent itemId="tone-style">
                    <CategoryContent tips={feedback.toneAndStyle.tips} />
                </AccordionContent>
            </AccordionItem>
            <AccordionItem id="content" className="rounded-lg border border-gray-200 mb-3">
                <AccordionHeader itemId="content">
                    <CategoryHeader
                        title="Content"
                        categoryScore={feedback.content.score}
                    />
                </AccordionHeader>
                <AccordionContent itemId="content">
                    <CategoryContent tips={feedback.content.tips} />
                </AccordionContent>
            </AccordionItem>
            <AccordionItem id="structure" className="rounded-lg border border-gray-200 mb-3">
                <AccordionHeader itemId="structure">
                    <CategoryHeader
                        title="Structure"
                        categoryScore={feedback.structure.score}
                    />
                </AccordionHeader>
                <AccordionContent itemId="structure">
                    <CategoryContent tips={feedback.structure.tips} />
                </AccordionContent>
            </AccordionItem>
            <AccordionItem id="skills" className="rounded-lg border border-gray-200 mb-3">
                <AccordionHeader itemId="skills">
                    <CategoryHeader
                        title="Skills"
                        categoryScore={feedback.skills.score}
                    />
                </AccordionHeader>
                <AccordionContent itemId="skills">
                    <CategoryContent tips={feedback.skills.tips} />
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    </div>
);

export default Details;
