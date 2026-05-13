import React, { useEffect } from 'react';
import { Route, Switch, useLocation } from 'wouter';

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}
import { LanguageProvider } from './i18n/context';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/index';
import { Services } from './pages/services';
import { ITConcierge } from './pages/it-concierge';
import { Pricing } from './pages/pricing';
import { About } from './pages/about';
import { Partners } from './pages/partners';
import { Contact } from './pages/contact';
import ClientsPage from './pages/clients';
import { Privacy } from './pages/privacy';
import { Terms } from './pages/terms';
import { Platforms } from './pages/platforms';
import { HostingPage } from './pages/services/hosting';
import { HardwarePage } from './pages/services/hardware';
import { BackupPage } from './pages/services/backup';
import { EmailPage } from './pages/services/email';
import { DomainsPage } from './pages/services/domains';
import { M365Page } from './pages/services/m365';
import { SecurityPage } from './pages/services/security';
import { WebPage } from './pages/services/web';
import { VoipPage } from './pages/services/voip';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ScrollToTop />
      <Layout>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/services" component={Services} />
          <Route path="/it-concierge" component={ITConcierge} />
          <Route path="/services/hosting" component={HostingPage} />
          <Route path="/services/hardware" component={HardwarePage} />
          <Route path="/services/backup" component={BackupPage} />
          <Route path="/services/email" component={EmailPage} />
          <Route path="/services/domains" component={DomainsPage} />
          <Route path="/services/m365" component={M365Page} />
          <Route path="/services/security" component={SecurityPage} />
          <Route path="/services/web" component={WebPage} />
          <Route path="/services/voip" component={VoipPage} />
          <Route path="/platforms" component={Platforms} />
          <Route path="/pricing" component={Pricing} />
          <Route path="/about" component={About} />
          <Route path="/partners" component={Partners} />
          <Route path="/contact" component={Contact} />
          <Route path="/clients" component={ClientsPage} />
          <Route path="/privacy" component={Privacy} />
          <Route path="/terms" component={Terms} />
          <Route>
            <div className="container" style={{ padding: '8rem 1rem', textAlign: 'center' }}>
              <h1>404</h1>
              <p>Page not found.</p>
              <a href="/" className="btn btn--primary" style={{ marginTop: '2rem', display: 'inline-block' }}>
                Go Home
              </a>
            </div>
          </Route>
        </Switch>
      </Layout>
    </LanguageProvider>
  );
}
