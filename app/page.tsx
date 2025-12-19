"use client"

import Image from "next/image"
import { Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import ContactForm from "@/components/contact-form"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Portfolio() {
  return (
    <div className="min-h-screen">
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Hero/About Section */}
      <section className="container mx-auto px-4 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 animate-gradient" />
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto relative">
          <div className="order-2 md:order-1 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Aakriti Mehrotra
            </h1>
            <p className="text-xl text-muted-foreground mb-6">Computer Science Student & Full-Stack Developer</p>
            <p className="text-lg leading-relaxed mb-8">
              I'm a passionate computer science student at Vellore Institute of Technology with a strong foundation in
              full-stack development, AI/ML, and Web3 technologies. I thrive on building innovative solutions that
              bridge the gap between cutting-edge technology and real-world applications. From developing cross-platform
              mobile apps to creating AI-powered educational tools, I bring creativity and technical expertise to every
              project.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="default" className="group">
                <a href="https://github.com/AakritiMeh" target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                  GitHub
                </a>
              </Button>
              <Button asChild variant="outline" className="group bg-transparent">
                <a href="https://linkedin.com/in/aakriti-mehrotra" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  LinkedIn
                </a>
              </Button>
              <Button asChild variant="outline" className="group bg-transparent">
                <a href="mailto:aakriti.meh.2004@gmail.com">
                  <Mail className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  Email
                </a>
              </Button>
            </div>
          </div>
          <div className="order-1 md:order-2 animate-fade-in-up animation-delay-200">
            <div className="relative aspect-[3/4] max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-lg blur-xl opacity-50 animate-pulse-slow" />
              <Image
                src="/images/whatsapp-20image-202025-12-17-20at-207.jpeg"
                alt="Aakriti Mehrotra"
                fill
                className="object-cover rounded-lg relative z-10 shadow-2xl hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="border-t border-border bg-gradient-to-b from-transparent to-muted/30">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 animate-fade-in-up">Experience</h2>
            <div className="space-y-8">
              <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-100 border-l-4 border-l-primary">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-semibold">Strategy Technology and Transformation, Intern</h3>
                      <p className="text-muted-foreground">Comviva, A Tech Mahindra Company</p>
                    </div>
                    <span className="text-sm text-muted-foreground whitespace-nowrap">May 2025 – June 2025</span>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>
                      Engineered cross-platform app development using Spring Boot (Java) for backend APIs and React
                      Native for frontend
                    </li>
                    <li>Applied strong UI/UX design sensibilities and created developer-focused documentation</li>
                    <li>Delivered technical presentation with app demo to upper management</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-200 border-l-4 border-l-accent">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-semibold">Backend Intern</h3>
                      <p className="text-muted-foreground">Daira Edtech</p>
                    </div>
                    <span className="text-sm text-muted-foreground whitespace-nowrap">Dec 2024 – Feb 2025</span>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>
                      Implemented and tested robust APIs, integrating Gemini AI capabilities to enhance backend
                      operations
                    </li>
                    <li>
                      Collaborated with frontend team to ensure smooth integration and deliver polished final product
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-300 border-l-4 border-l-secondary">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-semibold">Project Based Intern</h3>
                      <p className="text-muted-foreground">CyberTeam</p>
                    </div>
                    <span className="text-sm text-muted-foreground whitespace-nowrap">Jan 2025 – Mar 2025</span>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Developed 8+ reusable frontend components using React.js, reducing development time</li>
                    <li>Contributed to UI/UX design process, influencing color palette and layout decisions</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="border-t border-border">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 animate-fade-in-up">Featured Projects</h2>
            <div className="grid gap-6">
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-100 group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="pt-6 relative">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold">Banking Finance Dashboard</h3>
                    <Button variant="ghost" size="icon" asChild className="hover:bg-primary/10">
                      <a
                        href="https://github.com/AakritiMeh/Banking-Finance-Dashboard"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    </Button>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Cleaned and modeled 3,000+ rows of banking data to analyze loan performance and customer segments.
                    Designed an interactive Power BI dashboard presenting insights on default risk, deposit behavior,
                    and high-value customer groups.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="secondary"
                      className="bg-primary/20 text-foreground hover:bg-primary/30 transition-colors"
                    >
                      Power BI
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-accent/20 text-foreground hover:bg-accent/30 transition-colors"
                    >
                      MySQL
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-secondary/20 text-foreground hover:bg-secondary/30 transition-colors"
                    >
                      Data Analytics
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-primary/20 text-foreground hover:bg-primary/30 transition-colors"
                    >
                      Python
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-200 group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="pt-6 relative">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold">KitaabGhar</h3>
                    <Button variant="ghost" size="icon" asChild className="hover:bg-accent/10">
                      <a href="https://github.com/AakritiMeh/itutor" target="_blank" rel="noopener noreferrer">
                        <Github className="w-5 h-5" />
                      </a>
                    </Button>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    AI-powered educational platform that performs deep semantic analysis on text-heavy documents (PDFs)
                    to automatically structure content. Converts summarized text into animated educational videos by
                    sourcing relevant visuals through web scraping (100+ images).
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="secondary"
                      className="bg-accent/20 text-foreground hover:bg-accent/30 transition-colors"
                    >
                      Python
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-primary/20 text-foreground hover:bg-primary/30 transition-colors"
                    >
                      PyGame
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-secondary/20 text-foreground hover:bg-secondary/30 transition-colors"
                    >
                      AI/ML
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-accent/20 text-foreground hover:bg-accent/30 transition-colors"
                    >
                      NLP
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-primary/20 text-foreground hover:bg-primary/30 transition-colors"
                    >
                      MongoDB
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-250 group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="pt-6 relative">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold">Pharma Agentic AI</h3>
                  </div>

                  <p className="text-muted-foreground mb-4">
                    Architected an Agentic AI system to automate pharmaceutical market intelligence by coordinating
                    specialized agents (FDA, Patent, Clinical Trials) for cross-domain analysis. Engineered LLM-driven
                    pipelines to transform structured data into actionable strategic insights and risk assessments.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="secondary"
                      className="bg-primary/20 text-foreground hover:bg-primary/30 transition-colors"
                    >
                      Agentic AI
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-accent/20 text-foreground hover:bg-accent/30 transition-colors"
                    >
                      Python
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-secondary/20 text-foreground hover:bg-secondary/30 transition-colors"
                    >
                      Data Cleaning
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-primary/20 text-foreground hover:bg-primary/30 transition-colors"
                    >
                      CrewAI (LangGraph)
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-accent/20 text-foreground hover:bg-accent/30 transition-colors"
                    >
                      Groq LLM
                    </Badge>
                  </div>
                </CardContent>
              </Card>


              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-300 group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="pt-6 relative">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold">Journify</h3>
                    <Button variant="ghost" size="icon" asChild className="hover:bg-secondary/10">
                      <a href="https://github.com/AakritiMeh/Journify" target="_blank" rel="noopener noreferrer">
                        <Github className="w-5 h-5" />
                      </a>
                    </Button>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Full-stack flight booking system with role-based access and admin approval workflows. Implemented an
                    intelligent chatbot with 15+ predefined questions and proactive query support.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="secondary"
                      className="bg-secondary/20 text-foreground hover:bg-secondary/30 transition-colors"
                    >
                      React.js
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-primary/20 text-foreground hover:bg-primary/30 transition-colors"
                    >
                      Node.js
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-accent/20 text-foreground hover:bg-accent/30 transition-colors"
                    >
                      Express.js
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-secondary/20 text-foreground hover:bg-secondary/30 transition-colors"
                    >
                      MongoDB
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="border-t border-border bg-gradient-to-b from-muted/30 to-transparent">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 animate-fade-in-up">Achievements</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-100 border-l-4 border-l-primary">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Flipkart Grid 7.0</h3>
                  <p className="text-sm text-muted-foreground">Semi-finalist</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-200 border-l-4 border-l-accent">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">GSSoC '25</h3>
                  <p className="text-sm text-muted-foreground">Contributor at Girlscript Summer of Code 2025</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-300 border-l-4 border-l-secondary">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">EthMumbai</h3>
                  <p className="text-sm text-muted-foreground">Finalist — Top 63 out of 1000+ submissions</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-400 border-l-4 border-l-primary">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">S5 Of Nights And Weekends</h3>
                  <p className="text-sm text-muted-foreground">Selected Participant — Completed Project KitaabGhar</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="border-t border-border">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 animate-fade-in-up">Technical Skills</h2>
            <div className="space-y-6">
              <div className="animate-fade-in-up animation-delay-100">
                <h3 className="font-semibold mb-3">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {["C/C++", "Python", "Java", "JavaScript", "HTML", "CSS", "Solidity"].map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="animate-fade-in-up animation-delay-200">
                <h3 className="font-semibold mb-3">Frameworks & Libraries</h3>
                <div className="flex flex-wrap gap-2">
                  {["React.js", "Node.js", "Express.js", "Spring Boot", "React Native", "Next.js"].map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="hover:bg-accent hover:text-accent-foreground transition-all hover:scale-110"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="animate-fade-in-up animation-delay-300">
                <h3 className="font-semibold mb-3">Databases</h3>
                <div className="flex flex-wrap gap-2">
                  {["MongoDB", "MySQL", "SQL", "IPFS", "GunJS"].map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="hover:bg-secondary hover:text-secondary-foreground transition-all hover:scale-110"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="animate-fade-in-up animation-delay-400">
                <h3 className="font-semibold mb-3">AI & Data Analytics</h3>
                <div className="flex flex-wrap gap-2">
                  {["LLMs", "NLP", "Power BI", "pandas", "numpy", "scikit-learn", "matplotlib"].map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="animate-fade-in-up animation-delay-500">
                <h3 className="font-semibold mb-3">Tools & Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {["Git", "GitHub", "Linux", "Figma", "Canva", "Hardhat", "Web3.js", "Ethers.js"].map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="hover:bg-accent hover:text-accent-foreground transition-all hover:scale-110"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="border-t border-border bg-gradient-to-b from-transparent to-muted/30">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-2xl mx-auto animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-4 text-center">Get In Touch</h2>
            <p className="text-center text-muted-foreground mb-12">
              Interested in collaboration or have a project in mind? Feel free to reach out!
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© 2025 Aakriti Mehrotra. All rights reserved.</p>
            <div className="flex gap-4">
              <a
                href="tel:+918299397706"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                +91 8299397706
              </a>
              <a
                href="mailto:aakriti.meh.2004@gmail.com"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                aakriti.meh.2004@gmail.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
