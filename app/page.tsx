"use client"

import { useState, useCallback } from "react"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { Categories } from "@/components/categories"
import { Seguros } from "@/components/seguros"
import { Security } from "@/components/security"
import { Budget } from "@/components/budget"
import { Urgencias } from "@/components/urgencias"
import { MiNegocio } from "@/components/mi-negocio"
import { Plans } from "@/components/plans"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton, ProModal, ClientModal } from "@/components/modals"

export default function Home() {
  const [proOpen, setProOpen] = useState(false)
  const [clientOpen, setClientOpen] = useState(false)

  const openPro = useCallback(() => setProOpen(true), [])
  const closePro = useCallback(() => setProOpen(false), [])
  const openClient = useCallback(() => setClientOpen(true), [])
  const closeClient = useCallback(() => setClientOpen(false), [])

  return (
    <>
      <Navbar onOpenClientModal={openClient} onOpenProModal={openPro} />
      <Hero onOpenClientModal={openClient} onOpenProModal={openPro} />
      <HowItWorks />
      <Categories onOpenClientModal={openClient} />
      <Seguros />
      <Security />
      <Budget />
      <Urgencias onOpenClientModal={openClient} />
      <MiNegocio />
      <Plans onOpenProModal={openPro} />
      <Testimonials />
      <FAQ />
      <CTASection onOpenClientModal={openClient} onOpenProModal={openPro} />
      <Footer />
      <WhatsAppButton />
      <ProModal open={proOpen} onClose={closePro} />
      <ClientModal open={clientOpen} onClose={closeClient} />
    </>
  )
}
