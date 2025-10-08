import { Shield, Award, Users, TrendingUp, Phone, Mail, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[700px] flex items-center justify-center bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 text-center">
          <div className="mb-8 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20">
            <Shield className="w-5 h-5" />
            <span className="text-sm font-medium tracking-wide">Professional Safety Consulting</span>
          </div>
          
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight" data-testid="text-hero-title">
            S.A.F.E.
          </h1>
          
          <p className="text-2xl sm:text-3xl lg:text-4xl font-medium mb-4 text-primary-foreground/90">
            Safety Awareness For Excellence
          </p>
          
          <p className="text-lg sm:text-xl mb-8 text-primary-foreground/80 max-w-2xl mx-auto">
            Led by <span className="font-semibold">Ankit Rathore</span>
          </p>
          
          <p className="text-base sm:text-lg mb-12 text-primary-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Delivering comprehensive safety solutions and training programs to ensure industrial excellence and workplace safety across India
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary" 
              className="text-base px-8 py-6 h-auto"
              onClick={scrollToContact}
              data-testid="button-get-started"
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-base px-8 py-6 h-auto bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20"
              onClick={scrollToContact}
              data-testid="button-contact-us"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-foreground" data-testid="text-about-title">
              About S.A.F.E.
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We are dedicated to promoting safety awareness and excellence in industrial environments. Our expert-led programs ensure your workforce operates with the highest safety standards.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="hover-elevate transition-all duration-300" data-testid="card-value-expertise">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-foreground">Expert Guidance</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Professional safety consulting backed by industry expertise
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate transition-all duration-300" data-testid="card-value-compliance">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-foreground">Compliance</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ensuring adherence to all safety regulations and standards
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate transition-all duration-300" data-testid="card-value-training">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-foreground">Training Programs</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Comprehensive safety training for all workforce levels
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate transition-all duration-300" data-testid="card-value-excellence">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-foreground">Continuous Improvement</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Building a culture of safety excellence and awareness
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-foreground" data-testid="text-services-title">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive safety solutions tailored to your industry needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover-elevate transition-all duration-300" data-testid="card-service-consulting">
              <CardContent className="p-8">
                <div className="w-12 h-12 mb-6 rounded-md bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-4 text-foreground">Safety Consulting</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Expert analysis and recommendations to identify hazards, assess risks, and implement effective safety management systems for your organization.
                </p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Risk Assessment & Analysis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Safety Management Systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Compliance Audits</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate transition-all duration-300" data-testid="card-service-training">
              <CardContent className="p-8">
                <div className="w-12 h-12 mb-6 rounded-md bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-4 text-foreground">Safety Training</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Customized training programs designed to educate your workforce on safety protocols, emergency procedures, and best practices for workplace safety.
                </p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Industrial Safety Programs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Emergency Response Training</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Workplace Hazard Recognition</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate transition-all duration-300" data-testid="card-service-implementation">
              <CardContent className="p-8">
                <div className="w-12 h-12 mb-6 rounded-md bg-primary/10 flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-4 text-foreground">Safety Implementation</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  End-to-end support for implementing safety protocols, procedures, and culture transformation to achieve excellence in workplace safety.
                </p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Safety Culture Development</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Process Safety Management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>Continuous Monitoring</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-foreground" data-testid="text-why-choose-title">
              Why Choose S.A.F.E.
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Trusted partner for safety excellence across industries
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="stat-experience">
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-3">10+</div>
              <p className="text-lg font-medium text-foreground mb-2">Years Experience</p>
              <p className="text-sm text-muted-foreground">In safety consulting</p>
            </div>
            
            <div className="text-center" data-testid="stat-clients">
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-3">500+</div>
              <p className="text-lg font-medium text-foreground mb-2">Training Sessions</p>
              <p className="text-sm text-muted-foreground">Conducted successfully</p>
            </div>
            
            <div className="text-center" data-testid="stat-industries">
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-3">50+</div>
              <p className="text-lg font-medium text-foreground mb-2">Industries Served</p>
              <p className="text-sm text-muted-foreground">Across various sectors</p>
            </div>
            
            <div className="text-center" data-testid="stat-certified">
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-3">100%</div>
              <p className="text-lg font-medium text-foreground mb-2">Certified Programs</p>
              <p className="text-sm text-muted-foreground">Industry recognized</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 sm:px-8 lg:px-12 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-foreground" data-testid="text-contact-title">
              Get In Touch
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to enhance your workplace safety? Contact us today for a consultation
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Card data-testid="card-contact-info">
                <CardContent className="p-8">
                  <h3 className="font-serif text-2xl font-semibold mb-8 text-foreground">Contact Information</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4" data-testid="contact-address">
                      <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Office Address</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          Vashad Bhawan<br />
                          Udaipur - 313004<br />
                          Rajasthan, India
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4" data-testid="contact-owner">
                      <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Users className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Proprietor</h4>
                        <p className="text-muted-foreground">Ankit Rathore</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-border">
                    <h4 className="font-semibold text-foreground mb-3">Business Registration</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      GSTIN: 08AAACH7354K1ZB
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Place of Supply: Rajasthan
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div>
              <Card data-testid="card-contact-message">
                <CardContent className="p-8">
                  <h3 className="font-serif text-2xl font-semibold mb-8 text-foreground">Get In Touch</h3>
                  
                  <div className="space-y-6">
                    <div className="bg-muted/50 border border-border rounded-md p-8">
                      <Shield className="w-16 h-16 mx-auto mb-6 text-primary" />
                      <h4 className="font-semibold text-foreground mb-4 text-center text-lg">Professional Safety Consulting</h4>
                      <p className="text-muted-foreground mb-6 leading-relaxed text-center">
                        For inquiries about our services, training programs, or safety consulting, please visit our office or send us your requirements.
                      </p>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-center gap-3 text-sm">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="text-muted-foreground">Visit us at Vashad Bhawan, Udaipur</span>
                        </div>
                        <div className="flex items-center justify-center gap-3 text-sm">
                          <Mail className="w-4 h-4 text-primary" />
                          <span className="text-muted-foreground">Write to us for detailed information</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-primary/5 border border-primary/20 rounded-md p-6">
                      <h4 className="font-semibold text-foreground mb-3 text-sm">Office Hours</h4>
                      <p className="text-sm text-muted-foreground mb-2">Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p className="text-sm text-muted-foreground">Saturday: 9:00 AM - 1:00 PM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-card border-t border-card-border py-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-primary" />
                <h3 className="font-serif text-2xl font-bold text-foreground">S.A.F.E.</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Safety Awareness For Excellence - Your trusted partner in building safer workplaces and fostering a culture of safety excellence.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Safety Consulting</li>
                <li>Training Programs</li>
                <li>Implementation Support</li>
                <li>Compliance Audits</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} S.A.F.E. - Safety Awareness For Excellence. Led by Ankit Rathore. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
