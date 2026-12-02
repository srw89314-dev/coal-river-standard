# Lead tracker

Use [lead-tracker.csv](lead-tracker.csv) for inquiries. Keep real client rows out of GitHub after this example. Copy the file to private storage before the first real lead, and delete the EXAMPLE row there.

The header row in GitHub is the column list. The second row is an example only.

## Columns

| Column | What to enter |
| --- | --- |
| date_received | Date the Netlify form arrived |
| name | Name from the form |
| business | Business name |
| email | Address to reply to |
| source | Usually `website-inquiry`; otherwise the referral value |
| needs | Selected needs[] values |
| package_interest | Package or care plan that fits, or `custom` |
| status | One of the statuses below |
| quote_amount | Dollar total quoted, blank until quoted |
| founding_offer_used | `y` or `n` |
| next_action | Next email step |
| next_action_date | Date that step is due |
| notes | Scope facts. No passwords, card details, or private customer records |

## Statuses

| Status | Meaning |
| --- | --- |
| new | Form received, reply not sent |
| replied | First email sent |
| quoted | Written quote sent |
| won | Quote approved, agreement signed, and starting payment received |
| lost | Client declined, or no reply after the three-business-day follow-up and a decision to close |

Move a row forward only. A won project is not put back to quoted.

## Founding-offer slots

The build discount has 5 slots total.

Founding client offer: 20% off one-time website builds for the first 5 clients. In exchange we ask for a short testimonial and permission to show the finished site in our portfolio.

Count a slot as used only when status is `won` and founding_offer_used is `y`. A quoted `y` holds a slot while the quote is open. If that row becomes `lost`, the slot returns to the pool. Do not quote a sixth discounted build.

The care founding discount is separate: 20% off the first year of a care plan. It does not consume one of the five build slots. Note a care plan in `notes` when it is part of the quote.

## Reply timing

We reply within one business day. If there is no reply, send one follow-up after 3 business days, then stop.
