 'use client'

import { Check, Minus, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface PricingFeature {
  text: string
  included: boolean
}

interface PricingTier {
  name: string
  description: string
  price: {
    monthly: number
    yearly: number
  }
  features: PricingFeature[]
  buttonText: string
  highlighted?: boolean
  badge?: string
}

export function PricingCard({
  tier,
  isYearly,
  index
}: {
  tier: PricingTier
  isYearly: boolean
  index: number
}) {
  const price = isYearly ? tier.price.yearly : tier.price.monthly
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className={`relative overflow-hidden ${
        tier.highlighted 
          ? 'border-primary shadow-lg shadow-primary/20 dark:shadow-primary/10' 
          : ''
      }`}>
        {tier.badge && (
          <Badge
            variant="default"
            className="absolute top-4 right-4"
          >
            {tier.badge}
          </Badge>
        )}
        {tier.highlighted && (
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary/50" />
        )}
        <CardHeader className="space-y-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              {tier.highlighted && <Sparkles className="w-5 h-5 text-primary" />}
              <h3 className="text-2xl font-bold">{tier.name}</h3>
            </div>
            <p className="text-sm text-muted-foreground">{tier.description}</p>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold">${price}</span>
            <span className="text-muted-foreground">/{isYearly ? 'year' : 'month'}</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <ul className="space-y-3 text-sm">
            {tier.features.map((feature, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (index * 0.1) + (i * 0.05) }}
                className="flex items-center gap-2"
              >
                <Check className={`h-4 w-4 ${
                  feature.included ? 'text-primary' : 'text-muted-foreground'
                }`} />
                <span className={feature.included ? '' : 'text-muted-foreground line-through'}>
                  {feature.text}
                </span>
              </motion.li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Button 
            className="relative w-full group"
            variant={tier.highlighted ? "default" : "outline"}
            size="lg"
          >
            <span className="relative z-10">{tier.buttonText}</span>
            {tier.highlighted && (
              <span className="absolute inset-0 bg-gradient-to-r from-primary/50 to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

export function ComparisonTable() {
  const features = [
    {
      name: "AI Image Generation",
      description: "Generate unique images using AI",
      hobby: true,
      pro: true,
      enterprise: true
    },
    {
      name: "Export Formats",
      description: "Available file formats for export",
      hobby: true,
      pro: true,
      enterprise: true
    },
    {
      name: "Custom Training",
      description: "Train AI on your own images",
      hobby: false,
      pro: true,
      enterprise: true
    },
    {
      name: "API Access",
      description: "Programmatic access to AI features",
      hobby: false,
      pro: false,
      enterprise: true
    },
    {
      name: "Analytics",
      description: "Track usage and performance",
      hobby: false,
      pro: true,
      enterprise: true
    }
  ]

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[300px]">Features</TableHead>
            <TableHead className="text-center">Hobby</TableHead>
            <TableHead className="text-center">Pro</TableHead>
            <TableHead className="text-center">Enterprise</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {features.map((feature) => (
            <TableRow key={feature.name}>
              <TableCell className="font-medium">
                <div className="space-y-0.5">
                  <div>{feature.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {feature.description}
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-center">
                {feature.hobby ? (
                  <Check className="h-4 w-4 text-primary mx-auto" />
                ) : (
                  <Minus className="h-4 w-4 text-muted-foreground mx-auto" />
                )}
              </TableCell>
              <TableCell className="text-center">
                {feature.pro ? (
                  <Check className="h-4 w-4 text-primary mx-auto" />
                ) : (
                  <Minus className="h-4 w-4 text-muted-foreground mx-auto" />
                )}
              </TableCell>
              <TableCell className="text-center">
                {feature.enterprise ? (
                  <Check className="h-4 w-4 text-primary mx-auto" />
                ) : (
                  <Minus className="h-4 w-4 text-muted-foreground mx-auto" />
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export function FAQSection() {
  const faqs = [
    {
      question: "How does the AI image generation work?",
      answer: "Our AI system uses state-of-the-art machine learning models to generate unique images based on your descriptions. You can further customize and edit these images using our advanced tools."
    },
    {
      question: "Can I upgrade or downgrade my plan at any time?",
      answer: "Yes! You can upgrade or downgrade your plan at any time. When upgrading, you'll be charged the prorated amount for the remainder of your billing cycle."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express) and PayPal. For Enterprise plans, we also support wire transfers and purchase orders."
    },
    {
      question: "Is there a limit to how many images I can generate?",
      answer: "The number of images you can generate depends on your plan. The Hobby plan includes 3 images per day, while Pro and Enterprise plans offer unlimited image generation."
    }
  ]

  return (
    <Accordion type="single" collapsible className="w-full">
      {faqs.map((faq, index) => (
        <AccordionItem key={index} value={`item-${index}`}>
          <AccordionTrigger>{faq.question}</AccordionTrigger>
          <AccordionContent>{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
