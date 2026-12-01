export function faqSchema(questions: { question: string; answer: string }[]) {
    return {
        "@type": "FAQPage",
        mainEntity: questions.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
        })),
    };
}

export function breadcrumbs(site: URL, entries: [string, string][]) {
    return {
        "@type": "BreadcrumbList",
        itemListElement: entries.map(([name, path], index) => ({
            "@type": "ListItem",
            name,
            position: index + 1,
            item: new URL(path, site).href,
        })),
    };
}
