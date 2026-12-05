import { Link } from "wouter";
import { CalendarDays, CheckCircle2, Clock, Tag, User, Users, Video } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePageMeta } from "@/hooks/use-page-meta";

/**
 * «تعلم مع صهيب» — live Zoom mini-course page: "تكلم بثقة".
 *
 * Static page, no database and no payment code. Registration goes to an
 * external Stripe payment link. Every launch detail lives in COURSE below
 * and stays `null` until it is decided: the page then shows "coming soon"
 * text, hides the booking button, and asks search engines not to index it.
 * To launch, fill in the values — nothing else needs to change.
 */
const COURSE = {
  /** Price in USD per person. null = not announced yet. */
  priceUsd: 75 as number | null,
  /** Date and time shown to visitors (Amman time). */
  dateLabel: "السبت 20 مارس 2027، 6:00 م بتوقيت عمان" as string | null,
  /** Total seats. null = not shown. */
  seats: 5 as number | null,
  /** Stripe Payment Link (https://buy.stripe.com/...). null = booking closed. */
  paymentUrl: null as string | null,
};

/** Private one-to-one option. Price and details are shown only once decided. */
const PRIVATE = {
  /** Price in USD, e.g. 150. null = "announced soon". Not final yet. */
  priceUsd: null as number | null,
};

const DURATION_LABEL = "3 ساعات مباشرة على Zoom";

const AUDIENCE = [
  "تتوتر في الاجتماعات أو المقابلات أو العروض.",
  "تعرف ما تريد قوله لكن الكلام يضيع أو يطول.",
  "تريد بداية قوية وترتيبا واضحا لأفكارك.",
];

const OUTCOMES = [
  "بداية قوية لأي كلام.",
  "قالب من أربع خطوات لترتيب الفكرة.",
  "تمارين للصوت والنفس قبل أن تتكلم.",
  "ملاحظات مباشرة على أدائك.",
  "خطة 7 أيام للتطبيق.",
];

const HOURS = [
  { title: "الساعة الأولى", body: "التوتر، الصوت، وأول عشر ثوان." },
  { title: "الساعة الثانية", body: "أخطاء تضعف هيبتك، وقوالب ترتيب الفكرة." },
  { title: "الساعة الثالثة", body: "تتكلم 60 ثانية وتأخذ ملاحظة، ثم خطتك." },
];

const NEEDS = ["جهاز بكاميرا وميكروفون.", "مكان هادئ.", "ورقة وقلم."];

const FAQ = [
  { q: "هل أحتاج خبرة؟", a: "لا. الدورة للمبتدئين." },
  {
    q: "هل الدورة تكفي لأصبح خطيبا؟",
    a: "لا. هي تعطيك أدوات لمواقف العمل والحياة اليومية. للمنصة والجمهور الكبير تأتي دورة أطول لاحقا.",
  },
];

function BookingButton({ className }: { className?: string }) {
  if (COURSE.paymentUrl) {
    return (
      <Button asChild size="lg" className={className} data-testid="button-book-course">
        <a href={COURSE.paymentUrl} target="_blank" rel="noopener noreferrer">
          احجز مقعدك{COURSE.priceUsd != null ? ` — ${COURSE.priceUsd}$` : ""}
        </a>
      </Button>
    );
  }
  return (
    <Button size="lg" className={className} disabled data-testid="button-book-course">
      التسجيل يفتح قريبا
    </Button>
  );
}

export default function SuhaibSpeakWithConfidencePage() {
  const open = Boolean(COURSE.paymentUrl);

  usePageMeta({
    title: "تكلم بثقة في الاجتماعات والمقابلات والعروض",
    description:
      "دورة مباشرة على Zoom مدتها ثلاث ساعات. تتدرب وتتكلم وتأخذ ملاحظات على أدائك مع صهيب الخوالدة.",
    canonicalPath: "/suhaib/speak-with-confidence",
    // Hidden from search engines until registration is actually open.
    noindex: !open,
  });

  const facts = [
    { icon: Video, text: DURATION_LABEL },
    { icon: CalendarDays, text: COURSE.dateLabel ?? "الموعد يعلن قريبا" },
    ...(COURSE.seats != null
      ? [{ icon: Users, text: `${COURSE.seats} ${COURSE.seats <= 10 ? "مقاعد" : "مقعدا"} فقط` }]
      : []),
    ...(COURSE.priceUsd != null ? [{ icon: Tag, text: `${COURSE.priceUsd}$ للشخص` }] : []),
  ];

  return (
    <AppShell containerClassName="container mx-auto px-6 py-10">
      <div dir="rtl" className="max-w-3xl mx-auto space-y-10" data-testid="page-suhaib-speak">
        <header className="space-y-4 text-start">
          <p className="text-sm font-semibold text-primary">تعلم مع صهيب</p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold leading-snug">
            تكلم بثقة في الاجتماعات والمقابلات والعروض
          </h1>
          <p className="text-lg text-foreground/80">
            ثلاث ساعات مباشرة على Zoom في مجموعة صغيرة. تتدرب وتتكلم وتأخذ ملاحظات.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/80">
            {facts.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-primary" aria-hidden />
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <BookingButton className="rounded-full" />
        </header>

        <section aria-labelledby="audience-h" className="space-y-3">
          <h2 id="audience-h" className="font-serif text-2xl font-bold">هل هذه الدورة لك؟</h2>
          <ul className="space-y-2">
            {AUDIENCE.map((t) => (
              <li key={t} className="flex gap-2 items-start text-foreground/85">
                <CheckCircle2 className="w-5 h-5 mt-0.5 text-primary shrink-0" aria-hidden />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="outcomes-h" className="space-y-3">
          <h2 id="outcomes-h" className="font-serif text-2xl font-bold">ماذا ستخرج به</h2>
          <ul className="list-disc ms-6 space-y-1.5 text-foreground/85">
            {OUTCOMES.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        <section aria-labelledby="hours-h" className="space-y-3">
          <h2 id="hours-h" className="font-serif text-2xl font-bold flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" aria-hidden />
            كيف ستكون الساعات الثلاث
          </h2>
          <div className="grid gap-3 md:grid-cols-3">
            {HOURS.map((h) => (
              <Card key={h.title} className="rounded-2xl">
                <CardContent className="p-5 space-y-1.5">
                  <h3 className="font-bold">{h.title}</h3>
                  <p className="text-sm text-foreground/80">{h.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section aria-labelledby="trainer-h" className="space-y-3">
          <h2 id="trainer-h" className="font-serif text-2xl font-bold">من يدربك</h2>
          <p className="text-foreground/85 leading-relaxed">
            صهيب الخوالدة مدرب خطابة في برنامج بكلمة، ومؤلف كراسة المتحدث المؤثر (2026).
          </p>
        </section>

        <section aria-labelledby="private-h" className="space-y-3">
          <h2 id="private-h" className="font-serif text-2xl font-bold flex items-center gap-2">
            <User className="w-5 h-5 text-primary" aria-hidden />
            تفضل جلسة خاصة؟
          </h2>
          <p className="text-foreground/85 leading-relaxed">
            جلسة فردية معك وحدك، بلا جمهور. تتدرب على موقفك أنت: اجتماع أو مقابلة أو عرض.
            مناسبة لمن يفضل الخصوصية.
          </p>
          <p className="text-sm text-foreground/80">
            {PRIVATE.priceUsd != null ? `${PRIVATE.priceUsd}$. ` : "السعر والتفاصيل يعلنان قريبا. "}
            التسجيل يفتح بعد الدورة الجماعية. تنقل الجلسة مرة واحدة بإشعار قبلها بـ 24 ساعة على الأقل.
          </p>
        </section>

        <section aria-labelledby="needs-h" className="space-y-3">
          <h2 id="needs-h" className="font-serif text-2xl font-bold">ما تحتاجه</h2>
          <ul className="list-disc ms-6 space-y-1.5 text-foreground/85">
            {NEEDS.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        <section aria-labelledby="faq-h" className="space-y-3">
          <h2 id="faq-h" className="font-serif text-2xl font-bold">أسئلة شائعة</h2>
          <dl className="space-y-4">
            {FAQ.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-bold">{q}</dt>
                <dd className="text-foreground/85 mt-1">{a}</dd>
              </div>
            ))}
            <div>
              <dt className="font-bold">ماذا عن الإلغاء والاسترداد؟</dt>
              <dd className="text-foreground/85 mt-1 space-y-1.5">
                <p>
                  إذا لم يسجل ثلاثة مشاركين على الأقل قبل الموعد بثلاثة أيام، نلغي الدورة
                  ونرد المبلغ كاملا، أو تنقل مقعدك إلى دورة قادمة.
                </p>
                <p>
                  يمكنك استرداد المبلغ كاملا حتى 48 ساعة قبل الموعد. بعدها لا استرداد، لكن
                  يمكن نقل مقعدك إلى دورة قادمة. التأخر أو الغياب لا يعاد فيه المبلغ.
                </p>
                <p>
                  وتسري أيضا{" "}
                  <Link href="/terms" className="text-primary underline underline-offset-4">
                    الشروط والأحكام
                  </Link>.
                </p>
              </dd>
            </div>
          </dl>
        </section>

        <footer className="pt-2">
          <BookingButton className="rounded-full" />
        </footer>
      </div>
    </AppShell>
  );
}
