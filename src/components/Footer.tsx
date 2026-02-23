import React from "react";

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800 dark:bg-gray-900 text-white py-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-lg font-semibold mb-4" >SVCT College</h3>
                        <p className="text-gray-300">
                            Excellence in Education, Innovation in Technology
                        </p>
                        <p className="text-gray-300 mt-2">
                            📍 Post Taluk, B.H.B Nagar, Sriperumbudur to Oragadam Highway Road Vadakal,Village,Pondur, Sriperumbudur, Tamil Nadu 602118
                        </p>
                        <p className="text-gray-300">
                            📞 +91 1234567890
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-gray-300">
                            <li>📚 Academic Programs</li>
                            <li>👥 Faculty</li>
                            <li>🎓 Admissions</li>
                            <li>📞 Contact Us</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
                        <div className="flex space-x-4 text-gray-300">
                            <span>📘 Facebook</span>
                            <span>🐦 Twitter</span>
                            <span>💼 LinkedIn</span>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-300">
                    <p>&copy; 2026 svct College. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
