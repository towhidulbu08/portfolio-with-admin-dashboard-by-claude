import { prisma } from "@/lib/prisma";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Stack from "@/components/sections/Stack";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";

// Rendered per-request so admin dashboard edits show up immediately, and so
// the build doesn't need a live database connection to succeed.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [profile, skills, experience, projects, education, certificates, services] = await Promise.all([
    prisma.profile.findFirst(),
    prisma.skill.findMany({ orderBy: { order: "asc" } }),
    prisma.experience.findMany({ orderBy: { startDate: "desc" } }),
    prisma.project.findMany({ orderBy: { order: "asc" } }),
    prisma.education.findMany({ orderBy: { startDate: "desc" } }),
    prisma.certificate.findMany({ orderBy: { order: "asc" } }),
    prisma.service.findMany({ orderBy: { order: "asc" } }),
  ]);

  if (!profile) {
    return (
      <main className="flex min-h-screen items-center justify-center p-8 text-center font-mono text-muted">
        Run <code className="mx-2 text-signal">npm run seed</code> to create your profile, then reload.
      </main>
    );
  }

  return (
    <>
      <Navbar fullName={profile.fullName} />
      <main>
        <Hero
          fullName={profile.fullName}
          title={profile.title}
          tagline={profile.tagline}
          heroIntro={profile.heroIntro}
          resumeUrl={profile.resumeUrl}
          yearsExperience={profile.yearsExperience}
        />
        <About aboutCurrent={profile.aboutCurrent} aboutFuture={profile.aboutFuture} location={profile.location} />
        <Stack skills={skills} />
        <Experience items={experience} />
        <Projects projects={projects} />
        <Education education={education} certificates={certificates} />
        <Services services={services} />
        <Contact email={profile.email} phone={profile.phone} whatsapp={profile.whatsapp} location={profile.location} />
      </main>
      <Footer
        fullName={profile.fullName}
        githubUrl={profile.githubUrl}
        linkedinUrl={profile.linkedinUrl}
        twitterUrl={profile.twitterUrl}
        websiteUrl={profile.websiteUrl}
      />
    </>
  );
}
