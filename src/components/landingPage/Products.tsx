import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../ui/card";

import { BookOpen, Package, Users } from "lucide-react";

const products = [
    {
        title: "Online Courses",
        description:
            "Create engaging, video-based courses with interactive content that keeps students coming back.",
        icon: BookOpen,
        features: [
            "Unlimited video hosting with adaptive streaming",
            "Quizzes, assignments, and certificates",
            "Drip content scheduling for perfect pacing",
            "Student progress tracking and analytics",
        ],
        href: "/courses",
        buttonText: "Start Creating Courses",
        styles: {
            card: "hover:border-indigo-400",
            iconContainer:
                "bg-indigo-100 group-hover:bg-indigo-500",
            icon: "text-indigo-600 group-hover:text-white",
            bullet: "marker:text-indigo-600",
            button: "bg-indigo-600 hover:bg-indigo-700",
        },
    },
    {
        title: "Digital Products",
        description:
            "Sell ebooks, templates, guides, and downloadable resources with instant delivery.",
        icon: Package,
        features: [
            "Secure file hosting and instant downloads",
            "Product bundles and upsell funnels",
            "License key generation for software",
            "Automatic updates for versioned content",
        ],
        href: "/digital-products",
        buttonText: "Launch Digital Products",
        styles: {
            card: "hover:border-purple-400",
            iconContainer:
                "bg-purple-100 group-hover:bg-purple-500",
            icon: "text-purple-600 group-hover:text-white",
            bullet: "marker:text-purple-600",
            button: "bg-purple-600 hover:bg-purple-700",
        },
    },
    {
        title: "Communities",
        description:
            "Build membership sites and private communities where your audience can connect and grow.",
        icon: Users,
        features: [
            "Discussion forums and member directories",
            "Tiered membership levels and recurring billing",
            "Live events and exclusive content feeds",
            "Email automation & marketing funnels",
            "Affiliate program & discount coupons",
        ],
        href: "/communities",
        buttonText: "Build Your Community",
        styles: {
            card: "hover:border-teal-400",
            iconContainer:
                "bg-teal-100 group-hover:bg-teal-500",
            icon: "text-teal-600 group-hover:text-white",
            bullet: "marker:text-teal-600",
            button: "bg-teal-600 hover:bg-teal-700",
        },
    },
];

export default function Products() {
    return (
        <section className="bg-gradient-to-b from-slate-50 to-white px-4 py-16 sm:px-6 md:py-24">
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
                        Everything You Need to{" "}
                        <span className="text-indigo-600">
                            Monetize Your Expertise
                        </span>
                    </h2>

                    <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600 md:text-xl">
                        From online courses to digital products and
                        thriving communities—launch, manage, and
                        scale your business all in one place.
                    </p>
                </div>

                {/* Product Cards */}
                <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {products.map((product) => {
                        const Icon = product.icon;

                        return (
                            <Card
                                key={product.title}
                                className={`group flex h-full flex-col overflow-hidden border-2 border-slate-200 bg-white transition-all duration-300 hover:shadow-xl ${product.styles.card}`}
                            >
                                <CardHeader className="pb-4">

                                    {/* Product Icon */}
                                    <div
                                        className={`mb-4 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300 ${product.styles.iconContainer}`}
                                    >
                                        <Icon
                                            className={`h-8 w-8 transition-colors duration-300 ${product.styles.icon}`}
                                        />
                                    </div>

                                    {/* Product Title */}
                                    <div className="flex flex-wrap items-center gap-2">
                                        <CardTitle className="text-2xl font-bold text-slate-900">
                                            {product.title}
                                        </CardTitle>

                                        {product.comingSoon && (
                                            <span className="rounded-full bg-purple-100 px-2.5 py-1 text-xs font-medium text-purple-700">
                                                Coming soon
                                            </span>
                                        )}
                                    </div>

                                    {/* Product Description */}
                                    <CardDescription className="min-h-0 text-base leading-relaxed text-slate-600 lg:min-h-[96px]">
                                        {product.description}
                                    </CardDescription>
                                </CardHeader>

                                {/* Product Features */}
                                <CardContent className="flex-1 text-slate-700">
                                    <ul
                                        className={`list-outside list-disc space-y-3 pl-5 text-left ${product.styles.bullet}`}
                                    >
                                        {product.features.map(
                                            (feature) => (
                                                <li
                                                    key={feature}
                                                    className="pl-1 leading-relaxed"
                                                >
                                                    {feature}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </CardContent>

                                {/* CTA Button */}
                                <CardFooter className="mt-auto pt-6">
                                    <a
                                        href={product.href}
                                        className={`flex w-full items-center justify-center rounded-lg px-4 py-3 text-center font-semibold text-white transition-colors duration-200 ${product.styles.button}`}
                                    >
                                        {product.buttonText}
                                    </a>
                                </CardFooter>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}