'use client'

import { useState } from "react"
import { motion } from "framer-motion"
import { PricingCard, ComparisonTable, FAQSection } from "@/components/pricing-card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { ChevronDown } from 'lucide-react'

const pricingTiers = [
  {
    name: "Hobby",
    description: "Perfect for side projects and learning",
    price: {
      monthly: 0,
      yearly: 0
    },
    features: [
      { text: "3 AI Images per day", included: true },
      { text: "Basic editing tools", included: true },
      { text: "Community support", included: true },
      { text: "1GB storage", included: true },
      { text: "Custom AI training", included: false },
      { text: "API access", included: false },
    ],
    buttonText: "Start for Free",
    badge: "Popular",
    image: "/placeholder.svg?height=200&width=200"
  },
  {
    name: "Pro",
    description: "For professional creators and artists",
    price: {
      monthly: 29,
      yearly: 290
    },
    features: [
      { text: "Unlimited AI Images", included: true },
      { text: "Advanced editing tools", included: true },
      { text: "Priority support", included: true },
      { text: "100GB storage", included: true },
      { text: "Custom AI training", included: true },
      { text: "API access (100k calls/mo)", included: true },
    ],
    buttonText: "Upgrade to Pro",
    highlighted: true,
    badge: "Best Value",
    image: "/placeholder.svg?height=200&width=200"
  },
  {
    name: "Enterprise",
    description: "For teams and businesses",
    price: {
      monthly: 99,
      yearly: 990
    },
    features: [
      { text: "Everything in Pro", included: true },
      { text: "Unlimited storage", included: true },
      { text: "24/7 Priority support", included: true },
      { text: "Custom AI models", included: true },
      { text: "Unlimited API calls", included: true },
      { text: "SSO & advanced security", included: true },
    ],
    buttonText: "Contact Sales",
    badge: "Custom",
    image: "/placeholder.svg?height=200&width=200"
  }
]

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="absolute inset-0 bg-grid-gray-200/50 bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)]" />
      
      <div className="relative container max-w-7xl py-24 space-y-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
            Simple, transparent pricing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your creative journey. All plans include updates and new AI features as they're released.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-full shadow-lg"
        >
          <Label htmlFor="billing-toggle" className="text-sm font-medium">
            Monthly billing
          </Label>
          <Switch
            id="billing-toggle"
            checked={isYearly}
            onCheckedChange={setIsYearly}
          />
          <div className="flex items-center gap-1.5">
            <Label htmlFor="billing-toggle" className="text-sm font-medium">
              Annual billing
            </Label>
            <span className="rounded-full bg-gradient-to-r from-primary/20 to-purple-600/20 px-3 py-1 text-sm font-medium text-primary">
              Save 20%
            </span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <PricingCard
                tier={tier}
                isYearly={isYearly}
                index={index}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-8"
        >
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">Compare Plans</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find the plan that's right for you
            </p>
          </div>
          <ComparisonTable />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-8"
        >
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">Frequently Asked Questions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about our pricing and products
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <FAQSection />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center space-y-4 bg-gradient-to-br from-primary/5 to-purple-600/5 rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">Need a Custom Solution?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our enterprise plan is perfect for larger organizations. Get in touch with our sales team to discuss your specific requirements and get a customized quote.
          </p>
          <Button size="lg" variant="default" className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white">
            Contact Sales
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground animate-bounce" />
        </motion.div>
      </div>
    </div>
  )
}

