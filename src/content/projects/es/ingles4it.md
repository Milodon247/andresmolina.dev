---
title: Ingles4IT
summary: Mi proyecto paralelo para enseñar inglés a profesionales de TI hispanohablantes, construido y operado como código, del hosting serverless a los reels en video y su publicación automática.
since: 2026
siteUrl: https://ingles4it.com/?utm_source=andresmolina.dev&utm_medium=referral
technologies: [DevSecOps, Cloud, Automatización, Cloudflare, Supabase, Terraform, GitHub Actions, Remotion]
---

Ingles4IT enseña el inglés que se usa de verdad en el trabajo de TI (entrevistas, dailies,
incidentes, code reviews y emails) con programas de 2, 4 y 6 meses que combinan un curso en video y
sesiones 1-1 por videollamada, además de contenido gratuito: blog, test de nivel, verificador de
pronunciación y reels y posts diarios en Instagram, TikTok, YouTube y Facebook. La plataforma está
construida con las mismas prácticas que el resto de mi trabajo:

- **Hosting**: sitio estático en Cloudflare Pages con funciones serverless, Supabase con la base de
  datos en la UE y Cloudflare Turnstile contra bots.
- **Reels como código**: guiones en JSON validados con zod, voz generada con Azure Speech (TTS
  multilingüe) y video renderizado con Remotion.
- **Publicación automática**: GitHub Actions programadas publican en Instagram, Facebook, YouTube y
  TikTok mediante sus APIs oficiales, con OAuth y PKCE, tokens guardados como secretos cifrados y
  sin claves de larga duración (login a Azure por OIDC).
- **Infraestructura como código**: Terraform para Cloudflare y Azure, con plan en cada pull request
  y apply al fusionar.
- **Analíticas sin cookies**: Cloudflare Web Analytics e informe semanal automático.
- **Privacidad por diseño**: sin cookies de seguimiento y políticas de privacidad en español e
  inglés.
