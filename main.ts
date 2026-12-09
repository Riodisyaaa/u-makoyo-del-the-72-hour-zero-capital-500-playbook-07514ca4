import * as fs from "node:fs";

const playbook = `72-HOUR $0-TO-$500 PLAYBOOK
H0-4 Upwork: Shopify owner whose contact form 404s, losing orders. Fix form + test checkout, $100 on delivery. Send: "Hi [name], your contact form 404s - I fix it and test checkout today for $100."
H4-16 Fiverr: indie app maker launching Friday, no landing page. One-page waitlist page, $125. Gig: "I will build your launch landing page in 12 hours." Reply: "Send logo + copy, live in 12h, $125 on delivery."
H16-36 Contra: Etsy seller, 200 listings, no bulk-price tool. CSV bulk-price editor, $150. Pitch: "I built a CSV bulk editor for Etsy sellers - $150, in a day, pay after it edits 50 listings."
H36-56 Upwork: local gym, booking page breaks on phones. Mobile booking fix, $75. Send: "Your booking page fails on mobile - fixed today, $75 on delivery."
H56-72 Fiverr: newsletter writer, no archive page. Searchable archive page, $50. Same gig as step 2.
Total $100+$125+$150+$75+$50=$500 in 72h. $0 upfront: AI assistant writes the code, you test and deliver.`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", playbook, "utf8");
