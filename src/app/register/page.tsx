'use client';

import Link from 'next/link';

export default function RegisterPage() {
    return (
        <div className="container mx-auto px-4 py-16" id="register">
            <div className="flex flex-col md:flex-row bg-white rounded-lg shadow-lg overflow-hidden max-w-4xl mx-auto">

                {/* Side 1: Register Banner */}
                <div className="w-full md:w-5/12 bg-primary p-8 flex flex-col justify-center items-center text-white">
                    <h3 className="text-3xl font-bold mb-4 text-center">Register</h3>
                    <p className="text-center text-gray-200">
                        Enter your personal details and start your journey with us
                    </p>
                </div>

                {/* Side 2: Register Form */}
                <div className="w-full md:w-7/12 p-8 md:p-12">
                    <h3 className="text-3xl font-bold text-center mb-8 text-primary">Create Account</h3>

                    <form className="flex flex-col gap-4 max-w-xs mx-auto">
                        <input
                            type="text"
                            placeholder="Name"
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                            type="text"
                            placeholder="User Name"
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                            type="tel"
                            placeholder="Phone"
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />

                        <button className="w-full bg-primary text-white py-2 rounded hover:bg-primary-dark transition-colors font-bold mt-4">
                            SIGN UP
                        </button>

                        <div className="text-center mt-4 text-sm text-gray-600">
                            Already have an account? <Link href="/login" className="text-primary hover:underline">Login</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
