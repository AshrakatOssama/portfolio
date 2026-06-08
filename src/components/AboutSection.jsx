import { Briefcase, Code, User, Download, MapPin, Calendar, Award } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="relative py-20 sm:py-24 md:py-32 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse-subtle"></div>
        <div className="absolute bottom-1/3 left-1/4 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl animate-pulse-subtle" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
           Passionate about ensuring software quality through precise testing and continuous improvement
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Personal Info */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
                Passionate <span className="text-primary">Software Tester</span> & 
                <span className="text-gradient">QA Enthusiast</span>
              </h3>
              
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p className="text-base sm:text-lg">
                 Computer and Information Technology graduate with a strong focus on Software Testing and Quality Assurance.
I bring <span className="text-primary font-semibold">hands-on experience</span> in manual and automation testing,
ensuring applications are reliable, functional, and user-friendly.
                </p>
                
                <p className="text-base sm:text-lg">
                  Proficient in tools and technologie like <span className="text-primary font-semibold">Selenium WebDriver, TestNG, Postman, and Java,</span>, 
                  I specialize in identifying bugs, improving test coverage, and enhancing software performance. With strong attention to detail and analytical thinking,
                  I’m passionate about delivering high-quality digital products and seamless user experiences.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-6">
                <div className="text-center p-4 rounded-lg bg-card/30 backdrop-blur-sm border border-border/50">
                  <div className="text-xl sm:text-2xl font-bold text-primary">2+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-card/30 backdrop-blur-sm border border-border/50">
                  <div className="text-xl sm:text-2xl font-bold text-primary">+10</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Projects Built</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-card/30 backdrop-blur-sm border border-border/50 col-span-2 sm:col-span-1">
                  <div className="text-xl sm:text-2xl font-bold text-primary">A+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Graduation Grade</div>
                </div>
              </div>

              {/* Location & Contact Info */}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>Alexandria/Cairo, Egypt</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>Available for opportunities</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <a 
                href="#contact" 
                className="cosmic-button group px-6 py-3 text-center"
              >
                <span className="relative z-10">Get In Touch</span>
              </a>
              <a
                href="/ashrakat's cv.pdf" 
                download
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-primary/30 text-primary hover:bg-primary/10 hover:border-primary transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </div>

          {/* Right Column - Services/Skills Cards */}


                      <div className="gradient-border p-6 card-hover group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="font-semibold text-lg mb-2">Manual Testing</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                 Strong understanding of software testing life cycle (STLC) and software development life cycle (SDLC). Skilled in executing test cases, identifying defects, 
                 and ensuring product quality through detailed validation and verification processes.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-2 py-1 text-xs bg-purple-500/10 text-purple-500 rounded-full">Test Case Design & Execution</span>
                    <span className="px-2 py-1 text-xs bg-purple-500/10 text-purple-500 rounded-full">Exploratory Testing</span>
                    <span className="px-2 py-1 text-xs bg-purple-500/10 text-purple-500 rounded-full">Bug Reporting & Tracking (Jira)</span>
                  </div>
                </div>
              </div>
            </div>

                                  <div className="gradient-border p-6 card-hover group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="font-semibold text-lg mb-2">Automation Testing</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                 Focused on building robust and scalable automation frameworks to reduce manual effort and improve testing efficiency.
                  Strong understanding of test execution and reporting.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-2 py-1 text-xs bg-purple-500/10 text-purple-500 rounded-full">Selenium WebDriver</span>
                    <span className="px-2 py-1 text-xs bg-purple-500/10 text-purple-500 rounded-full">TestNG</span>
                    <span className="px-2 py-1 text-xs bg-purple-500/10 text-purple-500 rounded-full">Page Object Model (POM)</span>
                  </div>
                </div>
              </div>
            </div>
        <div className="gradient-border p-6 card-hover group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="font-semibold text-lg mb-2">API Testing</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Experienced in validating REST APIs to ensure reliability, security, and performance. Skilled in designing test cases, analyzing responses,
                     and handling different request methods.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-2 py-1 text-xs bg-green-500/10 text-green-500 rounded-full">Postman</span>
                    <span className="px-2 py-1 text-xs bg-green-500/10 text-green-500 rounded-full">REST Assured</span>
                    <span className="px-2 py-1 text-xs bg-green-500/10 text-green-500 rounded-full">JSON / XML Validation</span>
                  </div>
                </div>
              </div>
            </div>

          <div className="space-y-6">
            <div className="gradient-border p-6 card-hover group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="font-semibold text-lg mb-2">Frontend Development</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Specialized in React, TypeScript, and modern CSS frameworks. Creating responsive, 
                    interactive interfaces with clean code and optimal performance.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full">React</span>
                    <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full">TypeScript</span>
                    <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full">Tailwind</span>
                  </div>
                </div>
              </div>
            </div>



    

            {/* Achievement Highlight */}
            <div className="gradient-border p-6 card-hover group bg-gradient-to-r from-primary/5 to-purple-500/5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-gradient-to-r from-primary/20 to-purple-500/20">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="font-semibold text-lg mb-2">Recent Achievement</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    <span className="text-primary font-semibold">A+ Grade</span> on graduation project "SmartTrips" - 
                    A comprehensive travel website with personalized recommendations and booking system.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
