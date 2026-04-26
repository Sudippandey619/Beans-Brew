import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What are your opening hours?',
    answer:
      "We're open Monday to Friday from 7am to 8pm, Saturday from 8am to 9pm, and Sunday from 8am to 6pm. Holiday hours may vary - check our social media for updates.",
  },
  {
    question: 'Do you offer dairy-free or vegan options?',
    answer:
      'Absolutely! We have oat, almond, soy, and coconut milk alternatives available for all drinks at no extra charge. Our menu also features a dedicated vegan section with plant-based snacks and pastries.',
  },
  {
    question: 'Can I order online for pickup?',
    answer:
      "Yes! Simply browse our menu, add items to your cart, and choose Pickup at checkout. You'll receive a notification when your order is ready to collect.",
  },
  {
    question: 'Do you cater events or offer bulk orders?',
    answer:
      "We love catering! Whether it's a corporate meeting, birthday party, or wedding, we offer custom coffee and pastry packages. Contact us at hello@brewandbean.com for a quote.",
  },
  {
    question: 'Where do you source your coffee beans?',
    answer:
      "We work directly with sustainable farms in Ethiopia, Colombia, and Guatemala. Every batch is roasted in-house to highlight each origin's unique flavour profile.",
  },
  {
    question: 'Is there Wi-Fi available?',
    answer:
      'Yes, complimentary high-speed Wi-Fi is available for all customers. We also have plenty of power outlets so you can work comfortably.',
  },
];

export const FAQSection = () => {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container-main px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Got questions? We've got answers. If you don't find what you're
            looking for, feel free to contact us.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl px-6 border-none shadow-sm"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};
