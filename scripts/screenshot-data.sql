-- Moves the demo seed (web/prisma/seed.ts) to "today" so the screenshots show a
-- filled agenda and realistic invoice ages. Run ONLY on a separate local database
-- that holds nothing but the seed, never on the shared local DB or production:
--
--   docker exec factuurt-db psql -U factuurt -c "create database factuurt_screens"
--   (in a web worktree whose own .env points DATABASE_URL at factuurt_screens)
--   npx prisma migrate deploy && node --experimental-strip-types prisma/seed.ts
--   docker exec -i factuurt-db psql -U factuurt -d factuurt_screens < scripts/screenshot-data.sql
--
-- The login user is created at the end: screens@ambacto.test / Screens!2026 (local only).

BEGIN;

-- Both jobs today: the active one started this morning, the planned one this afternoon.
UPDATE "Werkbon" SET datum = current_date + time '07:30' WHERE status = 'ACTIEF';
UPDATE "Werkbon" SET datum = current_date + time '13:30' WHERE status = 'GEPLAND';

-- Time entries: a closed one yesterday, the running timer since 07:30 today.
UPDATE "TijdRegistratie" SET "startTijd" = current_date - 1 + time '07:30',
                             "eindTijd"  = current_date - 1 + time '16:00'
 WHERE "eindTijd" IS NOT NULL;
UPDATE "TijdRegistratie" SET "startTijd" = current_date + time '07:30'
 WHERE "eindTijd" IS NULL;

-- Invoices: one two weeks overdue, one open, one paid this month.
UPDATE "Factuur" SET datum = current_date - 42, vervaldatum = current_date - 12 WHERE referentie = 'F2026-001';
UPDATE "Factuur" SET status = 'VERZONDEN', datum = current_date - 5, vervaldatum = current_date + 25 WHERE referentie = 'F2026-002';
UPDATE "Factuur" SET datum = current_date - 20, vervaldatum = current_date + 10 WHERE referentie = 'F2025-001';

-- Login user on the seeded company (bcrypt of 'Screens!2026').
INSERT INTO "User" (id, name, email, "emailVerified", password, role, "bedrijfId", "updatedAt", "onboardingStap")
SELECT 'screens-local-user', 'Bart Vandenberghe', 'screens@ambacto.test', now(),
       '$2b$10$QQaxN4uxLM7sjRLKxz6gI.meKHg35n3a1x9yhJaZ2rnvO4V03pDC.', 'ADMIN', id, now(), 6
  FROM "Bedrijf" LIMIT 1
ON CONFLICT (id) DO NOTHING;

-- Skip the onboarding wizard (same values as completeOnboarding in web/src/lib/onboarding.ts).
UPDATE "Bedrijf" SET "onboardingVoltooid" = true;

COMMIT;
