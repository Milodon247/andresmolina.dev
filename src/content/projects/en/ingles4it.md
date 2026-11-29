---
title: Ingles4IT
summary: My side project teaching English to Spanish-speaking IT professionals, built and run as code, from serverless hosting to generated video reels and automated publishing.
since: 2026
siteUrl: https://ingles4it.com/?utm_source=andresmolina.dev&utm_medium=referral
technologies: [DevSecOps, Cloud, Automation, Cloudflare, Supabase, Terraform, GitHub Actions, Remotion]
---

Ingles4IT teaches the English used in real IT work (interviews, dailies, incidents, code reviews
and emails) through 2, 4 and 6-month programs that combine a video course with one-to-one video
sessions, plus free content: a blog, a level test, a pronunciation checker and daily reels and
posts on Instagram, TikTok, YouTube and Facebook. The platform behind it is built with the same
practices as the rest of my work:

- **Hosting**: static site on Cloudflare Pages with serverless functions, Supabase with the database
  in the EU, and Cloudflare Turnstile against bots.
- **Reels as code**: scripts in JSON validated with zod, voice generated with Azure Speech
  multilingual text-to-speech and video rendered with Remotion.
- **Automated publishing**: scheduled GitHub Actions publish to Instagram, Facebook, YouTube and
  TikTok through their official APIs, with OAuth and PKCE, tokens stored as encrypted secrets and no
  long-lived keys (Azure login through OIDC).
- **Infrastructure as code**: Terraform for Cloudflare and Azure, with a plan on every pull request
  and apply on merge.
- **Analytics without cookies**: Cloudflare Web Analytics and an automated weekly report.
- **Privacy by design**: no tracking cookies, and privacy policies in Spanish and English.
