"use client";

import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const ContactSection = () => (
  <SectionWrapper id="contact" className="mx-auto min-h-screen max-w-7xl pb-24">
    <SectionHeader id="contact" className="relative top-0 mb-14 pt-24" title="Birga nima quramiz?" />
    <div className="mx-4 grid grid-cols-1 md:grid-cols-2">
      <Card className="rounded-xl bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl leading-tight md:text-3xl">Menga yozing</CardTitle>
          <p className="text-base text-muted-foreground">
            Yangi loyiha, amaliyot yoki ish taklifi bo‘lsa, xabar qoldiring. To‘g‘ridan-to‘g‘ri yozish ham mumkin:{" "}
            <a className="text-foreground underline underline-offset-4" href={`mailto:${config.email}`}>
              {config.email}
            </a>
          </p>
        </CardHeader>
        <CardContent>
          <ContactForm />
        </CardContent>
      </Card>
    </div>
  </SectionWrapper>
);

export default ContactSection;
