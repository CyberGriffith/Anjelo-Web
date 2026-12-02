import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Mail, Phone } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { Button } from '../components/ui/Button';
import { LiquidGlassSurface } from '../components/ui/LiquidGlassSurface';
import { SITE_CONTENT } from '../content/siteContent';

export function JoinStudyPage() {
  const navigate = useNavigate();
  const { join } = SITE_CONTENT.pages;
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const parsedAge = Number(age);

    if (fullName.trim().length < 2) {
      setErrorMessage('Please enter the participant’s full name.');
      return;
    }
    if (!age.trim() || Number.isNaN(parsedAge) || parsedAge < 18 || parsedAge > 110) {
      setErrorMessage('Please enter a valid age.');
      return;
    }
    if (phone.trim().length < 7 && email.trim().length < 5) {
      setErrorMessage('Please provide a phone number or email address.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setErrorMessage('');
    setSubmitted(true);
  };

  const parsedAgeValue = Number(age);
  const showAgeNote =
    age.trim() !== '' &&
    !Number.isNaN(parsedAgeValue) &&
    (parsedAgeValue < 65 || parsedAgeValue > 70);

  return (
    <PageContainer kicker={join.kicker} title={join.title} lead={join.lead}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
        {/* Verified Study Eligibility Summary */}
        <div className="lg:col-span-5 space-y-8">
          <dl className="divide-y divide-ink-primary/10 border-t border-b border-ink-primary/10">
            {join.highlights.map((item) => (
              <div key={item.label} className="py-4">
                <dt className="text-[13px] font-medium text-ink-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[15.5px] font-medium text-ink-primary">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="space-y-2.5 text-[14px] text-ink-secondary">
            <p className="font-medium text-ink-primary">
              Prefer to speak directly with a coordinator?
            </p>
            <div className="flex items-center gap-2.5">
              <Phone size={15} className="text-ocean shrink-0" aria-hidden="true" />
              <a
                href={`tel:${SITE_CONTENT.contact.phone.replace(/\s+/g, '')}`}
                className="hover:text-ocean transition-colors tabular-nums"
              >
                {SITE_CONTENT.contact.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail size={15} className="text-ocean shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${SITE_CONTENT.contact.email}`}
                className="hover:text-ocean transition-colors"
              >
                {SITE_CONTENT.contact.email}
              </a>
            </div>
          </div>
        </div>

        {/* Participant Registration Inquiry Form */}
        <div className="lg:col-span-7">
          <LiquidGlassSurface variant="panel" className="p-5 sm:p-8 lg:p-9">
            <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink-primary">
              Participant Registration Inquiry
            </h2>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-mint-mist/65 border border-white/85 p-5 sm:p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ocean text-white">
                  <Check size={18} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink-primary">
                  Thank you, {fullName.trim()}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-ink-secondary">
                  Your inquiry has been noted for this preview. To complete
                  registration with the Ceylon Healthspan clinical team, please
                  contact{' '}
                  <a
                    href={`tel:${SITE_CONTENT.contact.phone.replace(/\s+/g, '')}`}
                    className="font-medium text-ocean underline underline-offset-2"
                  >
                    {SITE_CONTENT.contact.phone}
                  </a>{' '}
                  or email{' '}
                  <a
                    href={`mailto:${SITE_CONTENT.contact.email}`}
                    className="font-medium text-ocean underline underline-offset-2"
                  >
                    {SITE_CONTENT.contact.email}
                  </a>
                  .
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => navigate('/')}
                  >
                    Return Home
                  </Button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setAge('');
                      setPhone('');
                      setEmail('');
                      setNotes('');
                    }}
                    className="min-h-[44px] px-2 text-sm font-medium text-ink-secondary hover:text-ink-primary cursor-pointer transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="join-name"
                      className="block text-[13.5px] font-medium text-ink-primary mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="join-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter full name"
                      required
                      className="w-full h-11 rounded-xl bg-white/80 border border-ink-primary/12 px-4 text-[15px] text-ink-primary placeholder:text-ink-muted/65 focus:outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/20 transition-colors"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <label
                      htmlFor="join-age"
                      className="block text-[13.5px] font-medium text-ink-primary mb-1.5"
                    >
                      Age
                    </label>
                    <input
                      id="join-age"
                      type="number"
                      min={18}
                      max={110}
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="65–70"
                      required
                      className="w-full h-11 rounded-xl bg-white/80 border border-ink-primary/12 px-4 text-[15px] text-ink-primary placeholder:text-ink-muted/65 focus:outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/20 transition-colors tabular-nums"
                    />
                  </div>
                </div>

                {showAgeNote && (
                  <p className="text-[13.5px] text-ocean">
                    Note: The current clinical study targets Sri Lankans aged 65
                    to 70, though you are welcome to inquire on behalf of an
                    eligible family member.
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="join-phone"
                      className="block text-[13.5px] font-medium text-ink-primary mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="join-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+94 7X XXX XXXX"
                      className="w-full h-11 rounded-xl bg-white/80 border border-ink-primary/12 px-4 text-[15px] text-ink-primary placeholder:text-ink-muted/65 focus:outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/20 transition-colors tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="join-email"
                      className="block text-[13.5px] font-medium text-ink-primary mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="join-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 rounded-xl bg-white/80 border border-ink-primary/12 px-4 text-[15px] text-ink-primary placeholder:text-ink-muted/65 focus:outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/20 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="join-notes"
                    className="block text-[13.5px] font-medium text-ink-primary mb-1.5"
                  >
                    Questions or Notes (Optional)
                  </label>
                  <textarea
                    id="join-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share any questions or preferred times to be contacted"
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
                    <span>Register Interest</span>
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
