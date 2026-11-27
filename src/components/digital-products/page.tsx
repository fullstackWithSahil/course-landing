import {
    Package,
    Download,
    Lock,
    TrendingUp,
    Zap,
    FileText,
    Shield,
    Sparkles,
    ArrowRight,
    CheckCircle,
    Key,
    RefreshCw,
    Layers,
    BarChart3,
    DollarSign,
    Calendar,
    Award,
    Upload,
    Globe,
} from "lucide-react";

export default function DigitalProductsPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative py-24 px-6 bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500 rounded-full blur-3xl animate-pulse"></div>
                </div>

                <div className="max-w-5xl mx-auto relative z-10 text-center">
                    <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-6">
                        <span className="text-sm font-semibold text-white">
                            Digital Products
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        Sell Digital Products Without the Tech Headaches
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-300 leading-relaxed mb-8">
                        Sell ebooks, templates, guides, software, and
                        downloadable resources with instant delivery and secure
                        hosting.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="https://app.trywhiteowl.com/onboarding"
                            className="bg-white hover:bg-slate-100 text-slate-900 font-bold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center justify-center">
                            Start Selling Products
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </a>
                        {/*<button className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 border-2 border-white/30 hover:border-white/50 inline-flex items-center justify-center">
                            <Package className="w-5 h-5 mr-2" />
                            See Examples
                        </button>*/}
                    </div>
                </div>
            </section>

            {/* The Problem Section */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                        Tired of cobbling together payment processors, file
                        hosts, and delivery systems?
                    </h2>
                    <div className="prose prose-lg max-w-none text-slate-700 space-y-4">
                        <p className="text-xl leading-relaxed">
                            Managing digital product sales shouldn't require
                            juggling multiple tools and services.{" "}
                            <strong>
                                You deserve a simple, all-in-one solution.
                            </strong>
                        </p>
                        <p className="text-lg leading-relaxed">
                            With Whiteowl, you get secure file hosting,
                            instant delivery, and complete sales management—all
                            in one professional platform.
                        </p>
                        <p className="text-lg leading-relaxed">
                            Focus on creating great products.{" "}
                            <strong>We'll handle everything else.</strong>
                        </p>
                    </div>

                    <div className="mt-12 grid md:grid-cols-3 gap-6">
                        <div className="text-center p-6 bg-slate-50 rounded-xl">
                            <div className="text-4xl mb-3">❌</div>
                            <p className="font-bold text-slate-900">
                                No Manual Delivery
                            </p>
                        </div>
                        <div className="text-center p-6 bg-slate-50 rounded-xl">
                            <div className="text-4xl mb-3">❌</div>
                            <p className="font-bold text-slate-900">
                                No Complex Setup
                            </p>
                        </div>
                        <div className="text-center p-6 bg-slate-50 rounded-xl">
                            <div className="text-4xl mb-3">✅</div>
                            <p className="font-bold text-slate-900">
                                Automated & Secure
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Product Types */}
            <section className="py-20 px-6 bg-slate-50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                            Sell Any Type of Digital Product
                        </h2>
                        <p className="text-xl text-slate-600">
                            From ebooks to software licenses—we've got you
                            covered
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="text-4xl mb-4">📚</div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">
                                Ebooks & Guides
                            </h3>
                            <p className="text-slate-600 text-sm">
                                PDF guides, ebooks, workbooks, and written
                                resources
                            </p>
                        </div>

                        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="text-4xl mb-4">🎨</div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">
                                Templates & Tools
                            </h3>
                            <p className="text-slate-600 text-sm">
                                Design templates, spreadsheets, checklists, and
                                productivity tools
                            </p>
                        </div>

                        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="text-4xl mb-4">💻</div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">
                                Software & Plugins
                            </h3>
                            <p className="text-slate-600 text-sm">
                                Apps, plugins, code libraries, and digital tools
                            </p>
                        </div>

                        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="text-4xl mb-4">🎵</div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">
                                Audio & Media
                            </h3>
                            <p className="text-slate-600 text-sm">
                                Music tracks, sound effects, video assets, and
                                media files
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Features Grid */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                            Everything You Need to Sell Digital Products
                        </h2>
                        <p className="text-xl text-slate-600">
                            Professional tools for effortless digital product
                            sales
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                                <Download className="w-8 h-8 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Instant Delivery
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                Customers receive download links immediately
                                after purchase. No manual work, no
                                delays—completely automated.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mb-6">
                                <Lock className="w-8 h-8 text-pink-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Secure File Hosting
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                Your files are protected with encryption and
                                secure access controls. Only paying customers
                                can download.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6">
                                <Key className="w-8 h-8 text-indigo-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                License Key Generation
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                Automatically generate unique license keys for
                                software products with activation and validation
                                systems.
                            </p>
                        </div>

                        {/* Feature 4 */}
                        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mb-6">
                                <Layers className="w-8 h-8 text-teal-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Product Bundles
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                Create bundles that combine multiple products at
                                a discounted price. Increase average order value
                                effortlessly.
                            </p>
                        </div>

                        {/* Feature 5 */}
                        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
                                <RefreshCw className="w-8 h-8 text-orange-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Version Management
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                Update products and automatically notify
                                customers. Version control keeps everyone on the
                                latest release.
                            </p>
                        </div>

                        {/* Feature 6 */}
                        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                                <Zap className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Upsell Funnels
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                Offer complementary products at checkout to
                                maximize revenue per customer with smart
                                upselling.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Product Management */}
            <section className="bg-slate-50 py-12 md:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-3 lg:gap-12">
            
                        {/* Content */}
                        <div className="lg:col-span-1">
                            <h2 className="mb-6 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
                                Simple Product Management
                            </h2>
            
                            <p className="mb-8 text-lg leading-relaxed text-slate-600">
                                Upload, organize, and manage your digital
                                products with an intuitive dashboard.
                            </p>
            
                            <div className="space-y-6">
                                {/* File Upload */}
                                <div className="flex items-start gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100">
                                        <Upload className="h-6 w-6 text-purple-600" />
                                    </div>
            
                                    <div>
                                        <h3 className="mb-1 text-lg font-semibold text-slate-900">
                                            Easy File Upload
                                        </h3>
                                        <p className="leading-relaxed text-slate-600">
                                            Easily drag and drop your files.
                                            Support for PDFs, ZIPs, videos,
                                            audio, and more.
                                        </p>
                                    </div>
                                </div>
            
                                {/* Product Pages */}
                                <div className="flex items-start gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink-100">
                                        <Globe className="h-6 w-6 text-pink-600" />
                                    </div>
            
                                    <div>
                                        <h3 className="mb-1 text-lg font-semibold text-slate-900">
                                            Beautiful Product Pages
                                        </h3>
                                        <p className="leading-relaxed text-slate-600">
                                            Showcase your products with stunning
                                            sales pages that convert visitors
                                            into customers.
                                        </p>
                                    </div>
                                </div>
            
                                {/* Access Control */}
                                <div className="flex items-start gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100">
                                        <Shield className="h-6 w-6 text-indigo-600" />
                                    </div>
            
                                    <div>
                                        <h3 className="mb-1 text-lg font-semibold text-slate-900">
                                            Access Control
                                        </h3>
                                        <p className="leading-relaxed text-slate-600">
                                            Set download limits, expiration
                                            dates, and access restrictions to
                                            protect your products.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
            
                        {/* Dashboard Image */}
                        <div className="min-w-0 lg:col-span-2">
                            <img
                                src="https://assets.trywhiteowl.com/landingpage/digital-products.png"
                                alt="WhiteOwl digital product management dashboard"
                                className="h-auto w-full rounded-xl object-contain"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
            
                    </div>
                </div>
            </section>

            {/* Customer Experience */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                            Seamless Customer Experience
                        </h2>
                        <p className="text-xl text-slate-600">
                            From purchase to download in seconds
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center shrink-0">
                                    <Zap className="w-6 h-6 text-purple-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-1">
                                        Instant Access
                                    </h3>
                                    <p className="text-slate-600">
                                        Customers get immediate download access
                                        after payment. No waiting, no manual
                                        approval.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center shrink-0">
                                    <FileText className="w-6 h-6 text-pink-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-1">
                                        Purchase History
                                    </h3>
                                    <p className="text-slate-600">
                                        Customers can re-download products
                                        anytime from their account dashboard.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center shrink-0">
                                    <Award className="w-6 h-6 text-indigo-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-1">
                                        Professional Receipts
                                    </h3>
                                    <p className="text-slate-600">
                                        Automated invoices and receipts sent via
                                        email for every purchase.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center shrink-0">
                                    <RefreshCw className="w-6 h-6 text-teal-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-1">
                                        Automatic Updates
                                    </h3>
                                    <p className="text-slate-600">
                                        When you update products, customers get
                                        notified and can download the latest
                                        version.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                                    <Download className="w-6 h-6 text-orange-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-1">
                                        Multiple Download Options
                                    </h3>
                                    <p className="text-slate-600">
                                        Direct download, cloud storage sync, or
                                        email delivery—give customers choices.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                                    <Shield className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-1">
                                        Secure Links
                                    </h3>
                                    <p className="text-slate-600">
                                        Unique, expiring download links prevent
                                        unauthorized sharing and piracy.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Analytics & Insights */}
            <section className="py-20 px-6 bg-slate-50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                            Track Performance & Optimize Sales
                        </h2>
                        <p className="text-xl text-slate-600">
                            Powerful analytics to grow your digital product
                            business
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-xl p-8 border border-slate-200">
                            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                                <BarChart3 className="w-8 h-8 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Sales Analytics
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                Track revenue, conversion rates, and sales
                                trends. Know what's selling and what's not.
                            </p>
                        </div>

                        <div className="bg-white rounded-xl p-8 border border-slate-200">
                            <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mb-6">
                                <TrendingUp className="w-8 h-8 text-pink-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Customer Insights
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                Understand your customers with purchase history,
                                lifetime value, and behavior data.
                            </p>
                        </div>

                        <div className="bg-white rounded-xl p-8 border border-slate-200">
                            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6">
                                <Sparkles className="w-8 h-8 text-indigo-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Product Performance
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                See which products are your best sellers and
                                optimize your catalog accordingly.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6 bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Ready to Sell Your Digital Products?
                        </h2>
                        <p className="text-xl text-slate-300 leading-relaxed mb-8">
                            Join creators earning passive income with their
                            digital products
                        </p>
                    </div>

                    <div className="text-center">
                        <p className="text-xl text-slate-300 mb-6">
                            Questions about selling digital products?
                        </p>
                        <a
                            href="https://cal.com/whiteowl/consultancy"
                            className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 border-2 border-white/30 hover:border-white/50 inline-flex items-center"
                        >
                            <Calendar className="w-5 h-5 mr-2" />
                            Book a Free Consultation
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
