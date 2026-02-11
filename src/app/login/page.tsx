'use client';

import Link from 'next/link';

export default function LoginPage() {
    return (
        <div className="container mx-auto px-4 py-16" id="login">
            <div className="flex flex-col md:flex-row bg-white rounded-lg shadow-lg overflow-hidden max-w-4xl mx-auto">

                {/* Side 1: Welcome Back */}
                <div className="w-full md:w-5/12 bg-primary p-8 flex flex-col justify-center items-center text-white">
                    <h3 className="text-3xl font-bold mb-4 text-center">Welcome Back!</h3>
                    <p className="text-center text-gray-200">
                        To keep connected with us please login with your personal info
                    </p>
                </div>

                {/* Side 2: Login Form */}
                <div className="w-full md:w-7/12 p-8 md:p-12">
                    <h3 className="text-3xl font-bold text-center mb-2 text-primary">Account Login</h3>
                    <p className="text-center text-gray-500 mb-8">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque, sequi.
                    </p>

                    <form className="flex flex-col gap-4 max-w-xs mx-auto">
                        <input
                            type="text"
                            placeholder="User Name"
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />

                        <button className="w-full bg-primary text-white py-2 rounded hover:bg-primary-dark transition-colors font-bold mt-4">
                            LOG IN
                        </button>

                        <div className="text-center mt-4 text-sm text-gray-600">
                            Forgot Password? <Link href="#" className="text-primary hover:underline">Click Here</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
