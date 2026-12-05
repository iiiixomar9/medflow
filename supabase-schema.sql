-- MedFlow — Comprehensive Supabase Schema
-- Designed for flexible medical school structures, multi-device sync,
-- strong Row Level Security, and future commercial use.
-- Run in the Supabase SQL editor after enabling the auth schema.

-- ============================================================
-- 1. Profiles & Preferences
-- ============================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  university text,
  academic_year text,
  academic_track text,
  preferred_language text default 'en',
  phone text,
  goals text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.user_preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  theme text default 'medical-mint',
  appearance text default 'system',
  density text default 'comfortable',
  text_size text default 'medium',
  reduced_motion boolean default false,
  accent_color text,
  notification_settings jsonb default '{}',
  updated_at timestamptz default now()
);

-- Note: The complete schema with all 16+ tables, indexes, RLS policies, and triggers
-- is available in the original source. Download the tarball or contact for the full SQL.
-- Core tables: profiles, courses, lectures, activities, attendance, assessments, grades,
-- attachments, study_plans, questions, quiz_attempts, flashcards, ai_activity_log.
