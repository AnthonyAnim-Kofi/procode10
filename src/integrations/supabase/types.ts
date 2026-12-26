export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      achievements: {
        Row: {
          created_at: string
          description: string
          icon: string
          id: string
          name: string
          requirement_type: string
          requirement_value: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          icon: string
          id?: string
          name: string
          requirement_type: string
          requirement_value: number
        }
        Update: {
          created_at?: string
          description?: string
          icon?: string
          id?: string
          name?: string
          requirement_type?: string
          requirement_value?: number
        }
        Relationships: []
      }
      challenges: {
        Row: {
          challenged_id: string
          challenged_score: number | null
          challenger_id: string
          challenger_score: number | null
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          challenged_id: string
          challenged_score?: number | null
          challenger_id: string
          challenger_score?: number | null
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id: string
          status?: string
        }
        Update: {
          challenged_id?: string
          challenged_score?: number | null
          challenger_id?: string
          challenger_score?: number | null
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenges_challenged_id_fkey"
            columns: ["challenged_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "challenges_challenger_id_fkey"
            columns: ["challenger_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "challenges_lesson_id_new_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_quests: {
        Row: {
          created_at: string
          description: string
          gem_reward: number
          id: string
          is_weekly: boolean
          quest_type: string
          target_value: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          gem_reward?: number
          id?: string
          is_weekly?: boolean
          quest_type: string
          target_value: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          gem_reward?: number
          id?: string
          is_weekly?: boolean
          quest_type?: string
          target_value?: number
          title?: string
        }
        Relationships: []
      }
      language_projects: {
        Row: {
          created_at: string
          description: string | null
          difficulty: string
          estimated_minutes: number | null
          id: string
          image_url: string | null
          instructions: string | null
          is_active: boolean
          language_id: string
          order_index: number
          resource_url: string | null
          starter_code: string | null
          title: string
          updated_at: string
          video_url: string | null
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          difficulty?: string
          estimated_minutes?: number | null
          id?: string
          image_url?: string | null
          instructions?: string | null
          is_active?: boolean
          language_id: string
          order_index?: number
          resource_url?: string | null
          starter_code?: string | null
          title: string
          updated_at?: string
          video_url?: string | null
          xp_reward?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          difficulty?: string
          estimated_minutes?: number | null
          id?: string
          image_url?: string | null
          instructions?: string | null
          is_active?: boolean
          language_id?: string
          order_index?: number
          resource_url?: string | null
          starter_code?: string | null
          title?: string
          updated_at?: string
          video_url?: string | null
          xp_reward?: number
        }
        Relationships: [
          {
            foreignKeyName: "language_projects_language_id_fkey"
            columns: ["language_id"]
            isOneToOne: false
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
        ]
      }
      languages: {
        Row: {
          created_at: string
          description: string | null
          icon: string
          id: string
          is_active: boolean
          name: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      league_chest_awards: {
        Row: {
          chest_config_id: string | null
          claimed: boolean
          created_at: string
          id: string
          league: string
          rank_position: number
          user_id: string
          week_ending: string
        }
        ComputedFields: never
        Insert: {
          chest_config_id?: string | null
          claimed?: boolean
          created_at?: string
          id?: string
          league: string
          rank_position: number
          user_id: string
          week_ending?: string
        }
        Update: {
          chest_config_id?: string | null
          claimed?: boolean
          created_at?: string
          id?: string
          league?: string
          rank_position?: number
          user_id?: string
          week_ending?: string
        }
        Relationships: [
          {
            foreignKeyName: "league_chest_awards_chest_config_id_fkey"
            columns: ["chest_config_id"]
            isOneToOne: false
            referencedRelation: "league_chest_config"
            referencedColumns: ["id"]
          },
        ]
      }
      league_chest_config: {
        Row: {
          chest_name: string
          gems_reward: number
          hearts_reward: number
          id: string
          league: string
          rank_position: number
          streak_freezes_reward: number
          updated_at: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          chest_name?: string
          gems_reward?: number
          hearts_reward?: number
          id?: string
          league: string
          rank_position: number
          streak_freezes_reward?: number
          updated_at?: string
          xp_reward?: number
        }
        Update: {
          chest_name?: string
          gems_reward?: number
          hearts_reward?: number
          id?: string
          league?: string
          rank_position?: number
          streak_freezes_reward?: number
          updated_at?: string
          xp_reward?: number
        }
        Relationships: []
      }
      league_history: {
        Row: {
          action: string
          created_at: string
          from_league: string
          id: string
          rank_in_league: number
          to_league: string
          user_id: string
          week_ending: string
          weekly_xp: number
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          from_league: string
          id?: string
          rank_in_league: number
          to_league: string
          user_id: string
          week_ending: string
          weekly_xp: number
        }
        Update: {
          action?: string
          created_at?: string
          from_league?: string
          id?: string
          rank_in_league?: number
          to_league?: string
          user_id?: string
          week_ending?: string
          weekly_xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "league_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      league_thresholds: {
        Row: {
          created_at: string
          demotion_xp_threshold: number
          id: string
          league: string
          promotion_xp_threshold: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          demotion_xp_threshold?: number
          id?: string
          league: string
          promotion_xp_threshold?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          demotion_xp_threshold?: number
          id?: string
          league?: string
          promotion_xp_threshold?: number
          updated_at?: string
        }
        Relationships: []
      }
      lesson_progress: {
        Row: {
          accuracy: number
          completed: boolean
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: string
          user_id: string
          xp_earned: number
        }
        ComputedFields: never
        Insert: {
          accuracy?: number
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id: string
          user_id: string
          xp_earned?: number
        }
        Update: {
          accuracy?: number
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id?: string
          user_id?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_lesson_id_new_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          order_index: number
          title: string
          unit_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          order_index?: number
          title: string
          unit_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          order_index?: number
          title?: string
          unit_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lessons_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      partial_lesson_progress: {
        Row: {
          answered_questions: NonNullable<Json>
          correct_answers: number
          created_at: string
          current_question_index: number
          id: string
          lesson_id: string
          updated_at: string
          user_id: string
          xp_earned: number
        }
        ComputedFields: never
        Insert: {
          answered_questions?: NonNullable<Json>
          correct_answers?: number
          created_at?: string
          current_question_index?: number
          id?: string
          lesson_id: string
          updated_at?: string
          user_id: string
          xp_earned?: number
        }
        Update: {
          answered_questions?: NonNullable<Json>
          correct_answers?: number
          created_at?: string
          current_question_index?: number
          id?: string
          lesson_id?: string
          updated_at?: string
          user_id?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "partial_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active_language_id: string | null
          advanced_start_unit_id: string | null
          auto_use_streak_freeze: boolean
          avatar_url: string | null
          coding_experience: string
          created_at: string
          daily_goal_minutes: number
          daily_xp: number
          display_name: string | null
          double_xp_until: string | null
          gems: number
          heart_regeneration_started_at: string | null
          hearts: number
          id: string
          last_daily_reset_at: string | null
          last_practice_date: string | null
          last_streak_freeze_used: string | null
          league: string
          onboarding_completed: boolean
          referral_code: string | null
          referred_by: string | null
          streak_count: number
          streak_freeze_count: number
          streak_freeze_notice_seen_at: string | null
          theme_preference: string
          tour_completed: boolean
          updated_at: string
          user_id: string
          username: string | null
          weekly_xp: number
          xp: number
        }
        ComputedFields: never
        Insert: {
          active_language_id?: string | null
          advanced_start_unit_id?: string | null
          auto_use_streak_freeze?: boolean
          avatar_url?: string | null
          coding_experience?: string
          created_at?: string
          daily_goal_minutes?: number
          daily_xp?: number
          display_name?: string | null
          double_xp_until?: string | null
          gems?: number
          heart_regeneration_started_at?: string | null
          hearts?: number
          id?: string
          last_daily_reset_at?: string | null
          last_practice_date?: string | null
          last_streak_freeze_used?: string | null
          league?: string
          onboarding_completed?: boolean
          referral_code?: string | null
          referred_by?: string | null
          streak_count?: number
          streak_freeze_count?: number
          streak_freeze_notice_seen_at?: string | null
          theme_preference?: string
          tour_completed?: boolean
          updated_at?: string
          user_id: string
          username?: string | null
          weekly_xp?: number
          xp?: number
        }
        Update: {
          active_language_id?: string | null
          advanced_start_unit_id?: string | null
          auto_use_streak_freeze?: boolean
          avatar_url?: string | null
          coding_experience?: string
          created_at?: string
          daily_goal_minutes?: number
          daily_xp?: number
          display_name?: string | null
          double_xp_until?: string | null
          gems?: number
          heart_regeneration_started_at?: string | null
          hearts?: number
          id?: string
          last_daily_reset_at?: string | null
          last_practice_date?: string | null
          last_streak_freeze_used?: string | null
          league?: string
          onboarding_completed?: boolean
          referral_code?: string | null
          referred_by?: string | null
          streak_count?: number
          streak_freeze_count?: number
          streak_freeze_notice_seen_at?: string | null
          theme_preference?: string
          tour_completed?: boolean
          updated_at?: string
          user_id?: string
          username?: string | null
          weekly_xp?: number
          xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "profiles_active_language_id_fkey"
            columns: ["active_language_id"]
            isOneToOne: false
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_advanced_start_unit_id_fkey"
            columns: ["advanced_start_unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          answer: string | null
          blocks: Json | null
          code: string | null
          correct_order: Json | null
          created_at: string
          expected_output: string | null
          hint: string | null
          id: string
          initial_code: string | null
          instruction: string
          lesson_id: string
          options: Json | null
          order_index: number
          type: string
          updated_at: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          answer?: string | null
          blocks?: Json | null
          code?: string | null
          correct_order?: Json | null
          created_at?: string
          expected_output?: string | null
          hint?: string | null
          id?: string
          initial_code?: string | null
          instruction: string
          lesson_id: string
          options?: Json | null
          order_index?: number
          type: string
          updated_at?: string
          xp_reward?: number
        }
        Update: {
          answer?: string | null
          blocks?: Json | null
          code?: string | null
          correct_order?: Json | null
          created_at?: string
          expected_output?: string | null
          hint?: string | null
          id?: string
          initial_code?: string | null
          instruction?: string
          lesson_id?: string
          options?: Json | null
          order_index?: number
          type?: string
          updated_at?: string
          xp_reward?: number
        }
        Relationships: [
          {
            foreignKeyName: "questions_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      referrals: {
        Row: {
          created_at: string
          gems_awarded: number
          id: string
          referral_code: string
          referred_user_id: string
          referrer_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gems_awarded?: number
          id?: string
          referral_code: string
          referred_user_id: string
          referrer_id: string
        }
        Update: {
          created_at?: string
          gems_awarded?: number
          id?: string
          referral_code?: string
          referred_user_id?: string
          referrer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "referrals_referred_user_id_fkey"
            columns: ["referred_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "referrals_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      shop_items: {
        Row: {
          action_type: string
          color: string
          created_at: string
          currency: string
          description: string
          icon: string
          id: string
          is_active: boolean
          order_index: number
          price: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_type?: string
          color?: string
          created_at?: string
          currency?: string
          description: string
          icon?: string
          id?: string
          is_active?: boolean
          order_index?: number
          price?: number
          title: string
          updated_at?: string
        }
        Update: {
          action_type?: string
          color?: string
          created_at?: string
          currency?: string
          description?: string
          icon?: string
          id?: string
          is_active?: boolean
          order_index?: number
          price?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      sound_settings: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          label: string
          sound_key: string
          sound_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          label: string
          sound_key: string
          sound_url?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          sound_key?: string
          sound_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      streak_history: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_date: string
          activity_type: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "streak_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      study_sessions: {
        Row: {
          created_at: string
          id: string
          language_id: string
          minutes: number
          study_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          language_id: string
          minutes?: number
          study_date: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          language_id?: string
          minutes?: number
          study_date?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "study_sessions_language_id_fkey"
            columns: ["language_id"]
            isOneToOne: false
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "study_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      unit_notes: {
        Row: {
          content: string
          created_at: string
          id: string
          order_index: number
          title: string
          unit_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          order_index?: number
          title: string
          unit_id: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          order_index?: number
          title?: string
          unit_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "unit_notes_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      units: {
        Row: {
          color: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          language_id: string
          order_index: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          language_id: string
          order_index?: number
          title: string
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          language_id?: string
          order_index?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "units_language_id_fkey"
            columns: ["language_id"]
            isOneToOne: false
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
        ]
      }
      user_achievements: {
        Row: {
          achievement_id: string
          earned_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          earned_at?: string
          id?: string
          user_id: string
        }
        Update: {
          achievement_id?: string
          earned_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_achievements_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_follows: {
        Row: {
          created_at: string
          follower_id: string
          following_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          follower_id: string
          following_id: string
          id?: string
        }
        Update: {
          created_at?: string
          follower_id?: string
          following_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_follows_follower_id_fkey"
            columns: ["follower_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "user_follows_following_id_fkey"
            columns: ["following_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_project_completions: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          notes: string | null
          project_id: string
          status: string
          submission_url: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          project_id: string
          status?: string
          submission_url?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          project_id?: string
          status?: string
          submission_url?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_project_completions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "language_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_quest_progress: {
        Row: {
          claimed: boolean
          claimed_at: string | null
          completed: boolean
          completed_at: string | null
          created_at: string
          current_value: number
          id: string
          quest_date: string
          quest_id: string
          target_value: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          claimed?: boolean
          claimed_at?: string | null
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          current_value?: number
          id?: string
          quest_date?: string
          quest_id: string
          target_value?: number | null
          user_id: string
        }
        Update: {
          claimed?: boolean
          claimed_at?: string | null
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          current_value?: number
          id?: string
          quest_date?: string
          quest_id?: string
          target_value?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_quest_progress_quest_id_fkey"
            columns: ["quest_id"]
            isOneToOne: false
            referencedRelation: "daily_quests"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_referral_reward: {
        Args: { p_new_user_id: string; p_referral_code: string }
        Returns: boolean
      }
      auto_apply_streak_freezes_daily: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      check_and_reset_streaks: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      process_daily_quest_auto_claim: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      process_daily_xp_reset: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      process_weekly_leagues: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      validate_referral_code: { Args: { code: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
