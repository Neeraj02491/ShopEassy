import React from 'react';
export default function Footer() {
    return (
        <footer className="bg-[#212121] text-white mt-10">

            {/* Main Footer */}
            <div className="max-w-362.5 mx-auto px-8 py-10">

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

                    {/* About */}
                    <div>
                        <h3 className="text-gray-400 text-xs mb-5">ABOUT</h3>
                        <ul className="space-y-2 text-sm font-semibold">
                            <li>Contact Us</li>
                            <li>About Us</li>
                            <li>Careers</li>
                            <li>ShopEassy Stories</li>
                            <li>Press</li>
                            <li>Corporate Information</li>
                        </ul>
                    </div>

                    {/* Group Companies */}
                    <div>
                        <h3 className="text-gray-400 text-xs mb-5">GROUP COMPANIES</h3>
                        <ul className="space-y-2 text-sm font-semibold">
                            <li>ShopEassy Fashion</li>
                            <li>ShopEassy Electronics</li>
                            <li>ShopEassy Home</li>
                        </ul>
                    </div>

                    {/* Help */}
                    <div>
                        <h3 className="text-gray-400 text-xs mb-5">HELP</h3>
                        <ul className="space-y-2 text-sm font-semibold">
                            <li>Payments</li>
                            <li>Shipping</li>
                            <li>Cancellation & Returns</li>
                            <li>FAQ</li>
                        </ul>
                    </div>

                    {/* Consumer Policy */}
                    <div>
                        <h3 className="text-gray-400 text-xs mb-5">CONSUMER POLICY</h3>
                        <ul className="space-y-2 text-sm font-semibold">
                            <li>Cancellation & Returns</li>
                            <li>Terms of Use</li>
                            <li>Security</li>
                            <li>Privacy</li>
                            <li>Sitemap</li>
                            <li>Grievance Redressal</li>
                            <li>Compliance</li>
                        </ul>
                    </div>

                    {/* Mail Us */}
                    <div className="lg:border-l border-gray-600 lg:pl-8">
                        <h3 className="text-gray-400 text-xs mb-5">Mail Us:</h3>

                        <p className="text-sm font-semibold leading-6">
                            ShopEassy Private Limited,
                            <br />
                            Customer Support Department,
                            <br />
                            India.
                        </p>

                        <h3 className="text-gray-400 text-xs mt-6 mb-3">
                            Social:
                        </h3>

                        <div className="flex gap-5 text-xl">
                            <a href="#" aria-label="Facebook">ⓕ</a>
                            <a href="#" aria-label="X">𝕏</a>
                            <a href="#" aria-label="YouTube">▶</a>
                            <a href="#" aria-label="Instagram">◎</a>
                        </div>
                    </div>

                    {/* Registered Office */}
                    <div>
                        <h3 className="text-gray-400 text-xs mb-5">
                            Registered Office Address:
                        </h3>

                        <p className="text-sm font-semibold leading-6">
                            ShopEassy Private Limited,
                            <br />
                            Registered Office,
                            <br />
                            Madhya Pradesh,
                            <br />
                            India.
                        </p>

                        <p className="text-sm mt-2">
                            CIN: Not Applicable
                        </p>
                    </div>

                </div>
            </div>

            {/* Bottom Section */}
            <div className="border-t border-gray-600">

                <div className="max-w-362.5 mx-auto px-8 py-7">

                    <div className="flex flex-wrap justify-between items-center gap-6">

                        <div className="flex flex-wrap gap-8 text-sm font-medium">
                            <span>🛍️ Become a Seller</span>
                            <span>📢 Advertise</span>
                            <span>🎁 Gift Cards</span>
                            <span>❔ Help Center</span>
                        </div>

                        <p className="text-sm text-gray-300">
                            © 2026 ShopEassy. All Rights Reserved.
                        </p>

                        {/* Payment Methods */}
                        <div className="flex flex-wrap gap-2 items-center">
                            {["VISA", "Mastercard", "RuPay", "UPI", "COD"].map((item) => (
                                <span
                                    key={item}
                                    className="bg-white text-gray-800 text-xs font-bold px-2 py-1 rounded"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>

                    </div>

                </div>
            </div>

        </footer>
    );
}
