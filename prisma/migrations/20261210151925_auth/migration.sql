BEGIN;

-- Suppression temporaire de la clé étrangère
ALTER TABLE "Plant" DROP CONSTRAINT "Plant_userId_fkey";

-- Renommage de la table sans supprimer les utilisateurs
ALTER TABLE "User" RENAME TO "user";

-- Conversion des identifiants existants
ALTER TABLE "user" ALTER COLUMN "id" DROP DEFAULT;

ALTER TABLE "user"
ALTER COLUMN "id" TYPE TEXT USING "id"::TEXT;

ALTER TABLE "Plant"
ALTER COLUMN "userId" TYPE TEXT USING "userId"::TEXT;

-- Conversion du rôle
ALTER TABLE "user" ALTER COLUMN "role" DROP DEFAULT;

ALTER TABLE "user"
ALTER COLUMN "role" TYPE TEXT USING "role"::TEXT;

ALTER TABLE "user"
ALTER COLUMN "role" SET DEFAULT 'USER';

DROP TYPE "Role";

-- Suppression de l'ancien champ de mot de passe
ALTER TABLE "user" DROP COLUMN "passwordHash";

-- Ajout des champs Better Auth
ALTER TABLE "user"
ADD COLUMN "emailVerified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "image" TEXT,
ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE "user"
ALTER COLUMN "updatedAt" DROP DEFAULT;

-- Renommage des contraintes et index existants
ALTER TABLE "user"
RENAME CONSTRAINT "User_pkey" TO "user_pkey";

ALTER INDEX "User_email_key" RENAME TO "user_email_key";

-- Création de la table Session
CREATE TABLE "session" (
    "id" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "token" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "session_pkey" PRIMARY KEY ("id")
);

-- Création de la table Account
CREATE TABLE "account" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "password" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "account_pkey" PRIMARY KEY ("id")
);

-- Création de la table Verification
CREATE TABLE "verification" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "verification_pkey" PRIMARY KEY ("id")
);

-- Création des index
CREATE INDEX "session_userId_idx" ON "session"("userId");

CREATE UNIQUE INDEX "session_token_key" ON "session"("token");

CREATE INDEX "account_userId_idx" ON "account"("userId");

CREATE INDEX "verification_identifier_idx"
ON "verification"("identifier");

-- Rétablissement de la relation avec Plant
ALTER TABLE "Plant"
ADD CONSTRAINT "Plant_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "user"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

-- Relations Better Auth
ALTER TABLE "session"
ADD CONSTRAINT "session_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "user"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "account"
ADD CONSTRAINT "account_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "user"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

COMMIT;