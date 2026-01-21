import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/app/components/ui/accordion';

const faqs = [
  {
    question: 'How do shareable plans work?',
    answer: 'Shareable plans allow you to purchase a bulk number of day-passes that can be shared among your team members. Each team member can book coworking space days as needed, drawing from the shared pool of passes until they run out.',
  },
  {
    question: 'Can I add more team members later?',
    answer: 'Yes! You can add or remove team members at any time from your admin dashboard. The number of team members you can add depends on your plan tier.',
  },
  {
    question: 'What happens to unused day-passes?',
    answer: 'Day-passes are valid for the duration specified in your plan (6-8 months depending on tier). Contact us for custom plans with rollover options.',
  },
  {
    question: 'Can we upgrade or downgrade our plan?',
    answer: "Absolutely! You can upgrade to a larger plan at any time, and we'll prorate the difference. When downgrading, changes take effect at your next billing cycle.",
  },
  {
    question: 'Which WorkBuddy locations are included?',
    answer: 'All shareable plans include access to any WorkBuddy coworking location across Singapore. Check our locations page for the full list of available spaces.',
  },
  {
    question: 'How does billing work for shareable plans?',
    answer: 'You pay upfront for your chosen plan. Larger teams can request custom billing terms including monthly invoicing and purchase orders.',
  },
  {
    question: 'Is there a cancellation policy?',
    answer: 'We offer a 30-day money-back guarantee. After that, your plan remains active for its full term, but you can choose not to renew.',
  },
  {
    question: 'Can team members book multiple days at once?',
    answer: 'Yes, team members can book multiple consecutive days or individual days throughout the week at any of our Singapore locations. Admins can set booking policies and limits if needed.',
  },
];

export function FAQ() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-[#004677]">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about shareable plans
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-gray-200 rounded-xl px-6 data-[state=open]:shadow-md transition-shadow"
            >
              <AccordionTrigger className="text-left hover:no-underline py-6">
                <span className="text-lg pr-4 text-[#004677]">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}