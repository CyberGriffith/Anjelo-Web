import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { Button } from '../components/ui/Button';
import { LiquidGlassSurface } from '../components/ui/LiquidGlassSurface';
import { SITE_CONTENT } from '../content/siteContent';

export function ContactPage() {
  const { contact } = SITE_CONTENT.pages;
  const [fullName, setFullName] = useState('');
  const [contactDetail, setContactDetail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (fullName.trim().length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (contactDetail.trim().length < 5) {
      setErrorMessage('Please enter a valid phone number or email address.');
      return;
    }
    if (message.trim().length < 8) {
      setErrorMessage('Please enter a short message for our team.');
      return;
    }
    setErrorMessage('');
    setSubmitted(true);
  };

  return (
    <PageContainer
      kicker={contact.kicker}
      title={contact.title}
      lead={contact.lead}
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
        {/* Direct Contact Details */}
        <div className="lg:col-span-5 space-y-8">
          <div className="divide-y divide-ink-primary/10 border-t border-b border-ink-primary/10">
            <div className="py-5 flex items-start gap-3.5">
              <Phone
                size={18}
                className="text-ocean shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-[13px] font-medium text-ink-muted">Phone</p>
                <a
                  href={`tel:${SITE_CONTENT.contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex min-h-[44px] items-center text-[16px] font-medium text-ink-primary hover:text-ocean transition-colors tabular-nums"
                >
                  {SITE_CONTENT.contact.phone}
                </a>
              </div>
            </div>

            <div className="py-5 flex items-start gap-3.5">
              <Mail
                size={18}
                className="text-ocean shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-[13px] font-medium text-ink-muted">Email</p>
                <a
                  href={`mailto:${SITE_CONTENT.contact.email}`}
                  className="inline-flex min-h-[44px] items-center text-[16px] font-medium text-ink-primary hover:text-ocean transition-colors break-all"
                >
                  {SITE_CONTENT.contact.email}
                </a>
              </div>
            </div>

            <div className="py-5 flex items-start gap-3.5">
              <MapPin
                size={18}
                className="text-ocean shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-[13px] font-medium text-ink-muted">
                  Location
                </p>
                <p className="mt-1 text-[15.5px] leading-[1.6] text-ink-primary">
                  {SITE_CONTENT.contact.address}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-[14.5px] leading-[1.6] text-ink-secondary">
              Interested in enrolling yourself or a family member aged 65 to 70?
            </p>
            <Link
              to="/join"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-ocean hover:text-ocean-hover transition-colors"
            >
              <span>Proceed to Study Registration</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Message Form */}
        <div className="lg:col-span-7">
          <LiquidGlassSurface variant="panel" className="p-5 sm:p-8 lg:p-9">
            <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink-primary">
              Send a Message
            </h2>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-mint-mist/65 border border-white/85 p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ocean text-white">
                  <Check size={18} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink-primary">
                  Message Noted, {fullName.trim()}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-ink-secondary">
                  Thank you for reaching out. Because this preview does not yet
                  connect to a live mail server, you can contact the Ceylon
                  Healthspan office directly on{' '}
                  <a
                    href={`tel:${SITE_CONTENT.contact.phone.replace(/\s+/g, '')}`}
                    className="font-medium text-ocean underline underline-offset-2"
                  >
                    {SITE_CONTENT.contact.phone}
                  </a>{' '}
                  or{' '}
                  <a
                    href={`mailto:${SITE_CONTENT.contact.email}`}
                    className="font-medium text-ocean underline underline-offset-2"
                  >
                    {SITE_CONTENT.contact.email}
                  </a>
                  .
                </p>
                <div className="mt-5">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setContactDetail('');
                      setMessage('');
                    }}
                  >
                    Send Another Message
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[13.5px] font-medium text-ink-primary mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                    className="w-full h-11 rounded-xl bg-white/80 border border-ink-primary/12 px-4 text-[15px] text-ink-primary placeholder:text-ink-muted/65 focus:outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/20 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-detail"
                    className="block text-[13.5px] font-medium text-ink-primary mb-1.5"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="contact-detail"
                    type="text"
                    value={contactDetail}
                    onChange={(e) => setContactDetail(e.target.value)}
                    placeholder="+94 7X XXX XXXX or email address"
                    required
                    className="w-full h-11 rounded-xl bg-white/80 border border-ink-primary/12 px-4 text-[15px] text-ink-primary placeholder:text-ink-muted/65 focus:outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/20 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13.5px] font-medium text-ink-primary mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our research coordinators assist you?"
                    required
                    className="w-full rounded-xl bg-white/80 border border-ink-primary/12 px-4 py-3 text-[15px] text-ink-primary placeholder:text-ink-muted/65 focus:outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/20 transition-colors resize-none"
                  />
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="text-[13.5px] font-medium text-rose-700"
                  >
                    {errorMessage}
                  </p>
                )}

                <div className="pt-1">
                  <Button
                    type="submit"
                    size="lg"
                    variant="primary"
                    className="w-full sm:w-auto"
                  >
                    <span>Send Message</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Button>
                </div>
              </form>
            )}
          </LiquidGlassSurface>
        </div>
      </div>
    </PageContainer>
  );
}
