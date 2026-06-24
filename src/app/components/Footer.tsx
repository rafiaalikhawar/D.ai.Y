"use client"
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Pricing</h3>
            <ul className="space-y-2">
              <li><Link href="#">Plans</Link></li>
              <li><Link href="#">Compare</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Sign In</h3>
            <ul className="space-y-2">
              <li><Link href="#">Login</Link></li>
              <li><Link href="#">Forgot Password</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Sign Up</h3>
            <ul className="space-y-2">
              <li><Link href="#">Create Account</Link></li>
              <li><Link href="#">Benefits</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">How It Works</h3>
            <ul className="space-y-2">
              <li><Link href="#">Process</Link></li>
              <li><Link href="#">FAQs</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Editor</h3>
            <ul className="space-y-2">
              <li><Link href="#">Launch Editor</Link></li>
              <li><Link href="#">Tutorials</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center">
          <p>&copy; 2023 D.ai.Y. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
