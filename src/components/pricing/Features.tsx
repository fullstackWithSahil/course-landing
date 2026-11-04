import { Check, X, Minus } from "lucide-react";

const plans = [
    {
        name: "Basic",
        description: "Get started with the essentials",
        price: "$60/month",
    },
    {
        name: "Pro",
        description: "Everything you need to grow",
        price: "$120/month",
        popular: true,
    },
    {
        name: "Pay As You Go",
        description: "Flexible usage-based pricing",
        price: "Usage based",
    },
];

const sections = [
    {
        title: "Website & Customization",
        description: "Build and customize your online presence.",
        features: [
            { name: "Free domain", values: [true, true, false] },
            { name: "Custom website", values: [true, true, true] },
            { name: "Custom website", values: [true, true, true] },
            { name: "Custom landing pages", values: [true, true, true] },
            { name: "Custom branding", values: [true, true, false] },
            { name: "Blogging", values: [true, true, false] },
        ],
    },
    {
        title: "Courses & Digital Products",
        description: "Create, manage and sell digital products.",
        features: [
            { name: "Online courses", values: [true, true, true] },
            { name: "Digital products", values: [true, true, true] },
            { name: "Video hosting", values: [true, true, true] },
            { name: "Student dashboard", values: [true, true, true] },
            {
                name: "Course completion certificates",
                values: [true, true, false],
            },
            { name: "Quizzes and assessments", values: [true, true, false] },
            { name: "AI tokens", values: [100, 500, false] },
        ],
    },
    {
        title: "Marketing & CRM",
        description: "Manage leads and grow your audience.",
        features: [
            {
                name: "Emails",
                values: ["100 per day", "Unlimited", "$1/1000"],
            },
            { name: "Email marketing", values: [true, true, true] },
            { name: "Email newsletters", values: [true, true, true] },
            { name: "Lead management CRM", values: [true, true, true] },
        ],
    },
    {
        title: "Community",
        description: "Build a community around your products.",
        features: [
            { name: "Community platform", values: [true, true, true] },
            { name: "Discussion channels", values: [false, true, true] },
            { name: "Community with courses", values: [true, true, false] },
        ],
    },
    {
        title: "Analytics & Insights",
        description: "Understand how your business is performing.",
        features: [
            { name: "Student analytics", values: [true, true, false] },
            { name: "Course progress tracking", values: [true, true, false] },
            { name: "Video engagement analytics", values: [true, true, false] },
            { name: "Sales analytics", values: [true, true, false] },
            { name: "Finance analytics", values: [true, true, false] },
        ],
    },
    {
        title: "Developers & Integrations",
        description: "Extend your platform and connect your tools.",
        features: [
            { name: "Public API access", values: [false, true, false] },
            { name: "Webhooks", values: [false, true, false] },
            { name: "MCP", values: [false, true, false] },
            { name: "Custom code support", values: [true, true, true] },
        ],
    },
    {
        title: "Support",
        description: "Get help when you need it.",
        features: [
            { name: "Email support", values: [true, true, true] },
            { name: "Priority support", values: [true, true, false] },
            { name: "Free consultation", values: [false, true, false] },
            { name: "Personalized onboarding", values: [true, true, true] },
        ],
    },
];

function FeatureStatus({ included }: { included: boolean }) {
    return included ? (
        <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-green-500/10">
            <Check className="h-4 w-4 text-green-600" />
        </div>
    ) : (
        <Minus className="mx-auto h-4 w-4 text-muted-foreground/40" />
    );
}

export default function FeaturesTable() {
    return (
        <div className="w-full space-y-6">
            {/* Plan header */}
            <div className="overflow-x-auto rounded-xl bg-background">
                <table className="w-full min-w-[700px] border-collapse">
                    <thead>
                        <tr>
                            <th className="w-[35%] p-5 text-left">
                                <span className="text-sm font-semibold">
                                    Compare plans
                                </span>
                            </th>

                            {plans.map((plan) => (
                                <th
                                    key={plan.name}
                                    className={`w-[21.6%] p-5 text-center ${
                                        plan.popular ? "bg-primary/[0.04]" : ""
                                    }`}
                                >
                                    {plan.popular && (
                                        <span className="mb-2 inline-block rounded-full bg-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary-foreground">
                                            Recommended
                                        </span>
                                    )}

                                    <div className="text-base font-semibold">
                                        {plan.name}
                                    </div>
                                    <div className="mt-1 text-xs font-normal text-muted-foreground">
                                        {plan.description}
                                    </div>
                                    <div className="mt-3 text-sm font-semibold">
                                        {plan.price}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {sections.map((section) => (
                            <>
                                {/* Section heading */}
                                <tr key={section.title}>
                                    <td
                                        colSpan={4}
                                        className="border-y bg-muted/50 px-5 py-4"
                                    >
                                        <div className="font-semibold text-sm">
                                            {section.title}
                                        </div>
                                        <p className="mt-0.5 text-xs font-normal text-muted-foreground">
                                            {section.description}
                                        </p>
                                    </td>
                                </tr>

                                {/* Feature rows */}
                                {section.features.map((feature) => (
                                    <tr
                                        key={feature.name}
                                        className="border-b last:border-0 transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-5 py-3.5 text-sm text-muted-foreground">
                                            {feature.name}
                                        </td>

                                        {feature.values.map(
                                            (included, index) => (
                                                <td
                                                    key={index}
                                                    className={`px-5 py-3.5 text-center ${
                                                        index === 1
                                                            ? "bg-primary/[0.025]"
                                                            : ""
                                                    }`}
                                                >
                                                    {typeof included ===
                                                    "boolean" ? (
                                                        <FeatureStatus
                                                            included={included}
                                                        />
                                                    ) : (
                                                        <span>{included}</span>
                                                    )}
                                                </td>
                                            ),
                                        )}
                                    </tr>
                                ))}
                            </>
                        ))}
                    </tbody>
                </table>
            </div>

            <p className="text-center text-xs text-muted-foreground">
                Need help choosing a plan? Get in touch with our team.
            </p>
        </div>
    );
}
