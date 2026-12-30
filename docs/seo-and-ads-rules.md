# SEO and advertising rules for this site

Checked 31 December 2026 against the primary sources linked below. Rules change: re-check before a campaign.

## What the platforms require

| Topic | Rule | How the site meets it |
|---|---|---|
| `#` in URLs | Google: do not use fragments to load different content. Ordinary section links are fine. No Meta or Google Ads page we read bans `#`. | Every page has a real path. Internal links no longer add `#`. |
| Third-party code | No Meta or Google Ads page we read bans it. The limits are on what data it collects. | No pixel, analytics or tag manager. Google Maps is the only embed. |
| Content without JavaScript | Google recommends pre-rendering because not all bots run JavaScript. | Each route is built as complete HTML. |
| Link previews | Meta lists JPEG, PNG and GIF for `og:image:type`. | One 1200 x 630 JPEG with an absolute address. |
| Missing pages | Google: return a real 404. | `404.html` with status 404 and `noindex`. |
| Working destination | Google Ads: the page must work, be crawlable by AdsBot, and stay on the advertised domain. | No redirects or blocked crawlers. |
| Reviews markup | Google: not for a business's own reviews. | None used. |
| FAQ rich results | Removed from Google Search in May 2026. | No FAQ markup. |

## Rules for ad text

- Meta: do not state or imply that the reader has a condition. "Knee replacement consultations in Chromepet" is fine. "Do you have knee pain?" is not.
- Meta: no outcome promised within a set time without a qualifier.
- Google Ads: health is a sensitive category, so remarketing lists, customer match and lookalikes are not available.
- Meta Business Tools terms: do not send health information through the pixel. If a pixel is ever added, it needs a clear notice on each page and an updated privacy policy. Never send the doctor, service or message from a form.

## NMC guidelines, 6 October 2026 (No. R-13014/01/2024-Ethics)

These bind the doctors and the hospital, whatever the ad platform allows.

- 3.2: posts should show the doctor's name, qualifications, registration status and SMR/NMR number.
- 7.2: AI promotional content must say it is AI. AI must not create a patient's image.
- 8.1(ii): doctors must not solicit patients or engage a third party to market their services.
- 8.1(iii): no numbers of patients treated, success rates or personal achievements.
- 8.1(iv): no doctor endorsement of a device or product.
- 8.1(ix): awards and rankings need the method, date and awarding body.
- 8.3 and 9.1: a hospital may publish factual information and a doctor directory with qualifications, registration details and availability.

## Sources

- Google: [JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [URL structure](https://developers.google.com/search/docs/crawling-indexing/url-structure), [Local business markup](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- Google Ads: [Destination requirements](https://support.google.com/adspolicy/answer/6368661), [Personalised advertising](https://support.google.com/adspolicy/answer/143465)
- Meta: [Personal attributes](https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/), [Health and wellness](https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness/), [Sharing tags](https://developers.facebook.com/docs/sharing/webmasters/), [Business Tools terms](https://www.facebook.com/legal/terms/businesstools)
- NMC: [Notice](https://nmc.org.in/whats-new/download/1874), [text copy](https://medicaldialogues.in/pdf_upload/2026/10/07/nmc-guidelines-on-ethical-advertising-and-public-communication-478642.pdf)

Not verified: Meta's help pages on prohibited health information and data-sharing limits did not load.
