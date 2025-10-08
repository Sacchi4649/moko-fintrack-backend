-- CreateTable
CREATE TABLE "public"."users" (
    "user_id" VARCHAR(26) NOT NULL,
    "user_username" VARCHAR(255) NOT NULL,
    "user_password" VARCHAR(255) NOT NULL,
    "user_name" VARCHAR(255),
    "user_phone" VARCHAR(255),
    "user_email" VARCHAR(255),
    "user_avatar" VARCHAR(255),
    "user_request_hash_id" VARCHAR(26),
    "user_created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "user_created_by" TEXT,
    "user_updated_at" TIMESTAMP(3),
    "user_updated_by" TEXT,
    "user_deleted_at" TIMESTAMP(3),
    "user_deleted_by" TEXT,

    CONSTRAINT "users_pkey" PRIMARY KEY ("user_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_user_username_key" ON "public"."users"("user_username");

-- CreateIndex
CREATE UNIQUE INDEX "users_user_phone_key" ON "public"."users"("user_phone");

-- CreateIndex
CREATE UNIQUE INDEX "users_user_email_key" ON "public"."users"("user_email");

-- CreateIndex
CREATE UNIQUE INDEX "users_user_request_hash_id_key" ON "public"."users"("user_request_hash_id");
